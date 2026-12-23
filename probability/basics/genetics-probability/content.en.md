---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
GENETICS × PROBABILITY {#eyebrow .eyebrow i18n=text fill=1}
:::

# Genetics & Probability: From Gametes to Phenotypes {#title}

::: prose page-2
Unpack “3:1” into a causal chain you can trace: alleles split, gametes meet, then phenotypes appear. Change each step and see why. {#tagline .tagline i18n=text fill=1}
:::

::: strings
provSummary: Developed with Codex · bilingual interactive slice
:::

::: prose page-3
A recomputable Mendelian model for segregation, independent assortment, Punnett squares and conditional probability; values update from your choices. {#provBody i18n=text fill=1}
:::

::: strings
nav0: 0 Allele segregation
nav1: 1 Punnett square
nav2: 2 Independent assortment
nav3: 3 Conditional probability
nav4: 4 Quick check
:::

::: prose step0
Step 0 · Trace one allele first {#s0k .step-kicker i18n=text fill=1}
:::

## Where do the letters a child gets come from? {#s0title}

::: prose step0-2
A parent’s two alleles **segregate** when gametes form: each gamete carries only one. Change the parent genotypes and watch where chance enters. {#s0explain .explain fill=1}
:::

::: strings
parentA: Parent A genotype
parentB: Parent B genotype
parentAShort: Parent A
twoAlleles: two alleles
split: split
meet: meet
offspring: offspring
s0hint: Segregation only splits <strong>Aa</strong> into two gametes, each with 1/2 chance. The “3:1” appears only after gametes recombine. Where new alleles come from in the first place is in <a href="../../../biology/ecology/how-evolution-works/#ch2">How Evolution Works, chapter 2</a>.
:::

::: prose step0-3
### How do you list all the gametes of a genotype? {#gmH .sub fill=1}

Take one allele from each pair, and write down every possible choice. Count the pairs that are heterozygous and call that n: there are **2ⁿ** kinds of gamete. {#gmA .explain fill=1}
:::

::: strings
gm1: <b>Aa</b>: n = 1, two kinds: A, a.
gm2: <b>AaBb</b>: n = 2, four kinds: AB, Ab, aB, ab.
gm3: <b>AaBBCc</b>: n = 2, four kinds: ABC, ABc, aBC, aBc. BB can only give B, so it adds none.
gm4: <b>AaBbCc</b>: n = 3, eight kinds: ABC, ABc, AbC, Abc, aBC, aBc, abC, abc.
:::

::: prose step0-4
A gamete never holds a pair such as Aa or BB. If the genes assort independently, every kind is equally common. If two genes sit close together on one chromosome, the kinds are the same but the shares differ, as step 2 shows. {#gmB .explain fill=1}
:::

::: strings
next: Continue: lay gametes into a square →
:::

::: prose step1
Step 1 · Punnett square {#s1k .step-kicker i18n=text fill=1}
:::

## How do four cells become 1:2:1? {#s1title}

::: prose step1-2
Put Parent A gametes across the top and Parent B gametes down the side. Each intersection is one equally likely combination. Click a cell to trace its contribution. {#s1explain .explain fill=1}
:::

::: strings
squareTitle: Single-trait Punnett square
dominantLegend: A = dominant
phenotypeTitle: Phenotype ledger
s1hint: The <strong>dominant phenotype</strong> combines AA and Aa, so a 1:2:1 genotype ratio looks like a 3:1 phenotype ratio. Many genes act on a trait such as height, so there is no 3:1 there: see <a href="../../../biology/cells/how-genes-become-traits/#ch5">How Genes Become Traits, chapter 5</a>.
:::

::: prose step1-3
### Four offspring: must it be 3 dominant and 1 recessive? {#smH .sub fill=1}

No. 3:1 is about probability: each offspring of Aa × Aa has a 1/4 chance of being aa, independently of the others. The chance of exactly k aa among n offspring is C(n, k) · (1/4)<sup>k</sup> · (3/4)<sup>n−k</sup>, the binomial distribution (<a href="../counting-permutations/#step3">how to count C(n, k)</a>). The bars are the calculated chances. Press “Simulate 100 batches” and a vertical mark shows how often each k actually came up. {#smA .explain fill=1}
:::

::: strings
smN: Offspring per batch, n
smSim: Simulate 100 batches
smClr: Clear the simulation
next2: Continue: add a second trait →
:::

::: prose step2
Step 2 · Independent assortment {#s2k .step-kicker i18n=text fill=1}
:::

## Two traits: do their probabilities multiply? {#s2title}

::: prose step2-2
For **AaBb × AaBb**, A/a and B/b split separately during gamete formation. Drag recombination and watch the independent-assortment limit (50%) produce 9:3:3:1. {#s2explain .explain fill=1}
:::

::: strings
recombination: recombination r
setIndependent: Set independent (50%)
gameteTitle: Four gametes from AaBb
dihybridResult: Offspring phenotypes
dihybridSquare: Gamete meeting map (each cell = one combination)
cellWeight: Brighter cells carry more weight
s2hint: At r = 50%, all four gametes are 25%; probabilities multiply: P(A_ B_) = 3/4 × 3/4 = 9/16.
next3: Continue: infer genotype from phenotype →
:::

::: prose step3
Step 3 · Conditional probability {#s3k .step-kicker i18n=text fill=1}
:::

## If the phenotype is dominant, which genotype is it? {#s3title}

::: prose step3-2
Among the four equally likely Aa × Aa outcomes, filter out impossible cells first, then recount what remains. Conditional probability changes the denominator. {#s3explain .explain fill=1}
:::

::: strings
evidenceLabel: Evidence
evDominant: Dominant phenotype seen (A_)
evRecessive: Recessive phenotype seen (aa)
evCarrier: Carrier detected (Aa)
targetLabel: Question
targetHetero: Genotype is Aa
targetAA: Genotype is AA
targetaa: Genotype is aa
filterTitle: How the denominator changes
s3hint: <strong>P(target | evidence) = P(target and evidence) ÷ P(evidence)</strong>. Once a dominant phenotype is known, four cells shrink to three, one AA and two Aa, so Aa becomes 2/3.
next4: Finish: test the causal chain →
:::

::: prose step4
Step 4 · Quick check {#s4k .step-kicker i18n=text fill=1}
:::

## Say the chain in one sentence {#s4title}

::: prose step4-2
One idea per question. After you answer, the feedback points back to the visual model. {#s4explain .explain i18n=text fill=1}
:::

::: strings
quizNext: Next question →
finishTitle: Causal chain closed
finishBody: Segregation makes gametes; combinations make genotypes; dominance makes phenotypes; conditional probability works backward from phenotype to genotype.
restart: Play from the start ↺
independent: Independent assortment: each gamete is 25%.
good: Correct: the count matches the visual model.
bad: Almost: go back to the relevant cells, count the numerator, then the denominator.
:::
