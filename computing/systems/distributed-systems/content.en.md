---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
COMPUTING · REPLICA VIEW {#eyebrow .eyebrow i18n=text}
:::

# Distributed Systems: How Replicas Behave Like One Value {#title}

::: prose page-2
Put one read/write inside a tiny cluster: **replicas** add resilience, **quorums** make the rule visible, and partitions expose the consistency–availability trade-off. {#tagline .tagline}
:::

::: strings
nav0: 0 Read/write quorums
nav1: 1 Replicated writes
nav2: 2 Read consistency
nav3: 3 Synthesis
:::

::: prose step0
Step 0 · Set the rule {#s0k .step-kicker i18n=text}
:::

## How many replicas must answer? {#s0t}

::: prose step0-2
With N replicas, a write waits for at least **W** acknowledgements and a read asks at least **R**. When **R + W > N**, the two quorums can meet and the freshness guarantee is stronger. {#s0e .explain}
:::

::: strings
replicas: replicas N
writeQ: write quorum W
readQ: read quorum R
:::

::: prose step0-3
A larger quorum is not always better: it is safer, but partitions make it easier to refuse service. {#s0hint .hint i18n=text}
:::

::: prose step1
Step 1 · Replicate a write {#s1k .step-kicker i18n=text}
:::

## Acknowledgement count decides whether the write completes {#s1t}

::: prose step1-2
The client sends a value to every replica; the write completes only after at least W acknowledgements. A partition reduces the replicas that can answer. {#s1e .explain}
:::

::: strings
partition: network partition
none: none
oneDown: 1 replica down
twoDown: 2 replicas down
value: write value
:::

::: prose step1-3
A successful write does not mean every replica is current; lagging replicas catch up after the network returns. {#s1hint .hint i18n=text}
:::

::: prose step2
Step 2 · Read consistency {#s2k .step-kicker i18n=text}
:::

## Why can the same key return an older value? {#s2t}

::: prose step2-2
A strong read requires the read quorum to include the newest version; an eventual read may return a local replica first and converge later. During a partition, freshness and always-available answers pull in opposite directions. {#s2e .explain}
:::

::: strings
strong: Strong read
eventual: Eventual read
:::

::: prose step2-3
Version numbers simplify the real protocol; this does not model Raft, Paxos, anti-entropy or database recovery details. {#s2hint .hint i18n=text}
:::

::: prose step3
Step 3 · Synthesis {#s3k .step-kicker i18n=text}
:::

## Turn system design into one trade-off sentence {#s3t}

::: prose step3-2
Write down N, W and R, then ask how many replicas remain available during a partition. **R+W>N** strengthens overlap; smaller quorums improve availability but may return older values. {#s3e .explain}
:::

::: strings
rule1: quorum overlap
rule1v: R + W > N
rule2: partition trade-off
rule2v: consistency ↔ availability
rule3: model boundary
rule3v: versioned KV
:::

::: prose step3-3
If a partition leaves fewer available replicas than W, the honest write behavior is to: {#quizQ i18n=text}
:::

::: strings
quizA: pretend success
quizB: reject or wait until W is possible
quizC: delete the old replicas
foot: Bilingual interactive slice · Distributed Systems
good: Correct: expose unavailability instead of reporting a false success.
bad: Return to Step 1: a write succeeds only after at least W acknowledgements.
:::
