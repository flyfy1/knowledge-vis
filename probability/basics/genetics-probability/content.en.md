---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Genetics and probability steps"
pageTitle: "Genetics & Probability"
tagline: "Why can two purple-flowered pea plants have white-flowered offspring, and why about one in four? Because each parent has two copies of the flower-colour gene and passes on only one of them, at random. From that one rule you can work out 3:1 and 9:3:3:1, and reason back from the flower you see to the genes you cannot see."
foot: "Genetics & Probability · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Punnett Squares and Probability: Why 3:1 and 9:3:3:1?"
category: "Probability & Statistics"
stage: "Senior High"
langLabel: "Language"
listSep: "; "
tinySep: ", "
tiny: "less than 0.1%"
clearRecord: "Clear the record"
purple: "purple"
white: "white"
round: "round"
wrinkled: "wrinkled"
phAB: "purple, round"
phAb: "purple, wrinkled"
phaB: "white, round"
phab: "white, wrinkled"
check: "Check"
pickOne: "Choose an answer first."
:::

## Where do a child’s alleles come from? The law of segregation {#step0 h2=h0t pre=1}

::: strings
nav0: "Segregation"
:::

::: html step0-1
k0: "Segregation"
:::

For each gene, a child gets one copy from each parent. The parent has two copies, and which one it passes on is random, 1/2 each. So two Aa parents have an aa child with probability 1/2 × 1/2 = **1/4**, and a child with at least one A with probability **3/4**. That is the **3:1** ratio. First, what the letters mean; then the sums, one step at a time. {#x0p1 .explain}

The words you need {#x0h2 .sub tag=h3 i18n=text}

::: html step0-2
tm0a: "Word"
tm0b: "Meaning"
tm0c: "In the pea"
tm1a: "gene"
tm1b: "a stretch of DNA on a chromosome that affects a trait"
tm1c: "the flower-colour gene"
tm2a: "allele"
tm2b: "one of the versions of the same gene"
tm2c: "A (purple) and a (white)"
tm3a: "genotype"
tm3b: "which two copies an individual has"
tm3c: "AA, Aa or aa"
tm4a: "homozygous, heterozygous"
tm4b: "two copies the same; two copies different"
tm4c: "AA and aa are homozygous, Aa is heterozygous"
tm5a: "phenotype"
tm5b: "what can be seen or measured"
tm5c: "purple or white flowers"
tm6a: "dominant, recessive"
tm6b: "dominant: one copy is enough to show; recessive: shows only when both copies are that version"
tm6c: "A is dominant and a is recessive, so Aa is purple"
tm7a: "gamete"
tm7b: "a reproductive cell, with one copy of each gene"
tm7c: "the sperm in pollen, and the egg cell"
:::

The definitions follow the glossary of the US National Human Genome Research Institute: <a class="xlink" href="https://www.genome.gov/genetics-glossary/Allele" rel="noopener">allele</a>, <a class="xlink" href="https://www.genome.gov/genetics-glossary/Phenotype" rel="noopener">phenotype</a>, <a class="xlink" href="https://www.genome.gov/genetics-glossary/Dominant-Traits-and-Alleles" rel="noopener">dominant</a>. {#x0p3 .hint}

Which copy does one parent pass on? {#x0h4 .sub tag=h3 i18n=text}

When gametes form, the two alleles separate and each gamete takes one of them, like the toss of a fair coin. This is the **law of segregation**. In the cell this is the work of meiosis, the division that makes gametes: it pulls paired chromosomes apart. See [[meiosis#step1|the stages of meiosis]]. Choose a parent and watch its gametes come out one by one. {#s0e .explain}

::: html step0-3
parentGeno: "Parent genotype"
c0aria: "The sequence of gametes from one parent and the share carrying A as the count grows"
lgA: "allele A (purple)"
lga: "allele a (white)"
lgShare: "share carrying A"
oneGamete: "Make 1 gamete"
fiftyGametes: "Make 50 more"
:::

What to try: choose Aa and press “Make 1 gamete” a few times; A and a come in no fixed order. Then press “Make 50 more” a few times: the share swings around 50%, less and less. With AA or aa the curve stays at 100% or 0%. So 1/2 is a long-run share, and two gametes do not always contain exactly one A. {#s0hint .hint i18n=text}

Where different alleles come from in the first place is another question; see [[how-evolution-works#ch2|How Evolution Works, chapter 2]]. {#x0p5 .explain}

::: strings
c0top: "Latest gametes from parent {g} (newest first)"
c0bot: "Share of gametes so far carrying A (dashed = theory, {theory})"
c0empty: "No gametes yet: press “Make 1 gamete”"
axGametes: "gametes"
s0readout0: "Parent {g}: no gametes yet. In theory a gamete carries A with probability {theory} and a with probability {theoryA}."
s0readout: "Parent {g}: gametes so far {n}, of which A {nA} and a {na}, so A makes up {share} (theory {theory})."
:::

## What is a Punnett square, and why does it give 3:1? {#step1 h2=h1t pre=1}

::: strings
nav1: "Punnett square"
:::

::: html step1-1
k1: "Punnett square"
:::

A **Punnett square** is a table: one parent’s gametes head the rows, the other parent’s head the columns, and each cell is one way they can combine. Aa × Aa has four equally likely cells: AA, Aa, Aa, aa. The genotype ratio is **1:2:1**. Three of the four cells contain an A, so the phenotype ratio is **3:1**. {#x1p1 .explain}

Why is each cell 1/4? Both gametes are drawn at random and neither affects the other, which is called **independent**; when two independent things both happen, their probabilities multiply: 1/2 × 1/2 = 1/4. Why does Aa fill two cells? The A can come from parent 1 or from parent 2, and those are two different combinations. In the peas on this page A is **completely dominant** over a: a single A makes the flower purple, and only aa is white. {#s1e .explain}

::: html step1-2
parent1: "Parent 1"
parent2: "Parent 2"
c1aria: "Punnett square with genotype and phenotype probability bars"
lgPurple: "purple (at least one A)"
lgWhite: "white (aa)"
:::

What to try: make both parents Aa and count the four cells. Then switch parent 2 to aa: two cells are Aa and two are aa, so half the offspring are purple and half white. Finally try AA × aa: all four cells are Aa and every plant is purple. White has gone from this generation, but a has not. {#s1hint .hint i18n=text}

The counts Mendel reported in 1865 look just like this. He crossed pure purple with pure white, and the first generation was all purple. Those plants fertilised themselves, and the second generation had 705 purple and 224 white, a ratio of 3.15:1. For seed shape he got 5,474 round and 1,850 wrinkled, or 2.96:1 (<a class="xlink" href="https://openstax.org/books/biology-2e/pages/12-1-mendels-experiments-and-the-laws-of-probability" rel="noopener">OpenStax</a>). Close to 3, but not exactly 3: the next section is about that difference. {#x1p2 .explain}

::: strings
c1sq: "Punnett square: {g1} × {g2}"
c1geno: "Genotype probabilities"
c1pheno: "Phenotype probabilities"
s1readout: "{g1} × {g2}: genotypes AA : Aa : aa = {gAA} : {gAa} : {gaa}; phenotypes purple : white = {dom} : {rec}. Counting the 4 cells: genotypes {cAA} : {cAa} : {caa}, phenotypes {cdom} : {crec}."
:::

## With only four offspring, must it be 3 purple and 1 white? {#step5 h2=h5t pre=1}

::: strings
nav5: "A small batch"
:::

::: html step5-1
k5: "A small batch"
:::

No. Exactly 3 purple and 1 white happens less than half the time. 3:1 is a probability: every offspring is a fresh draw, and the colours of the earlier ones do not affect the next. {#x5p1 .explain}

Each offspring of Aa × Aa is white with probability 1/4. The chance of exactly k white plants among n is C(n, k) · (1/4)<sup>k</sup> · (3/4)<sup>n−k</sup>, the **binomial distribution**. C(n, k) is the number of ways to choose k plants out of n; see [[counting-permutations#step3|how to count C(n, k)]]. The purple bars are the calculated chances. Press “Simulate 100 batches” and the computer grows 100 batches with random numbers; the orange dots mark how often each k came up. {#s2e .explain}

::: html step5-2
nLabel: "Offspring per batch n"
c2aria: "Binomial bar chart of the number of white offspring k, with simulated shares"
lgTheory: "calculated chance (binomial)"
lgSim: "share of simulated batches with each k"
simFamilies: "Simulate 100 batches"
:::

What to try: with n = 4, compare the bars for k = 1 and k = 0. Press “Simulate 100 batches”: the dots land near the tops of the bars, and closer as you press again. Then drag n to 12: exactly one quarter becomes less likely, yet no white plant at all becomes rare too. With more offspring the share is steadier, but hitting 1/4 exactly is harder. Moving the slider clears the simulated record. {#s2hint .hint i18n=text}

::: strings
c2title: "Chance of k white plants among {n} offspring"
axK: "white plants k"
s2mode: "the most likely number of white plants is {k} (probability {pm})"
s2modes: "the most likely numbers of white plants are {a} and {b} (equally likely, {pm} each)"
s2readout: "n = {n}: {mode}; the chance of no white plant at all is (3/4){ns} = {p0}; the chance that every plant is white is (1/4){ns}{pa}. {quarter}{sim}"
s2quarter: "The chance that exactly 1/4 are white ({k} of them) is {pq}. "
s2noQuarter: "{n} is not a multiple of 4, so exactly 1/4 white is impossible. "
s2sim: "{f} batches simulated so far: on average {mean} white plants per batch (theory n/4 = {th})."
:::

## How do you list all the gametes of a genotype? The 2ⁿ rule {#step6 h2=h6t pre=1}

::: strings
nav6: "Listing gametes"
:::

::: html step6-1
k6: "Listing gametes"
:::

Take one allele from each pair, and write down every possible choice. Count the pairs that are heterozygous and call that n: there are **2ⁿ** kinds of gamete. {#gmA .explain}

::: html step6-2
gm0a: "Genotype"
gm0b: "Heterozygous pairs n"
gm0c: "Kinds of gamete 2ⁿ"
gm0d: "All the gametes"
:::

BB can only give B, so AaBBCc still makes four kinds. A gamete never holds a pair such as Aa or BB: if you have written a pair, you have missed a separation. When the genes separate without affecting each other (the next section), every kind is equally common. When two genes sit close together on one chromosome, the kinds are the same but the shares differ; see <a href="#step7">linkage</a>. {#gmB .explain}

## Two genes: why 9:3:3:1? The law of independent assortment {#step2 h2=h2t pre=1}

::: strings
nav2: "9:3:3:1"
:::

::: html step2-1
k2: "9:3:3:1"
:::

Multiply the probabilities of the two traits. Among the offspring of AaBb × AaBb, purple has probability 3/4 and round has probability 3/4, so purple and round is 3/4 × 3/4 = **9/16**; the other three are 3/16, 3/16 and 1/16. You may multiply because the two genes do not affect each other. {#x2p1 .explain}

The second gene sets seed shape: B gives round seeds (dominant), b gives wrinkled seeds (recessive). When the two genes are on different chromosomes, they separate independently as gametes form. This is the **law of independent assortment**; see [[meiosis#step2|Meiosis: how the pairs sort at random]]. So AaBb makes four kinds of gamete, AB, Ab, aB and ab, 1/4 each, and the square grows to 4 × 4 = 16 cells. The area diagram is the quicker way: one vertical cut splits by flower colour, one horizontal cut by seed shape, and the area of each block is the probability of one phenotype. That two independent events both happen with the product of their probabilities is called the **product rule**. {#s3e .explain}

::: html step2-2
geneA: "Flower colour"
geneB: "Seed shape"
c3aria: "16-cell Punnett square coloured by the four phenotypes"
c3baria: "Area diagram of the product rule"
:::

What to try: keep both genes at heterozygous × heterozygous, count each colour in the 16 cells, then find the big 3/4 × 3/4 block in the area diagram. Now change only the flower colour to Aa × aa: the vertical line moves to the middle and the ratio becomes 3:1:3:1. The horizontal line does not move, because the seed-shape probabilities have not changed. {#s3hint .hint i18n=text}

Mendel counted two traits as well. He used the shape and the colour of the seeds: 315 round yellow, 108 round green, 101 wrinkled yellow and 32 wrinkled green, 556 in all (<a class="xlink" href="http://www.mendelweb.org/Mendel.html" rel="noopener">Mendel’s 1865 paper in English</a>). 9:3:3:1 would give about 313, 104, 104 and 35. The two genes on this page really are apart in pea plants: the flower-colour gene is in linkage group II and the seed-shape gene in linkage group V, where a linkage group is the set of genes on one chromosome (<a class="xlink" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3176118/" rel="noopener">Reid and Ross, 2011</a>). {#x2p2 .explain}

::: strings
c3sq: "16-cell square: {p1} × {p2}"
c3area: "Product rule: area = colour probability × shape probability"
s3readout: "{p1} × {p2}: counting the 16 cells, purple round : purple wrinkled : white round : white wrinkled = {c}. Product rule: {prod}. Both methods give the same result."
:::

## What if two genes are on the same chromosome? Linkage and recombination {#step7 h2=h7t pre=1}

::: strings
nav7: "Linkage"
:::

::: html step7-1
k7: "Linkage"
:::

They tend to be passed on together, and the ratio is no longer 9:3:3:1. The closer they are, the less often they part. {#x7p1 .explain}

Suppose A and B are on one chromosome, and a and b on its partner, written AB/ab. This tendency to stay together is **linkage**. Only when the two partner chromosomes swap a stretch between the two genes during meiosis (**crossing over**) do Ab and aB appear, the **recombinant** gametes; AB and ab are the **parental** types. The share of all gametes that are recombinant is the **recombination frequency** r. At r = 0 the two genes never part. At r = 50% the four gametes are 1/4 each, and you cannot tell this from independent assortment. r never goes above 50%, because each chromosome is first copied into two identical strands (chromatids), four in a pair, and each swap involves only two of the four; see [[meiosis#step3|Meiosis: crossing over]]. Below, two AB/ab plants are crossed. {#s4e .explain}

::: html step7-2
rLabel: "Recombination frequency r"
c4aria: "The four gametes of an AB/ab parent with their probabilities, and the phenotype probabilities of AB/ab × AB/ab"
lgParental: "parental type"
lgRecomb: "recombinant type"
lgIndep: "value under independent assortment"
:::

What to try: drag r to 50% and every bar meets its dashed line, which is 9:3:3:1. Then drag slowly to 0: purple wrinkled and white round vanish, leaving 75% purple round and 25% white wrinkled. {#s4hint .hint i18n=text}

A Punnett square still works for linked genes, but its cells are no longer equal: each cell is the product of the real gamete probabilities. At r = 20%, 40% of gametes are AB, so the cell where AB meets AB is 40% × 40% = 16%, not 1/16. A real case: in 1912 Morgan measured 17% between two fruit-fly genes, one for body colour and one for wing length (<a class="xlink" href="https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage" rel="noopener">OpenStax</a>). If the parent had A with b on one chromosome and a with B on the other, the parental types would be Ab and aB instead. {#x7p2 .explain}

::: strings
c4chrom: "The four gametes of parent AB/ab (grey = recombinant)"
c4bars: "Phenotype probabilities of AB/ab × AB/ab"
s4readout: "r = {r}: gametes AB and ab are {par} each, Ab and aB {rec} each. Offspring: purple round {pAB}, purple wrinkled {pAb}, white round {paB}, white wrinkled {pab} (independent assortment gives 56.25%, 18.75%, 18.75%, 6.25%)."
:::

## What is a test cross, and what does it tell you? {#step8 h2=h8t pre=1}

::: strings
nav8: "Test cross"
:::

::: html step8-1
k8: "Test cross"
:::

A **test cross** is a cross with a homozygous recessive partner, here aa. That partner can only give a, so each offspring’s phenotype shows what the other parent gave. {#x8p1 .explain}

**One gene:** is a purple plant AA or Aa? Cross it with aa. If it is AA, every offspring is purple; if it is Aa, each offspring has a one-in-two chance of being white. A single white offspring proves that it is Aa. Five purple offspring in a row do not quite rule Aa out: an Aa plant does that with probability (1/2)⁵ = 1/32, about 3%. {#x8p2 .explain}

**Two genes:** cross AB/ab with aabb. Since aabb gives only ab, the purple wrinkled and white round offspring come exactly from the recombinant gametes, and their share is the recombination frequency. This is how geneticists measure r. {#s8e .explain}

::: html step8-2
c6aria: "Phenotype probabilities of the test cross with simulated shares"
lgSimDot: "simulated share"
simOffspring: "Simulate 200 offspring"
:::

What to try: press “Simulate 200 offspring”, read the recombinant share and compare it with the r you set. Press again and the offspring add up; the estimate usually gets closer to r. At r = 50% all four kinds are 25%. Moving the slider clears the simulated record. {#s8hint .hint i18n=text}

::: strings
c6bars: "Phenotype probabilities of AB/ab × aabb"
s6readout: "r = {r}: purple round : purple wrinkled : white round : white wrinkled = {ratio}. {sim}"
s6empty: "No simulated offspring yet."
s6sim: "{n} offspring simulated. Recombinant (purple wrinkled plus white round): {k}, a share of {obs}, so the estimate is r ≈ {obs}."
:::

## The flower is purple: how do you work back to its genotype? {#step3 h2=h3t pre=1}

::: strings
nav3: "Working back"
:::

::: html step3-1
k3: "Working back"
:::

If you know that both parents were Aa, a purple offspring is Aa with probability **2/3**, not 1/2. {#x3p1 .explain}

Knowing that it is purple rules out the aa cell, so cross it off. Three equally likely cells remain: one AA and two Aa, which gives 2/3. We write P(Aa | purple) = 2/3 and read it “the probability of Aa, given purple”. This is **conditional probability**: first cross off the cells the evidence rules out, then count among those that are left. {#s5e .explain}

::: html step3-2
evidence: "Evidence"
evNone: "No evidence"
evDom: "Offspring is purple"
evRec: "Offspring is white"
askIs: "Ask: is it"
c5aria: "The Aa × Aa square with the cells that contradict the evidence crossed off"
:::

What to try: choose “No evidence” and ask “Aa”: 1/2. Then choose “Offspring is purple”: aa is crossed off and the same question gives 2/3. The evidence did not change the plant; it changed the denominator. {#s5hint .hint i18n=text}

Mendel tested this 2/3 too. He grew 565 second-generation plants from round seeds and let them fertilise themselves: 193 gave only round seeds, while 372 gave wrinkled ones as well, so those were heterozygous. That is 65.8% (<a class="xlink" href="http://www.mendelweb.org/Mendel.html" rel="noopener">Mendel’s 1865 paper in English</a>). {#x3p2 .explain}

How many of this purple plant’s own offspring will be white? {#x3h3 .sub tag=h3 i18n=text}

The plant may be AA or Aa, so work out the two cases separately. Multiply the probabilities along each path, then add the paths. This drawing is a **probability tree**. {#s5e2 .explain}

::: html step3-3
partnerLabel: "Cross this purple plant with"
partnerAa0: "a white aa plant"
partnerAa1: "a purple Aa plant"
c5baria: "Probability tree: the two paths to a white offspring when the purple plant is crossed again"
:::

What to try: switch the partner from aa to Aa and the chance of white halves, because only half the gametes of Aa carry a. {#s5hint2 .hint i18n=text}

An earlier belief plus new evidence gives a new belief: this is [[bayes-updating|Bayesian updating]]. Crossing off one of four equally likely cases and counting again is also the way through [[why-probability-fools-us#ch5|the boy or girl paradox]]. {#x3p4 .explain}

::: strings
treeRoot: "purple plant"
pnAa0: "white aa"
pnAa1: "purple Aa"
c5sq: "Aa × Aa: cells that contradict the evidence are crossed off"
c5tree: "Purple plant × {partner}: paths to a white offspring"
s5readoutNone: "No evidence: all 4 cells are possible, {target} fills {hit} of them, so P({target}) = {p}."
s5readout: "Evidence: {ev}. Cells left after crossing off: {kept}. Of these, {target}: {hit}. So P({target} | {evs}) = {p}."
s5readoutB: "If the purple plant is AA (probability 1/3), a cross with a {partner} plant gives white offspring with probability {wAA}; if it is Aa (probability 2/3), with probability {wAa}. In total P(white) = 1/3 × {wAA} + 2/3 × {wAa} = {total}."
:::

## How do you calculate genetics probabilities? Ratio table and worked examples {#step9 h2=h9t pre=1}

::: strings
nav9: "Ratios & examples"
:::

::: html step9-1
k9: "Ratios & examples"
:::

The table assumes that A and B are completely dominant and that the two genes assort independently. Two-gene ratios are in the order: both dominant, only A dominant, only B dominant, both recessive. {#x9p1 .explain}

::: html step9-2
rt0a: "Cross"
rt0b: "Offspring genotypes"
rt0c: "Offspring phenotypes"
rt1b: "all AA"
rt1c: "all dominant"
rt2b: "AA : Aa, 1:1"
rt2c: "all dominant"
rt3b: "all Aa"
rt3c: "all dominant"
rt4b: "AA : Aa : aa, 1:2:1"
rt4c: "dominant : recessive, 3:1"
rt5b: "Aa : aa, 1:1"
rt5c: "dominant : recessive, 1:1"
rt6b: "all aa"
rt6c: "all recessive"
rt7b: "9 kinds"
rt7c: "9:3:3:1"
rt8b: "6 kinds"
rt8c: "3:1:3:1"
rt9b: "4 kinds"
rt9c: "1:1:1:1"
:::

Example 1: two genes, one kind of offspring {#x9h2 .sub tag=h3 i18n=text}

AaBb × aaBb: how likely is aabb? Take one gene at a time. Aa × aa gives aa with probability 1/2, Bb × Bb gives bb with probability 1/4, and the product is **1/8**. {#x9p3 .explain}

Example 2: three genes without drawing 64 cells {#x9h4 .sub tag=h3 i18n=text}

AaBbCc × AaBbCc: all three genes homozygous recessive has probability (1/4)³ = **1/64**; all three traits dominant has probability (3/4)³ = **27/64**, about 42%. {#x9p5 .explain}

Example 3: at least one {#x9h6 .sub tag=h3 i18n=text}

A recessive condition shows only with two copies of a. Both parents are healthy but have one copy each (they are **carriers**), and they have two children. How likely is it that at least one is affected? First find the chance that neither is: (3/4)² = 9/16. Subtract from 1: **7/16**, about 44%. This is an exercise; for the risk in a real family, ask a doctor or a genetic counsellor. {#x9p7 .explain}

Example 4: from the offspring to the parent {#x9h8 .sub tag=h3 i18n=text}

A purple plant crossed with a white plant has both purple and white offspring. A white offspring is aa, with one a from each parent. So the purple parent must have an a: it is **Aa**. {#x9p9 .explain}

## Common questions {#step10 h2=h10t pre=1}

::: strings
nav10: "Q&A"
:::

::: html step10-1
k10: "Questions"
:::

Are dominant traits more common? {#x10h1 .sub tag=h3 i18n=text}

Not necessarily. Dominant only means that Aa looks like AA. How common a trait is in a group depends on how many copies of A and of a the group has. {#x10p2 .explain}

Can two parents with the dominant phenotype have a child with the recessive one? {#x10h3 .sub tag=h3 i18n=text}

Yes, if both parents are heterozygous, Aa. Each child is then aa with probability 1/4. If either parent is AA, no. {#x10p4 .explain}

When is it not 3:1 or 9:3:3:1? {#x10h5 .sub tag=h3 i18n=text}

Four common cases. **Incomplete dominance:** red and white snapdragons give pink offspring, and pink crossed with pink gives red, pink and white at 1:2:1 (<a class="xlink" href="https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits" rel="noopener">OpenStax</a>). **One gene hides another:** coat colour in Labradors comes out 9:3:4; see [[how-genes-become-traits#ch4|How Genes Become Traits]]. **The gene is on the X chromosome:** men have only one X, so the ratio differs between the sexes, as in [[what-colour-is#ch1|red-green colour deficiency]]. **The two genes are linked:** see <a href="#step7">above</a>. {#x10p6 .explain}

Can I use a Punnett square for eye colour or height? {#x10h7 .sub tag=h3 i18n=text}

Not reliably. Many genes affect them, and height also depends on the environment ([[how-genes-become-traits#ch5|what happens when many genes act on one trait]]). A human trait that does come mainly from one gene is wet or dry earwax; see [[how-genes-become-traits#ch4|when one gene sets one trait]]. {#x10p8 .explain}

## Quick check and summary {#step4 h2=h4t pre=1}

::: strings
nav4: "Check & summary"
:::

::: html step4-1
k4: "Check & summary"
:::

These three questions are new. Work them out on paper. {#x4p1 .explain}

::: html step4-2
q1p: "1. How many kinds of gamete can an AaBBCcDd individual make?"
q1a: "4 kinds"
q1b: "8 kinds"
q1c: "16 kinds"
q2p: "2. Aa × aa: the first three offspring are white. How likely is the fourth to be white?"
q2a: "1/2"
q2b: "less than 1/2, because purple is due"
q2c: "1/16"
q3p: "3. A test cross gives 100 offspring: 44 purple round, 6 purple wrinkled, 6 white round, 44 white wrinkled. What is the recombination frequency, roughly?"
q3a: "6%"
q3b: "12%"
q3c: "44%"
:::

::: strings
q1ok: "Right. Three pairs are heterozygous, Aa, Cc and Dd, so 2³ = 8; BB can only give B."
q1no: "Count the heterozygous pairs again. BB has two identical copies and can only give B."
q2ok: "Right. Each offspring is a fresh draw, so the first three do not matter. 1/16 is the chance of four whites asked in advance, which is a different question."
q2no: "Peas have no memory: aa always gives a, and Aa still gives a with probability 1/2 every time."
q3ok: "Right. There are 6 + 6 = 12 recombinants, and 12 ÷ 100 = 12%."
q3no: "Two kinds are recombinant: purple wrinkled and white round. Add them, then divide by the total."
:::

::: html step4-3
s6fin: "<strong>Separate:</strong> a gamete takes one of the two copies, each with probability 1/2. <strong>Multiply:</strong> the two sides are independent, so each cell is 1/2 × 1/2 = 1/4. <strong>Combine:</strong> dominance puts AA and Aa into one phenotype, which gives 3:1. <strong>Multiply again:</strong> two genes that assort independently give 9:3:3:1; on the same chromosome the recombination frequency r decides. <strong>Work back:</strong> with evidence, cross off the impossible cells and count again among the rest. All of these are probabilities: a small batch of offspring strays from them, and larger batches come closer."
formula: "P(a gamete of Aa carries A) = 1/2\nP(two independent events both happen) = P(first) × P(second)\nP(X | evidence) = cells that fit the evidence and are X ÷ cells that fit the evidence (when all cells are equally likely)"
boundary: "Where this applies: the page assumes complete dominance, fair random gamete formation and fertilisation, offspring that are independent and equally likely to survive, and no new mutations. Independent assortment holds only for genes on different chromosomes, or far apart on the same one. Incomplete dominance, genes on the X chromosome and traits set by many genes are only mentioned in the questions; the ratios here do not apply to them."
linksTitle: "Where to next"
lk1: "→ Meiosis: how the pairs of chromosomes sort at random"
lk2: "→ Meiosis: how crossing over makes recombinant gametes"
lk5: "→ How Genes Become Traits: one gene for one trait is the exception"
lk3: "→ Counting & Permutations: combinations C(n, k)"
lk4: "→ Natural Selection: chance in a small population"
:::
