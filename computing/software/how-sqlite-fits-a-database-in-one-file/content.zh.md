---
lang: zh
title: SQLite 怎么把一整个数据库装进一个文件 · 一篇可以动手的长文
desc: 一条 INSERT 之后，那个 .db 文件里到底改了哪些字节，断电为什么不会坏？这篇按 SQLite 的文件格式文档和本机 sqlite3 3.54.0 的实际输出，把一个数据库文件从第一个字节拆到最后一个：100 字节文件头与页、cell 与 varint 与 serial type、按 rowid 追加时的页分裂、EXPLAIN 打印出来的字节码、回滚日志与两次以上的 fsync、WAL 的帧与校验和与被长读事务卡住的检查点、五级文件锁与唯一的写者，以及它凭什么敢说可靠。五个可动手模型都用页面里重写的同一套格式运行，并逐字节对照真实的 sqlite3 输出。
---

::: strings
nav.back: ← 知识索引
nav.lang: 语言
toc.label: 目录
toc.title: 目录
u.b: {v} 字节
u.kb: {v} KB
u.mb: {v} MB
u.gb: {v} GB
u.pages: {v} 页
u.rows: {v} 行
u.steps: {v} 步
u.frames: {v} 帧
u.lvl: {v} 层
:::

# SQLite 怎么把一整个数据库装进一个文件 {#hero}

::: strings
kicker: 计算机 · 软件原理 · 一篇可以动手的长文
:::

一条 INSERT 之后，那个 .db 文件里到底改了哪些字节，<br>写到一半断电，为什么它不会坏？ {.sub}

你手机里的通讯录、短信、浏览器的历史记录和书签、很多聊天软件的本地消息库，底下多半是同一种东西：一个叫 SQLite 的 C 语言库，和它管着的一个普通文件。没有数据库服务器，没有端口，没有后台进程；程序把这个库链接进来，打开一个文件，就有了一个支持 SQL、支持事务、断电不坏的数据库。这篇文章只追一个问题：**一条 INSERT 之后，那个文件里到底改了哪些字节，写到一半断电时它靠什么不坏？** 十一章依次是：分层、文件头与页、一行怎么编码、页怎么长成树、字节码与规划器、回滚日志、WAL、文件锁、可靠性账本、前沿，以及出问题时先问的三件事。 {.lead}

**这篇由 AI 撰写。**文件格式按 sqlite.org 的 fileformat2.html、atomiccommit.html、wal.html、lockingv3.html 等文档，代码位置只引到源文件和函数名，没有逐行核对某个发布标签。所有字节级的例子都在本机 macOS 自带的 **sqlite3 3.54.0**（2026-04-09 构建）上生成，页面里的模型由 tools/crosscheck.cjs 逐字节对照它的输出。最好先知道磁盘按块读写（[[what-a-drive-is-made-of#ch1|块设备与扇区]]）、<code>fsync()</code> 要穿过哪几层（[[how-the-os-talks-to-hardware#ch10|一次 read() 穿过的每一层]]）。通用的 B 树、事务和预写日志理论属于计算机基础系列，这里只复述两三句；PostgreSQL 的做法见[[how-postgresql-runs-a-query]]。 {.note}

## 一个库、一个文件、没有服务器 {#ch1}

::: strings
toc: 一个库，一个文件
:::

SQLite 不是一个"连上去"的数据库，而是一段被链接进你程序里的代码；整个数据库就是一个普通文件，所有并发控制都靠操作系统的文件锁。 {.law}

先看一个最平常的场景。你在终端里敲：

::: html ch1-code
code.aria: 在终端里用 sqlite3 建表、插入三行并查询
code: "$ sqlite3 shop.db\nsqlite> CREATE TABLE t(id INTEGER PRIMARY KEY, name TEXT, qty INTEGER);\nsqlite> INSERT INTO t(name, qty) VALUES ('apple', 3), ('banana', 12), ('cherry', -1);\nsqlite> SELECT * FROM t WHERE id = 2;\n2|banana|12\nsqlite> .quit\n$ ls -l shop.db\n-rw-r--r--  1 you  staff  8192  shop.db"
:::

没有服务进程，没有用户名密码，没有端口。<code>shop.db</code> 是一个 8,192 字节的文件（默认每页 {=h.defPage} 字节，这里两页），可以拷到 U 盘、放进 Git，在不同操作系统、不同字节序的机器上原样打开：自 2004 年的 3.0.0 版起，文件格式一直向后兼容。

PostgreSQL 有常驻的服务器进程，客户端通过网络把 SQL 发过去，服务器解析、规划、执行再发回结果（[[how-postgresql-runs-a-query#ch1|PostgreSQL 的查询流水线]]）。SQLite 把整条流水线变成函数调用：<code>sqlite3_prepare_v2()</code> 编译 SQL，<code>sqlite3_step()</code> 每次取一行，代码就在你自己的进程和线程里跑，读一页数据是一次 <code>read()</code> 而不是一次网络往返。

::: diagram dg-arch keys=dg.arch
cap: 图 1　SQLite 的分层（按 sqlite.org 的 arch.html）。上半部分把 SQL 文本编译成字节码程序，下半部分执行它；每一层只认识下一层的接口。示意，不按比例。
aria: 示意图：从上到下依次是接口、分词器、语法分析器、代码生成器、字节码虚拟机、B 树、页缓存（Pager）、操作系统接口（VFS），最底下是一个数据库文件
l1: 接口 sqlite3_prepare / step
l2: 分词器 tokenize.c
l3: 语法分析 parse.y（Lemon）
l4: 代码生成 select.c · where.c
l5: 字节码虚拟机 vdbe.c
l6: B 树 btree.c
l7: 页缓存 pager.c · wal.c
l8: 操作系统接口 os_unix.c（VFS）
f: shop.db
g1: 编译
g2: 执行
g3: 存储
:::

图 1 是 sqlite.org 的 arch.html 画的那张分层图。从上往下看：**分词器**把 SQL 文本切成记号；**语法分析器**（由 Lemon 生成）把记号拼成语法树；**代码生成器**把语法树翻译成字节码程序，最难的部分是 where.c 里的查询规划；**虚拟机**（VDBE，Virtual DataBase Engine）逐条执行字节码；字节码需要数据时，调用 **B 树层**找到某张表或某个索引里的某一行；B 树按"页"思考，页从 **Pager**（页缓存）来，Pager 同时负责事务、日志和崩溃恢复；最底下的 **VFS** 把"读第 n 页"翻译成具体操作系统的 pread()、fcntl() 加锁和 <code>fsync()</code>。

分层的好处是每一层都能单独替换：浏览器里的 SQLite 只是换了一个 VFS（第 10 章），测试套件换上一个会在第 N 次写入时"断电"的 VFS（第 9 章）。

作者 D. Richard Hipp 2000 年前后写出它，想要一个不需要管理员和服务器的数据库。代码一开始就放进公有领域，这是它能被塞进几乎所有操作系统的原因之一。sqlite.org 估计在用的 SQLite 数据库超过一万亿个；这个数无法核对，但它是部署最多的数据库引擎，没人怀疑。

代价同样在这张图里。没有服务器，就没有一个能统筹所有客户端的"大脑"：多个进程同时用一个文件时，唯一的协调手段是操作系统的文件锁，这直接导致了"同一时刻只能有一个写者"（第 8 章）。没有网络层，也就没有天然的远程访问和复制，这是 Litestream、LiteFS、Turso 这些项目试图补上的（第 10 章）。 {.take}

## 一百字节的文件头，和一页一页的格子 {#ch2}

::: strings
toc: 文件头与页
:::

整个数据库文件被切成大小相同的页，页号从 1 开始；第 1 页的前 {=h.hdr} 字节是文件头，其余每一页要么是 B 树的一个节点，要么是溢出页、空闲页。 {.law}

打开任何一个 SQLite 文件，前 16 个字节都是同一句 ASCII：<code>SQLite format 3</code> 加一个零字节。这就是它的"魔数"，<code>file</code> 命令靠它认出文件类型。紧接着的 84 个字节是文件头的其余部分。在本机用最小页大小建一个只有三行的库，十六进制转储的开头是这样的：

::: html ch2-hex
hex.aria: 本机 sqlite3 3.54.0 生成的三行小数据库的前 100 字节十六进制转储
hex: "00000000: 5351 4c69 7465 2066 6f72 6d61 7420 3300  SQLite format 3.\n00000010: 0200 0101 0c40 2020 0000 0002 0000 0002  .....@  ........\n00000020: 0000 0000 0000 0000 0000 0001 0000 0004  ................\n00000030: 0000 0000 0000 0000 0000 0001 0000 0000  ................\n00000040: 0000 0000 0000 0000 0000 0000 0000 0000  ................\n00000050: 0000 0000 0000 0000 0000 0000 0000 0002  ................\n00000060: 002e 99b0                                ...."
:::

::: diagram dg-header keys=dg.header
cap: 图 2　文件头里最常被读的几个字段（偏移以字节计，多字节整数都是大端序）。完整字段表见 fileformat2.html 第 1.3 节。按字节宽度成比例。
aria: 示意图：100 字节文件头按偏移排开，标出魔数、页大小、读写版本、保留字节、修改计数、页数、空闲链表、schema cookie、文本编码和版本号
magic: 0–15 魔数 "SQLite format 3\0"
psize: 16–17 页大小
ver: 18–19 读/写版本（1 回滚日志，2 WAL）
res: 20 每页保留字节
cc: 24–27 文件修改计数
np: 28–31 页数
fl: 32–39 空闲链表首页 / 空闲页数
sc: 40–43 schema cookie
enc: 56–59 文本编码（1 = UTF-8）
vv: 92–99 版本有效计数 / 写入它的库版本
:::

逐个读：偏移 16 的 <code>02 00</code> 是页大小 512（最小值；默认是 {=h.defPage}，最大 {=h.maxPage}，因为两个字节装不下 65536，规定用 1 表示它）。偏移 18 和 19 的 <code>01 01</code> 是写版本和读版本，1 表示传统的回滚日志模式，换成 WAL 模式后两个字节都会变成 2。偏移 20 的 <code>0c</code> 是每页末尾保留的字节数：**本机的 macOS 版 sqlite3 每页留 {=h.reserved} 个字节**，从 sqlite.org 下载的标准构建默认是 0。保留区给扩展用（如加密或校验和）；要记住的是，每页真正能用的字节数（文档里叫 usable size，记作 U）是页大小减去保留字节，512 字节的页在本机只有 {=h.usable512} 字节可用。后面所有"一页能放几行"的计算都用 U。

偏移 24 的 <code>00 00 00 02</code> 是**文件修改计数**：回滚日志模式下每提交一次写事务加一（这里建表一次、插入一次），别的进程靠它判断自己缓存的页是否过期。偏移 28 是总页数（2），偏移 32 和 36 是空闲页链表的入口和空闲页数（删除腾出的页挂在这里等复用），偏移 40 的 schema cookie 每改一次表结构加一，编译好的语句靠它发现自己该重新编译了。偏移 96 记下最后写这个文件的库版本：<code>0x002e99b0</code> 就是 {=f.version}，即 3.54.0。

文件头之后是页。**第 1 页**很特别：它的前 100 字节被文件头占了，剩下的部分是一张叫 sqlite_schema（旧名 sqlite_master）的表的根节点，这张表里每一行记录一张表或一个索引：类型、名字、它的 B 树根节点在第几页、以及当初建它的那条 <code>CREATE</code> 语句的原文。所以数据库打开时第一件事就是读第 1 页，从里面找到所有表的"入口页号"。在我们的三行小库里，sqlite_schema 只有一行，说 t 这张表的根在第 2 页；第 2 页里就是那三行数据。整个文件 {=f.fileBytes} 字节，正好两页。

::: diagram dg-page keys=dg.page
cap: 图 3　一个 B 树页的布局。页头和指针数组从页首往后长，cell 内容从可用区末尾往前长，中间是未分配的空隙；页满就是两者相遇。按 512 字节的页、12 字节保留区画，宽度按比例。
aria: 示意图：一个页从左到右依次是 8 字节页头、cell 指针数组、未分配空间、cell 内容区、末尾 12 字节保留区；箭头表示指针数组向右增长、cell 内容向左增长
hdr: 页头 8 B
ptr: 指针数组 →
free: 未分配
cells: ← cell 内容
res: 保留
n1: 每个指针 2 字节，按键排序
n2: cell 按插入顺序从后往前放
:::

每个 B 树页内部的布局都一样（图 3）。页首是 8 字节的页头（内部节点是 12 字节，多出来的 4 字节是最右子节点的页号）：第一个字节是页的类型，0x0d 表示表的叶子页，0x05 表的内部页，0x0a 和 0x02 是索引的叶子页和内部页；接着是第一个空闲块的位置、cell 个数、cell 内容区的起点、碎片字节数（删掉 cell 留下的空洞叫空闲块，在页内串成链表；不足 4 字节的零头只计入碎片字节数）。页头后面是 **cell 指针数组**，每个 cell 一个 2 字节偏移，**按键的顺序**排列。真正的数据（cell）从可用区的末尾往前堆。指针数组往后长、cell 往前长，中间的空隙用完了，页就满了。

这样插入一行只要找块空地写下新 cell、在指针数组里挪几个 2 字节的指针，不必搬动别的 cell；查找时在指针数组上做[[binary-search|二分查找]]。

::: lab ch2-model
model.title: 页检查器：往一张表里追加行，看每个字节的去向
model.how: 拖动"行数"按 rowid 顺序追加行（每行是 item-n 和 7n），选第几页看它的十六进制内容。点任意一个 cell 的字节，下面把它拆开。勾上"长文本"，看溢出页出现。
ctl.rows: 行数
ctl.page: 看第几页
ctl.long: 第 5 行改成 700 字的长文本
cv.aria: 当前页的 512 个字节排成 32 行 16 列的十六进制网格，按区域着色
lg.fh: 文件头
lg.ph: 页头
lg.ptr: 指针数组
lg.cell: cell
lg.sel: 选中的 cell
lg.res: 保留区
lg.ov: 溢出页
read.file: 文件大小
read.pages: 页数
read.depth: 表 t 的树高
read.here: 本页 cell 数
read.free: 本页空闲字节
dec.title: 选中的 cell
dec.none: 点一个 cell 的任意字节，这里会把它拆开。
dec.psize: payload 长度（varint）
dec.rowid: rowid（varint）
dec.hsize: 记录头长度
dec.types: serial types
dec.vals: 值
dec.left: 左子页号（4 字节）
dec.key: 分隔键 rowid（varint）
dec.ov: 首个溢出页号（4 字节）
dec.local: 本页存了 {a} / {b} 字节 payload
ptype.schema: 第 1 页：文件头 + sqlite_schema 叶子
ptype.leaf: 表 t 的叶子页
ptype.root: 表 t 的根（内部页）
ptype.ov: 溢出页
say.leaf: {n} 行都还装在第 2 页这一个叶子里，本页还剩 <em>{free}</em> 字节；树只有一层。再加几行，看它什么时候装不下。
say.split: 第 {split} 行装不下时，根页把内容搬到新页、自己变成内部页；之后的行都进最右叶子。现在 <em>{leaves}</em> 个叶子，各装 {counts} 行。
say.ov: 第 5 行的长文本超过了一页能内联的上限，只在叶子里留下开头 {local} 字节，其余 <em>{ovp}</em> 页挂成溢出链。
:::

先把行数拖到 3，选第 2 页：三个 cell 挤在页尾，指针数组只有三项。慢慢加，会看到空隙一点点被吃掉。默认的 {=t.split} 行是一个转折点，下一章和第 4 章会回来解释它。

页大小建库后基本定死（改它要 <code>VACUUM</code> 重写整个文件）。页太小树变高，页太大改一个字节也要写回一整页；默认的 {=h.defPage} 字节和常见的内存页、文件系统块一样大，一次页写入对应一次块写入（[[what-a-drive-is-made-of#ch1|块设备、扇区与 LBA]]）。模型只画了一张表的页，没画空闲链表、指针映射页和锁字节页。 {.take}

## 一行数据怎么变成十几个字节 {#ch3}

::: strings
toc: cell、varint 与记录
:::

一行数据在页里是一个 cell：先是两个变长整数（payload 长度、rowid），然后是一条"记录"；记录先列出每一列的类型码，再紧挨着放每一列的值，一个字节都不浪费。 {.law}

回到第 2 章那个 <code>apple / banana / cherry</code> 的小库：第 2 页可用区的最后 12 个字节是第一行 <code>apple, 3</code> 的 cell。本机 sqlite3 写出来的正是：

::: html ch3-cell
cell.aria: apple 那一行的 cell 字节，按字段分组
cell: "0a                payload 长度 = 10（varint；不含这两个 varint）\n01                rowid = 1（varint）\n04                记录头长度 = 4（包含它自己）\n00                第 1 列 id：serial type 0 = NULL\n17                第 2 列 name：serial type 23 = 5 字节的文本\n01                第 3 列 qty：serial type 1 = 1 字节整数\n61 70 70 6c 65    'apple'\n03                3"
:::

::: diagram dg-cell keys=dg.cell
cap: 图 4　表叶子页里一个 cell 的结构：两个 varint，后面跟一条记录。记录 = 记录头（长度 + 每列一个类型码）+ 记录体（各列的值依次排开）。字节宽度按比例。
aria: 示意图：apple 那一行的 12 个字节排成一行，分成 payload 长度、rowid、记录头和记录体四段，记录头里有三个 serial type
plen: 长度
rid: rowid
rh: 记录头
rb: 记录体
t1: NULL
t2: 文本 5
t3: 整数 1B
:::

这 12 个字节里有三个值得停下来看的设计。

**第一，varint。**几乎所有长度和整数键都用变长整数：每个字节低 7 位装数据，最高位表示"后面还有"，大端序，最多 9 个字节（第 9 个字节的 8 位全用，正好装下任意 64 位整数）。0 到 127 只要 1 个字节。sqlite_schema 里那条 62 个字符的 <code>CREATE TABLE</code> 语句，类型码是 137，写成 varint 是 <code>{=f.v137}</code>：<code>0x81</code> 的低 7 位是 1、最高位说"没完"，<code>0x09</code> 是 9，1×128 + 9 = 137。

**第二，serial type。**记录头里每列一个类型码，同时说明类型和长度：0 是 NULL，1 到 6 是 1、2、3、4、6、8 字节的大端有符号整数，7 是 8 字节浮点数，8 和 9 是常数 0 和 1（一个字节都不用存），≥ 12 的偶数 N 是 (N−12)/2 字节的 BLOB，≥ 13 的奇数 N 是 (N−13)/2 字节的文本。所以 <code>apple</code> 的类型码是 13 + 2×5 = {=f.appleType}（<code>0x17</code>）；3 和 12 都只用 1 个字节，<code>cherry</code> 的 −1 存成一个字节 <code>{=f.cherryByte}</code>。每个值按自己的大小存，不按列声明的大小。

**第三，<code>id</code> 那一列存的是 NULL。**<code>INTEGER PRIMARY KEY</code> 列就是 rowid 本身，而 rowid 已经作为 cell 的键存过了，记录里只留一个 NULL 占位。所以在 SQLite 里按这种主键查找就是直接在表的 B 树上按键查找，不经过任何单独的索引。

serial type 带来 SQLite 独有的性格：**动态类型**。类型跟着值走，列声明只是"类型亲和性"（affinity）的建议。往 <code>qty INTEGER</code> 里插入 <code>'12'</code>，它按亲和性转成整数 12 存；插入 <code>'abc'</code>，转不成整数，就原样存成文本（类型码 19），不报错。在 PostgreSQL 里后者会报错。这给 SQLite 招来过不少批评；从 3.37.0（2021 年）起，建表时写 STRICT 就能像传统数据库那样严格检查类型。

回到页检查器，勾上"第 5 行改成 700 字的长文本"。一页只有 500 个可用字节放不下，SQLite 把它切开：开头一段留在叶子的 cell 里，cell 末尾多 4 个字节写着第一个**溢出页**的页号，其余部分依次放进溢出页，每个溢出页的前 4 字节指向下一个（最后一个写 0）。留多少有公式（fileformat2 第 1.6 节）：可用大小 U、payload 长度 P，表叶子的内联上限 X = U − 35；P ≤ X 就全部内联，否则至少内联 M = ⌊(U−12)×32/255⌋ − 23 字节，并让溢出部分尽量填满整数个溢出页。本机 512 字节的页上 X = {=t.X500}、M = {=t.M500}；4096 字节的页上（保留区为 0）X = {=t.X4096}。大文本和图片通常会触发溢出链，读一行就要沿链一页页地读。

这一章的模型只编码整数、文本和 NULL；浮点数（类型码 7）、BLOB、以及 3.45.0 起的 JSONB 都按同一套规则存，没放进页检查器。动态类型的比较规则见 datatype3.html。 {.take}

## 页怎么长成一棵树 {#ch4}

::: strings
toc: 页分裂与树高
:::

每张普通的表是一棵以 rowid 为键的 B+ 树（数据只在叶子里；WITHOUT ROWID 表例外，按主键存成索引那样的 B 树），每个索引是一棵以索引列为键的 B 树；按 rowid 顺序追加时，满了的叶子原样保留、新行单独开一页，所以顺序写入的表几乎每页都是满的。 {.law}

页检查器默认停在 {=t.split} 行，因为这一行把树撑高了一层：本机每页 500 字节可用，第 2 页（表 t 的根）装满 {=t.leafA} 行后，第 {=t.split} 行没地方了（保留区为 0 时要到第 {=t.split0} 行）。从 0 行到 120 行，模型和本机 sqlite3 写出的文件逐字节相同。

分裂分两步（btree.c 的 balance() 分派）。第一步，**根不能挪**：根页号写在 sqlite_schema 里，换根就得改 schema。所以 balance_deeper() 把根的全部内容原样复制到新页（第 3 页），根自己变成只有一个"最右子 = 第 3 页"的内部页，树从下往上长高一层。第二步，第 3 页是满叶子加一个放不下的新 cell。教科书会从中间劈开；SQLite 先检查一种特殊情况：**新 cell 恰好落在最右叶子的最右端**，也就是按 rowid 顺序追加。这时 balance_quick() 只新建一个叶子（第 4 页）放这个 cell，再往父节点加一个分隔键，旧叶子一个字节都不动。

::: diagram dg-tree keys=dg.tree
cap: 图 5　第 31 行插入后，本机 sqlite3 写出的树：根（第 2 页）是内部页，一个 cell 写着"左子 = 第 3 页，键 ≤ 30"，页头里的最右子指针指向第 4 页。第 3 页装着第 1–30 行，原封不动；第 4 页只有第 31 行。
aria: 示意图：上方是第 2 页的根内部页，左边指向第 3 页（rowid 1 到 30，满），右边指向第 4 页（rowid 31，几乎全空）
root: 第 2 页 · 内部页
rootc: [左子 3 · 键 30] + 最右子 4
l3: 第 3 页 · 叶子
l3s: rowid 1–30，满
l4: 第 4 页 · 叶子
l4s: rowid 31
q1: 键 ≤ 30 往左
q2: 键 > 30 往右
:::

把页检查器拖到 40 行看第 2 页：页头第一个字节变成 <code>05</code>（表的内部页），唯一的 cell 是左子页号 <code>00 00 00 03</code> 加 varint <code>1e</code>（30），页头多出的 4 字节是最右子页号。第 3 页还是那 {=t.leafA} 行，只剩 {=t.freeA} 字节空隙；第 4 页装着第 31 到 40 行，与 SQLite 自己的 dbstat 虚拟表报告的一致。

这个快速路径解释了一个经验：**按自增主键顺序写入的表几乎没有浪费**，每个叶子填满才开下一页。按随机键（比如 UUID）插入时，新行落进树中间的满叶子，走通用的 balance_nonroot()：把相邻最多三个兄弟页的 cell 拿出来重新分到几个页里，分裂后的页都留着明显的空隙，同样的行数要占更多的页。本页模型只实现了追加路径，balance_nonroot() 只描述效果。

内部页的 cell 只有"左子页号 + 键"，所以一个内部页能指向几百个子页：这就是表用 **B+ 树**的意思，数据只在叶子，内部页只是路标，扇出（fanout）大，树就矮。**索引**的键是"索引列的值 + rowid"，用普通 B 树，内部页的 cell 里也带着完整的键（0x02 页）。按索引列查一行，就是先在索引树上找到 rowid，再去表树上找整行（下一章的字节码里能看到这两步）。扇出和树高详见[[how-data-is-found-on-disk#ch2]]；PostgreSQL 的 B 树为并发多了右链和高键（[[how-postgresql-runs-a-query#ch7|nbtree 的并发分裂]]），SQLite 不需要，因为它只有一个写者（第 8 章）。

::: lab ch4-model
model.title: 树有多高：行数、页大小和每行大小
model.how: 拖动"行数"（对数刻度，10 行到 10 亿行）和"每行字节数"，选页大小，看树高和查一行读几页。把每行拖过 4000 字节，看溢出页怎样让读一行变贵。
ctl.rows: 行数
ctl.pay: 每行字节数
ctl.psize: 页大小
cv.aria: 树的每一层画成一条，宽度按页数的对数，标出每层的页数和一次查找经过的路径
cv.leaf: 叶子
cv.int: 内部页
cv.root: 根
cv.path: 一次按 rowid 查找
read.h: 树高
read.leaves: 叶子页
read.fan: 内部页扇出
read.look: 查一行读几页
read.size: 文件大小
say.fit: {rows} 行、每行 {pay} 字节：叶子装 {cap} 行，内部页指向 {fan} 个子页，树高 <em>{h}</em> 层，按 rowid 查一行读 {look} 页。
say.spill: 每行 {pay} 字节超过了 {psize} 字节页能内联的上限，每行要多读 <em>{ov}</em> 个溢出页；树还是 {h} 层，但读一行变成 {look} 页。
:::

默认是很常见的规模：一百万行、每行 100 字节、4096 字节的页。一个叶子装 {=t.cap1m} 行，共 {=t.leaves1m} 个叶子；内部页的 cell 只有 7 字节左右，扇出 {=t.fan1m}；树高只有 {=t.h1m} 层，文件约 {=t.mb1m} MB。拖到十亿行，树高也只是 {=t.h1b} 层（文件约 {=t.gb1b} GB），按 rowid 找一行最多读 {=t.h1b} 个页，而上两层几乎一定在缓存里。交叉检查在本机建了 20 万行、每行 40 字节 BLOB 的真实库：叶子页数 {=t.cc200k}、内部页数和树高（3 层）都与模型一致。

这个模型假设所有行一样大、按 rowid 顺序写入、没有删除；随机写入会让叶子填不满，叶子页数明显变多，但树高通常不变，因为扇出太大了。它也没算索引树：每加一个索引，就多一棵按索引键排序的树，每次插入都要多写一处。 {.take}

## SQL 先编译成字节码，规划器替你选路 {#ch5}

::: strings
toc: 字节码与规划器
:::

SQLite 不直接"解释"SQL：每条语句先被编译成一段寄存器式虚拟机的字节码程序，查询规划器在编译时决定用哪个索引、按什么顺序遍历；EXPLAIN 把这段程序原样打印出来。 {.law}

在任何 SQL 前面加上 EXPLAIN，sqlite3 不执行它，而是打印编译出来的程序。对第 4 章那张 40 行的表问 <code>SELECT name FROM t WHERE id=7</code>，本机打印出 9 条指令：

::: html ch5-code
code.aria: SELECT name FROM t WHERE id=7 的 EXPLAIN 输出
code: "addr  opcode       p1  p2  p3  p4  comment\n0     Init         0   7   0       Start at 7\n1     OpenRead     0   2   0   2   root=2 iDb=0; t\n2     Integer      7   1   0       r[1]=7\n3     SeekRowid    0   6   1       intkey=r[1]\n4     Column       0   1   2       r[2]= cursor 0 column 1\n5     ResultRow    2   1   0       output=r[2]\n6     Halt         0   0   0\n7     Transaction  0   0   1   0   usesStmtJournal=0\n8     Goto         0   1   0"
:::

读法很像汇编。每条指令有一个操作码和最多五个操作数 P1 到 P5。程序从 0 号开始：Init 跳到 7 号，Transaction 开读事务（P3 的 1 是编译时记下的 schema cookie，对不上就重新编译），Goto 回到 1 号。OpenRead 0 2 在第 2 页（表 t 的根）上打开 0 号游标；Integer 7 1 把常数 7 放进 1 号寄存器；SeekRowid 拿 1 号寄存器里的值在 0 号游标的 B 树上查找，找不到就跳到 6 号；Column 0 1 2 从游标当前那一行里取第 1 列（name）放进 2 号寄存器；ResultRow 把它交给调用者，这时 <code>sqlite3_step()</code> 返回 SQLITE_ROW；下次再调用 step，从 6 号 Halt 继续，程序结束。

这是一台**寄存器机**：操作数直接写明从几号寄存器取、放进几号寄存器。V8 的 Ignition 让大多数指令隐式读写一个累加器（[[how-v8-runs-javascript#ch5|Ignition 的累加器字节码]]），指令更短；SQLite 的指令要同时说清游标、列号、目标寄存器和跳转目标，显式写出来更直接。

先编译的好处是编译只做一次：语句对象可以绑定不同参数反复执行。更重要的是**所有聪明的决定都在编译时做完**：用哪个索引、按什么顺序连接、要不要临时排序，全部固化成跳转和游标操作。运行时的虚拟机只是一个很笨的大 switch（vdbe.c 的 <code>sqlite3VdbeExec()</code>），笨意味着快、可测。

::: lab ch5-model
model.title: 字节码单步执行器：本机 EXPLAIN 打印的真实程序，跑在第 4 章那棵树上
model.how: 选一条语句，按"单步"逐条执行或按"跑完"，看高亮的指令、寄存器、输出、步数和读了几个页。四段程序都是本机 sqlite3 对 40 行的表 t 打印的原文（"按索引"那段在建了索引 t_qty 之后打印）。
ctl.prog: 语句
ctl.p.point: 按 rowid
ctl.p.scan: 全表扫描
ctl.p.index: 按索引
ctl.p.insert: 插入
ctl.step: 单步
ctl.run: 跑完
ctl.reset: 重来
list.aria: 字节码清单，当前指令高亮
read.steps: 已执行
read.pages: 读了几个页
read.rows: 输出行数
read.regs: 寄存器
read.out: 输出
say.idle: 程序还没开始。先按一次"单步"，看第一条 Init 跳到哪里。
say.run: 第 {pc} 条：<em>{op}</em>。{note}
say.done: 跑完了：{steps} 步指令，读了 <em>{pages}</em> 个页，输出 {rows} 行。
note.Init: 先跳到程序末尾去开事务。
note.Transaction: 开事务，并核对 schema cookie。
note.Goto: 跳回程序主体。
note.OpenRead: 在根页上打开一个只读游标。
note.OpenWrite: 在根页上打开一个可写游标。
note.Integer: 把一个常数放进寄存器。
note.String8: 把一个字符串常数放进寄存器。
note.SoftNull: 给 id 列放一个 NULL（INTEGER PRIMARY KEY 不进记录）。
note.SeekRowid: 从根往下按 rowid 查找，每层读一页。
note.Column: 从当前行取一列，记录头告诉它从第几字节读。
note.ResultRow: 交出一行，sqlite3_step() 在这里返回 SQLITE_ROW。
note.Halt: 程序结束。
note.Rewind: 把游标移到最左边的叶子的第一行。
note.Next: 移到下一行；叶子读完了就沿树移到下一个叶子。
note.Le: 比较：不满足 WHERE 就跳过输出。
note.SeekGE: 在索引树上找第一个 ≥ 键的条目。
note.IdxGT: 索引条目已经超过键，结束循环。
note.DeferredSeek: 记下索引条目里的 rowid，等真要取列时再去表树上找。
note.NewRowid: 取最大 rowid 加一作为新行的 rowid。
note.MakeRecord: 把三个寄存器编码成一条记录（第 3 章的格式）。
note.Insert: 把记录插进表的 B 树（必要时触发第 4 章的分裂）。
:::

在单步执行器里比较四段程序。**按 rowid** 只要 {=v.pointSteps} 步、读 {=v.pointPages} 页（根和一个叶子）。**全表扫描** <code>SELECT name, qty FROM t WHERE qty &gt; 200</code> 没有索引可用，Rewind 到第一行，循环 Column、Le、Next，40 行全部过一遍，跑了 {=v.scanSteps} 步，输出 {=v.scanRows} 行；页只读了 {=v.scanPages} 个，因为 40 行只有两个叶子，但指令数随行数线性增长。**按索引**的程序多开了一个游标（OpenRead 1 5，第 5 页是索引 t_qty 的根），SeekGE 在索引上找到 qty = 70 的第一个条目，DeferredSeek 记下它的 rowid，等 Column 真要取 name 时才去表树上查：一共 {=v.idxSteps} 步、{=v.idxPages} 页。**插入**那段程序用 MakeRecord 把 NULL、<code>'kiwi'</code>、5 编码成 <code>{=v.insRec}</code>，和第 3 章手算的格式一模一样，然后 Insert 把它交给 B 树。

**规划器在哪里做决定？**就在生成这段程序的时候。对同一条 <code>SELECT name, qty FROM t WHERE qty &gt; 200</code>，建索引之前，规划器只有一个选择：全表扫描；建了 t_qty 之后，本机打印的计划立刻变了：

::: html ch5-plans keys=ch5.p
code.aria: 同一组查询在建索引前后、ANALYZE 前后的 EXPLAIN QUERY PLAN 输出
code: "-- 没有索引\nEXPLAIN QUERY PLAN SELECT name, qty FROM t WHERE qty > 200;\n`--SCAN t\n\n-- CREATE INDEX t_qty ON t(qty) 之后\nEXPLAIN QUERY PLAN SELECT name, qty FROM t WHERE qty > 200;\n`--SEARCH t USING INDEX t_qty (qty>?)\nEXPLAIN QUERY PLAN SELECT name FROM t WHERE name = 'item-3';\n`--SCAN t\n\n-- ANALYZE 之后，sqlite_stat1 里多了一行\nSELECT * FROM sqlite_stat1;\nt|t_qty|40 1"
:::

规划器的核心在 where.c。它为每张表、每个可用索引估一个代价（要读的行数和页数），再从所有连接顺序里找代价最小的。表一多，顺序组合是阶乘级的；3.8.0（2013 年）起的"下一代查询规划器"（NGQP）把它当成图上的最短路径，每一步只保留最好的几条候选往下扩展。没有统计信息时，它只能按固定的经验比例猜一个条件能筛掉多少行；运行 ANALYZE 后，sqlite_stat1 记下每个索引平均每个键值对应几行（上面的 <code>40 1</code>：40 个条目，每个 qty 值平均 1 行），估得就更准。官方建议应用定期运行 <code>PRAGMA optimize</code>。具体的代价公式和默认比例在不同版本间调过，这里不复述。

思路和 PostgreSQL 的规划器是同一件事（[[how-postgresql-runs-a-query#ch1|PostgreSQL 的查询流水线]]），只是统计更少、规划器更轻。

字节码执行器只实现了这四段程序用到的二十来个操作码，完整的指令表（opcode.html）有上百个。"读了几个页"按游标移动时经过的不同页计数，不区分页缓存命中与否；真实执行时上层的页几乎总在缓存里。 {.take}

## 回滚日志：先把旧页存好，再动数据库 {#ch6}

::: strings
toc: 回滚日志与原子提交
:::

传统模式下，SQLite 改数据库之前先把要改的页原样存进旁边的 -journal 文件并强制落盘；断电后这个文件还在，就把旧页抄回去。它被删掉的那一刻就是提交。 {.law}

现在回到开篇的问题。<code>INSERT INTO t VALUES (...)</code> 最终要改两个页：表的叶子页，和第 1 页（文件头里的修改计数要加一）。如果程序在写完第一个页、还没写第二个页时断电，文件里就是一半新一半旧：叶子里有了新行，文件头却说什么也没发生，或者更糟，一个页本身只写了一半（"撕裂的页"）。数据库必须保证要么全有、要么全无，这就是**原子提交**。

SQLite 的经典做法（atomiccommit.html 一步步画过，代码在 pager.c）是**回滚日志**（rollback journal）：

::: diagram dg-journal keys=dg.journal
cap: 图 6　回滚日志模式（journal_mode=DELETE，synchronous=FULL）下一次提交的磁盘动作顺序。灰色是只进了操作系统缓存的写，金色是 fsync；"删除日志"那一刻就是提交点。示意，不按比例。
aria: 示意图：时间从上到下，先写日志里的原始页、fsync 日志、写日志头里的页数、再 fsync 日志，然后写数据库的页、fsync 数据库，最后删除日志文件即为提交
s1: 写原始页进日志
s2: fsync 日志
s3: 写日志头页数
s4: fsync 日志
s5: 写数据库页
s6: fsync 数据库
s7: 删除日志 = 提交
fj: shop.db-journal
fd: shop.db
:::

1. 拿到写锁之后（第 8 章），把每个**将要修改的页的原始内容**连同页号写进 <code>shop.db-journal</code>。日志文件以 8 个字节的魔数 <code>d9 d5 05 f9 20 a1 63 d7</code> 开头，头里记着这次事务原来的数据库大小、一个随机数（用来给每页算校验和）和"日志里有几页"。 {#s1}
2. **fsync 日志。**在 <code>synchronous=FULL</code>（本机默认）下，pager.c 的做法是先把日志内容刷盘，**再**把"日志里有几页"这个数写进日志头、再刷一次盘。为什么分两次？按源码注释的说法：只有确认原始页都已经真的落盘了，才能让日志头宣称"我是一份有效的日志"，否则断电后恢复程序可能会拿一份残缺的日志去"恢复"数据库，那比不恢复还糟。 {#s2}
3. 把新内容写进数据库文件。 {#s3}
4. **fsync 数据库文件。** {#s4}
5. **删除日志文件。**这一步就是提交点。 {#s5}

断电之后，下一个打开数据库的人先看有没有一个"热日志"（hot journal）：日志文件存在、头里的页数不为零、而且没有别的进程正持有写锁。如果有，说明上次有人改到一半，它就把日志里的原始页一页页抄回数据库，fsync，再删掉日志，数据库回到事务开始之前的样子。如果日志不存在，说明要么事务根本没开始改数据库，要么已经提交完了，数据库文件就是对的。

::: lab ch6-model
model.title: 任意时刻断电：枚举每一种可能落了盘的组合
model.how: 选日志方式，拖动"断电时刻"。之前所有没被 fsync 的写都可能落盘也可能没有：模型枚举所有组合，各跑一遍恢复，数一数结果是旧版本、新版本还是新旧混杂的"撕裂"。再勾上"硬盘谎报 fsync"。
ctl.mode: 日志方式
ctl.m.journal: 回滚日志
ctl.m.wal: WAL
ctl.sync: synchronous
ctl.s.full: FULL
ctl.s.normal: NORMAL
ctl.cut: 断电时刻
ctl.lies: 硬盘谎报 fsync
cv.aria: 上方是这次提交的每一步，断电时刻用红线标出；下方按旧版本、新版本、撕裂三类画出所有可能结果的数量
cv.old: 旧版本
cv.new: 新版本
cv.torn: 撕裂
cv.cut: 断电
cv.ack: 已报告提交成功
cv.ckpt: 检查点
step.jw: 写原始页进日志
step.js1: fsync 日志
step.jh: 写日志头页数
step.js2: fsync 日志
step.dA: 写数据库页 A
step.dB: 写数据库页 B
step.ds: fsync 数据库
step.jdel: 删除日志
step.fA: 追加帧 A
step.fB: 追加帧 B（提交帧）
step.ws: fsync WAL
step.cA: 检查点写回 A
step.cB: 检查点写回 B
step.cs: fsync 数据库
step.wr: 重置 WAL
read.cases: 可能的磁盘状态
read.old: 恢复成旧版本
read.new: 恢复成新版本
read.torn: 撕裂
say.before: 在第 {k} 步之前断电：{cases} 种可能恢复后<em>全部</em>是完整的旧版本或新版本；应用还没收到"提交成功"，回到旧版本是允许的。
say.after: 应用已经收到"提交成功"。{cases} 种可能里，{new} 种恢复成新版本，<em>{lost}</em> 种回到了旧版本：原子性保住了，但这笔提交在断电后可能丢失。
say.torn: {cases} 种可能的磁盘状态里有 <em>{torn}</em> 种恢复出新旧混杂的数据：一个页是新的、另一个是旧的。这就是数据库损坏。
say.safe: 断电发生在这一步之后，{cases} 种可能全部恢复成新版本。
:::

把"断电时刻"从左拖到右。在回滚日志模式下，不管停在哪两步之间，所有可能的磁盘状态恢复出来都只有两种结果：完整的旧版本或完整的新版本，**撕裂的数量始终是 {=j.tornHonest}**。危险的时刻是"写数据库页 A"和"写数据库页 B"之间：数据库页 A 可能已经落盘、B 还没有，但日志是完整且已刷盘的，恢复时 A 被抄回旧值。

拖到最后一格会看到一个细节：删除文件是一次目录修改，断电时它也可能还没落盘；日志"复活"的话，一笔已经报告成功的事务会被回滚：数据没坏，但提交丢了。这是模型的保守假设，是否发生取决于文件系统；<code>synchronous=EXTRA</code> 会在删除日志后再同步一次目录。

现在勾上"硬盘谎报 fsync"。一些消费级硬盘和虚拟化层会在数据只进了自己的缓存时就报告"写好了"，于是所有写都可能以任意顺序、任意组合落盘。再拖一遍：从"写数据库页 A"之后开始出现撕裂（最多的一格有 {=j.tornLies} 种）：日志还没真落盘，数据库页却先落了，恢复程序找不到日志。howtocorrupt.html 把这一条列在"怎么弄坏 SQLite 数据库"的清单里：**所有保证都建立在 fsync 说真话之上**，软件弥补不了。

真实事务可能改几千页，论证相同：提交点之前，每个改过的页都有一份已落盘的原件。模型把页当作原子写入单位，没有模拟一个页只写了一半；SQLite 的日志里每页带一个校验和，用来识别没写完的日志记录。PostgreSQL 写的是"新内容"的日志（redo），并用全页写防撕裂（[[how-postgresql-runs-a-query#ch9|全页写]]）；SQLite 的回滚日志写"旧内容"（undo）。两者都是"先写日志再动数据"这一思想的实例，通用讲法在讲事务的那一篇。 {.take}

## WAL：只往后追加，读者看快照 {#ch7}

::: strings
toc: WAL 与检查点
:::

WAL 模式反过来：数据库文件不动，新页追加到 -wal 文件末尾，一个校验和正确的提交帧就是提交；读者读自己开始时那一帧为止的快照，读写互不阻塞；代价是新页迟早要用检查点抄回去，而一个不结束的读事务会让 WAL 一直变长。 {.law}

回滚日志模式下，写者提交时必须独占整个文件，读者都得停下（第 8 章）。2010 年的 3.7.0 版引入了**预写式日志模式**（write-ahead log，WAL），一句 <code>PRAGMA journal_mode=WAL;</code> 打开，数据库旁边从此多出 <code>shop.db-wal</code> 和 <code>shop.db-shm</code> 两个文件。

::: diagram dg-wal keys=dg.wal
cap: 图 7　WAL 文件的结构（按 wal.html）：32 字节的文件头，后面是一个接一个的帧，每帧 24 字节帧头 + 一整页。提交帧的"提交后页数"字段不为零。-shm 文件里的 wal-index 记着每一页最新的版本在第几帧，以及每个读者的"读到第几帧为止"。示意，不按比例。
aria: 示意图：WAL 文件头后面依次是帧 1 到帧 5，其中帧 3 和帧 5 是提交帧；下方的 wal-index 标出两个读者各自的读取上限，检查点只能抄到较早的那个上限
hdr: 文件头 32 B
fh: 帧头 24 B
pg: 一页
c: 提交帧
r1: 读者 1：读到帧 3
r2: 读者 2：读到帧 5
ck: 检查点只能抄到这里
idx: -shm：wal-index（页号 → 最新帧）
:::

**WAL 文件**以 32 字节的头开始：魔数 <code>0x377f0682</code> 或 <code>0x377f0683</code>（最低位说明校验和按大端还是小端算）、版本 3007000、页大小、检查点序号、两个随机的"盐"（salt）和头部校验和。后面是**帧**：24 字节帧头（页号、提交帧才填的"提交后数据库页数"、两个盐的副本、两个 32 位校验和）加一整页。4096 字节的页对应 {=w.frame4096} 字节的帧。写一个事务，就是把改过的页依次追加成帧，最后一帧填上页数，然后（<code>synchronous=FULL</code> 下）fsync 一次 WAL。只此一次，而且是顺序写。

**提交点**由恢复过程定义。打开数据库时如果 WAL 存在，SQLite 从头读它：每帧的盐必须和文件头一致，校验和必须对得上。校验和是**累积**的，从文件头一路算下来（每次取两个 32 位字 x、y：s0 += x + s1，s1 += y + s0），所以中间只要有一帧没写全或乱了序，它之后的所有帧都校验不过。有效内容截止到最后一个校验通过的提交帧；没写完的事务整体忽略。本机两条 INSERT 生成的真实 WAL 按这个算法逐帧验证，校验和都对得上；它的魔数是 0x377f0682，即按小端读字。

回到第 6 章的断电实验室，切到 **WAL**：fsync WAL 之前断电，旧或新都可能（应用还没收到成功）；之后全是新版本，检查点抄写途中断电也一样，因为帧还在 WAL 里。把 synchronous 切到 **NORMAL**（很多应用在 WAL 下的选择：提交时不 fsync，只在检查点前同步 WAL）：提交后断电可能丢掉最近的事务，但**撕裂数仍是零**，"一致但不一定持久"，正是 wal.html 的说法。勾上"硬盘谎报 fsync"，WAL 一样救不了：已提交的数据可能丢失，检查点一抄页还可能撕裂。

**读者怎么做到不等写者？**每个读事务开始时，在 -shm 文件的 wal-index 里记下自己"只看到第几帧为止"（读标记）。读一个页时，先在 wal-index 的哈希表里查它在 WAL 里有没有不晚于读标记的版本，有就读那一帧，没有就读数据库文件。写者只往末尾追加，不碰读者需要的东西。这就是快照，粒度是整个数据库、单位是帧号；PostgreSQL 用每行的版本号做类似的事（[[how-postgresql-runs-a-query#ch4|MVCC 快照]]）。-shm 靠内存映射在进程间共享（同样的页共享机制见[[how-virtual-memory-works#ch9|fork 与写时复制]]），所以 WAL 不能用在网络文件系统上：不同机器之间共享不了这块内存。

**检查点**把 WAL 里的新页抄回数据库文件。默认每次提交后，如果 WAL 达到 {=w.auto} 页，就自动跑一次被动（PASSIVE）检查点。抄完并 fsync 数据库后，下一个写者可以把 WAL "倒带"到开头（换一对新盐，旧帧全部失效）。文件本身不缩小，默认设置下通常停在约 {=w.autoMiB} MiB。

但检查点有一条铁律：**某个读者还可能从数据库文件读一个页的旧版本时，不能把新版本抄回去**。所以它最多抄到最老读者的读标记为止，WAL 也只有在全部抄完、没有读者在用时才能倒带。只要有一个读事务长时间不结束（后台任务开了事务忘了关、游标遍历大表十分钟），WAL 就只能一直往后长。

::: lab ch7-model
model.title: 一个不结束的读者：写者照常提交，WAL 会怎样
model.how: 写者每个时间单位提交 20 页。拖动长读事务持续多久，切换 WAL 和回滚日志：WAL 下看金线（WAL 里的帧）和绿线（已抄回的帧），回滚日志下看多少次提交拿不到锁。
ctl.mode: 日志方式
ctl.m.wal: WAL
ctl.m.journal: 回滚日志
ctl.long: 长读事务
ctl.len: 读事务持续
cv.aria: 横轴是时间；WAL 模式下画出 WAL 里的帧数和已抄回的帧数，阴影是读事务持续的区间；回滚日志模式下画出成功提交和 SQLITE_BUSY 的累计数
cv.t: 时间
cv.mx: WAL 中的帧
cv.bf: 已抄回
cv.rd: 读事务
cv.ok: 成功提交
cv.busy: SQLITE_BUSY
read.commits: 成功提交
read.busy: SQLITE_BUSY
read.max: WAL 最多帧数
read.size: WAL 文件大小
say.walIdle: 没有长读者：每过 1000 页做一次检查点、WAL 倒带，文件稳定在 <em>{size}</em>。
say.walPinned: 读事务开着时，检查点只能抄到它的读标记，WAL 无法倒带，长到 <em>{frames}</em> 帧、{size}。
say.jrnIdle: 回滚日志模式下没有长读者，写者每次都拿到独占锁，{commits} 次提交全部成功。
say.jrnBusy: 读者持有共享锁时，写者拿不到提交所需的独占锁：<em>{busy}</em> 次提交等到超时，返回 SQLITE_BUSY。
:::

默认设置下，持续 140 个时间单位的读事务让 WAL 长到 {=w.pinFrames} 帧、约 {=w.pinMB} MB，是正常情况的三倍多；读者一结束，下一次检查点就全部抄完。这叫**检查点饥饿**（checkpoint starvation），wal.html 专门写了一节。对策：别让读事务开着不关；空闲时手动跑 <code>PRAGMA wal_checkpoint(TRUNCATE)</code>；或设 <code>journal_size_limit</code> 截短倒带后的 WAL。

切到回滚日志，同一个读者的效果完全不同：写者在读者存在期间根本提交不了，{=l.ticks} 次提交里有 {=l.busy} 次拿到 SQLITE_BUSY。一个读者不放手时，一种模式让文件长胖，另一种让写者罢工。

模型把时间离散成整数步、每次提交页数固定，并假设检查点总在提交后立即跑完能抄的所有帧；真实的检查点还有 FULL、RESTART、TRUNCATE 几种更激进的模式。一次很大的事务也会让 WAL 跟着变大。 {.take}

## 五把锁与唯一的写者 {#ch8}

::: strings
toc: 文件锁与单写者
:::

回滚日志模式下，每个连接持有五级锁中的一级；共享锁可以有任意多个，保留锁最多一个，也就是最多一个写者。WAL 模式下读者不再参与这套竞争，但写者仍然只有一个。 {.law}

没有服务器排队，协调全靠操作系统的文件锁（Unix 上是 fcntl() 字节范围锁，见 os_unix.c）。lockingv3.html 定义了五种状态：

::: diagram dg-locks keys=dg.locks
cap: 图 8　回滚日志模式下一个连接的锁状态。读者停在共享（SHARED）；想写的人先升到保留（RESERVED），这时其他人还能继续读；真正写数据库文件前要经过待定（PENDING，挡住新读者）升到独占（EXCLUSIVE）。示意，不按比例。
aria: 示意图：五个锁状态从上到下排列，UNLOCKED、SHARED、RESERVED、PENDING、EXCLUSIVE，箭头表示升级路径，旁边注明每一级允许别人做什么
u: UNLOCKED
s: SHARED
r: RESERVED
p: PENDING
e: EXCLUSIVE
us: 不读不写
ss: 可读，多个并存
rs: 打算写，只此一个
ps: 等读者走光
es: 写数据库文件
n1: 别人还能读
n2: 新读者进不来
:::

- **UNLOCKED**：没有打开事务。 {#k1}
- **SHARED**：正在读。任意多个连接可以同时持有。 {#k2}
- **RESERVED**：打算写。持有它的连接可以开始在自己的页缓存里修改页、写回滚日志，但还没碰数据库文件；别的连接照样可以拿共享锁读。同一时刻只能有一个 RESERVED，这就是"只有一个写者"的来源。 {#k3}
- **PENDING**：要提交了，等现有的读者读完。它不允许任何新的共享锁，防止写者被源源不断的新读者饿死。 {#k4}
- **EXCLUSIVE**：独占，可以写数据库文件。 {#k5}

这些锁落在文件里固定的几个字节上：偏移 1 GiB（<code>0x40000000</code>）开始的"锁字节页"从不存数据，只做 fcntl() 锁的对象。几 KB 的数据库锁的也是 1 GiB 处的字节，字节范围锁不要求文件真有那么长。

回看第 7 章实验室的回滚日志模式：长读者一直持有 SHARED，写者能拿到 RESERVED、改自己缓存里的页，但提交要升到 EXCLUSIVE，必须等读者放手。等多久由 <code>busy_timeout</code> 决定，默认 0，即立刻返回 SQLITE_BUSY；设了超时就边睡边重试，超时了还是 SQLITE_BUSY。那 {=l.busy} 次失败就是这么来的。

经典的死锁形状：两个连接都用默认的 <code>BEGIN</code>（DEFERRED）开事务、都先读（各持 SHARED）、再都想写。第一个升到 RESERVED，要提交得等第二个放掉 SHARED；第二个想升 RESERVED，得等第一个。SQLite 发现这种情况会让第二个**立即**返回 SQLITE_BUSY，不等超时。所以明知要写的事务应该一开始就用 <code>BEGIN IMMEDIATE</code>，开事务时直接拿 RESERVED，拿不到就在读任何东西之前重试。

WAL 模式换了一套锁（在 -shm 的 wal-index 上，用于读标记、写者和检查点），读者不再持有会挡住写者的锁，写者也不会挡住读者。但**写者依然只有一个**：WAL 只有一个末尾，两个写者不能同时往末尾追加。一句话概括 SQLite 的并发模型：**多读，单写**。

这听起来保守，但手机应用、桌面程序、单台服务器上的网站，写入通常是一条接一条的小事务，单写者够用（能跑多快取决于 fsync 速度和 synchronous 设置）。真正撞墙的是很多进程同时做很长的写事务，或者把数据库放在文件锁不可靠的网络文件系统上。

图 8 只画了状态和兼容关系，没有模拟 POSIX 锁的一个著名陷阱：同一个进程里任意一个文件描述符被 close()，这个进程在这个文件上的**所有** fcntl() 锁都会被释放。SQLite 在内部为每个文件只维护一份锁信息来绕开它，但如果应用自己另外 open()/close() 了数据库文件，锁就可能悄悄失效（第 9 章）。 {.take}

## 它凭什么敢说可靠：账本 {#ch9}

::: strings
toc: 可靠性账本
:::

SQLite 的可靠性来自三样东西：一套比库本身大几百倍的测试、一套能模拟断电和内存耗尽的故障注入、以及一份坦率的"怎么弄坏它"清单；保证是有条件的，条件就写在那份清单上。 {.law}

sqlite.org 的 testing.html 描述了它的测试体系。有几件事值得单独拿出来：

- **测试代码比库大几百倍**（具体倍数随版本更新，这里只说数量级）。几套独立的框架：开源的 TCL 测试、闭源的 TH3（能在嵌入式设备上跑）、和 PostgreSQL、MySQL 等对比结果的 SQL 逻辑测试，以及项目自己的模糊测试器 dbsqlfuzz。 {#t1}
- **100% 的分支覆盖和 MC/DC 覆盖。**MC/DC（修正条件/判定覆盖）是航空软件标准 DO-178B/C 对最高安全等级的要求：每个判定里的每个条件都要被证明能独立影响结果。SQLite 宣称 TH3 在发布构建上达到 100%。 {#t2}
- **故障注入。**让第 N 次 malloc() 失败、第 N 次 I/O 出错；用模拟断电的 VFS 在任意一次写之后"拔电源"，并打乱没 fsync 的写的落盘顺序，检查数据库是否只可能是事务前或事务后的状态。这就是第 6 章的断电实验室，规模大得多。 {#t3}
- **模糊测试。**持续用变异的 SQL 和数据库文件喂它（包括 OSS-Fuzz 和项目自己的 dbsqlfuzz）。 {#t4}

把这一切和第 6 到 8 章放在一起，可以列一份账：

### 站得住的 {#h.held .sub3}

- <span class="tag h">站得住</span> **原子提交**：在 fsync 说真话、文件锁正常工作的前提下，事务要么全有、要么全无。断电实验室在回滚日志和 WAL（FULL 或 NORMAL）下枚举的所有组合里撕裂数都是零，这与 atomiccommit.html 的论证和测试套件的崩溃模拟一致。 {#h1}
- <span class="tag h">站得住</span> **文件格式稳定**：自 2004 年的 3.0.0 起向后兼容。本文用 2026 年的二进制写出的字节，和 fileformat2 文档描述的布局逐字节一致。 {#h2}

### 有条件的 {#h.cond .sub3}

- <span class="tag m">有条件</span> **持久性**：取决于 <code>synchronous</code>。WAL 加 NORMAL 是一致但可能丢最近的提交；回滚日志模式下删日志这一步是否持久，取决于文件系统。 {#c1}
- <span class="tag m">有条件</span> **并发**：多读单写；读事务开着不关，WAL 模式下文件变大，回滚日志模式下写者拿不到锁。 {#c2}
- <span class="tag m">有条件</span> **"测试覆盖 100%"**：这是对 SQLite 自己代码的覆盖，不覆盖你的文件系统、你的硬盘、你的应用怎么用它。 {#c3}

### 会坏的 {#h.broken .sub3}

howtocorrupt.html 是一份少见的坦白书，列出真实世界里 SQLite 数据库被弄坏的方式。几乎每一条都在本文的某一章里有对应：

- <span class="tag l">会坏</span> **硬盘或虚拟化层谎报 fsync**（第 6 章的开关）：所有保证都消失。 {#b1}
- <span class="tag l">会坏</span> **文件锁失效**：数据库放在锁不可靠的网络文件系统上；或者应用自己 open() 又 close() 了数据库文件，POSIX 规则把这个进程的锁全部释放（第 8 章）。两个写者同时以为自己独占，文件就会坏。 {#b2}
- <span class="tag l">会坏</span> **热日志被拆散**：断电后有人只拷走了 .db 文件、没拷 -journal；或者把日志删了、改了名。恢复程序找不到原始页，半截事务就永远留在文件里（第 6 章）。同理，WAL 模式下只备份 .db 而不带 -wal，会丢掉还没检查点的提交。 {#b3}
- <span class="tag l">会坏</span> **在事务进行中用普通的文件拷贝做备份**：拷下来的可能是半新半旧的页。应该用 <code>VACUUM INTO</code> 或在线备份 API。 {#b4}
- <span class="tag l">会坏</span> **别的代码往这个文件里乱写**：比如某段代码关掉一个文件描述符后还在往那个号码写，而这个号码已经被重新分配给了数据库文件。 {#b5}

"站得住"的部分在明确前提下由论证、测试和本页模型共同支持；"会坏"的部分没有一条是 SQLite 自己的代码错误，都是前提被打破。一个只靠文件和文件锁工作的库，能保证的边界本来就在那里。 {.take}

## 前沿在哪（2026 年 12 月） {#ch10}

::: strings
toc: 前沿在哪
:::

SQLite 的格式和核心几乎不动，变化发生在周围：在浏览器里跑、当服务器端主库、放宽单写者、把一个文件复制到多台机器。 {.law}

### 已确立 {#h.est .sub3}

- <span class="tag h">已确立</span> **浏览器里的 SQLite**：sqlite.org 从 3.40.0（2022 年 11 月）起发布官方的 WebAssembly 构建，配一个基于浏览器"源私有文件系统"（OPFS）的 VFS，网页可以在本地持久地保存一个真正的 SQLite 数据库。这正是第 1 章说的"换一个 VFS"。 {#e1}
- <span class="tag h">已确立</span> **JSONB**：3.45.0（2024 年 1 月）加入了 JSON 的二进制存储格式，在记录里仍然是一个 BLOB，用第 3 章的 serial type 规则存放。 {#e2}
- <span class="tag h">已确立</span> **STRICT 表**：3.37.0（2021 年）起可选的严格类型检查，回应了多年来对动态类型的批评（第 3 章）。 {#e3}

### 已演示 {#h.demo .sub3}

- <span class="tag m">已演示</span> **放宽单写者**：SQLite 官方仓库里长期有两条没合入主干的分支：begin-concurrent 让多个写事务乐观并发、提交时按页检查冲突；wal2 用两个 WAL 文件轮流写，让检查点不被长读者无限期卡住（第 7 章的问题）。截至本文写作时都不是正式版功能。另有实验性的 HC-tree 后端，目标也是更高的写并发。 {#d1}
- <span class="tag m">已演示</span> **复制与流式备份**：Litestream（2021 年起）在后台持续把 WAL 的新帧传到对象存储，用于灾难恢复；LiteFS（Fly.io，2022 年）用 FUSE 文件系统拦截写入，把事务复制给多个只读副本。它们都利用了第 7 章的事实：WAL 里的帧就是一份按顺序的变更记录。 {#d2}
- <span class="tag m">已演示</span> **作为云服务的存储引擎**：Cloudflare 的 D1 和 Durable Objects 的存储、以及若干"边缘数据库"产品把 SQLite 放在服务器端，每个租户或每个对象一个数据库文件。Ruby on Rails 8（2024 年）把 SQLite 作为生产环境的一等选择。 {#d3}

### 某方声称 {#h.claim .sub3}

- <span class="tag l">某方声称</span> **重写**：Turso 公司先在 2022 年分叉出 libSQL，后来又开始用 Rust 从头重写一个与 SQLite 文件格式兼容的引擎（最初叫 Limbo，后改名 Turso），宣称支持并发写入和异步 I/O。截至本文写作时，这些都是厂商的说法，兼容性和可靠性还没有经过像 SQLite 测试套件那样规模的公开验证。 {#c1f}
- <span class="tag l">某方声称</span> **"SQLite 够用于大多数网站"**：这是近几年很流行的说法，背后的事实是 WAL 模式下单写者的吞吐对很多中小网站足够；它能不能"够"，取决于写事务的长度和数量（第 8 章），不是一个普遍结论。 {#c2f}

本章日期和版本号凭记忆写出，没有逐条重新核对发布说明；准确日期请查 sqlite.org 的 changes.html 和各项目发布页。 {.take}

## 出问题时先问三件事 {#ch11}

::: strings
toc: 先问三件事
:::

遇到 <code>database is locked</code>、文件莫名变大或断电后数据不对，先问三个问题。 {.law}

{.qs}
- **它现在是什么日志模式、什么同步级别？** <code>PRAGMA journal_mode;</code> 和 <code>PRAGMA synchronous;</code> 决定了断电后你能指望什么（第 6、7 章）：回滚日志加 FULL 或 WAL 加 FULL 是"提交了就在"，WAL 加 NORMAL 是"不会坏但可能丢最后几笔"。备份时，带上 -wal，或者用 <code>VACUUM INTO</code> / 备份 API，不要直接拷一个正在被写的文件（第 9 章）。 {#q1}
- **有没有一个读事务或写事务开着没关？** SQLITE_BUSY 和 WAL 文件一直长大，十有八九是同一个原因：某处开了事务没提交、游标没 <code>reset</code>（第 7、8 章）。明知要写的事务用 <code>BEGIN IMMEDIATE</code>，给连接设一个 <code>busy_timeout</code>，让后台任务分批提交。 {#q2}
- **文件放在哪里、还有谁在碰它？** 网络文件系统、同步盘、容器之间共享的卷，文件锁和 fsync 都可能不可靠（第 8、9 章）。只让 SQLite 自己打开这个文件；需要多台机器访问时，那已经是一个服务器数据库的问题，或者 Litestream 一类复制工具的问题（第 10 章）。 {#q3}

一句话：SQLite 把一个数据库装进一个文件，靠的是**大小相同的页、页里紧凑的 cell 和 varint、按 rowid 排序的 B+ 树、在编译时就做完决定的字节码、"先存旧页或先追加新页再动数据库"的日志、以及同一时刻只允许一个写者的文件锁**；几乎每一次线上事故，都能在这张图里找到出事的那一层。 {#sum .sum}

延伸阅读：[[how-postgresql-runs-a-query]]（服务器数据库怎么做同样的事：多版本并发、redo 日志、全页写），[[how-the-os-talks-to-hardware]]（<code>fsync</code> 和页缓存到底在哪一层），[[what-a-drive-is-made-of]]（为什么硬盘会"谎报"写完），[[hashing]]（wal-index 里按页号查帧用的就是哈希表），[[how-redis-answers-in-microseconds#ch7|Redis 的持久化]]（另一种只追加的日志：AOF）。 {#links}

::: footer
**来源。**sqlite.org 的 fileformat2.html、atomiccommit.html、wal.html、lockingv3.html、howtocorrupt.html、testing.html、arch.html、opcode.html、queryplanner-ng.html。代码只引到文件和函数（btree.c 的 <code>balance_deeper</code> / <code>balance_quick</code> / <code>balance_nonroot</code>、pager.c、wal.c、vdbe.c、where.c、os_unix.c），没有在某个发布标签上逐行核对。字节、EXPLAIN 输出和默认值取自本机 macOS 自带的 sqlite3 3.54.0（2026-04-09 构建，每页保留 12 字节）。未核对项见 <code>BRIEF.md</code>。

**模型与交叉验证。**五个模型由 <code>models.js</code> 重写；<code>tools/crosscheck.cjs</code> 调用本机 sqlite3，逐字节比对 0 到 120 行（含溢出页）的整个文件、20 万行表的叶子页数和树高、四段 EXPLAIN 清单与查询结果，并验证一个真实 WAL 文件的校验和。本文由 Claude（AI）撰写。
:::
