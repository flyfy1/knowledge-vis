---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
MECHANISM DESIGN · AUCTION VIEW {#eyebrow .eyebrow i18n=text}
:::

# Mechanism Design: How Auction Rules Shape Strategy {#title}

::: prose page-2
Keep values fixed and change the rule: the winner, price and incentive to bid honestly all move. Separate value from bid, then compare first-price and second-price auctions. {#tagline .tagline}
:::

::: strings
nav0: 0 Value vs bid
nav1: 1 Two rules
nav2: 2 Winner & payoff
nav3: 3 Synthesis
:::

::: prose s0
Step 0 · Separate value from bid {#s0k .kicker i18n=text}
:::

## What you value is not the same as what you bid {#s0t}

::: prose s0-2
Each bidder has a private value v: the most they would pay. The bid b is the number submitted to the mechanism. The rule sees bids, but payoff returns to value: **utility = value − payment**. {#s0e .explain}
:::

::: strings
v1: Bidder A value v₁
v2: Bidder B value v₂
:::

::: prose s0-3
Separate “what I value” from “what I bid”; mechanism design studies how rules change that step. {#s0hint .hint i18n=text}
:::

::: prose s1
Step 1 · Same bids, different rules {#s1k .kicker i18n=text}
:::

## First-price takes the top bid; second-price takes the runner-up {#s1t}

::: prose s1-2
A first-price winner pays their own top bid. A second-price winner pays the other bidder’s top bid. Both award the item to the top bid, but the bidding incentives differ. {#s1e .explain}
:::

::: strings
first: First-price
second: Second-price
b1: Bidder A bid b₁
b2: Bidder B bid b₂
:::

::: prose s1-3
Move the bids and watch winner and payment change; then compare each bid with its private value. {#s1hint .hint i18n=text}
:::

::: prose s2
Step 2 · Read the payoff ledger {#s2k .kicker i18n=text}
:::

## Winning is not the payoff; price connects the two {#s2t}

::: prose s2-2
Winner utility is **v − p**; loser utility is 0. With two bidders, one item and independent private values, truthful bidding is the teaching intuition for weak dominance under the second-price rule. For whether a rule for splitting rent can also make honesty the best choice, see [[how-to-split-things-fairly#ch9|How to Split Things Fairly, chapter 9]]. {#s2e .explain}
:::

::: strings
winner: winner
price: payment
revenue: seller revenue
:::

::: prose s2-3
Scope: two bidders, one item and independent private values; no coalitions, budgets or multi-item auctions. {#s2hint .hint i18n=text}
:::

::: prose s3
Step 3 · Synthesis {#s3k .kicker i18n=text}
:::

## Turn the mechanism into a reusable rule {#s3t}

::: prose s3-2
Write values first, then see how the rule sets payment. Ask whether changing a bid changes winner, price or utility. Mechanism design shapes rules and incentives; it does not choose values for participants. For setting the rules of a shared kitchen, see <a href="../../../society/cooperation/why-strangers-cooperate/#ch11">Why Strangers Cooperate, chapter 11</a>. For the rules when several ad slots are sold at once, see <a href="../../../economics/markets/how-online-ads-pay-a-page/#ch5">How Ad Auctions Work, chapter 5</a>. For why no rule is perfect when buyer and seller both hide their limits, see <a href="../../../society/work/how-negotiation-works/#ch7">How Negotiation Works, chapter 7</a>. {#s3e .explain}
:::

::: strings
rule1: first-price
rule1v: winner pays own bid
rule2: second-price
rule2v: winner pays runner-up bid
rule3: core question
rule3v: how rules shape incentives
:::

::: prose s3-3
In a two-bidder, one-item, independent-private-value second-price auction, why does truthful bidding have a special status? {#quizQ i18n=text}
:::

::: strings
quizA: Because the winner always pays their own bid
quizB: Because bidding value usually changes win/loss without improving utility through the payment
quizC: Because losers must also pay the runner-up bid
foot: Bilingual interactive slice · Mechanism Design & Auctions
good: Correct: second-price separates winning from payment, making value bidding the weak-dominance intuition.
bad: Return to Step 1: the winner pays the other bid, not their own; value and payment are separated.
:::
