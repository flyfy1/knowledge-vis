---
lang: zh
title: Kubernetes 怎么让集群自己保持想要的样子 · 一篇可以动手的长文
desc: kubectl apply 一份 YAML 之后，三个副本出现在三台机器上，挂掉一个又自己补上。背后没有总指挥，只有一群各管一段的控制循环：对象只写“想要什么”，API server 和 etcd 保存唯一的真相并推送变化，控制器补上差距，调度器先筛后打分，kubelet 把 Pod 变成进程，kube-proxy 把一个虚拟 IP 分给后端。按 Kubernetes v1.34 的设计讲清这场接力，五个可动手的模型：删 Pod、断节点、暂停控制器，看集群自己收敛。
---

::: strings
nav.back: ← 知识索引
nav.lang: 语言
toc.label: 目录
toc.title: 目录
u.pct: {v}%
u.s: {v} 秒
u.ms: {v} 毫秒
u.pods: {v} 个
u.x: {v} 倍
:::

# Kubernetes 怎么让集群自己保持想要的样子 {#hero}

::: strings
kicker: 计算机 · 软件原理 · 一篇可以动手的长文
:::

<code>kubectl apply</code> 一份 YAML 之后，谁在什么时候做了什么，<br>才让三个副本出现在三台机器上，挂掉一个又自己补上？ {.sub}

很多人把 Kubernetes 想成一个“很聪明的调度器”：你说要跑什么，它算好放哪儿，然后盯着。真实的结构恰好相反：没有总指挥，只有一张写着“想要什么样子”的表，和一群各管一小段的程序，每个只盯着和自己有关的几行，现实和表不一样就改一点，然后继续盯。这篇按顺序拆开：对象为什么只写目标（第 1 章）；API server 和 etcd 怎样保存唯一的真相并推送变化（第 2 章）；一次 <code>kubectl apply</code> 引发的接力（第 3 章）；控制器内部的缓存、队列和水平触发（第 4 章）；调度器的筛选和打分（第 5 章）；kubelet 怎样把 Pod 变成进程、又把它赶走（第 6 章）；滚动更新的算术（第 7 章）；一个不存在的 IP 怎样分流（第 8 章）；自定义资源和 operator（第 9 章）；然后是前沿，和出问题时先问的三件事。 {.lead}

这篇文章由 AI（Claude）按要求从自己的知识写成，以 **Kubernetes v1.34**（2025 年 8 月发布）的设计为准，没有在这个版本的源码上逐行复核；文中引用的默认值和源码包名都按作者所知写出，<code>BRIEF.md</code> 把每一条列成待核对清单。五个实验都是玩具模型：动作顺序和判断规则照着真实控制器写，时间上的假设（比如容器多久就绪）会在图注里标明。读之前最好知道容器是什么：命名空间、cgroups 和容器网络在[[how-containers-isolate-a-process]]里讲过，这里只链接不重讲；etcd 内部的 Raft 共识留给本系列后面专门拆 etcd 的一篇；“反馈控制”这个一般概念见[[inverted-pendulum#step2|反馈与控制]]。 {.note}

## 声明而不是命令：一个对象 = spec + status {#ch1}

::: strings
toc: 声明而不是命令
:::

在 Kubernetes 里你不下命令，你只写下“想要的样子”；系统里的每个部件都在不停地把“现在的样子”往那边推。 {.law}

先看一个最常见的场景。你有一个网页服务，想跑三份副本，于是写了一份 YAML：<code>kind: Deployment</code>，<code>replicas: 3</code>，Pod 模板里写着镜像 <code>web:1.0</code>、0.5 核 CPU 和 1 GiB 内存。敲下 <code>kubectl apply -f web.yaml</code>，命令立刻返回一行 <code>deployment.apps/web created</code>，这时三个副本一个都还没起来。<code>kubectl</code> 做的事情只有一件：把这份描述交给 API server，存进数据库。它没有登录任何一台机器，也没有调用“启动容器”这样的函数。

这就是“声明式”。命令式的做法是“在 A 机器上启动一个 web 进程，再在 B 机器上启动一个”，每一步都是动作；声明式只说结果：“应该有三个 <code>web:1.0</code> 在跑”。区别在出事时显出来：一台机器重启了，命令式系统里那条“启动”命令早已执行过，没人会再执行；声明式系统里“应该有三个”一直存在数据库里，任何时候有人去比较，就会发现只剩两个，补上一个。

Kubernetes 把这个想法落实成固定的对象格式。每个对象有四块：<code>apiVersion</code> 和 <code>kind</code> 说它是什么类型；<code>metadata</code> 是名字、命名空间、标签和系统维护的字段（如 <code>uid</code> 和下一章的主角 <code>resourceVersion</code>）；<code>spec</code> 是你要的；<code>status</code> 是系统观察到的。约定很严格：<code>spec</code> 归用户，<code>status</code> 归控制器。你把 <code>spec.replicas</code> 从 3 改成 5，控制器读到差距，开始建 Pod，把进展写进 <code>status.readyReplicas</code>。这两者之差，就是整个系统所有工作的来源。

::: diagram dg-object keys=dg.object
cap: 图 1　一个 Deployment 对象的三块：metadata 标明身份和版本号，spec 是你写下的目标，status 是控制器写回的观察。两者之间的差距驱动整个系统（示意）。
aria: 示意图：一个 Kubernetes 对象分成 metadata、spec 和 status 三块，spec 由用户写，status 由控制器写
md: metadata
mdd: name: web · resourceVersion: 1042
sp: spec
spd: replicas: 3 · image: web:1.0
spw: 你写：想要的样子
st: status
std: readyReplicas: 2 · conditions
stw: 控制器写：看到的样子
gap: spec 与 status 的差 = 还要做的事
:::

这套设计不是凭空来的。Kubernetes 之前，Google 内部用了十多年的集群系统叫 Borg（Verma 等，EuroSys 2015）；2016 年 Burns、Grant、Oppenheimer、Brewer 和 Wilkes 在 ACM Queue 上写了《Borg, Omega, and Kubernetes》，回顾三代系统的教训。其中几条几乎直接成了 Kubernetes 的形状：所有组件只通过一个 API 服务读写共享状态，不各自直连存储；用可任意组合的标签（label）分组，不把副本编号写死；每个 Pod 一个独立 IP，不让同一台机器上的进程抢端口。共同点是：把“状态是什么”放在所有人都能看的地方，把“怎么到达”拆给许多独立的小循环。

<code>kubectl apply</code> 本身也有讲究。你在 YAML 里写了 <code>replicas: 3</code>，自动扩缩容（HPA）后来把它改成 5，你再 apply 同一个文件，谁说了算？早期客户端在对象上存一份“上次 apply 的内容”做三方合并；服务端 apply（v1.22 起正式可用）在 <code>metadata.managedFields</code> 里记下每个字段归哪个“管理者”，两个管理者改同一字段时报冲突，要求一方明确放弃。可见 <code>spec</code> 也是协商出来的。

把系统想成一个[[inverted-pendulum#step2|反馈回路]]会很顺：<code>spec</code> 是设定值，<code>status</code> 是测量值，控制器是执行机构。不过大多数 Kubernetes 控制器并不做连续的比例调节，它们更像一个开关：差几个就补几个，多几个就删几个。少数例外（比如第 9 章会提到的 HPA）才真的按比例算。 {.take}

## API server 与 etcd：唯一的真相，和它的版本号 {#ch2}

::: strings
toc: API server 与 etcd
:::

所有组件都只和 API server 说话，API server 是唯一读写 etcd 的进程；每次写入都带一个递增的版本号，冲突靠版本号检测，变化靠 watch 推送。 {.law}

<code>kubectl apply</code> 的请求去了 API server（<code>kube-apiserver</code>），一个可以跑好几份的无状态 HTTP 服务。它背后的 etcd 是一个小型强一致键值库，集群里所有对象都序列化后存在里面，键大致像 <code>/registry/deployments/default/web</code>。etcd 通常 3 或 5 个成员，靠 Raft 共识让多数成员确认每次写入，坏掉少数也不丢数据（多数派的一般道理见[[distributed-systems#step0|副本与 quorum]]；Raft 在 etcd 里的实现，本系列后面单独拆）。除了 API server，没有组件直连 etcd，调度器和 kubelet 都不连。

一个写请求要过几道关卡。先是认证：你是谁，靠证书或令牌。再是鉴权：你能不能对这类对象做这个动作，通常由 RBAC 决定。然后是准入：变更型插件可以改写对象，比如给 Pod 补上默认容忍和服务账号；接着按模式校验；再经过只能拒绝、不能改写的校验型准入，管理员的策略和各种 webhook 挂在这里。全部通过才写进 etcd。

::: diagram dg-apiserver keys=dg.apiserver
cap: 图 2　一次写请求在 API server 里的路径：认证、鉴权、准入、写入 etcd，然后通过 watch 推给所有关心这类对象的组件（示意）。
aria: 示意图：写请求依次经过认证、鉴权、变更准入与校验、写入 etcd，最后由 watch 缓存推送给订阅者
a1: 认证 authentication
a1s: 证书或令牌：你是谁
a2: 鉴权 authorization
a2s: RBAC：你能不能做这件事
a3: 准入 admission
a3s: 先改写补默认值，再校验，可拒绝
a4: etcd 写入
a4s: 多数成员确认，版本号 +1
a5: watch 缓存
a5s: 把这次变化推给所有订阅者
foot: 只有 API server 读写 etcd
:::

每个对象的 <code>metadata.resourceVersion</code> 实际取自 etcd 的修订号：etcd 每提交一次写入，全局修订号加一。规范要求客户端把它当成不透明字符串，只比较相等。它的第一个用途是**乐观并发**：读对象时记下版本号，更新时原样带回；这期间别人改过，版本号对不上，API server 返回 <code>409 Conflict</code>，你重读、重改、再提交。没有锁，代价是偶尔重试；client-go 有个 <code>RetryOnConflict</code> 专做这件事。

第二个用途是 **watch**。任何客户端都可以说“从版本号 1042 开始，把 Deployment 的每一次变化推给我”，API server 就保持这条连接，按顺序推送 <code>ADDED</code>、<code>MODIFIED</code>、<code>DELETED</code> 事件，每个事件带着对象的完整新内容和新版本号。为了不让成百上千个 watcher 压垮 etcd，API server 对每种资源只向 etcd 开一条 watch，在内存里维护一份“watch 缓存”，再从缓存扇出给所有客户端。

历史不能无限保存。API server 默认每 {=ch2.compact} 分钟让 etcd 压缩一次旧修订。一个断线很久的客户端想“从版本号 1042 继续”，如果 1042 已经被压缩掉，就会收到 <code>410 Gone</code>，意思是“我不记得那么早的事了”，客户端只能重新 LIST 一次全量，再从新的版本号开始 watch。这个 LIST 再 WATCH 的模式，是下一章每个组件、第 4 章每个控制器的起点。

etcd 也有上限：单个请求默认约 1.5 MiB，所以单个对象不能太大；数据库空间默认配额约 2 GiB，可以调大，但官方建议不超过 8 GiB 左右。所以不该把大文件塞进 ConfigMap，超大集群最先吃力的也往往是 API server 和 etcd，而不是机器。 {.take}

## 一次 kubectl apply 的接力：谁也不直接调用谁 {#ch3}

::: strings
toc: 一次 apply 的接力
:::

从一份 YAML 到三个在跑的容器，中间经过五六个组件，但没有一个组件调用另一个：每个组件只 watch API server，看到和自己有关的变化就写回一点东西，下一个组件看到这点东西再接着做。 {.law}

回到那三个副本。<code>kubectl apply</code> 返回后的几秒里，第一棒是 **Deployment 控制器**，它跑在 <code>kube-controller-manager</code> 进程里，watch 所有 Deployment。它看到新来的 <code>web</code>，没有哪个 ReplicaSet 的模板和它一致，于是建一个 ReplicaSet，名字是 <code>web-</code> 加模板哈希，<code>replicas: 3</code>，<code>ownerReferences</code> 指向这个 Deployment。第二棒是 **ReplicaSet 控制器**：新 ReplicaSet 下一个 Pod 都没有，于是建三个 Pod 对象。这时它们只是数据库里的三条记录，<code>spec.nodeName</code> 为空，没有机器知道它们。

第三棒是**调度器**（<code>kube-scheduler</code>）：它 watch <code>nodeName</code> 为空的 Pod，给每个挑一台机器，写一个 binding 把 <code>nodeName</code> 填上。第四棒是**目标机器上的 kubelet**：每台机器的 kubelet 只 watch 分给自己的 Pod，看到新的就让容器运行时跑起来，把状态写回 <code>status</code>。第五棒是 **EndpointSlice 控制器**：Pod 的标签对得上某个 Service 的选择器，就把它的 IP 写进 EndpointSlice，并标明是否就绪。最后每台机器上的 **kube-proxy** 看到 EndpointSlice 变了，更新转发规则，流量才流向就绪的新 Pod。

::: diagram dg-relay keys=dg.relay
cap: 图 3　一次 apply 的接力。每一棒都只和右侧的 API server 打交道：读到上一棒写下的东西，写下自己的那一点（示意，不按时间比例）。
aria: 示意图：kubectl、Deployment 控制器、ReplicaSet 控制器、调度器、kubelet 和 EndpointSlice 控制器各自读写 API server，彼此不直接通信
r1: kubectl apply
r1s: 写入 Deployment：replicas 3
r2: Deployment 控制器
r2s: 看见 Deployment，建 ReplicaSet
r3: ReplicaSet 控制器
r3s: 看见 ReplicaSet，建 3 个 Pod
r4: 调度器
r4s: 看见无主 Pod，写 nodeName
r5: kubelet（每台机器一个）
r5s: 看见分给自己的 Pod，起容器
r6: EndpointSlice 控制器
r6s: 看见 Pod 就绪，加进 Service
api: 右边竖条 = API server（背后是 etcd）
:::

《Borg, Omega, and Kubernetes》把这种结构叫做“编舞”而不是“指挥”：没有中心程序按顺序调用各个步骤，每个舞者只看舞台上的状态决定下一步。好处是任何一棒都可以单独坏掉、重启、升级，醒来后重新看一遍舞台就行。坏处是没有一个地方能看到“流程走到哪了”，排查时要沿着对象一条条看：Deployment 和 ReplicaSet 的 <code>status</code>、Pod 的 <code>events</code>。

下面的实验把接力缩小到三台机器、一个 ReplicaSet。每个参与者每秒按顺序动一次：kubelet 汇报心跳、起停容器；节点生命周期控制器检查心跳；ReplicaSet 控制器做它唯一的计算，**活着的 Pod 数减去 <code>spec.replicas</code>**，少了就建，多了就删；调度器给新 Pod 找机器。每次写入版本号加一，下方日志就是 watch 推出的事件流。

::: lab ch3-model
model.title: 一个小集群的控制循环：删 Pod、断节点、暂停控制器
model.how: 先选一个动作（都发生在第 20 秒），再拖动“时间”看那一刻的集群；曲线是就绪副本数，红线是动作时刻。试试“节点断电”，再勾上“控制器停 60 秒”删两个 Pod。
ctl.act: 第 20 秒发生
act.del1: 删 1 个 Pod
act.del2: 删 2 个 Pod
act.crash: 容器崩溃
act.node: 节点断电
act.scale5: 副本改成 5
act.scale1: 副本改成 1
ctl.pause: 控制器停 60 秒（第 10–70 秒）
ctl.t: 时间
cv.aria: 上半部分是三台节点和未调度区里的 Pod，下半部分是就绪副本数随时间的曲线
cv.unsched: 未调度
cv.down: 断电
cv.x: 时间（秒）
cv.y: 就绪副本
log.aria: 截至当前时刻 watch 推出的最近八个事件
log.none: （第 0 秒以来还没有写入）
read.ready: 就绪 / 期望
read.rv: 当前 resourceVersion
read.conv: 动作后多久恢复
read.made: 新建的 Pod
say.before: 还没到第 20 秒：三个副本各在一台机器上，控制器每秒比较一次，差距是 0，所以什么也不做。把时间拖过红线看看。
say.del1: 删掉的 Pod 先被打上删除时间戳，ReplicaSet 控制器同一秒就不再算它，差距变成 −1，于是新建 1 个 Pod；调度器下一秒给它找到机器，容器起来后，<em>{conv} 秒</em>回到 3 个就绪。
say.del2: 两个 Pod 同时被删，差距是 −2，控制器一次建 2 个，不需要先看到两条删除事件再分两次处理；<em>{conv} 秒</em>后回到 3 个就绪。
say.crash: 容器崩溃不等于 Pod 被删：Pod 对象还在，kubelet 在同一个 Pod 里重启容器（重启次数 {restarts}），ReplicaSet 控制器始终看到 3 个活着的 Pod，什么也不做；<em>{conv} 秒</em>后恢复。
say.node: 机器断电后，前 <em>{drop} 秒</em>没有任何人知道，就绪数仍然是 3；心跳超时后节点变成 NotReady，上面的 Pod 被标成未就绪，但还要等容忍时间过去才被驱逐。直到动作后 <em>{first} 秒</em>才建出替身，<em>{conv} 秒</em>才回到 3 个就绪。
say.scale5: 你只改了一个数字。控制器算出差距 −2，建 2 个新 Pod，调度器把它们放到当前最空的机器上；<em>{conv} 秒</em>后 5 个就绪。
say.scale1: 差距是 +2，控制器挑 2 个删掉：先挑没调度的、没就绪的，再挑和别人挤在同一台机器上的、较新的。这里条件都打平，按名字取了两个。
say.pause: 控制器停着时，删除照样发生（kubelet 不受影响），但没人补。第 70 秒控制器回来，不需要知道错过了哪些事件，只看现在：少几个，一次补几个。动作后 <em>{conv} 秒</em>恢复。
:::

默认的“删 1 个 Pod”里，替身同一秒就被创建，{=ch3.del1Conv} 秒后回到 3 个就绪，其中 {=ch3.startup} 秒是模型假设的启动和就绪时间，真实集群里取决于镜像是否已在机器上、程序启动多快、就绪探针怎么配。“容器崩溃”不同：Pod 还是那个 Pod，重启次数加一，{=ch3.crashConv} 秒后恢复，ReplicaSet 控制器全程没动。所以 <code>kubectl get pods</code> 里 <code>RESTARTS</code> 在涨，Pod 名字却不变。

最值得看的是“节点断电”。断电的机器发不出“我要死了”的消息，所以没有组件收到通知。kubelet 平时定期续租一个 Lease 对象当心跳；节点生命周期控制器发现心跳超过宽限期（多年默认 {=ch3.grace} 秒，较新版本约 50 秒）没更新，才把节点标成 NotReady、上面的 Pod 标成未就绪，并给节点打上 <code>NoExecute</code> 污点。每个 Pod 默认带着“容忍这个污点 {=ch3.toler} 秒”的规则（由准入插件自动加上），所以还要再等五分钟才驱逐。模型里就绪数在动作后 {=ch3.nodeDrop} 秒才下降，替身在 {=ch3.nodeNew} 秒才建出，{=ch3.nodeConv} 秒才恢复。这个等待是故意的：网络一抖就赶走所有 Pod，代价往往更大；需要更快的应用可以把自己的容忍时间写短。

再看“控制器停 60 秒、删 2 个 Pod”。控制器第 70 秒回来，不去翻错过了哪些事件，只重新数一遍：现在 1 个，要 3 个，一次建 2 个，动作后 {=ch3.pauseConv} 秒恢复。这种只看“现在的水平”、不依赖“错过了哪个变化”的做法叫**水平触发**（level-triggered），与边沿触发相对。它是整个系统能容忍任何组件随时重启的原因，第 4 章看它在代码里怎么做到。

两个真实细节模型没有画。ReplicaSet 控制器建 Pod 按翻倍的批次发出（建 10 个时是 {=ch3.batches}），前一批全部成功才发下一批，配额不够或准入被拒时只浪费一个请求而不是几百个；每轮最多 {=ch3.burst} 个。它还记着“期望”（expectations）：刚请求建 3 个 Pod，在 watch 里看到它们之前，不会因为缓存里还是 0 个而再建 3 个。

模型的边界：每个组件每秒只动一次，watch 没有延迟，调度器只挑 Pod 最少的机器。断电节点上被驱逐的 Pod 在真实集群里会一直停在 Terminating，因为没有 kubelet 能确认它们停了；ReplicaSet 不在乎，直接建替身，StatefulSet 不行（同一身份不能有两个），要等人工处理或节点被明确宣告停机。 {.take}

## 控制器的内部：本地缓存、工作队列与水平触发 {#ch4}

::: strings
toc: 控制器的内部
:::

每个控制器都是同一套零件：一个把对象镜像到本地的缓存，一个只记“哪个对象需要看一看”的去重队列，和一个读现状、算差距、写一点、出错就退避重试的函数。 {.law}

上一章的模型里，控制器每秒“看一眼”；现实中它不会每秒 LIST 整个集群，那会压垮 API server。client-go 的 **informer** 解决这个问题。第一个零件叫 Reflector：启动时 LIST 一次全量，拿到版本号，从这里开始 WATCH；断线就从最后的版本号续上，收到 <code>410 Gone</code> 就重新 LIST。变化被塞进一个叫 DeltaFIFO 的队列；informer 取出变化，先更新本地缓存（带索引的内存表 Indexer），再调用事件处理函数。同一进程里的控制器共享 informer：<code>kube-controller-manager</code> 里几十个控制器都关心 Pod，但只开一条 Pod 的 watch。

关键在事件处理函数做了什么，或者说没做什么。它不处理事件，只把对象的键，比如 <code>default/web</code>，丢进一个**工作队列**。“这次改了哪个字段、从多少变到多少”这些信息被有意扔掉。真正干活的是几个工作协程，它们从队列里取出一个键，调用控制器的同步函数（在新式框架里叫 <code>Reconcile</code>）：从本地缓存读出这个对象的**当前完整状态**，和它管的下级对象比一比，写回 API server，结束。

::: diagram dg-informer keys=dg.informer
cap: 图 4　一个控制器里的流水线。只有最上面一步连 API server 读；本地缓存供同步函数随时查；写回 API server 的变化又会从 watch 里绕回来（示意）。
aria: 示意图：Reflector 做 LIST 和 WATCH，变化进入 DeltaFIFO，更新本地缓存并调用处理函数，处理函数把键放进去重的工作队列，工作协程执行同步函数并写回 API server
i1: Reflector：LIST，然后 WATCH
i1s: 断线续上，410 Gone 就重新 LIST
i2: DeltaFIFO
i2s: 按对象排好的变化队列
i3: 本地缓存 + 事件处理函数
i3s: 更新缓存，只把对象的键入队
i4: workqueue
i4s: 去重；同一个键同时只给一个协程
i5: 同步函数 reconcile(key)
i5s: 读现状、算差距、写一点；失败就退避
foot: 写回的变化会从 watch 再绕回来
:::

工作队列的规则不多，每条都有用意。排着的键再来十个事件也只排一次（去重）；键正在被处理时又来了事件，它被标成“脏”，处理完再重新入队，所以同一对象不会被两个协程同时处理，也不会漏掉处理期间的变化。同步函数返回错误时，键被“限速地”放回：默认限速器取两者中更慢的那个，一是单个键的指数退避，从 {=ch4.base} 毫秒起翻倍（{=ch4.seq} 毫秒……），最长 {=ch4.capS} 秒；二是全局令牌桶，每秒 {=ch4.qps} 个、突发 {=ch4.burst} 个。成功后调用 <code>Forget</code>，失败计数清零。

::: lab ch4-model
model.title: 事件进来，工作队列出去：去重、单键串行与退避
model.how: 拖动“同一对象的更新次数”看事件怎样被合并；拖动“前几次同步失败”看退避间隔翻倍；把“工作协程数”调到 2 或 3，看同一个键依然不会被两个协程同时处理。
ctl.burst: web 在 100 毫秒内被更新的次数
ctl.work: 每次同步耗时
ctl.fail: web 的前几次同步失败
ctl.workers: 工作协程数
cv.aria: 时间线：最上面一行是 watch 事件，中间每行是一个工作协程执行的同步，最下面一行是失败后的退避等待
cv.events: watch 事件
cv.worker: 协程 {n}
cv.backoff: 退避等待
cv.x: 毫秒
read.ev: 收到的事件
read.rec: 执行的同步
read.dedup: 被合并掉的事件
read.done: web 最终成功于
say.clean: {ev} 个事件只换来 <em>{rec} 次同步</em>：处理函数只入队键，排着队的键不会重复排，{dedup} 个事件被合并。每次同步读的都是缓存里最新的完整状态，所以合并不会丢信息。
say.fail: {ev} 个事件，<em>{rec} 次同步</em>，其中 web 跑了 {web} 次。失败后的等待依次是 {delays} 毫秒，每次翻倍；web 在第 <em>{done} 毫秒</em>终于成功，之后失败计数清零。
:::

默认设置下，web 在 100 毫秒内被更新 20 次，加上 api 和 db 各一次，共 {=ch4.events} 个事件，只换来 {=ch4.recs} 次同步，其中 web 的 {=ch4.webRuns} 次是三次失败加一次成功，{=ch4.dedup} 个事件被合并。按这个限速器，持续出错的对象在第 {=ch4.capN} 次失败之后，每次都要等满 {=ch4.capS} 秒才会再被看一眼；所以有时外部依赖修好了，控制器过了十几分钟才“反应过来”。

现在可以说清楚水平触发在代码里的样子：同步函数的输入只有一个键，没有“发生了什么事件”；它每次读完整的当前状态，所以事件被合并、丢失、乱序都无妨，只要最终有一次同步看到最新状态。不少控制器还会定期把所有键重新入队（resync），即使某个变化没触发事件，也迟早会被看到。第 3 章模型里控制器停了一分钟回来立刻收敛，靠的就是这一点。

“协调”（reconcile）这个词 React 也用，意思却不同：[[how-react-updates-the-dom#ch4|React 的协调]]在内存里比较两棵组件树，一次算出最少的 DOM 改动；Kubernetes 的协调在分布式系统里反复比较目标和现实，每次只走一小步。前者是一次精确的 diff，后者是永不结束的循环。

本地缓存会落后于真实状态，这是设计必须接受的代价。控制器根据稍旧的缓存做决定，写回时可能撞上版本冲突（第 2 章的 <code>409</code>），这时只需报错、退避、下次重读。所以控制器的每一步都必须幂等：同一状态跑两次和跑一次结果相同。<code>kube-controller-manager</code> 和调度器都跑多份，但通过 API server 里的一个 Lease 对象选出唯一的领导者，其他副本待命。 {.take}

## 调度器：先筛掉，再打分，最后绑定 {#ch5}

::: strings
toc: 调度器：筛选与打分
:::

调度器只给 <code>nodeName</code> 为空的 Pod 挑机器：先用过滤插件筛掉放不下的，再用打分插件排名，最后写回 API server；它看的是 Pod 声明的 requests，不是机器此刻的真实负载。 {.law}

接着看第三棒。<code>kube-scheduler</code> 维护一个优先级队列，装着所有还没分配机器的 Pod，每次取出一个进入**调度周期**。调度框架把周期拆成一串扩展点，各挂若干插件：PreFilter 做准备；**Filter** 对每台机器回答“能不能放”；一台都不能放时，PostFilter 尝试**抢占**，赶走优先级更低的 Pod 腾位置；能放的机器进入 **Score**，每个打分插件给每台机器打 0 到 {=ch5.maxScore} 分，按权重加总，最高分胜出，同分随机挑；Reserve 在调度器内存里占位，Permit 可以让它等一等。之后的 PreBind 和 Bind 属于**绑定周期**，可以和下一个 Pod 的调度并行；Bind 默认就是写一个 binding。

::: diagram dg-sched keys=dg.sched
cap: 图 5　一个调度周期。筛选和打分串行进行，一次一个 Pod；绑定异步完成，不挡住下一个 Pod（示意）。
aria: 示意图：Pod 从调度队列取出，依次经过过滤、抢占（无处可放时）、打分、预留许可，最后绑定到节点
s1: 调度队列
s1s: 按优先级取出一个无主 Pod
s2: Filter：能不能放
s2s: 资源、污点、亲和性、拓扑分布
s3: Score：放哪儿更好
s3s: 每个插件 0–100 分，按权重相加
s4: Reserve / Permit
s4s: 先在内存里占位，可以等待
s5: Bind
s5s: 异步写回 nodeName
foot: 无处可放时，PostFilter 尝试抢占
:::

最容易误会的是资源。Filter 阶段的 <code>NodeResourcesFit</code> 插件比较的是：机器上所有 Pod 的 **requests** 加上新 Pod 的，会不会超过可分配量。它不看监控里的实际使用率。一台机器的 CPU 使用率可能只有 5%，但如果上面的 Pod 声明的 requests 已经加满，新 Pod 就放不上去；反过来，一群不写 requests 的 Pod 可以把一台机器塞到爆，调度器也不会拦。requests 是你和调度器之间的契约，第 6 章会看到它在机器上还变成了 cgroup 里的 CPU 权重。

打分时同一个插件有两种常用策略。<code>LeastAllocated</code>（默认）给剩余空间多的机器高分：每种资源算 <code>(可分配 − 已请求) × 100 / 可分配</code>，再加权平均，效果是把 Pod 摊开。<code>MostAllocated</code> 反过来偏爱已经用得多的机器，把 Pod 挤在少数机器上，好让空机器被缩容回收。默认插件 <code>NodeResourcesBalancedAllocation</code> 希望 CPU 和内存占用比例接近：两种资源时，分数是 100 乘以（1 减去两个占用比例的标准差）。完全没写 requests 的容器，打分时按 {=ch5.nzCpu}m CPU 和 {=ch5.nzMem} MiB 内存算，免得全被堆到一台机器上；筛选时仍算作 0。

::: lab ch5-model
model.title: 四台机器，一个调度器：筛选、打分和装箱
model.how: 拖动 Pod 的 CPU 和内存请求以及“要放几个”，在两种打分策略之间切换。表格是“下一个 Pod”的得分；勾上“容忍 batch 污点”看 node-c 被放开，勾上“不写 requests”看筛选怎样失效。
ctl.cpu: CPU 请求
ctl.mem: 内存请求
ctl.n: 依次放几个
ctl.strat: 打分策略
strat.least: 摊开 LeastAllocated
strat.most: 挤紧 MostAllocated
ctl.tol: 容忍 batch 污点
ctl.noreq: 不写 requests
cv.aria: 四台机器各自的 CPU 和内存请求占比，灰色是原有负载，金色是新放上去的 Pod，红色是超出可分配量
cv.taint: 污点 batch
tbl.cap: 下一个 Pod 在每台机器上的筛选结果与得分
tbl.node: 机器
tbl.filter: 筛选
tbl.fit: 资源分
tbl.bal: 均衡分
tbl.total: 合计
why.taint: 污点不容忍
why.cpu: CPU 不够
why.mem: 内存不够
read.placed: 已放下
read.pending: Pending
read.nodes: 用到的机器
read.next: 下一个会去
say.placed: 依次放在 <em>{seq}</em>，用了 {nodes} 台机器。下一个 Pod 会去 <em>{next}</em>。
say.pending: 放置顺序 <em>{seq}</em>：有 {pending} 个 Pod 没有任何机器通过筛选，在真实集群里它们会停在 Pending，事件里写着类似“0/4 nodes are available: Insufficient cpu”。
say.noreq: 不写 requests 时，筛选把每个 Pod 当作 0，哪台都放得下；打分按默认的非零值算，依次放在 <em>{seq}</em>。机器上的实际负载调度器根本看不到。
:::

默认的 4 个 Pod（每个 500m CPU、1 GiB 内存）在 LeastAllocated 下依次落在 {=ch5.leastSeq}：node-b 原本最空，先接两个，等它的剩余比例降到和 node-a 相当，第三个才去 node-a。切到 MostAllocated，顺序变成 {=ch5.mostSeq}：最满的 node-d 先被填满，放不下才换。node-c 是空着的大机器，但带着 <code>dedicated=batch:NoSchedule</code> 污点，只有声明了对应容忍（toleration）的 Pod 才能进。把请求调到 1000m 和 2 GiB、放 8 个，会有 {=ch5.bigPending} 个无处可去。

两点真实细节。第一，大集群里调度器不会给每台机器打分：找到足够多的可行机器（比例随集群规模自适应，但至少一百台左右）就停止筛选，用速度换一点最优性。第二，这里的“调度”只决定 Pod 落在哪台机器上；机器上哪个线程下一刻占用 CPU，是 Linux 内核调度器的事，本系列另有一篇会拆它。

模型的边界：只实现了资源筛选、一种污点，以及资源分和均衡分两个打分插件，权重都是 1；真实的默认配置还有节点亲和性、Pod 间亲和与反亲和、拓扑分布约束、镜像本地性等插件，污点容忍和亲和类插件的权重更高。同分时模型按名字取第一个，真实调度器随机取。 {.take}

## kubelet：把 Pod 变成进程，也负责把它赶走 {#ch6}

::: strings
toc: kubelet 与资源
:::

kubelet 是每台机器上真正动手起停容器的组件：把 Pod 翻译成容器运行时的调用，用探针判断健康，把 requests 和 limits 写进 cgroups，资源紧张时挑 Pod 驱逐。 {.law}

接力到了第四棒。kubelet 的主循环叫 <code>syncLoop</code>，同时等四种输入：API server 来的 Pod 变化（还有本地的静态 Pod 文件）；PLEG（Pod 生命周期事件生成器）报告的容器状态变化，传统实现每秒向运行时 relist 一次，新版本可以改用运行时推送的事件；探针结果；定时的整理和重新同步。所有输入都汇到 <code>syncPod</code>：比较 Pod 应该什么样和运行时里实际什么样，算出要做的动作。又是一个控制循环，对象从 API 里的记录换成了机器上的进程。

动作通过 **CRI**（容器运行时接口，一组 gRPC 调用）交给 containerd 或 CRI-O。一个 Pod 先要有“沙箱”：运行时启动一个几乎什么都不做的 pause 容器，持有 Pod 的网络命名空间，CNI 插件给它接上 veth 虚拟网线并分配 IP（见[[how-containers-isolate-a-process#ch5|容器网络]]）。Pod 里的各个容器加入这个网络命名空间，各自有自己的进程和挂载命名空间（[[how-containers-isolate-a-process#ch4|命名空间]]），所以同一 Pod 里的容器可以用 <code>localhost</code> 互访。

::: diagram dg-kubelet keys=dg.kubelet
cap: 图 6　kubelet 的 syncLoop。四种输入汇进同一个循环，循环里的 syncPod 通过 CRI 让运行时创建沙箱和容器，最底层仍然是命名空间和 cgroups（示意）。
aria: 示意图：Pod 变化、PLEG、探针结果和定时器四种输入进入 syncLoop，syncPod 通过 CRI 调用 containerd 或 CRI-O，再由 runc 创建命名空间和 cgroups
k1: Pod 变化
k1s: API server 与静态文件
k2: PLEG
k2s: 容器状态变了
k3: 探针结果
k3s: 存活、就绪、启动
k4: 定时器
k4s: 整理与重新同步
k5: syncLoop → syncPod
k5s: 应该什么样 vs 实际什么样
k6: CRI：containerd / CRI-O
k6s: 先建沙箱，再建容器
k7: runc：命名空间 + cgroups
k7s: 和一个普通容器没有区别
foot: 又一个控制循环，对象换成了进程
:::

探针有三种，容易混。**存活探针**失败，kubelet 杀掉容器重启；**就绪探针**失败，不重启，只把 Pod 标成未就绪，第 8 章的 EndpointSlice 把它从 Service 后端摘掉；**启动探针**成功之前压住另外两种，给慢启动的程序留时间。容器反复退出时，kubelet 按退避间隔等待：大致是 {=ch6.backoff} 秒这样翻倍，封顶 {=ch6.backoffMax} 秒，稳定运行 {=ch6.reset} 分钟后清零。<code>kubectl get pods</code> 里的 <code>CrashLoopBackOff</code> 不是一种状态，只是“正在等下一次重启”的原因。

停止一个容器也有讲究。kubelet 先让运行时给容器的 1 号进程发 <code>SIGTERM</code>，等待 <code>terminationGracePeriodSeconds</code>（默认 {=ch6.grace} 秒），时间到还没退出就发 <code>SIGKILL</code>。如果容器里的 1 号进程是一个不转发信号的 shell，<code>SIGTERM</code> 会被吞掉，每次停 Pod 都要白等 30 秒（为什么会这样，见[[how-containers-isolate-a-process#ch9|容器里的 PID 1]]）。

再说资源。每个容器可以写 <code>requests</code> 和 <code>limits</code>。kubelet 和运行时把它们翻译成 cgroup v2 的设置：CPU requests 变成 <code>cpu.weight</code>，是 CPU 争抢时的相对份额，平时并不限制；CPU limits 变成 <code>cpu.max</code> 里的配额，一个周期内用完就被节流，哪怕机器上还有空闲核（节流为什么会造成毛刺，见[[how-containers-isolate-a-process#ch6|cgroups v2 CPU 节流]]）；内存 limits 变成 <code>memory.max</code>，超过就被内核的 OOM killer 杀掉，退出码 137（见[[how-containers-isolate-a-process#ch7|cgroups v2 内存与 OOM]]）。

根据 requests 和 limits 的写法，每个 Pod 被归入三个 **QoS 等级**之一。它决定内存紧张时谁先倒霉。kubelet 给每个容器的进程设置 <code>oom_score_adj</code>：Guaranteed 是 {=ch6.oomG}，几乎不会被内核挑中；BestEffort 是 {=ch6.oomB}，第一个被挑；Burstable 介于两者之间，按“内存请求占机器内存的比例”计算，请求越大越安全，例如在 16 GiB 的机器上请求 1 GiB，得到 {=ch6.oomEx}。

::: diagram dg-qos keys=dg.qos
cap: 图 7　三个 QoS 等级和它们的 oom_score_adj。数值越大，内存不足时越先被内核杀掉；kubelet 自己驱逐时也大致按这个方向挑选（数值按作者所知的 kubelet 规则）。
aria: 示意图：Guaranteed、Burstable 和 BestEffort 三个等级，分别标出判定条件和 oom_score_adj 数值
q1: Guaranteed
q1n: -997
q1s: 每个容器 CPU 和内存 requests = limits
q2: Burstable
q2n: 2 … 999
q2s: 至少写了一个 request，但不满足上一条
q3: BestEffort
q3n: 1000
q3s: 什么都没写
foot: 越往下，内存紧张时越先被杀
:::

内核的 OOM kill 和 kubelet 的驱逐是两回事。前者发生在容器超过自己的内存上限或整台机器真的没内存时：容器被杀、被重启，Pod 还是那个 Pod。后者是 kubelet 主动出手：可用内存、磁盘或 inode 低于阈值（比如可用内存默认低于约 100 MiB）时挑 Pod 驱逐，优先挑用量超出 requests 最多的、优先级低的。被驱逐的 Pod 进入 <code>Failed</code>，原因是 <code>Evicted</code>，不会原地复活，而是由第 3 章的 ReplicaSet 控制器补一个新的，调度到别处。

模型的边界：本章没有可动手的实验，退避序列和 <code>oom_score_adj</code> 公式是按作者所知的 kubelet 规则算出的；新版本在调整崩溃重启的默认退避（见第 10 章），数值以所用版本为准。 {.take}

## 滚动更新：maxSurge 与 maxUnavailable 的算术 {#ch7}

::: strings
toc: 滚动更新的算术
:::

改了 Pod 模板，Deployment 不会去改旧 Pod，而是新建一个 ReplicaSet，然后在两条硬约束之间一点点把副本从旧的挪到新的：总数不超过 replicas + maxSurge，可用数不低于 replicas − maxUnavailable。 {.law}

你把镜像从 <code>web:1.0</code> 改成 <code>web:1.1</code>，再 apply 一次。Deployment 控制器算出新模板的哈希，发现没有对应的 ReplicaSet，就新建一个，初始副本数为 0；旧的 ReplicaSet 还在，副本数还是 10。之后的每一步，它只调整这两个 ReplicaSet 的 <code>replicas</code> 字段；真正建 Pod、删 Pod 的，仍然是第 3 章实验里那个 ReplicaSet 控制器。回滚也就不神秘了：回滚到上一版，就是让上一版的 ReplicaSet 重新变成“新的”，再滚一次。Deployment 默认保留最近 10 个旧 ReplicaSet，就是为了这个。

两条约束各由一个参数控制，可写绝对数或百分比，默认都是 25%。换算有个容易忽略的细节：**maxSurge 向上取整，maxUnavailable 向下取整**。所以 10 个副本时可以多出 {=ch7.surge} 个（2.5 进成 3），最多不可用 {=ch7.unav} 个（2.5 舍成 2）；全程 Pod 总数最多 {=ch7.peak} 个，可用数不低于 {=ch7.min} 个。只有 3 个副本时两个数是 {=ch7.r3}：一次多建一个新的，旧的一个都不先删，宁可慢也不降容量。两个参数不能同时为 0，否则永远动不了，API 校验会拒绝；控制器代码里也有保险，两者都算成 0 时把不可用数当作 1。

控制器每次同步按固定顺序做两件事。先扩新的：如果所有 ReplicaSet 的副本数加起来还没到 <code>replicas + maxSurge</code>，就把新 ReplicaSet 往上加，加到这个上限为止（但不超过目标副本数）；这一步只要动了，本次同步就结束。没动的话，再缩旧的：能缩多少，取决于“两个 ReplicaSet 的 Pod 总数 − 最低可用数”，还要扣掉新 ReplicaSet 里**还没就绪**的那些。这最后一个扣除项是整个算法的关键，下面的实验会演示。

::: lab ch7-model
model.title: 滚动更新模拟器：两个 ReplicaSet 之间的挪动
model.how: 拖动副本数、maxSurge 和 maxUnavailable，看柱子里蓝色（旧版可用）怎样被绿色（新版可用）替换，金色是已经建好但还没就绪的新 Pod。勾上“新版本起不来”，看更新停在哪里。
ctl.r: 副本数 replicas
ctl.s: maxSurge
ctl.u: maxUnavailable
ctl.ready: 新 Pod 就绪需要
ctl.broken: 新版本起不来
cv.aria: 每秒一根柱子，从下往上是旧版可用、新版可用和新版未就绪的 Pod 数；紫色虚线是总数上限，红色虚线是可用下限
cv.x: 时间（秒）
cv.y: Pod 数
cv.old: 旧版可用
cv.new: 新版可用
cv.pending: 新版未就绪
cv.max: 上限 {v}
cv.min: 下限 {v}
read.fp: 换算后 surge / 不可用
read.peak: 最多同时存在
read.min: 最少可用
read.done: 完成于
read.stuck: 卡住
say.done: 换算后最多多 {surge} 个、最多少 {unav} 个：Pod 总数从未超过 {max}，可用数从未低于 {floor}。控制器一共调整了 {steps} 次副本数，第 <em>{done} 秒</em>更新完成。
say.stuck: 新 Pod 永远不就绪，算法于是停在旧 {old} 个、新 {nw} 个：旧的不能再缩，因为新的那些还不可用，缩了就会跌破 {floor}。服务仍然由旧版本撑着，<em>没有中断</em>；但它也不会自己回滚。
say.zero: 两个百分比都是 0：API 会拒绝这样的 Deployment。模型照控制器的保险把不可用数当成 1，于是一次先删一个旧 Pod 再补一个新的，第 <em>{done} 秒</em>完成。
:::

默认设置下（10 个副本、25%/25%、新 Pod 要 10 秒就绪），控制器先一口气把新 ReplicaSet 加到 3，总数到 13；再把旧的缩掉 2 个，可用数降到 8；然后新 ReplicaSet 再加 2 个，补满 13。此时旧的不能再缩：新的 5 个都还没就绪，缩了就会跌破 8。等第一批新 Pod 就绪，旧的才继续缩，新的继续加，如此交替，第 {=ch7.done} 秒全部完成。

勾上“新版本起不来”，更新停在旧 {=ch7.stuckOld} 个、新 {=ch7.stuckNew} 个，可用数正好是下限 8，然后不动。这就是那个扣除项：新 Pod 不就绪，旧 Pod 就不再缩。服务没有中断，坏版本也没接管流量。Deployment 在 <code>progressDeadlineSeconds</code>（默认 {=ch7.deadline} 秒）之后把 <code>Progressing</code> 条件标成 False（原因 <code>ProgressDeadlineExceeded</code>），但不会自动回滚，要由人或外部工具执行 <code>kubectl rollout undo</code>。

这个保护完全依赖“就绪”的定义。容器没配就绪探针，进程一启动就算就绪；一个只会返回 500 的新版本也被当成健康的，几十秒内接管全部流量。<code>minReadySeconds</code> 可以要求新 Pod 就绪后再稳定一段时间才算“可用”。

模型的边界：每秒同步一次（真实控制器由事件触发），建删瞬间完成，旧 Pod 一删就不可用，忽略了第 6 章的优雅终止；暂停、滚动中途改副本数和多个旧 ReplicaSet 并存的情形都没有建模。 {.take}

## Service：一个不存在的 IP 怎么把流量分出去 {#ch8}

::: strings
toc: Service 与 kube-proxy
:::

Service 的 ClusterIP 不属于任何真实的网卡；每台机器上的 kube-proxy 按 EndpointSlice 写下规则，把发往这个虚拟 IP 的新连接随机改写成某个就绪 Pod 的 IP。负载均衡发生在建连的那一刻，而不是每个请求。 {.law}

Pod 会死、会被替换、会挪机器，IP 每次都变，客户端没法直接记。Service 给一组 Pod 一个固定的名字和虚拟 IP。你创建 <code>Service web</code>，选择器是 <code>app: web</code>，API server 从一个专门的网段里分给它一个 ClusterIP，比如 <code>10.96.0.10</code>；集群内的 DNS（通常是 CoreDNS）把 <code>web.default.svc.cluster.local</code> 解析成这个 IP。

在 iptables 和 nftables 模式下，这个 IP 没有绑在任何网卡上，ping 它也没回应；它能用，是因为每台机器上都有规则等着它。EndpointSlice 控制器 watch Service 和 Pod，把标签匹配的 Pod 的 IP 和端口写进 EndpointSlice，并标明是否**就绪**（每片默认最多 {=ch8.slice} 个端点，改一个 Pod 只重写一片）；每台机器上的 kube-proxy watch EndpointSlice，只把就绪的端点翻译成本机内核里的规则。

::: diagram dg-service keys=dg.service
cap: 图 8　一个发往 ClusterIP 的连接在 iptables 模式下的路径。规则在每台机器上都有一份，第一包决定去哪个 Pod，之后的包由连接跟踪记住（示意）。
aria: 示意图：客户端 Pod 连接 ClusterIP，经过 KUBE-SERVICES、KUBE-SVC 和 KUBE-SEP 链被改写为某个后端 Pod 的 IP
v1: 客户端 Pod
v1s: 连接 web:80，DNS 给出 10.96.0.10
v2: KUBE-SERVICES
v2s: 匹配 10.96.0.10:80 这个虚拟地址
v3: KUBE-SVC-WEB
v3s: 按概率挑一个后端链
v4: KUBE-SEP-n：DNAT
v4s: 目的地址改成 Pod IP:8080
v5: 后端 Pod
v5s: 一 Pod 一 IP，跨机器靠 CNI 打通
foot: 第一包选定后端，conntrack 记住后续包
:::

最常见的 iptables 模式里，每个 Service 有一条链，链里每个后端一条规则。要让 n 个后端被等概率选中，规则用了一个小技巧：第 1 条以 1/n 的概率命中，没命中就看第 2 条，以 1/(n−1) 的概率命中，依此类推，最后一条无条件命中。3 个后端时，三条规则的概率是 {=ch8.chain3}。第 2 个后端被选中的概率是 (1 − 1/3) × 1/2 = 1/3，第 3 个是 (2/3) × (1/2) × 1 = 1/3，正好均分。较新的 nftables 模式直接用一个随机数对 n 取模查表；IPVS 模式用内核里的负载均衡器，可以做严格的轮询。

::: lab ch8-model
model.title: 12,000 个请求，一个 Service：规则、随机与长连接
model.how: 拖动后端 Pod 数看规则重写；勾上“pod-3 未就绪”看它被摘掉；切换三种模式；最后换成“4 条长连接”，看按请求的均衡失效。
ctl.n: 后端 Pod 数
ctl.mode: 模式
ctl.conn: 连接方式
conn.short: 每个请求一条新连接
conn.long: 4 条长连接（gRPC）
ctl.nr: pod-3 未就绪
rules.aria: 当前模式下 kube-proxy 写出的转发规则（简化）
cv.aria: 每个后端 Pod 收到的请求数，虚线是均分时每个 Pod 应得的份额
cv.ideal: 均分线
cv.nr: 未就绪
read.eps: 端点 / Pod
read.ideal: 均分份额
read.max: 最忙的 Pod 份额
read.ratio: 最忙 / 最闲
say.short: 每个请求都是新连接，每次都重新掷一次骰子：{n} 个端点各分到接近 {ideal}，最忙的是 <em>{max}</em>，差别只是随机波动。
say.long: 只有 {conns} 条长连接时，骰子只在建连时掷 {conns} 次，之后所有请求都跟着连接走：最忙的 Pod 拿到 <em>{max}</em>，均分本该是 {ideal}。
:::

每个请求一条新连接时，三种模式都把 12,000 个请求分得很匀，iptables 和 nftables 有随机波动，IPVS 轮询分得一个不差。换成 4 条长连接，情况完全变了：iptables 模式下最忙的 Pod 拿到 {=ch8.longMax}% 的请求，nftables 模式下这个种子甚至让一个 Pod 一个请求都没拿到。原因是 kube-proxy 工作在第 4 层：它只在一个连接的第一个包上做选择，之后由内核的连接跟踪（conntrack）把同一连接的包送往同一个 Pod。HTTP/2 和 gRPC 正是靠少量长连接承载大量请求，所以它们在 Kubernetes 里常常需要客户端自己做负载均衡，或者放一个按请求分发的代理。拿[[how-nginx-handles-ten-thousand-connections#ch6|Nginx 的平滑加权轮询]]对比：Nginx 在第 7 层逐个请求、确定性地轮转；kube-proxy 在第 4 层逐个连接、随机地选。

规则从哪儿来、Pod 的 IP 怎么通，是两件事。Kubernetes 的网络模型只规定结果：每个 Pod 一个 IP，任何 Pod 都能不经地址转换直接访问其他 Pod 的 IP。怎么做到交给 CNI 插件：[[how-containers-isolate-a-process#ch5|网桥]]加路由、VXLAN 之类的隧道，或 eBPF 程序；有的 CNI（比如 Cilium）还能用 eBPF 完全取代 kube-proxy。

模型的边界：只模拟了一个 Service、一种请求分布和一个固定的随机种子，“长连接”固定为 4 条；没有模拟会话亲和、拓扑感知路由，也没有模拟 Pod 终止时连接被切断的那几秒，后者正是很多“滚动更新时偶尔报错”的来源。iptables 规则是线性匹配的，Service 和端点很多时规则重写变慢，这是 nftables 和 IPVS 模式出现的原因之一。 {.take}

## 扩展：CRD 加 operator，就是再写一个控制循环 {#ch9}

::: strings
toc: CRD 与 operator
:::

Kubernetes 的内置功能没有特权：Deployment 控制器能做的事，你写的控制器也能做。注册一种新的对象类型，再写一个 watch 它、比较差距、写回状态的循环，就把新的运维知识装进了集群。 {.law}

到这里你已经见过好几个控制循环：ReplicaSet、节点生命周期、Deployment 和 EndpointSlice 控制器，还有调度器和 kubelet，都是“读目标、读现实、写一点”的同一形状。<code>kube-controller-manager</code> 里装着几十个这样的循环，但它们并不特殊：它们用的都是公开的 API、同一套 informer 和工作队列。

**CustomResourceDefinition（CRD）**让你注册一种新的对象类型，比如 <code>kind: PostgresCluster</code>。注册之后，API server 就像对待 Deployment 一样对待它：存进 etcd，有 <code>resourceVersion</code>，可以 watch，可以用 OpenAPI 模式和 CEL 表达式校验，可以用 RBAC 授权，<code>kubectl get postgresclusters</code> 直接可用。但 API server 只负责存，不负责做；没有控制器，这种对象只是数据库里的一条记录。

::: diagram dg-operator keys=dg.operator
cap: 图 9　一个 operator 的循环，和第 4 章的控制器是同一个形状：对象换成了你自己定义的类型，“写一点”换成了你的领域知识（示意）。
aria: 示意图：自定义资源的 spec 被 operator 通过 watch 读到，operator 比较现实、创建子对象或调用外部系统，然后写回 status
o1: kind: PostgresCluster
o1s: spec：3 个实例、版本 16、每天备份
o2: operator 的 informer + 队列
o2s: 和内置控制器同一套零件
o3: Reconcile：比较并动手
o3s: 建 StatefulSet、Service，切主，备份
o4: status + observedGeneration
o4s: 写回看到了什么、处理到哪一版
foot: 下一次变化又从 watch 绕回来
:::

**Operator** 一词由 CoreOS 在 2016 年提出，指“一个 CRD 加一个懂这类软件的控制器”。数据库 operator 的同步函数读 <code>PostgresCluster</code> 的 <code>spec</code>，确保对应的 StatefulSet、Service、密钥存在，检查主库健康，必要时提升副本为主库，按计划触发备份，把观察结果写进 <code>status</code>。人类运维手册里的步骤，变成了永远在跑的循环。常用框架（controller-runtime 和基于它的 kubebuilder）让你只写一个 <code>Reconcile(请求) → (结果, 错误)</code> 函数，返回错误就进入第 4 章的指数退避；informer、缓存、队列和领导者选举都由框架提供。

写 operator 时，第 3、4 章的性质从“系统的特点”变成“必须遵守的纪律”：同步函数必须幂等，因为同一个键随时可能被重新处理；必须水平触发，只看当前状态。子对象要写 <code>ownerReferences</code>，父对象删除时由垃圾回收控制器级联删除；删除前需要清理（比如删掉云上的磁盘）时，用 finalizer 拦住删除，清理完再放行。<code>status</code> 里写上 <code>observedGeneration</code>，让外人知道你处理到 <code>spec</code> 的第几版。

内置控制器里，也有一个真正做“比例控制”的：水平 Pod 自动扩缩容（HPA）。它周期性地读指标，按 <code>期望副本数 = ⌈当前副本数 × 当前指标 / 目标指标⌉</code> 计算，比如 4 个副本、CPU 平均 90%、目标 60%，就扩到 6 个；指标和目标相差在 10% 以内时不动，免得来回抖。这正是[[pid-control#step1|PID 控制]]里的比例项，加上一个死区。HPA 改的是 Deployment 的 <code>replicas</code>，然后又是第 3 章实验里的那一套接力接手。

模型的边界：本章复用第 3 章的模型，不单独做实验；CRD 之外还有聚合 API（aggregated API server）这种扩展方式，这里没有展开。operator 质量差别很大，“有 operator”不等于“能放心托管有状态服务”。 {.take}

## 前沿在哪（截至 2026 年年中） {#ch10}

::: strings
toc: 前沿在哪
:::

控制循环这个核心十年没变；变的是它管的东西：Pod 的形状更灵活，GPU 这类设备有了正式的分配 API，流量入口换了新 API，单集群规模在云厂商手里一再推高。 {.law}

下面每一条都标了日期和出处类型；版本号和日期按记忆写出，<code>BRIEF.md</code> 把它们列为待核对项。

### 已确立 {#h.est .sub3}

- <span class="tag h">已确立</span> **原生 sidecar 容器**：<code>initContainers</code> 里写了 <code>restartPolicy: Always</code> 的容器先于主容器启动、在主容器退出后才停，日志收集、服务网格代理这类“陪跑容器”终于有了正式语义。v1.29 起默认开启，v1.33（2025 年 4 月）GA。 {#e1}
- <span class="tag h">已确立</span> **动态资源分配（DRA）**：给 GPU、FPGA 这类设备一套像存储卷那样“先声明、再分配”的 API，调度器能按设备属性筛选，而不只是数 GPU 的块数。核心 API 在 v1.34（2025 年 8 月）GA。 {#e2}
- <span class="tag h">已确立</span> **nftables 模式的 kube-proxy**：用 nftables 的查表代替 iptables 的线性规则链，大服务的规则更新更快；v1.33 进入 GA。iptables 模式仍是 Linux 上的默认值，IPVS 模式随后被标为弃用。 {#e3}
- <span class="tag h">已确立</span> **Gateway API**：2023 年 10 月发布 v1.0，用 Gateway、HTTPRoute 等一组对象取代表达力有限的 Ingress，作为独立的 CRD 发布，由各家网关实现。Ingress API 本身被冻结，不再加新功能。 {#e4}
- <span class="tag h">已确立</span> **官方给出的单集群规模建议**：不超过 {=ch10.nodes} 个节点、{=ch10.pods} 个 Pod、{=ch10.ctrs} 个容器，每个节点不超过 {=ch10.ppn} 个 Pod（文档《大规模集群的注意事项》）。这些是测试过的范围，不是硬限制。 {#e5}
- <span class="tag h">已确立</span> **原地调整 Pod 资源**：不重建 Pod，直接改运行中容器的 requests/limits，由 kubelet 改 cgroup。v1.27 以 alpha 引入，v1.33 进入 beta 并默认开启，v1.35（2025 年 12 月）GA；调资源不再只有第 7 章“新建 ReplicaSet 再滚一次”这一条路。 {#e6}

### 已经做出来的 {#h.demo .sub3}

- <span class="tag m">已演示</span> **调整崩溃重启退避**：第 6 章那个从 10 秒起翻倍、封顶 5 分钟的退避，有一项 KEP（编号 4603）在以特性门的形式试验更短的默认值和可配置的上限，让短暂失败的容器恢复得更快。 {#d1}
- <span class="tag m">已演示</span> **批处理与 AI 训练的排队**：Kueue、JobSet 这类子项目在调度器之上加了配额和排队，让一组 Pod 要么一起开始、要么一起等，弥补默认调度器一次只看一个 Pod 的局限。 {#d2}

### 规范、计划与各家说法 {#h.claim .sub3}

- <span class="tag l">某方声称</span> **云厂商的超大集群**：Google 在 2024 年 11 月宣布 GKE 支持 65,000 个节点的集群，做法之一是把存储从 etcd 换成基于 Spanner 的实现；AWS 在 2025 年 7 月宣布 EKS 支持最多 10 万个节点的集群。这些是厂商改造了托管控制面的结果，开源默认配置仍以上面的建议为准。 {#c1}
- <span class="tag l">某方声称</span> **规模变大时先坏的是什么**：社区和厂商的经验大体一致：先吃不消的是控制面而不是节点，比如大集合的 LIST 撑爆 API server 内存、海量 watch 的扇出、etcd 的体积和大对象、频繁变动的 EndpointSlice。API 优先级与公平性、watch 缓存的改进和分页 LIST 都针对这些问题。 {#c2}
- <span class="tag l">某方声称</span> **社区 ingress-nginx 的退场**：2025 年 11 月，Kubernetes SIG Network 宣布社区维护的 ingress-nginx 控制器将在 2026 年 3 月前后停止维护，建议迁往 Gateway API 的实现。具体时间表以项目公告为准。 {#c3}

模型和本页的说法都以 v1.34 为准；上面的版本号和日期按作者截至 2026 年年中的知识写出，使用时请以 Kubernetes 发布说明和 KEP 页面为准。 {.take}

## 收尾：出问题时先问三件事 {#ch11}

::: strings
toc: 收尾：先问三件事
:::

不需要背下每个控制器的名字；集群里的东西不对劲时，沿着那场接力问三个问题，通常就能找到停在哪一棒。 {.law}

{.qs}
- **Pod 停在 Pending 吗？那是调度器那一棒没交出去。** <code>kubectl describe pod</code> 最下面的事件会写着类似“0/4 nodes are available: 1 node(s) had untolerated taint, 3 Insufficient cpu”。对照第 5 章：requests 是否比任何机器的可分配量都大，是否缺了对某个污点的容忍，节点选择器或亲和性是否写错，存储卷是否还没绑定。 {#q1}
- **Pod 在反复重启（CrashLoopBackOff）吗？那是 kubelet 那一棒。** 先看 <code>kubectl logs --previous</code> 里上一次崩溃前的输出，再看 <code>describe</code> 里的 <code>Last State</code>：<code>OOMKilled</code>、退出码 137，说明内存 limit 太小或程序真在泄漏（第 6 章）；存活探针反复杀掉启动慢的程序，就加一个启动探针。还要分清“容器重启”（RESTARTS 在涨、名字不变）和“Pod 被替换”（驱逐或节点故障，名字会变），即第 3 章实验里的两种情形。 {#q2}
- **Pod 都在跑，流量却没到吗？看 EndpointSlice 那一棒。** <code>kubectl get endpointslices -l kubernetes.io/service-name=web</code>：没有端点，多半是 Service 的选择器和 Pod 的标签对不上；端点在但 <code>ready</code> 是 false，是就绪探针一直失败；端点就绪却连不上，检查 <code>port</code> 和 <code>targetPort</code> 是否写反。负载明显不均时，想想是不是长连接（第 8 章）。更新卡住时用 <code>kubectl rollout status</code> 看是不是新 Pod 迟迟不就绪（第 7 章）。 {#q3}

一句话：Kubernetes 能让集群“自己”保持想要的样子，靠的不是一个聪明的大脑，而是**一张只写目标的表、一个带版本号并能推送变化的存储、一群只看现状不记历史的小循环**；每一个“它怎么自己好了”和每一个“它为什么不动了”，都能落在这场接力的某一棒上。 {#sum .sum}

延伸阅读：[[how-containers-isolate-a-process]]（Pod 里的容器在内核里到底是什么），[[how-nginx-handles-ten-thousand-connections]]（另一种负载均衡），[[distributed-systems]]（etcd 背后的多数派复制）。本系列正在写的 Kafka 和 SQLite 两篇会从另外两个方向讲“把状态可靠地存下来”。 {#links}

::: footer
**来源。**按 **Kubernetes v1.34**（2025 年 8 月）的设计与默认值写成，来自作者的知识，未在该版本源码上逐行复核。涉及的源码包：<code>staging/src/k8s.io/apiserver</code>（API server、watch 缓存）、<code>client-go/tools/cache</code> 与 <code>client-go/util/workqueue</code>（informer、DeltaFIFO、工作队列）、<code>pkg/controller/replicaset</code>、<code>pkg/controller/deployment</code>、<code>pkg/controller/nodelifecycle</code>、<code>pkg/scheduler/framework</code>、<code>pkg/kubelet</code>、<code>pkg/proxy</code>。另参考 kubernetes.io 概念文档、kubernetes/community 的 API 约定、kubernetes/enhancements 的 KEP、Verma 等（EuroSys 2015）的 Borg 论文和 Burns 等（ACM Queue 2016）《Borg, Omega, and Kubernetes》。待核对项列在本页目录的 <code>BRIEF.md</code> 里。

**模型。**五个实验由 <code>models.js</code> 里的确定性脚本运行，不连接真实集群：控制循环按 ReplicaSet 的差值和节点生命周期控制器的超时推进；工作队列按 client-go 的去重与限速语义；调度器实现资源筛选、污点和两个打分公式；滚动更新按先扩新、再缩旧的顺序；Service 按 iptables 概率链、nftables 取模和 IPVS 轮询分配连接。容器启动时间等参数是模型假设。<code>tests/models.cjs</code> 从模型重新推导正文里的每个数字。本文由 AI（Claude）写作。
:::
