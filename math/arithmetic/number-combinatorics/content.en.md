---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
NUMBER THEORY · COMBINATORICS {#eyebrow .eyebrow i18n=text}
:::

# Number Theory & Counting: Compute the Structure {#title}

::: prose page-2
Expose a number’s prime skeleton, use a remainder chain to find shared rhythm, then turn “choose a few” into duplicate-free counting. {#tagline .tagline}
:::

::: strings
nav0: 0 Prime factors
nav1: 1 GCD
nav2: 2 Combinations
nav3: 3 Synthesis
:::

::: prose step0
Step 0 · Prime factorization {#s0k .step-kicker i18n=text}
:::

## A number’s skeleton is made of primes {#s0t}

::: prose step0-2
Every integer greater than 1 has one prime-power factorization. Move the number and watch the factors rearrange; the exponents also tell you how many positive divisors it has. {#s0e .explain}
:::

::: strings
number: number N
:::

::: prose step0-3
Primes are building blocks: factorization exposes multiplication structure instead of making the number merely smaller. {#s0hint .hint i18n=text}
:::

::: prose step1
Step 1 · Euclid’s algorithm {#s1k .step-kicker i18n=text}
:::

## The gcd comes from a chain of remainders {#s1t}

::: prose step1-2
To find gcd(a,b), do not list every factor. Divide the larger by the smaller, keep the remainder, and continue with divisor and remainder until the remainder is zero. The last non-zero remainder is the gcd. When one hand beats three and the other two, common factors also tell you when they meet again; see [[why-rhythm-moves-us#ch5|Rhythm, Time Signatures and Syncopation, chapter 5]]. {#s1e .explain}
:::

::: strings
gcdLabel: greatest common divisor
lcmLabel: least common multiple
checkLabel: product check
aLabel: number a
bLabel: number b
:::

::: prose step1-3
lcm(a,b) × gcd(a,b) = a × b; the identity ties both answers to one ledger. {#s1hint .hint i18n=text}
:::

::: prose step2
Step 2 · Combinations {#s2k .step-kicker i18n=text}
:::

## Count without duplicates when order does not matter {#s2t}

::: prose step2-2
Choose k items from n when order is irrelevant: **C(n,k)=n!/(k!(n−k)!)**. Pascal’s triangle adds neighbors to rebuild the next row. {#s2e .explain}
:::

::: strings
nLabel: total n
kLabel: choose k
:::

::: prose step2-3
C(n,k)=C(n,n−k): chosen and unchosen items form a mirror pair. {#s2hint .hint i18n=text}
:::

::: prose step3
Step 3 · Synthesis {#s3k .step-kicker i18n=text}
:::

## Three structures, three transferable questions {#s3t}

::: prose step3-2
When you see multiplication, expose prime factors; when two integers need a shared rhythm, use the remainder chain; when you choose items without order, use combinations. Identify structure before choosing an algorithm. {#s3e .explain}
:::

::: strings
rule1: multiplication structure
rule2: shared rhythm
rule3: selection structure
:::

::: prose step3-3
Choose 2 items from 5 when order does not matter. Use: {#quizQ i18n=text}
:::

::: strings
quizA: 5×2 because there are two slots
quizB: C(5,2) because reordered copies are duplicates
quizC: 5² because each slot can repeat
foot: Bilingual interactive slice · Number Theory & Combinatorics
good: Correct: AB and BA are the same group, so duplicate orders must be removed.
bad: Return to Step 2: when order does not matter, count arrangements first, then divide by the repeated k! orders.
:::
