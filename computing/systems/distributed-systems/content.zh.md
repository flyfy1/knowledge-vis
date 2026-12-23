---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
计算机系统 · 副本视角 {#eyebrow .eyebrow i18n=text}
:::

# 分布式系统：多个副本如何像一个值 {#title}

::: prose page-2
把一次读写放进一个小集群：**副本**给可靠性，**quorum**给判断规则，网络分区逼你看见一致性与可用性的取舍。 {#tagline .tagline}
:::

::: strings
nav0: 0 读写 quorum
nav1: 1 写入复制
nav2: 2 读取一致性
nav3: 3 收束
:::

::: prose step0
第 0 步 · 先定规则 {#s0k .step-kicker i18n=text}
:::

## 读写要等多少个副本回应？ {#s0t}

::: prose step0-2
有 N 个副本时，写入至少等 **W** 个确认，读取至少问 **R** 个副本。若 **R + W > N**，一次读写有机会相遇，读到新值的保证更强。 {#s0e .explain}
:::

::: strings
replicas: 副本数 N
writeQ: 写 quorum W
readQ: 读 quorum R
:::

::: prose step0-3
quorum 不是“越大越好”：W/R 越大越稳，但分区时更容易拒绝服务。 {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 写入复制 {#s1k .step-kicker i18n=text}
:::

## 确认数决定写入能否完成 {#s1t}

::: prose step1-2
客户端把值发给所有副本；只有收到至少 W 个确认，写入才算成功。分区不是魔法消失，而是让可用副本数变少。 {#s1e .explain}
:::

::: strings
partition: 网络分区
none: 无分区
oneDown: 1 个副本离线
twoDown: 2 个副本离线
value: 写入值
:::

::: prose step1-3
写成功不代表每个副本都同步；剩余副本会在网络恢复后追赶。 {#s1hint .hint i18n=text}
:::

::: prose step2
第 2 步 · 读取一致性 {#s2k .step-kicker i18n=text}
:::

## 同一个 key，为什么可能读到旧值？ {#s2t}

::: prose step2-2
强一致读取要求读 quorum 里能找到最新版本；最终一致读取可以先返回本地副本，之后再收敛。分区时，保证“最新”与保证“总能回答”很难同时做到。 {#s2e .explain}
:::

::: strings
strong: 强一致读取
eventual: 最终一致读取
:::

::: prose step2-3
这页用版本号简化真实协议；它不模拟 Raft、Paxos、反熵细节或数据库故障恢复。 {#s2hint .hint i18n=text}
:::

::: prose step3
第 3 步 · 收束 {#s3k .step-kicker i18n=text}
:::

## 把系统设计读成一句取舍 {#s3t}

::: prose step3-2
先写下 N、W、R，再问分区时还剩多少可用副本。**R+W>N** 提高相遇概率；降低 quorum 提高可用性，却可能读旧值。 {#s3e .explain}
:::

::: strings
rule1: 读写相遇
rule1v: R + W > N
rule2: 分区取舍
rule2v: 一致性 ↔ 可用性
rule3: 模型边界
rule3v: 版本化 KV
:::

::: prose step3-3
当网络分区让可用副本少于 W 时，写入 quorum 最诚实的行为是： {#quizQ i18n=text}
:::

::: strings
quizA: 假装成功
quizB: 拒绝或等待，直到满足 W
quizC: 删除旧副本
foot: 双语交互切片 · 分布式系统
good: 答对：系统应暴露不可用，而不是返回一个虚假的成功。
bad: 再看第 1 步：写成功必须收到至少 W 个确认。
:::
