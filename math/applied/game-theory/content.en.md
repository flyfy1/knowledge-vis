---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
STRATEGY × INTERDEPENDENCE {#eyebrow .eyebrow i18n=text}
:::

# Game theory: look at the other choice first {#title}

::: prose page-2
Your best move depends on the other player. Write the payoffs, find **best responses**, then test whether a **Nash equilibrium** is stable. {#tagline .tagline}
:::

::: strings
nav0: 0 Payoff matrix
nav1: 1 Best responses
nav2: 2 Nash equilibrium
nav3: 3 Synthesis
:::

::: prose step0
Step 0 · Write the ledger {#s0k .step-kicker i18n=text}
:::

## Each cell is a simultaneous choice {#s0t}

::: prose step0-2
Rows are player A actions; columns are player B actions. Each cell lists A,B payoffs. They are consequences of a combination, not a label for who “won”. {#s0e .explain}
:::

::: strings
presetLabel: Choose a classic 2×2 game
:::

::: prose step0-3
Do not grab the largest number first. Ask: if the opponent changes column, does my best row change? {#s0hint .hint i18n=text}
:::

::: prose step1
Step 1 · Best responses {#s1k .step-kicker i18n=text}
:::

## A best response is best against a fixed opponent move {#s1t}

::: prose step1-2
Hold the opponent’s row or column fixed and compare your two payoffs. If the same move wins against both choices, it is a **dominant strategy**. {#s1e .explain}
:::

::: strings
p1Best: Player A best responses
p2Best: Player B best responses
dominant: Dominant strategy
:::

::: prose step2
Step 2 · Stable points {#s2k .step-kicker i18n=text}
:::

## Nash equilibrium: neither player improves by switching alone {#s2t}

::: prose step2-2
A cell where both players are best responding is a Nash equilibrium. There may be several; when no pure cell works, mixed probabilities describe stable randomisation. Driving on the left and driving on the right are two equally stable cells; see [[why-some-countries-drive-on-the-left#ch5|Why Do Some Countries Drive on the Left?, chapter 5]]. {#s2e .explain}
:::

::: strings
mixA: Probability A chooses top in a mixed equilibrium
mixB: Probability B chooses left in a mixed equilibrium
:::

::: prose step2-3
A mixed strategy is not noise: the probabilities make the opponent indifferent between moves. {#mixHint .hint i18n=text}
:::

::: prose step3
Step 3 · Synthesis {#s3k .step-kicker i18n=text}
:::

## Turn a matrix into a reusable rule {#s3t}

::: prose step3-2
Fix the opponent, find best responses, then look for intersections. Game theory describes **interdependent choices**; it does not choose values for you. If the two sides can talk, how should they split the gain? Nash had a separate answer; see <a href="../../../society/work/how-negotiation-works/#ch3">How Negotiation Works, chapter 3</a>. One person cuts the cake and the other picks first: that is such a choice too; see [[how-to-split-things-fairly#ch1|How to Split Things Fairly, chapter 1]]. {#s3e .explain}
:::

::: prose step3-3
If an action gives a higher payoff for every opponent move, it is a: {#quizQ i18n=text}
:::

::: strings
quizA: Nash equilibrium
quizB: Dominant strategy
quizC: Random noise
foot: Bilingual interactive slice · Game Theory
good: Correct: a dominant strategy does not require guessing the opponent’s move.
bad: Return to Step 1: compare row or column payoffs; it must win against every opponent choice.
:::
