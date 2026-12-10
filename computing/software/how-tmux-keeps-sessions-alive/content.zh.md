---
lang: zh
title: tmux 为什么断了线还在：服务器、会话、窗口和窗格是怎么搭起来的 · 一篇可以动手的长文
desc: SSH 一断，shell 和它跑着的程序为什么会一起死？tmux 凭什么让它们活下来？从伪终端、行规程、会话和 SIGHUP 讲起，再拆 tmux 3.8a 的源码：脱离终端的服务器、交出终端的客户端、会话—窗口—窗格的对象树、把字节流演成格子表的解析器、按客户端尺寸的重画、对付慢客户端的事件循环。六个可以动手的模型，最后是它管不到的地方、前沿和使用建议。
---

::: strings
nav.back: ← 知识图谱
nav.lang: 语言
toc.label: 目录
toc.title: 目录
u.bytes: {v} 字节
u.kbs: {v} kB/s
u.ms: {v} 毫秒
u.s: {v} 秒
u.cols: {v} 列
u.n: {v} 个
u.times: {v} 次
u.step: 第 {v} 步
u.stepOf: {v} / {n}
na: —
g.est: 已确立
g.demo: 已演示
g.claim: 某方声称
:::

# tmux 为什么断了线还在 {#hero}

::: strings
kicker: 计算机 · 软件原理 · 一篇可以动手的长文
:::

SSH 一断，你跑了两个小时的程序就跟着没了；<br>开在 tmux 里，第二天连回去它还在跑。中间差的是什么？ {.sub}

很多人第一次用 tmux，是在丢过一次长任务之后：训练脚本、数据库迁移、很慢的编译，开在 SSH 里，地铁进了隧道、笔记本合上盖子，回来一看，程序停在一半。有人告诉你“开个 tmux 再跑”，从此就没再丢过。可 tmux 并没有让网络变稳，它改的是别的。先把三个问题的答案放在前面。**它怎么运行：**你敲的 <code>tmux</code> 只是一个短命的客户端，真正干活的是一个留在后台的服务器进程，两者隔着一个 Unix 套接字说话；服务器给每个窗格开一台伪终端，自己握着主端，把程序的输出演成内存里的一张格子表。**为什么有服务器、会话、窗口、窗格这套结构：**它们是服务器内存里一层套一层的对象：会话里挂着窗口，窗口切成窗格，每个窗格是一台伪终端加一个 shell；客户端只是指向某个会话的一个指针，连上和分离只动这个指针。**为什么断了线还在：**服务器一启动就脱离了所有终端，SSH 断开时的挂断信号只到得了你的登录 shell 和 tmux 客户端，到不了服务器；窗格那台终端的主端一直在服务器手里，没人关它，里面的程序就照常跑。连回去时，服务器照着格子表把屏幕重画一遍。后面各章把这三句话拆开：第 1 到 3 章讲断线那一刻和终端的底层（伪终端、行规程、会话、挂断信号），第 4 到 6 章正面回答这三个问题（服务器和客户端、对象树、为什么不断线），第 7 到 9 章讲格子表、重画和事件循环，第 10、11 章是它管不到的地方、前沿和日常使用。 {.lead}

这篇文章是 AI 写的。每个模型都是缩小的玩具：数字由页面上的代码算出，凡是 tmux 自己的常量和规则，都对照了 **tmux 3.8a**（2026 年 12 月 9 日发布）的源码，并在文中写明文件和函数；内核和 shell 的行为按 Linux 和 bash 讲，其他系统细节会有出入。读之前最好知道什么是系统调用和文件描述符（[[how-the-os-talks-to-hardware#ch2|系统调用]]），以及 <code>fork</code> 是怎么复制一个进程的（[[how-virtual-memory-works#ch9|fork 与写时复制]]）。事件循环和 epoll 在本站别处讲过（[[how-the-os-talks-to-hardware#ch11|epoll]]、[[how-nginx-handles-ten-thousand-connections#ch3|Nginx 的事件循环]]），这里只用到结论。前沿一章的每条事实都标了日期和类别：<span class="g g1">已确立</span>是发布说明或源码里写明的，<span class="g g2">已演示</span>是已经发布、但还在早期或变动中的功能，<span class="g g3">某方声称</span>是某个项目或作者的说法。 {.note}

## 断线那一刻 {#ch1}

::: strings
toc: 断线那一刻
:::

SSH 断了，你的程序不是被网络“杀”掉的，而是被一条通知链：管着终端的 sshd 退出，终端被“挂断”，内核通知 shell，shell 再通知它启动的每个作业，大家按默认规矩一起退出。 {.law}

把那个场景放慢。你 <code>ssh</code> 到一台服务器，得到一个 bash，敲下 <code>python train.py</code>，要跑六个小时。服务器上至少有三个和你有关的进程：替这条连接服务的 **sshd**、你的 **bash**、bash 启动的 **python**。它们之间连着一个“终端”：sshd 握着一端，bash 和 python 用另一端；你看到的每一行输出，都是 python 写进终端、sshd 从另一端读出、加密后发给你的。

然后笔记本合上了盖子。服务器那边可能要过很久才发现对面没了：等 TCP 保活探测超时，或者 sshd 自己的探测（<code>ClientAliveInterval</code>，默认不开）。一旦发现，sshd 结束这条连接，关掉它握着的那一端。内核把这叫作**挂断**（hangup），这个词来自电话线和调制解调器的年代：对方挂了电话，线路上的人就该收工了。内核于是给这个终端所属的“会话首进程”，也就是你的 bash，发一个信号：**SIGHUP**。

bash 收到 SIGHUP 后的行为写在它的手册里：交互式的 bash 在退出前，会把 SIGHUP 再发给它作业表里的每个作业，不论在前台还是后台。python 没有安排处理这个信号，默认动作就是终止。几毫秒之内，三个进程全部消失。

::: diagram dg-hangup keys=dg.hangup
cap: 图 1　一次 SSH 登录在服务器上留下的链条。sshd 握着终端的一端，bash 和它的作业用另一端；网络一断，sshd 退出，终端被挂断，SIGHUP 顺着链条往下传。示意，不按比例。
aria: 示意图：从上到下五个方框，笔记本上的 ssh、网络连接（红色虚线，已断）、sshd、bash、python train.py，箭头表示挂断通知一路向下传递
laptop: 你的笔记本：ssh 客户端
laptops: 键盘和屏幕在这一头
net: 网络上的一条 TCP 连接
nets: 合上盖子、换 Wi-Fi，它就断了
sshd: sshd（这条连接的服务进程）
sshds: 握着终端的一端（主端）
bash: bash：会话首进程
bashs: 它的控制终端是 /dev/pts/0
job: python train.py：bash 的作业
jobs: 输出写进同一个终端
foot: 挂断：sshd 退出 → 内核 → bash → 作业
foot2: 每一步都是“按默认规矩退出”
:::

这条链早有人想办法绕开。最老的是 <code>nohup</code>：把程序对 SIGHUP 的处理设成“忽略”，输出改写进 <code>nohup.out</code>。bash 和 zsh 还有 <code>disown</code>：把作业从作业表里拿掉，shell 退出时就不再通知它。两者都只解决了一半：程序活了，你却再也回不到它的终端。1987 年前后，奥利弗·劳曼（Oliver Laumann）等人写出 Screen（后来的 GNU Screen），把“终端”本身放进一个不会断线的进程里，这是这条路上最早广为使用的一个。2007 年前后，尼古拉斯·马里奥特（Nicholas Marriott）开始写 tmux，2009 年它进入 OpenBSD 的基本系统。

::: lab ch1-model
model.title: 拔网线：谁跟着死，谁活下来
model.how: 先选一种跑法，再拖动“时间”从第 0 步走到最后一步，看每一步内核或 shell 做了什么。卡片上划了线的进程已经退出；黄色边的还活着，但它的输出已经无处可去。
ctl.s: 怎么跑的
s.plain: 直接跑
s.bg: 加 & 放后台
s.disown: 后台再 disown
s.nohup: nohup
s.tmux: 开在 tmux 里
ctl.step: 时间
viz.aria: 当前跑法下服务器上的进程卡片，每张写明进程名、所在会话和控制终端，已退出的划线
read.alive: 你的进程还活着
read.sig: 发出的 SIGHUP
read.job: python 的下场
read.out: 它的输出去哪
fate.dead: 已退出
fate.orphan: 活着，但写不出去
fate.alive: 活着
ev.net: 网络断开，sshd 终于发现连接没了，结束这条连接
ev.die: {who} 退出
ev.hangup: 终端 {tty} 的主端被关闭：内核把它挂断
ev.sig: {from} 向 {to} 发出 {sig}
ev.ignore: {who} 设成了忽略 SIGHUP，信号被丢掉
ev.drop: tmux 服务器读客户端的终端时读到文件结束，丢掉这个客户端
k.kernel: 内核
k.none: 没有控制终端
k.sess: 会话 {v}
n.sshd: sshd
n.bash: bash
n.client: tmux 客户端
n.server: tmux 服务器
n.pshell: 窗格里的 bash
n.job: python train.py
say.plain: 直接跑：bash 收到挂断后把 SIGHUP 转给前台的 python，<em>{alive}</em> 个你的进程还活着。
say.bg: 放到后台也没用：bash 转发 SIGHUP 时前台后台一视同仁，<em>{alive}</em> 个进程还活着。
say.disown: disown 之后 bash 不再通知 python，它活了下来；可它的输出还指向那个已经挂断的终端，再写就会出错（EIO），很多程序会因此退出。
say.nohup: nohup 让 python 忽略了 SIGHUP，输出进了 nohup.out：程序活着，可你再也看不到它的屏幕。
say.tmux: 开在 tmux 里：死掉的是 sshd、bash 和 tmux 客户端，<em>{alive}</em> 个进程活着：服务器、窗格里的 shell 和 python。它们的终端是 /dev/pts/1，主端在服务器手里，没人关它。
say.early: 时间还没走完：把滑块拖到最右，看最后谁还活着。
:::

默认的“直接跑”走到最后，你的 {=ch1.plainUser} 个进程只剩 {=ch1.plainAlive} 个。换成“加 & 放后台”，结果一模一样：后台作业也在 bash 的作业表里。“disown”这一栏最有意思：整个过程只发出了 {=ch1.disownSig} 个 SIGHUP，python 根本没收到信号，可它的输出还连着那个已经挂断的终端，它是“活着但写不出去”。“nohup”让它活着、输出进了文件。只有“开在 tmux 里”这一栏，服务器上一共 {=ch1.tmuxProcs} 个进程，死了 {=ch1.tmuxDead} 个，活下来的 {=ch1.tmuxAlive} 个恰好是你关心的那几个：python 和它所在的 shell，再加上替它们握着终端的 tmux 服务器。

这一章看到的现象有个名字：**挂断**和 **SIGHUP**。它说明“断线杀进程”不是网络的物理后果，而是一套故意设计出来的清理规则：终端没了，就让靠它活着的进程收工。tmux 没有对抗这套规则，它只是让你的程序**不再依赖那个会消失的终端**。后面几章就是在拆这句话。

模型省掉了不少东西：真实的 sshd 为每条连接通常不止开一个进程（OpenSSH 把有特权和没特权的部分分开）；内核挂断时还会补发一个 SIGCONT；bash 只在自己收到 SIGHUP 时才转发，你正常敲 <code>exit</code> 登出时，默认并不通知后台作业（除非打开 <code>huponexit</code>），所以“放后台再退出”有时能活下来，只是不可靠；zsh 的行为由 <code>HUP</code> 选项决定；有的系统上 systemd-logind 会在你登出时直接结束你的所有进程（第 10 章）。模型也没有计算“sshd 多久才发现断线”，那取决于保活设置，从几秒到几小时都有。 {.take}

## 终端是什么：一对管子，中间一位守门人 {#ch2}

::: strings
toc: 终端是什么
:::

今天的“终端”是内核里的一对设备：主端交给画屏幕的那个程序，从端交给 shell，两端中间夹着一层“行规程”，它替程序做回显、改错字和 Ctrl+C。 {.law}

“TTY”这三个字母来自电传打字机（teletypewriter）：二十世纪六七十年代，一台机器带键盘和打印纸，用一根串口线连到计算机上，你敲的字一个个发过去，计算机的回答一行行打出来。后来纸换成了屏幕，比如 1978 年 DEC 的 VT100；再后来屏幕也成了软件：你在 Mac 上打开的终端程序、Linux 桌面上的终端窗口，都是在**模拟**一台这样的机器。可 shell 和其他程序还在按“对面是一台终端”的方式说话，于是内核得给它们造一台假的。

这台假终端叫**伪终端**（pseudo-terminal，PTY）。程序调用 <code>posix_openpt</code>（底下是打开 <code>/dev/ptmx</code>），内核就新建一对相连的设备：一端叫**主端**（master），只是一个文件描述符；另一端叫**从端**（slave），在文件系统里有个名字，比如 <code>/dev/pts/0</code>。谁拿主端，谁就扮演“屏幕和键盘”：把你按的键写进主端，从主端读出程序的输出画到屏幕上。从端则交给 shell，shell 和它启动的程序把它当作自己的标准输入、标准输出和标准错误。终端模拟器拿主端，sshd 也拿主端，后面会看到，tmux 服务器同样拿主端。

主端和从端之间不是一根直通的管子。中间有一层内核代码，叫**行规程**（line discipline，Linux 里默认的那个叫 N_TTY）。它做的事情你每天都在用，只是没注意到：

- **回显**：你按下 <code>l</code>，屏幕上出现 <code>l</code>，不是 shell 打印的，是行规程把它送回了主端。 {#ld1}
- **行编辑**：在“规范模式”下，字先攒在行规程的缓冲里，退格删一个，Ctrl+U 清整行；按了回车，程序的 <code>read()</code> 才拿到这一整行。 {#ld2}
- **信号**：Ctrl+C 被翻译成 SIGINT 发给前台的程序，Ctrl+Z 变成 SIGTSTP。 {#ld3}
- **换行**：回车键发出 <code>\r</code>，行规程改成程序期待的 <code>\n</code>；输出时再把 <code>\n</code> 改成屏幕需要的 <code>\r\n</code>。 {#ld4}

这些行为都是开关，统称 **termios**，<code>stty -a</code> 能看到。vim 这样的全屏程序会关掉大部分开关，进入**原始模式**（raw mode）：每个键原样交给程序，Ctrl+C 也只是字节 <code>0x03</code>。

::: diagram dg-pty keys=dg.pty
cap: 图 2　一个伪终端的两端。青色箭头是你按的键往下走，金色箭头是程序的输出往上走；行规程坐在中间，替程序回显、攒行、把 Ctrl+C 变成信号。示意，不按比例。
aria: 示意图：从上到下是终端程序或 sshd、PTY 主端、行规程、PTY 从端、shell 和程序，向下的箭头是键盘输入，向上的箭头是输出，右侧虚线标出内核里的部分
term: 终端模拟器 / sshd / tmux
terms: 画屏幕、收键盘的一方
master: PTY 主端（/dev/ptmx）
masters: 只是一个文件描述符
ldisc: 行规程（N_TTY）
ldiscs: 回显、攒行、^C → SIGINT
slave: PTY 从端（/dev/pts/0）
slaves: 有名字，能被当成控制终端
prog: shell 与程序
progs: 从这里 read()，往这里 write()
kern: 内核
down: 青色：键盘输入往下
up: 金色：程序输出往上
:::

::: lab ch2-model
model.title: 行规程：你按的键，程序到底收到了什么
model.how: 选一串按键，再分别勾掉“规范模式”“回显”“信号”三个开关，看程序的 read() 收到的字节和屏幕上显示的内容怎样变化。DEL 是退格键，CR 是回车，^C 是 Ctrl+C。
ctl.p: 按键
p.typo: 敲错再退格
p.intr: 按 Ctrl+C
p.vim: vim 里的命令
ctl.can: 规范模式 ICANON
ctl.echo: 回显 ECHO
ctl.sig: 信号 ISIG
viz.in: 你按的键
viz.reads: 程序 read() 到的
viz.screen: 屏幕上显示
viz.none: （还没有读到任何东西）
read.n: read() 返回几次
read.bytes: 程序拿到的字节
read.sig: 产生的信号
read.pend: 还压在行缓冲里
say.cooked: 规范模式下，你按了 {keys} 个键，程序只 read() 到 <em>{n}</em> 次、{bytes} 个字节：改错是行规程替它做的。
say.raw: 关掉规范模式，每个键都单独交给程序：<em>{n}</em> 次 read()，退格、回车都是原样的字节，得由程序自己解释。
say.sig: Ctrl+C 被行规程变成了 <em>SIGINT</em>，攒着的那一行被丢掉，程序一个字节也没收到。
say.noecho: 回显关掉了，屏幕上什么也没出现，可程序照样收到了输入：输密码时就是这样。
:::

默认的“敲错再退格”：你按了 {=ch2.typoKeys} 个键，其中一个是多打的 <code>x</code>、一个是退格、一个是回车；程序只 <code>read()</code> 了 {=ch2.cookedReads} 次，拿到 {=ch2.cookedBytes} 个字节 <code>ls -l\n</code>，那个 <code>x</code> 和退格它从来没见过。把规范模式关掉，同一串按键变成 {=ch2.rawReads} 次 <code>read()</code>，每次一个字节，退格就是字节 <code>0x7f</code>。这就是全屏程序为什么要进原始模式：它们要自己决定每个键的意思。

这一章的名字：**伪终端**、**行规程**、**规范模式与原始模式**、**termios**。记住一件事：**终端不是屏幕，是内核里的一对设备加一层规则**，谁拿着主端，谁就是那块“屏幕”。tmux 正是自己拿起了主端。

真实的行规程比这复杂得多：还有流量控制（Ctrl+S / Ctrl+Q）、<code>VMIN</code> 和 <code>VTIME</code> 的组合、UTF-8 下按字符而不是按字节退格（<code>IUTF8</code>）、<code>ECHOK</code> 等十几个开关。模型里“回车变换行”一直开着，而真正的原始模式连它也关掉。 {.take}

## 会话、进程组、控制终端：信号发给谁 {#ch3}

::: strings
toc: 会话、进程组与信号
:::

内核用三层编组决定信号的去向：会话是一次登录，进程组是一个作业，控制终端是会话的那一台终端。Ctrl+C 和窗口变大小发给前台进程组，挂断先通知会话首进程。 {.law}

第 2 章的行规程知道要把 Ctrl+C 变成 SIGINT，可它发给谁？终端上可能同时有一个 shell、一个在前台跑的 <code>vim</code>、一个在后台跑的 <code>make &amp;</code>，按 Ctrl+C 显然不该把三个都打断。Unix 在二十世纪八十年代给作业控制加上的答案是三层编组：

- **会话**（session）：一个进程调用 <code>setsid()</code>，就新建一个会话并成为它的**首进程**（session leader）。新会话一开始没有终端；首进程打开一个还没有主人的终端从端（或者用 <code>ioctl(TIOCSCTTY)</code> 明确要求），这台终端就成了整个会话的**控制终端**。登录时 sshd 替你的 bash 做的就是这件事。 {#sg1}
- **进程组**（process group）：shell 把每条命令（包括一条管道里的所有进程）放进一个单独的进程组，这就是“作业”。 {#sg2}
- **前台进程组**：一个控制终端同一时刻只认一个前台进程组，shell 用 <code>tcsetpgrp()</code> 指定。后台作业想从终端读输入，会收到 SIGTTIN 而停下来。 {#sg3}

有了这三层，信号就有了明确的去向。Ctrl+C、Ctrl+Z 发给**前台进程组**的每个进程。你拖动窗口改变终端大小时，终端模拟器对主端做一次 <code>ioctl(TIOCSWINSZ)</code> 告诉内核新的行数和列数，内核给**前台进程组**发 **SIGWINCH**，vim 收到后重新读尺寸、重画屏幕（这一条第 8 章会再用到）。而挂断时，Linux 内核把这台终端从会话里所有进程身上摘掉，并给**会话首进程**发 SIGHUP；POSIX 还规定，控制进程退出时前台进程组也会收到 SIGHUP，而“孤儿进程组”里如果有停住的进程，会收到 SIGHUP 加 SIGCONT。剩下的转发，就是第 1 章里 bash 做的事。

::: diagram dg-session keys=dg.session
cap: 图 3　一个会话里的三个进程组。控制终端属于整个会话，但同一时刻只有一个前台进程组；下面四行写出每种事件把信号发给谁。示意，不按比例。
aria: 示意图：虚线大框是一个会话，控制终端 pts/0；框内三个进程组：bash（会话首进程）、前台的 vim、后台的 make；下方四行文字说明 Ctrl+C、窗口变大小、挂断和 setsid 的效果
sess: 会话：一次登录
ctty: 控制终端：/dev/pts/0
g1: 进程组 1：bash
g1s: 会话首进程（控制进程）
g2: 进程组 2：vim（前台）
g2s: 终端只认这一个前台进程组
g3: 进程组 3：make &（后台）
g3s: 读终端会收到 SIGTTIN
r1: Ctrl+C / Ctrl+Z → 前台进程组
r2: 窗口变大小 → SIGWINCH → 前台进程组
r3: 挂断 → SIGHUP → 会话首进程
r4: setsid() 新开会话：这些都和它无关
:::

现在用这套词把第 1 章模型里的五种跑法重读一遍。“直接跑”和“放后台”的 python 和 bash 在同一个会话、在作业表里，一定收到转发的 SIGHUP。“disown”离开了作业表，没离开那个会话，输出还连着挂断了的终端。“nohup”改了信号处理，也没离开那个终端。一个进程要在终端消失后**完整地**活下去，得同时做到：**不在那个终端的会话里**，**也不往那个终端写东西**。

<code>setsid python train.py &gt; log.txt 2&gt;&amp;1 &amp;</code> 几乎做到了：新会话、没有控制终端，输出进文件；可你依然没有一块能回去看的屏幕。tmux 把两件事做全了，还多给一样：它给每个程序**一台新的终端**，自己握着它的主端，而它自己是一个没有控制终端的进程。

容器里的 1 号进程对信号有一套特殊规则（内核不会把没有安排处理的信号投递给它），那是另一个问题，见[[how-containers-isolate-a-process#ch9|容器里的 PID 1]]。 {.take}

## tmux 拆成两半：服务器和客户端 {#ch4}

::: strings
toc: 服务器和客户端
:::

你每次敲 <code>tmux</code>，启动的都是一个短命的客户端；真正干活的是第一次启动时分叉出去、脱离了一切终端的服务器。两者隔着一个只有你能进的 Unix 套接字说话，客户端递过去的不是键盘字节，而是它的终端本身。 {.law}

打开一个终端，敲下 <code>tmux</code>。这个进程首先算出一个地址：<code>/tmp/tmux-&lt;你的用户号&gt;/default</code>。源码 <code>tmux.c</code> 的 <code>make_label</code> 函数里写着这个规则：目录前缀取环境变量 <code>TMUX_TMPDIR</code>，没有就用 <code>/tmp</code>；目录用 0700 权限创建，只有你自己能进；如果这个目录不归你、或者“其他用户”那三位权限里有任何一位被打开，tmux 就拒绝使用，报 “directory has unsafe permissions”。<code>-L 名字</code> 换掉最后的 <code>default</code>，<code>-S 路径</code> 直接给一个完整路径。这个地址是一个 **Unix 域套接字**：长得像文件，其实是同一台机器上两个进程之间的一条连接通道。

客户端去连这个套接字。如果连不上（文件不存在，或者存在但没人在听），而你要执行的命令需要服务器，客户端就自己启动一个。为了防止两个同时启动的客户端各起一个服务器，它先在套接字旁边的 <code>.lock</code> 文件上加锁。然后是关键的一步，<code>proc.c</code> 的 <code>proc_fork_and_daemon</code>：先用 <code>socketpair</code> 造一对相连的套接字，再 <code>fork</code> 出一个子进程；子进程调用 <code>daemon(1, 0)</code>，这个库函数会再分叉一次、调用 <code>setsid()</code> 开一个新会话，并把标准输入输出都接到 <code>/dev/null</code>。结果是一个**没有控制终端**的进程：第 3 章里所有和终端有关的信号，从此都落不到它头上。这个进程就是 **tmux 服务器**。它在 <code>server.c</code> 里开始监听那个套接字，而刚才那个客户端，通过 socketpair 的另一端成了它的第一个客户。

接下来客户端做自我介绍。<code>client.c</code> 的 <code>client_send_identify</code> 依次发出：几个标志位、终端的 <code>TERM</code> 名字和特性、终端设备名（比如 <code>/dev/pts/0</code>）、当前目录、从 terminfo 数据库读出的这台终端的能力，然后是最特别的两条：<code>MSG_IDENTIFY_STDIN</code> 和 <code>MSG_IDENTIFY_STDOUT</code>。它们不带数据，带的是**文件描述符**：客户端把自己的标准输入和标准输出复制一份，通过 Unix 套接字特有的“传递文件描述符”功能（<code>SCM_RIGHTS</code>）交给服务器。最后是进程号、全部环境变量和一条“介绍完毕”。消息的格式叫 imsg，是从 OpenBSD 借来的一个小库：每条消息一个类型、一段数据、可选一个文件描述符。

服务器收到“介绍完毕”后（<code>server-client.c</code> 的 <code>server_client_dispatch_identify</code>），拿着这个文件描述符调用 <code>tty_init</code>：从此**服务器直接读写你的终端**。它把这台终端切到原始模式（<code>tty.c</code> 的 <code>tty_start_tty</code> 关掉了 ICANON、ECHO、ISIG 等开关），于是你按的每个键都原样到达服务器；它算好的画面也直接写进这台终端。客户端进程自己几乎什么都不做了，只剩三件小事：窗口变大小时收到 SIGWINCH，就发一条 <code>MSG_RESIZE</code> 提醒服务器；收到 SIGHUP，就带着“lost tty”退出；收到服务器的“分离”或“退出”消息，就打印一行 <code>[detached (from session work)]</code> 然后结束。

::: diagram dg-split keys=dg.split
cap: 图 4　客户端、套接字和服务器。客户端在介绍自己时把终端的文件描述符交了出去，此后服务器直接读写这台终端；服务器自己没有控制终端，每个窗格是它握着主端的一台伪终端。示意，不按比例。
aria: 示意图：上方是 tmux 客户端，中间是 Unix 套接字 /tmp/tmux-UID/default，下方是 tmux 服务器，再下面是两个窗格各自的伪终端；左侧箭头标注客户端发出的身份消息和文件描述符
client: tmux 客户端（在你的终端里）
clients: 短命；可以有很多个
m1: ① TERM、终端名、当前目录、环境
m2: ② 这台终端的 terminfo 能力
m3: ③ 标准输入输出的文件描述符
sock: Unix 套接字
socks: /tmp/tmux-501/default，目录 0700
server: tmux 服务器（daemon）
servers: 没有控制终端；握着所有窗格
pane1: 窗格 %0
pane1s: 主端 → pts/1
pane2: 窗格 %1
pane2s: 主端 → pts/2
f1: 介绍完毕后，服务器直接读写客户端的终端
f2: 客户端只转告 SIGWINCH，等着被告知退出
f3: 在 tmux 里再敲 tmux 命令，也只是又一个客户端
:::

为什么这样拆？服务器要比任何一台终端活得都久，所以它**不能有**终端；人又总要通过某台终端看它，于是需要一个替身去“借”一台过来。替身越薄越好，死了也不可惜。你敲 <code>tmux ls</code>、在脚本里调 <code>tmux send-keys</code>，每次都是一个新客户端连上来、送一条命令（<code>MSG_COMMAND</code>）、拿到结果就走。窗格里的环境变量 <code>TMUX</code> 记着套接字路径、服务器进程号和会话号，所以在 tmux 里再敲 <code>tmux</code>，它知道连哪个服务器，也会提醒你“会话嵌套要小心”。

一个小彩蛋：服务器会改套接字文件的“可执行”权限位来表示“现在有没有客户端连着”（<code>server.c</code> 的 <code>server_update_socket</code>），有人就用它在 shell 提示符里显示一个小标记。

这一章的名字：**守护进程**（daemon）、**Unix 域套接字**、**文件描述符传递**。有两种情况不完全按上面走：<code>tmux -C</code>（控制模式，iTerm2 用的 <code>-CC</code>）的客户端自己在中间转发一套文本协议；有的发行版用 systemd 的套接字激活来启动服务器（<code>systemd_create_socket</code>），这是编译时的选项。 {.take}

## 对象树：会话、窗口、窗格 {#ch5}

::: strings
toc: 会话、窗口、窗格
:::

服务器里只有几种东西：会话、窗口、窗格，再加上把窗口挂进会话的“链接”；客户端只是一个指向某个会话的指针。attach 和 detach 只改这个指针，树本身一动不动。 {.law}

tmux 的手册把它的结构说得很直白：一个服务器管着若干**会话**（session）；一个会话里有若干**窗口**（window），像浏览器的标签页，同一时刻显示其中一个；一个窗口被切成若干**窗格**（pane），每个窗格是一块矩形区域。在源码 <code>tmux.h</code> 里，它们是几个结构体：

- <code>struct session</code>：名字、编号（<code>$0</code>……）、一组 <code>winlink</code>、当前窗口、自己的选项和环境变量。 {#st1}
- <code>struct winlink</code>：一个序号 <code>idx</code>、它属于哪个会话、它指向哪个窗口。状态栏上 <code>0:zsh 1:logs</code> 左边的数字就是它的序号。 {#st2}
- <code>struct window</code>：编号（<code>@0</code>……）、名字、窗格列表、布局树、大小，以及一个**引用计数**：有几个 winlink 指着它。 {#st3}
- <code>struct window_pane</code>：编号（<code>%0</code>……）、文件描述符 <code>fd</code>（伪终端的**主端**）、子进程号，以及第 7 章的屏幕和解析器。 {#st4}
- <code>struct client</code>：客户端的终端，以及一个指向会话的指针。 {#st5}

为什么要多一个 winlink？因为同一个窗口可以同时出现在几个会话里。<code>tmux link-window -s work:logs -t ops:1</code> 不复制任何东西，只在 ops 里加一个 winlink 指向同一个窗口，引用计数加一。删除也按引用计数：杀掉会话只是拆掉它的 winlink；窗口的计数降到零才真被销毁（<code>window.c</code> 的 <code>window_remove_ref</code>），窗格关闭，主端一关，里面的 shell 就像第 1 章那样收到挂断。所以严格说这不是树而是图：一个窗口可以有几个“父亲”，引用计数让删除依然安全。

新建窗格时，<code>spawn.c</code> 的 <code>spawn_pane</code> 调用 <code>fdforkpty</code>：开一对伪终端再 <code>fork</code>；子进程 <code>setsid()</code> 开新会话，把从端设成控制终端、接到标准输入输出，执行你的 shell，环境里带上 <code>TMUX</code>、<code>TMUX_PANE</code> 和 <code>TERM</code>（第 8 章）。服务器留下主端。**每一个窗格 = 一台伪终端 = 一个新会话里的一个 shell。**

::: diagram dg-tree keys=dg.tree
cap: 图 5　两个会话、三个窗口、四个窗格。紫色虚线是 link-window：logs 窗口同时挂在 work 和 ops 两个会话里，引用计数是 2。每个绿色小方块是一台伪终端和它里面的 shell。示意，不按比例。
aria: 示意图：最上方是服务器，下面是 work 和 ops 两个会话，再下面是 @0、@1、@2 三个窗口，其中 @1 被两个会话同时链接；最下面是四个窗格，各自对应一台伪终端
srv: tmux 服务器
srvs: sessions 树、windows 树、clients 列表
s1: 会话 work
s1s: winlink 0、1
s2: 会话 ops
s2s: winlink 0、1
lnk: link
w0: @0 zsh
w0s: 引用 1
w1: @1 logs
w1s: 引用 2
w2: @2 htop
w2s: 引用 1
p0: %0
p0s: pts/1
p2: %2
p2s: pts/3
p1: %1
p1s: pts/2
p3: %3
p3s: pts/4
l1: 会话 → winlink（序号）→ 窗口
l2: 窗口 → 窗格（布局树决定它们怎么排）
l3: 窗格 → 伪终端主端 + 一个子进程
l4: 窗口被几个 winlink 指着，就是引用几
l5: 客户端 → 会话：attach / detach 只改这一根
:::

::: lab ch5-model
model.title: 搭一棵树，再拆掉一个会话
model.how: 拖动“命令”滑块，一条条执行 tmux 命令，看对象图怎样长出来；走到最后一步 kill-session 时，看哪些窗格被关掉。再取消勾选“执行 link-window”，从头走一遍。
ctl.step: 命令
ctl.link: 执行 link-window
viz.aria: 当前的会话、窗口、窗格和客户端组成的图，删掉的窗格标红
v.server: 服务器
v.clients: 客户端
v.sessions: 会话
v.windows: 窗口
v.panes: 窗格
v.detached: （未连接）
v.none: 服务器已退出
read.s: 会话
read.w: 窗口
read.p: 窗格 = 伪终端 = shell
read.closed: 被关掉的窗格
say.build: 现在有 <em>{p}</em> 个窗格，也就是 {p} 台伪终端和 {p} 个 shell；{l} 个 winlink 指向 {w} 个窗口。
say.detached: 客户端 A 分离了：对象图一点没变，只是 A 不再指向任何会话。窗格里的程序不知道发生了什么。
say.killed: kill-session 拆掉了 work 的两个 winlink：@0 的引用降到 0，被销毁，<em>{c}</em> 个窗格关闭；@1 还被 ops 引用着，活了下来。
say.killedNoLink: 没有 link-window，work 的两个窗口引用都降到 0，<em>{c}</em> 个窗格全部关闭，logs 也没了。
:::

走到第 4 步，服务器里有 {=ch5.panes} 个窗格（也就是 {=ch5.panes} 台伪终端、{=ch5.panes} 个 shell），{=ch5.winlinks} 个 winlink，却只有 {=ch5.windows} 个窗口：多出来的那个 winlink 就是 link-window。第 6 步客户端 A 分离，图上什么都没变，这正是“分离”的全部含义：这个客户端不再指向会话（客户端进程随后退出），其余一切照旧。最后一步 kill-session，有 link 时关掉 {=ch5.closed} 个窗格、留下 {=ch5.leftWin} 个窗口；没有 link 时关掉 {=ch5.closedNo} 个。

所以“会话还在”这句话，落到实处是：服务器进程里，那几个结构体还在，每个窗格的主端文件描述符还开着。最后一个会话也没了，服务器就会自己退出：<code>server.c</code> 的 <code>server_loop</code> 在 <code>exit-empty</code> 选项打开（默认）且没有会话时结束循环。

模型里没有会话组（<code>new-session -t</code> 让几个会话共享同一组窗口）、选项的继承链（服务器、会话、窗口、窗格各有一层选项，下层没设就找上层）、布局树的细节，也没有 3.7 版加入的浮动窗格（第 10 章）。 {.take}

## 为什么断了线还活着 {#ch6}

::: strings
toc: 为什么不断线
:::

断线时死掉的只是借来的那一端：sshd 的终端、你的 shell、tmux 客户端。服务器握着每个窗格的主端，没人看时照样读、照样记，窗格里的程序觉得什么都没发生。 {.law}

现在可以把第 1 章模型里“开在 tmux 里”那一栏一步步对上源码了。回到那个模型，选它，从第 0 步走起。

第一步和不开 tmux 时一样：sshd 发现连接断了，退出，关掉 <code>/dev/pts/0</code> 的主端；内核挂断 pts/0，给它的会话首进程 bash 发 SIGHUP。bash 把 SIGHUP 转发给自己的作业，这次它的作业是 **tmux 客户端**。客户端在 <code>client.c</code> 的信号处理里把退出原因记成 “lost tty”，然后退出。与此同时，服务器正在读客户端交给它的那个终端（第 4 章传过去的文件描述符），读到了文件结束或者错误，<code>tty.c</code> 的 <code>tty_read_callback</code> 于是调用 <code>server_client_lost</code>，把这个客户端从列表里删掉。会话的“已连接客户端数”减一，仅此而已。

接下来是没发生的事。python 在窗格 <code>%0</code> 里跑，它的控制终端是 <code>/dev/pts/1</code>，那是另一台伪终端，属于另一个会话；pts/0 的挂断和它毫无关系。pts/1 的主端握在服务器手里，服务器没退出，也就没人关它。python 照常往 pts/1 写输出，内核把这些字节放进主端那一侧的缓冲，服务器的事件循环（第 9 章）发现主端可读，就调用 <code>window.c</code> 的 <code>window_pane_read_callback</code> 把它们读出来，交给解析器演成格子表（第 7 章）。

一个细节决定了“没人看时也照样读”。服务器每轮循环在 <code>server-client.c</code> 的 <code>server_client_check_pane_buffer</code> 里决定要不要暂停读某个窗格，唯一会暂停的情况是：连着的客户端**全是**控制模式客户端、而且都还没取走数据。源码明写着，一个客户端都没连（<code>attached_clients == 0</code>）时读取保持打开。所以 python 不会因为“屏幕没人看”而卡在 <code>write()</code> 上。读出来的东西留在当前屏幕上，滚出顶端的进入历史，每个窗格默认最多 {=ch6.hist} 行（<code>history-limit</code>），更早的丢掉。

::: diagram dg-alive keys=dg.alive
cap: 图 6　断线时，上面红色的这一半消失了：sshd 握着的 pts/0、你的 bash 和 tmux 客户端。下面这一半一个都没动：服务器握着 pts/1 的主端，python 往 pts/1 写，服务器照读不误。示意，不按比例。
aria: 示意图：上半部分红色虚线框是 sshd 与 pts/0、bash 与 tmux 客户端，标注已断开；下半部分是 tmux 服务器、pts/1 主端与从端、窗格里的 bash 和 python，标注仍在运行
gone: 断线时消失的
a1: sshd 与 /dev/pts/0
a1s: 主端被关，终端被挂断
a2: bash 与 tmux 客户端
a2s: 收到 SIGHUP，退出
cut: 服务器丢掉这个客户端
stay: 一个都没动的
b1: tmux 服务器
b1s: 没有控制终端；握着 pts/1 的主端
b2: /dev/pts/1（窗格 %0 的终端）
b2s: 没人关主端，就没有挂断
b3: 窗格里的 bash 与 python
b3s: 照常写；服务器照常读进格子表
:::

几个小时后你重新连上服务器，敲 <code>tmux attach</code>。这是一个全新的客户端：新的 sshd、新的 pts/0、新的 bash，以及一次新的自我介绍。服务器把它挂到会话上，然后**按当前的格子表把整个屏幕画一遍**。注意它画的不是这几个小时里 python 输出过的所有字节，而是此刻屏幕上的样子；之前滚走的内容在历史里，要进复制模式翻（第 9 章）。所以你看到的是“它一直在跑”，而不是“它在重放”。

服务器自己什么时候会死？挂断碰不到它；它只在这几种情况下结束：最后一个会话被关掉（<code>exit-empty</code>）；<code>tmux kill-server</code> 或 SIGTERM；崩溃；机器重启；或者系统在你登出时清理了你的全部进程（第 10 章）。服务器一死，所有主端同时关闭，每个窗格都会像第 1 章那样收到挂断。tmux 保住的，正好是“服务器进程还活着”这么长的时间。

模型里服务器读到的“文件结束”和真实情况一致，但真实的服务器读到的可能是错误（EIO）而不是 0 字节，两种都走同一个 <code>server_client_lost</code>。如果窗格里跑的是 vim 这类全屏程序，它画在“备用屏幕”上，重新连上时 tmux 恢复的也是那块备用屏幕。 {.take}

## 终端里的终端：把字节流演成格子表 {#ch7}

::: strings
toc: 把字节流演成格子
:::

程序写出的不是画面，而是一串字节，里面夹着控制字符和转义序列；tmux 用一台状态机把每个窗格的字节流“演”一遍，演完得到一张格子表。这张表才是窗格真正的样子，断线时它留在服务器里，连回来时照着它重画。 {.law}

第 6 章说服务器把读到的字节“演成格子表”，这一步值得单独看，因为它是 tmux 能“连回去原样出现”的根本。程序往终端写的东西分三类：

- **可打印字符**：放进光标所在的格子，光标右移一格。 {#bk1}
- **控制字符**：码值小于 32 的字节。<code>\r</code> 回到行首，<code>\n</code> 下移一行（到底了整屏上卷），<code>\b</code> 左移一格，<code>\t</code> 跳到下一个制表位。 {#bk2}
- **转义序列**：以 ESC（<code>0x1b</code>）开头的一小段字节。最常见的是 CSI 序列：<code>ESC [</code>，再跟分号隔开的数字参数，最后一个字母决定做什么。<code>ESC[1;34m</code> 把之后的字设成粗体蓝色，<code>ESC[2J</code> 清屏，<code>ESC[5;10H</code> 把光标移到第 5 行第 10 列，<code>ESC[K</code> 擦到行尾。OSC 序列以 <code>ESC ]</code> 开头，比如 <code>ESC]2;标题 BEL</code> 设置窗口标题。 {#bk3}

这套语言大部分来自 ECMA-48 / ANSI X3.64 标准和 DEC 的 VT100 系列终端。你的终端模拟器会说它；tmux 则在服务器里为**每个窗格**各养了一个解析器：<code>input.c</code> 开头的注释写明，它按保罗·威廉斯（Paul Williams）在 vt100.net 上描述的 DEC ANSI 解析器状态机实现，又加了几个 tmux 需要的状态（比如 screen 风格的 <code>ESC k</code> 改窗口名）。

::: diagram dg-parser keys=dg.parser
cap: 图 7　解析器的几个主要状态。普通字符在“地面”状态直接落进格子；遇到 ESC 进入转义状态，再遇到 [ 进入 CSI，收集参数，直到一个 0x40–0x7E 之间的结束字节触发动作，然后回到地面。OSC 字符串一直收到 BEL 或 ESC \ 为止。示意，不按比例。
aria: 示意图：从上到下五个状态框，地面、转义、CSI 参数、执行动作、OSC 字符串；箭头标注 ESC、左方括号、结束字节的转换，左侧虚线表示动作完成后回到地面
ground: 地面（ground）
grounds: 可打印字符 → 写进格子
eESC: ESC
esc: 转义（escape）
escs: 下一个字节决定是哪种序列
eBr: [
csi: CSI：收集参数
csis: 数字和分号，比如 1;34
eFin: 结束字节 m H J K…
disp: 执行：改颜色、移光标、清屏
disps: 改的是格子表，不是屏幕
osc: OSC 字符串：ESC ]
oscs: 一直收到 BEL 或 ESC \
n1: 控制字符（\r \n \b）在转义和 CSI 中间也立即执行
n2: 状态跨越 read() 保持：序列可以被切成两半
n3: 结果是一张格子表，外加滚出去的历史
:::

状态机的一个关键性质是：**状态在两次 <code>read()</code> 之间保留**。服务器每次从主端读到多少字节，取决于程序什么时候写、内核什么时候唤醒，一个 <code>ESC[31m</code> 完全可能被切成 <code>ESC[3</code> 和 <code>1m</code> 两次读到。解析器只要记住“我正在 CSI 参数里，已经收了个 3”，下一次接着收就行。

演出来的结果放在 <code>grid.c</code> 管理的格子表里：每一行是一串格子，每个格子记着一个字符（可能是多字节的 UTF-8，中文这样的宽字符占两格）、它的属性（粗体、下划线、反显……）和前景色、背景色。光标在哪、当前的颜色是什么，这些状态也记在窗格的屏幕结构里。行从顶端滚出去时，被移进同一个格子表的历史部分，超过 <code>history-limit</code> 就从最老的开始丢。vim、less 这类程序会切换到“备用屏幕”（<code>ESC[?1049h</code>），那是另一张不带历史的格子表，退出时切回来，原来的内容原样还在。

::: lab ch7-model
model.title: 一个小解析器：字节流进去，格子表出来
model.how: 选一段程序输出，再拖动“已读入的字节”滑块，一个字节一个字节地喂给解析器。上面是字节流（灰的是还没读到的，紫色是转义序列，黄色是控制字符，红色虚线是一次 read() 的边界），下面是 {=ch7.w}×{=ch7.h} 的格子表，黄色格子是光标。
ctl.p: 程序输出
p.ls: 彩色的 ls
p.progress: 进度条
p.top: top 的刷新
p.split: 被切成两半的序列
p.scroll: 滚屏
ctl.upto: 已读入的字节
viz.aria: 当前格子表的内容，每格一个字符，颜色和粗细按解析出的属性显示，光标所在格高亮
st.ground: 地面
st.escape: 转义
st.esc_inter: 转义中间字节
st.csi_entry: CSI 开始
st.csi_param: CSI 参数
st.csi_inter: CSI 中间字节
st.csi_ignore: CSI 忽略
st.osc: OSC 字符串
st.osc_esc: OSC 结尾
read.state: 解析器状态
read.cur: 光标（行, 列）
read.hist: 滚进历史的行
read.title: 窗口标题
say.ls: {total} 个字节里只有 <em>{printed}</em> 个是看得见的字符，另外是 {seq} 个转义序列和几个控制字符：颜色不在格子外面，而是记在每个格子身上。
say.progress: 进度条每次只写一个 \r 回到行首、再覆盖同一行：格子表里始终只有一行，历史里什么也没留下。
say.top: 清屏、定位、改一个数字：top 这样的程序几乎从不整屏重写，只发“把第 1 行第 6 列改成 97%”这样的小指令。
say.split: 两次 read() 的边界落在一个转义序列中间，解析器停在 <em>{state}</em> 状态，记着参数“{params}”，等下一块字节接着收。
say.scroll: 一共 {lines} 行，格子表只有 {h} 行高，最早的 <em>{hist}</em> 行被卷进了历史。
say.mid: 读到这里解析器处于 <em>{state}</em> 状态；继续往右拖，看下一个字节把它带到哪里。
:::

默认的“彩色的 ls”一共 {=ch7.lsBytes} 个字节，屏幕上看得见的字符只有 {=ch7.lsPrinted} 个，另有 {=ch7.lsSeq} 个转义序列。“滚屏”一共 {=ch7.scrollLines} 行，在 {=ch7.w}×{=ch7.h} 的格子表里，最早的 {=ch7.scrollHist} 行进了历史。“被切成两半的序列”在边界处停在 CSI 参数状态，这正是解析器必须是一台**有记忆**的状态机的原因。

所以 tmux 本身就是一个完整的终端模拟器，只是模拟出的屏幕不显示在任何地方，而是存在服务器的内存里。窗格里的程序以为自己在和一台终端说话，说话的对象其实是 tmux。

这个模型只懂 ASCII，只实现了十来种序列，光标到行尾时立刻换行（真实的终端和 tmux 会“延迟一个字符”再换行），也没有滚动区域、制表位设置、鼠标模式、括号粘贴、DCS 透传、OSC 52 剪贴板和图片协议。<code>input.c</code> 处理的序列多出一个数量级。 {.take}

## 画给每个客户端：尺寸、terminfo 和颜色 {#ch8}

::: strings
toc: 尺寸、terminfo 和颜色
:::

窗格的格子表只有一份，看它的客户端却可以有好几个，大小不同、能力不同。tmux 先按规则算出窗口该多大，再用每台终端自己的能力表，把格子表的变化翻译成那台终端听得懂的字节。 {.law}

这里有**两个 TERM**，很多颜色和按键问题都出在把它们搞混。外面那个是你的终端模拟器的类型，比如 <code>xterm-256color</code>：客户端自我介绍时把它和查到的 terminfo 能力一起交给服务器（第 4 章），<code>terminal-features</code> 和 <code>terminal-overrides</code> 选项可以补充或改正。里面那个是窗格里程序看到的 <code>TERM</code>，由 <code>default-terminal</code> 选项决定：源码默认值是 <code>screen</code>，从 3.3 版起编译时系统里有 <code>tmux-256color</code> 就用它（<code>configure.ac</code>）。vim 按里面的 TERM 给 tmux 发序列，tmux 解析成格子表，再按外面那台终端的能力重新编码；外面不支持 24 位真彩色，就换成最接近的 256 色（<code>tty.c</code> 调用 <code>colour_find_rgb</code>）。所以“颜色不对”要分开问：里面的 TERM 是不是 tmux 能懂的，外面的终端有没有被认出支持真彩色（<code>tmux info</code> 能看到最终的能力表）。

重画有两种。连上来、切窗口、改大小时，<code>screen-redraw.c</code> 把整个窗口画一遍；平时则是增量的：解析器每改一处格子表，<code>tty.c</code> 里对应的 <code>tty_cmd_*</code> 函数把这个改动翻译给每个正在看这个窗格的客户端，比如“在这里插入一行”“清掉到行尾”“写这几个字符”。如果某台终端缺少某种能力（比如 <code>tty_cmd_insertline</code> 发现它不能插入行），tmux 就退一步，把受影响的区域整块重画。

尺寸也要协调：窗口只能有一个大小。规则在 <code>resize.c</code> 的 <code>clients_calculate_size</code>：每个客户端报出列数和“行数减状态栏”，再按 <code>window-size</code> 选项取舍：<code>largest</code> 取各方向的最大值，<code>smallest</code> 取最小值，<code>latest</code>（3.1 版起的默认值）只看最近一次有动作的那个客户端，<code>manual</code> 不看客户端，用窗口自己的大小（<code>default-size</code> 默认 80×24）。客户端比窗口大，多出来的地方用点填满；比窗口小，只能看到一部分，tmux 跟着光标平移。

窗口大小定了，布局树再分给各个窗格。左右切一刀时，<code>layout.c</code> 的 <code>layout_split_sizes</code> 留一列画边框，右边的新窗格拿 <code>(宽+1)/2−1</code> 列，左边拿剩下的。然后服务器对每个窗格的主端做 <code>ioctl(TIOCSWINSZ)</code>，内核给窗格的前台进程组发 SIGWINCH（第 3 章）。从你拖动终端窗口到 vim 重排，信号走了一圈：tmux 客户端（SIGWINCH）→ 服务器（<code>MSG_RESIZE</code>）→ 窗格的 pts → vim（SIGWINCH）。

::: diagram dg-redraw keys=dg.redraw
cap: 图 8　一张格子表，画给两台不同的终端。服务器按 window-size 规则定下窗口大小，再用每台终端自己的能力表编码：大的终端多出来的地方填点，不支持真彩色的终端拿到 256 色。示意，不按比例。
aria: 示意图：上方是窗格的格子表，中间是 tmux 服务器，下方左右两个客户端框，分别标注终端大小、TERM 和能力，以及各自看到的效果
grid: 窗格的格子表（只有一份）
grids: 字符 + 属性 + 颜色，外加历史
srv: 服务器：定窗口大小，逐个编码
srvs: window-size；每个客户端一张能力表
ca: 客户端 A
cas: 200×50
cat: xterm-256color
cau: 多出来的地方填点
cb: 客户端 B
cbs: 80×24
cbt: screen
cbu: 真彩色降成 256 色
f1: 里面的 TERM：default-terminal
f2: 外面的 TERM：每个客户端自己的
f3: 尺寸：最大、最小、最近或手动
f4: 改了大小 → TIOCSWINSZ → SIGWINCH
f5: 颜色不对：两个 TERM 分开查
:::

::: lab ch8-model
model.title: 两个客户端，一个窗口
model.how: 选一种 window-size 规则，再拖动两台终端的列数（A 高 50 行，B 高 24 行，各有一行状态栏）。看窗口最后多大、左右两个窗格各分到几列，以及每台终端上是“刚好”“填点”还是“只看到一部分”。选 latest 时，再切换“最近按键的是”。
ctl.w: window-size
ctl.l: 最近按键的是
ctl.a: A 的列数
ctl.b: B 的列数
viz.aria: 两台客户端终端的示意，绿色是窗口里的两个窗格，金色竖线是窗格边框，灰点是窗口外填充的区域
v.term: 客户端 {id}：{sx}×{sy}
read.win: 窗口大小
read.panes: 左 + 边框 + 右
read.a: A 看到
read.b: B 看到
v.fit: 刚好
v.fill: 多出 {c} 列 {r} 行填点
v.crop: 看不到 {c} 列 {r} 行
say.latest: latest：窗口跟着最近按键的客户端 {who}，是 <em>{size}</em>；另一台要么填点要么只看到一角。
say.smallest: smallest：窗口取两者的最小值 <em>{size}</em>，谁都看得全，大屏幕上多出来的地方是点。
say.largest: largest：窗口取最大值 <em>{size}</em>，大屏幕用满了，小屏幕只看到一部分。
say.manual: manual：窗口不管客户端，保持 <em>{size}</em>（default-size）。
:::

默认的 latest 规则、A 最近按过键：窗口是 A 的 {=ch8.large}（50 行减一行状态栏），B 只有 80 列，有 {=ch8.hidden} 列看不到。改成 smallest，窗口变成 {=ch8.small}，两个窗格分成 {=ch8.smallSplit} 列，A 的屏幕右边多出 {=ch8.fill} 列点。这就是“两个人看同一个会话，屏幕上全是点”的来历，解决办法是改 <code>window-size</code>、给窗口开 <code>aggressive-resize</code>（只按正在看这个窗口的客户端算），或者用 <code>tmux attach -d</code> 把别的客户端踢掉。

模型忽略了像素尺寸（图片协议要用）、控制模式客户端为每个窗口单独报的大小、多行状态栏、窗格放大（zoom），以及 <code>aggressive-resize</code>。 {.take}

## 一条事件循环、前缀键和命令 {#ch9}

::: strings
toc: 事件循环、按键和命令
:::

整个服务器是一条线程上的一个事件循环：它同时盯着监听套接字、每个客户端的终端、每个窗格的主端、定时器和信号，谁就绪就处理谁。慢的客户端不能拖住别人，所以 tmux 宁可扔掉给它的输出，回头整屏重画。 {.law}

事件循环在本站讲过：一条线程等一大批文件描述符，内核用 epoll 或 kqueue 告诉它哪些已经就绪，它挨个处理再接着等；不用锁，代价是任何一件事都不能占着线程太久（[[how-nginx-handles-ten-thousand-connections#ch3|Nginx 的事件循环]]、[[how-redis-answers-in-microseconds#ch1|Redis 的单线程事件循环]]）。tmux 用 libevent 库：<code>proc.c</code> 的 <code>proc_loop</code> 反复调用 <code>event_loop(EVLOOP_ONCE)</code> 处理这一轮就绪的事件，然后调用 <code>server.c</code> 的 <code>server_loop</code>：先把命令队列里能执行的命令执行完，再进 <code>server_client_loop</code> 检查窗口大小、检查窗格缓冲（第 6 章那个“要不要暂停读”）、给需要重画的客户端重画。

::: diagram dg-loop keys=dg.loop
cap: 图 9　tmux 服务器事件循环的一轮。libevent 等待所有文件描述符、定时器和信号；就绪的事件各自回调；然后执行命令队列，最后统一检查尺寸和重画。示意，不按比例。
aria: 示意图：从上到下四个阶段，等待事件、回调、执行命令队列、检查尺寸并重画，右侧虚线箭头回到第一阶段
wait: event_loop：一起等
waits: libevent，底下是 epoll 或 kqueue
src1: · 监听套接字：新客户端连上来
src2: · 客户端终端：按键；窗格主端：输出
src3: · 定时器（状态栏、慢客户端）和信号
cb: 回调：读按键、读窗格、解析
cbs: 窗格输出 → 解析器 → 格子表
cmdq: server_loop：执行命令队列
cmdqs: 按键绑定、配置文件、tmux 命令
draw: server_client_loop：尺寸和重画
draws: 只把变了的地方写给客户端
f1: 一条线程，不用锁；一件事不能占太久
f2: 写不出去的客户端，不能拖住别人
:::

“写不出去的客户端”是个真问题。你在很慢的网络上连着 tmux，窗格里有人 <code>cat</code> 了一个大日志：服务器每秒解析几百 KB，发给你的却每秒只能流出几十 KB。老实排队的话队列越来越长，按 Ctrl+C 要等很多秒才看到效果。<code>tty.c</code> 设了两道阈值，都和这台终端的格子数有关：

- 输出缓冲攒到 <code>TTY_BLOCK_START</code> = 1 + 列×行×8 字节时（80×24 的终端是 {=ch9.start} 字节），整个缓冲**直接扔掉**，标记“阻塞”，之后给这个客户端的输出只计数、不排队； {#tb1}
- 每 100 毫秒检查一次：这段时间里被扔掉的字节如果少于 <code>TTY_BLOCK_STOP</code> = 1 + 列×行÷8（{=ch9.stop} 字节），说明那边安静下来了，解除阻塞，**整屏重画一次**；否则再等 100 毫秒。 {#tb2}

扔掉不会丢信息，因为真正的状态在格子表里，重画一次就追上了。

::: lab ch9-model
model.title: 一个慢客户端：排队，还是扔掉重画
model.how: 拖动“窗格输出速度”和“网络带宽”，看给慢客户端的输出缓冲怎样变化。窗格前 1 秒一直在输出，然后停下。金线是 tmux 的做法，红线是假如老实排队，紫色是被阻塞的时段。
ctl.r: 窗格输出速度
ctl.bw: 网络带宽
cv.aria: 横轴是时间 0 到 2 秒，纵轴是等着发给慢客户端的字节数；金线是 tmux 的缓冲，红线是不丢弃时的队列，紫色区域是阻塞时段
cv.x: 时间（毫秒）
cv.y: 待发送字节
cv.start: TTY_BLOCK_START
cv.stop: 输出停止
lg.tmux: tmux：攒到阈值就扔掉，之后重画
lg.naive: 假如老实排队
lg.block: 阻塞中
read.max: 最多积压
read.lag: 最大落后
read.drop: 扔掉的字节
read.naive: 老实排队会落后
say.block: 在 <em>{at}</em> 毫秒缓冲越过 {start} 字节，tmux 扔掉它并开始阻塞；输出停下后，最后一屏在 <em>{last}</em> 毫秒到达。老实排队的话要落后 {naive}。
say.keep: 网络跟得上：缓冲从没攒到 {start} 字节，什么也不用扔。
:::

默认的窗格每秒输出 {=ch9.rate} kB、网络每秒只走 {=ch9.bw} kB：第 {=ch9.blockAt} 毫秒缓冲越过阈值，tmux 扔掉它、进入阻塞，积压最多 {=ch9.maxOut} 字节，也就是最多落后约 {=ch9.maxLag} 秒；输出停下后，最后一屏在第 {=ch9.lastScreen} 毫秒到达。老实排队的话，队列最长 {=ch9.naiveMax} 字节，要落后 {=ch9.naiveLag} 秒。这就是在 tmux 里 <code>cat</code> 一个大文件时，慢网络上看到的是“画面跳一下”而不是“没完没了地滚”。

按键走的是同一个循环。服务器从客户端的终端读到原始字节，<code>tty-keys.c</code> 把它们认成按键：方向键上是三个字节 <code>ESC [ A</code>，可单独按一下 Esc 也是 <code>ESC</code>，服务器只能等一会儿，看后面还有没有字节。这段等待就是 <code>escape-time</code>，3.5 版起默认 {=ch9.escape} 毫秒，之前是 500 毫秒，这曾经是 vim 用户在 tmux 里按 Esc 觉得“慢半拍”的原因。

认出来的键去查**键表**。默认查 <code>root</code> 表，大部分键直接写进当前窗格的主端；按下前缀键（默认 Ctrl+B）切到 <code>prefix</code> 表，下一个键查这张表：<code>%</code> 左右切分、<code>d</code> 分离、<code>[</code> 进复制模式。复制模式有自己的键表，在格子表和历史上移动、选中文本，放进粘贴缓冲，或用 OSC 52 交给外面终端的剪贴板。

::: diagram dg-keys keys=dg.keys
cap: 图 10　按键在几张键表之间走。没有前缀时查 root 表；前缀键把下一个键送到 prefix 表，执行完回到 root；进了复制模式，按键查复制模式的表，直到退出。示意，不按比例。
aria: 示意图：从上到下三个方框，root 键表、prefix 键表、复制模式键表，箭头标注前缀键 Ctrl+B 和左方括号，左侧虚线表示回到 root
root: root 表
roots: 大多数键直接写进窗格
pfx: Ctrl+B
prefix: prefix 表
prefixs: % 切分 · d 分离 · c 新窗口
lb: [
copy: copy-mode(-vi) 表
copys: 在格子表和历史上移动、选中
f1: 每个绑定的另一头都是一条命令
f2: bind-key -T 表名 键 命令
f3: 配置文件 = 启动时执行的一串命令
f4: 按键、脚本、tmux 命令：同一套命令
:::

键的另一头永远是一条**命令**：<code>split-window</code>、<code>send-keys</code>、<code>set-option</code>……3.8a 的命令表（<code>cmd.c</code>）里有 92 条。<code>~/.tmux.conf</code> 只是服务器为第一个客户端依次执行的一串命令；你在 shell 里敲 <code>tmux split-window</code>，同一条命令进同一个队列。所以“写脚本控制 tmux”和“用键盘操作 tmux”是同一件事。

模型假设网络带宽恒定、发给客户端的字节和窗格输出一样多、整屏重画按“列×行”个字节算，这三条都是为了演示而定的，不是 tmux 的数字；阈值和 100 毫秒的定时器才是源码里的。真实的事件循环里还有状态栏定时刷新（<code>status-interval</code> 默认 15 秒）、各种钩子和通知。 {.take}

## 它管不到的地方，以及前沿 {#ch10}

::: strings
toc: 管不到的地方与前沿
:::

tmux 只在一个前提下保住会话：服务器进程还活着。重启、被杀、套接字被删、权限放宽，都在这个前提之外；网络本身的慢和断，它也不管。这几年的新东西多在界面上，服务器、会话、窗口、窗格这套骨架没有变。 {.law}

先把边界一条条列出来，每条都能从前面几章推出来。

- **机器重启，什么都不剩。**格子表、历史、窗格里的程序全在内存里，服务器一死，所有主端一起关闭，每个窗格收到挂断（第 6 章）。第三方插件 tmux-resurrect 和 tmux-continuum 能把布局、当前目录和部分程序的命令行定期写盘，重启后照着再开一遍；它恢复的是“样子”，不是进程的内存状态。 {#lim1}
- **系统可能替你“打扫”。**有的 Linux 系统上，systemd-logind 可以配置成在用户最后一次登出时结束他的全部进程（<code>KillUserProcesses</code>），tmux 服务器也在其中。这个默认值在 systemd 的历史上改过、各发行版不一，我凭记忆写这一条，没有核对版本。遇到时，光开 <code>loginctl enable-linger</code> 通常不够（登录会话里的进程照样被清掉），常见做法是用 <code>systemd-run --scope --user tmux</code> 把服务器启动在登录会话之外，或者请管理员关掉这个选项。 {#lim2}
- **套接字被删了，服务器还在。**有的系统会定期清理 <code>/tmp</code>，把套接字文件删掉。服务器还在跑，可新客户端找不到它，<code>tmux ls</code> 报“没有服务器”。<code>server.c</code> 里给这种情况留了后门：向服务器进程发 SIGUSR1，它会重新创建套接字。 {#lim3}
- **能连上套接字，就能以你的身份做任何事。**任何能连上这个套接字的进程，都能 <code>send-keys</code> 往你的 shell 里敲命令。所以 tmux 坚持目录 0700、拒绝“其他用户”可访问的目录（第 4 章）。要和别的用户共享会话，先用 <code>-S</code> 把套接字放在对方也能访问的地方并设好权限；从 3.3 版起光这样还不够，服务器默认拒绝其他用户的连接，还要用 <code>server-access</code> 命令把对方加进允许名单，可以只给只读权限。 {#lim4}
- **tmux 里套 tmux。**两层都认 Ctrl+B，外层先截走。办法是按两次前缀（<code>send-prefix</code> 把一个转给里层），或者给两层设不同的前缀。 {#lim5}
- **网络慢和网络断，它不管。**断了你还得重新 ssh、重新 attach；延迟高时每个字都要等一个来回。mosh 管的是这一半：用 UDP，两头各维护一份屏幕状态、只同步差异，换了 IP 也能接着用，还在本地先“猜”着回显。mosh 保住连接，tmux 保住会话，很多人一起用。 {#lim6}

### 已确立 {#h.est .sub3}

- **<code>escape-time</code> 默认值从 500 毫秒降到 10 毫秒**：3.5 版（2024 年 9 月 27 日发布），见 CHANGES。第 9 章的数字取自 3.8a 的 <code>options-table.c</code>。 {#e1}
- **<code>server-access</code> 和更细的多用户权限**：3.3 版（2022 年 6 月 1 日发布）。同一版起，编译时优先用 <code>tmux-256color</code> 作为 <code>default-terminal</code>。 {#e2}
- **骨架没变**：本文讲的客户端—服务器拆分、imsg 消息、会话—winlink—窗口—窗格的结构、每窗格一台伪终端，在 3.8a 的源码里仍是这个样子；<code>window-size</code> 的 <code>latest</code> 规则从 3.1 版起是默认值。 {#e3}

### 已演示 {#h.demo .sub3}

- **浮动窗格**：3.7 版（2026 年 6 月 26 日发布）加入“浮在布局之上、但和普通窗格一样能跑程序”的浮动窗格，发布说明自己称之为“早期版本，功能相当有限”。3.8 版（2026 年 9 月 9 日）补上了用命令移动和缩放、模态窗格、浮动与平铺互转，布局字符串也换成了能描述浮动窗格的 JSON 子集格式。3.8a（2026 年 12 月 9 日）修了一批相关的崩溃和重画问题。 {#d1}
- **主题和终端主题检测**：3.8 版内置亮、暗两套配色，会询问外面的终端用的是亮色还是暗色主题，并把它报告给窗格里的程序。 {#d2}
- **事件和 shell 集成**：3.8 版把钩子改成内部事件，<code>OSC 133</code> 序列（shell 用来标出“提示符在这里、命令从这里开始、在这里结束”）会触发 <code>pane-command-started</code> 等事件。这让 tmux 能知道窗格里的一条命令什么时候跑完。 {#d3}

### 某方声称 {#h.claim .sub3}

- **mosh 的作者**（温斯坦和巴拉克里希南，2012 年 USENIX 年度技术会议论文）称，本地预测回显让高延迟链路上的打字感觉接近本地。这是作者对自己系统的评测，我没有重读原文核对数字，所以不引数字。 {#c1}
- **一些新的复用器和终端**，比如 Zellij，以及自带分屏和会话的终端模拟器，称能在某些场景替代 tmux。“本机分屏”上它们确实重叠；“断线后在服务器上活下来”仍取决于有没有一个不依赖终端的进程，读各家说法时先看这一条。 {#c2}

这一章的日期都取自 tmux 仓库的 CHANGES 文件和 GitHub 发布页（2026 年 12 月 10 日查看）；systemd、mosh 和其他项目的说法来自我的记忆，没有逐条核对。 {.take}

## 用 tmux 时，这意味着什么 {#ch11}

::: strings
toc: 用的时候问几件事
:::

把前十章压成几条习惯：长任务开在 tmux 里；找不到会话时先找服务器和套接字；颜色和按键不对时分开查里外两个 TERM；记住 tmux 只活到服务器死为止。 {.law}

{.qs}
- **长任务一律先开 tmux。**<code>tmux new -s train</code>，在里面跑；要走就 Ctrl+B 再按 d，或者直接合上盖子，断线也只是客户端死了（第 6 章）。回来 <code>tmux attach -t train</code>。 {#q1}
- **“会话不见了”，先问服务器在不在，再问套接字对不对。**<code>pgrep -u $USER tmux</code> 看服务器进程；用了 <code>-L</code>、<code>-S</code>、别的 <code>TMUX_TMPDIR</code>，或用 <code>sudo</code> 换了用户，连的就是另一个服务器（第 4 章）。进程在而 <code>tmux ls</code> 说没有服务器，多半是 <code>/tmp</code> 被清理了，发 SIGUSR1 让它重建套接字（第 10 章）。 {#q2}
- **颜色、斜体、按键不对，分开查两个 TERM。**窗格里 <code>echo $TERM</code> 应该是 <code>tmux-256color</code> 或 <code>screen-256color</code> 一类；外面的终端是否被认出支持真彩色，用 <code>tmux info</code> 看；在 vim 里按 Esc 慢半拍，看 <code>escape-time</code>（第 8、9 章）。 {#q3}
- **屏幕上一片点，是尺寸规则在起作用。**另一台更小的终端也连着同一个会话；<code>tmux attach -d</code> 把它踢掉，或者改 <code>window-size</code>、开 <code>aggressive-resize</code>（第 8 章）。 {#q4}
- **输出刷屏时别慌。**Ctrl+C 照样很快生效，慢网络不会把你拖在一长串旧输出后面（第 9 章）；翻看之前的输出进复制模式，能翻多远由 <code>history-limit</code> 决定，调大它每个窗格就多占内存。 {#q5}
- **要扛过重启的任务，别只靠 tmux。**交给服务管理器，或者让程序自己定期存盘（第 6、10 章）。 {#q6}
- **共享会话前想清楚权限。**能连上套接字就能往你的 shell 里敲命令；和同事一起看，套接字放在对方够得着的地方，再用 <code>server-access</code> 只给只读（第 10 章）。 {#q7}

一句话：tmux 没有让网络变稳，它只是把你的程序搬进了一台它自己握着的终端，而它自己不属于任何一台会消失的终端；断线时死掉的，只是一个借来的窗口。 {#sum .sum}

延伸阅读：[[how-the-os-talks-to-hardware]]（系统调用、文件描述符和 epoll），[[how-virtual-memory-works]]（<code>fork</code> 为什么便宜），[[how-nginx-handles-ten-thousand-connections]]（另一个单线程事件循环），[[how-containers-isolate-a-process]]（进程、会话和信号在容器里的样子）。 {#links}

::: footer
**来源。**tmux 3.8a（2026 年 12 月 9 日发布，github.com/tmux/tmux 标签 <code>3.8a</code>）源码：<code>tmux.c</code>（<code>make_label</code>：<code>/tmp/tmux-UID</code>、0700、权限检查）、<code>tmux.h</code>（<code>TMUX_SOCK</code>、<code>TMUX_SOCK_PERM</code>、<code>TMUX_TERM</code>，以及 <code>struct session</code>、<code>winlink</code>、<code>window</code>、<code>window_pane</code>）、<code>proc.c</code>（<code>proc_fork_and_daemon</code>、<code>proc_loop</code>）、<code>client.c</code>（<code>client_send_identify</code>、<code>client_signal</code>）、<code>server.c</code>（<code>server_loop</code>、<code>server_update_socket</code>、SIGUSR1）、<code>server-client.c</code>（<code>server_client_dispatch_identify</code>、<code>server_client_check_pane_buffer</code>）、<code>spawn.c</code>（<code>spawn_pane</code>、<code>fdforkpty</code>）、<code>window.c</code>（<code>window_pane_read_callback</code>）、<code>input.c</code>（解析器，开头注释引用 vt100.net 上 Paul Williams 的 DEC ANSI 解析器）、<code>grid.c</code>、<code>tty.c</code>（<code>tty_start_tty</code>、<code>tty_read_callback</code>、<code>TTY_BLOCK_START</code>、<code>TTY_BLOCK_STOP</code>、<code>TTY_BLOCK_INTERVAL</code>、<code>tty_add</code>、<code>tty_block_maybe</code>、<code>tty_timer_callback</code>、<code>tty_cmd_insertline</code>）、<code>resize.c</code>（<code>clients_calculate_size</code>）、<code>layout.c</code>（<code>layout_split_sizes</code>）、<code>options-table.c</code>（<code>history-limit</code> 2000、<code>escape-time</code> 10、<code>window-size</code> latest、<code>exit-empty</code> 1、<code>default-size</code> 80x24、<code>status-interval</code> 15、<code>prefix</code> C-b）、<code>cmd.c</code>（命令表）、<code>configure.ac</code>（<code>DEFAULT_TERM</code>）、<code>CHANGES</code>；tmux(1) 手册页。终端、会话、进程组和信号：W. R. Stevens、S. Rago，《UNIX 环境高级编程》第 3 版第 9 章（进程关系）、第 10 章（信号）、第 18 章（终端 I/O）、第 19 章（伪终端）；bash 手册“Signals”一节；Linux <code>drivers/tty/n_tty.c</code> 与 <code>tty_jobctrl.c</code>。GNU Screen、tmux 的起始年份，mosh 论文和 systemd-logind 的说法凭记忆写成，未逐条核对。

**模型。**第 1 章：一张进程表加四条规则（挂断时内核给会话首进程发 SIGHUP；交互式 bash 退出前转发给作业；nohup 忽略 SIGHUP；tmux 客户端收到 SIGHUP 退出、服务器读到文件结束就丢掉客户端）。第 2 章：Linux 行规程输入处理的一个子集。第 5 章：按引用计数增删的会话、winlink、窗口、窗格。第 7 章：vt100.net 状态机的一个子集，只懂 ASCII。第 8 章：<code>clients_calculate_size</code> 与 <code>layout_split_sizes</code> 的规则。第 9 章：阻塞阈值和 100 毫秒定时器取自源码；输出速度、恒定带宽、发给客户端的字节数和整屏重画的大小是模型的假设。这篇文章由 Claude（Anthropic 的 AI）写成，尚未经过人工评审。
:::
