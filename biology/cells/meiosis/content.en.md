---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Meiosis steps"
pageTitle: "Meiosis"
tagline: "Body cells hold 46 chromosomes; a sperm or an egg holds only 23. The division that makes them is meiosis: it halves the number and, along the way, reshuffles the chromosomes that came from the grandparents. Go through it stage by stage, and see what a single mistake does."
foot: "Meiosis · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Meiosis: Stages, Diagram and How It Differs from Mitosis"
category: "Life Sciences"
stage: "Senior High"
langLabel: "Language"
listSepNum: ", "
gen: "Gen {g}"
st_meiosis_0: "Before division: not yet copied"
st_meiosis_1: "Copied: two chromatids each"
st_meiosis_2: "Homologs pair up, may cross over"
st_meiosis_3: "Metaphase I: pairs line up in the middle"
st_meiosis_4: "Anaphase I: homologs pulled apart"
st_meiosis_5: "End of division I: two cells"
st_meiosis_6: "Metaphase II"
st_meiosis_7: "Anaphase II: sister chromatids part"
st_meiosis_8: "End of division II: four gametes"
st_mitosis_0: "Before division: not yet copied"
st_mitosis_1: "Copied: two chromatids each"
st_mitosis_2: "Prophase: chromosomes condense, unpaired"
st_mitosis_3: "Metaphase: one single line"
st_mitosis_4: "Anaphase: sisters pulled apart"
st_mitosis_5: "Done: two cells"
c2top: "Latest line-up (above dashes → one cell, below → other)"
c2bot: "Gamete types (dashes: expected count per type)"
c3top: "Four chromatids and the latest crossover point"
c3bot: "Recombination % vs distance (line: distance ÷ 2)"
c4kid1: "Child 1"
c4kid2: "Child 2"
c4bot: "Share of chromosomes in common (dashes: mean)"
c5rowP: "Parent cell (copied; only the faulty pair drawn)"
c5row0: "After division I"
c5row1: "Gametes"
c5row2: "After fertilising a normal egg (23)"
cnt: "{c}"
correct: "Right: after meiosis each pair keeps one, n = 23; joining a 23-chromosome egg brings it back to 46."
wrong: "Go back to the two divisions and drag to stage 8: each gamete keeps only one chromosome from every pair."
:::

## What is meiosis, and why does it halve the chromosomes? {#step0 h2=h0t pre=1}

::: strings
nav0: "Definition"
:::

::: html step0-1
k0: "Definition"
:::

**Meiosis** is the cell division that makes sperm and eggs. DNA is copied once and the cell divides twice, so one cell with paired chromosomes (written 2n) becomes **four cells with one of each pair** (written n), half as many chromosomes (<a class="xlink" href="https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis" rel="noopener">OpenStax</a>). At fertilisation two n sets make 2n again, which keeps the number the same from one generation to the next. {#x0p1 .explain}

**Worked example:** a human body cell has 46 chromosomes, a gamete (a sperm or an egg) has 46 ÷ 2 = **23**, and a fertilised egg 23 + 23 = 46. Without the halving, the next generation would have 92 and the one after that 184. {#x0p2 .explain}

What would happen without halving? {#x0h3 .sub tag=h3 i18n=text}

When **gametes** (sperm and eggs) are made, the chromosome number has to be halved. A **chromosome** is one of the long DNA-carrying strands in the nucleus; a human body cell has 46, in 23 pairs. The two in a pair match in shape and size and carry the same set of genes (X and Y in males are the exception); they are **homologous chromosomes**, one from the mother and one from the father. The paired set is written **2n** (diploid; 2n = 46 in humans); a gamete keeps one of each pair, written **n** (haploid; n = 23). Sperm meeting egg is **fertilisation**, and the chromosome count of the resulting **zygote** (fertilised egg) is the sum of the two gametes. Drag “generations” to compare gametes that halve with gametes that do not. {#s0e .explain}

::: html step0-2
spHuman: "Human (2n = 46)"
spPea: "Pea (2n = 14)"
spFly: "Fruit fly (2n = 8)"
c0title: "Chromosomes in the zygote, generation by generation"
s0lgHalf: "Zygote when gametes are halved (n)"
s0lgFull: "Zygote when gametes are not halved (2n)"
genSlider: "Generation g (0 = today’s zygote)"
:::

What to watch: choose “Human” and drag the generation from 0 to 6. The grey bar doubles every generation while the cyan bar stays put. Switch to “Fruit fly”: a different start, the same doubling. {#s0hint .hint i18n=text}

::: strings
s0readout: "{sp}: in generation {g} a zygote has {half} chromosomes if gametes are halved. If gametes carried the full {twoN}, it would have {twoN} × 2{gs} = {full}, {ratio} × the start. Only “halve in the gametes, double at fertilisation” keeps the number fixed from one generation to the next."
:::

## The stages of meiosis: what happens in each? {#step1 h2=h1t pre=1}

::: strings
nav1: "Stages"
:::

::: html step1-1
k1: "Stages"
:::

**Division I separates the homologous chromosomes; division II separates the sister chromatids.** Homologous chromosomes are the two of a pair, one from the mother and one from the father; sister chromatids are the two joined copies of one chromosome. The table counts what is in each cell, for a human cell. I and II stand for the first and second division; prophase, metaphase, anaphase and telophase are the four phases of each. In anaphase II the chromatids count as chromosomes as soon as they part, so each cell briefly has 46; once the cell splits it is 23 again. {#x1p1 .explain}

::: html step1-2
x1t2r0a: "Stage"
x1t2r0b: "What happens"
x1t2r0c: "Cells"
x1t2r0d: "Chromosomes"
x1t2r0e: "DNA molecules"
x1t2r1a: "After S phase"
x1t2r1b: "DNA is copied: two chromatids each"
x1t2r2a: "Prophase I"
x1t2r2b: "homologs pair and cross over"
x1t2r3a: "Metaphase I"
x1t2r3b: "pairs line up in the middle"
x1t2r4a: "Anaphase I"
x1t2r4b: "homologs move apart"
x1t2r5a: "After telophase I"
x1t2r5b: "the number is halved"
x1t2r6a: "Metaphase II"
x1t2r6b: "chromosomes line up singly"
x1t2r7a: "Anaphase II"
x1t2r7b: "sister chromatids part and count separately"
x1t2r8a: "After telophase II"
x1t2r8b: "four gametes"
:::

To keep it readable, only 3 homologous pairs are drawn (n = 3): pink from the mother, cyan from the father. Before dividing, each chromosome copies its DNA ([[dna-replication#step1|DNA Replication: how old and new strands are shared]]) and becomes two **sister chromatids** joined at the **centromere**, an X shape. Then the two homologs of each pair line up side by side (**synapsis**), and neighbouring chromatids may swap a stretch (**crossing over**, <a href="#step3">shown in detail below</a>). **Division I** separates the homologs: one of each pair goes each way, so each daughter cell has only n chromosomes (each still two chromatids). **Division II** finally pulls the sister chromatids apart. “Compare: mitosis” is how ordinary body cells divide: once, sisters split, and both daughters are 2n. The chart records, at each stage, how many chromosomes (count centromeres) and how many DNA molecules (count chromatids) sit **in each cell**. {#s1e .explain}

::: html step1-3
modeMeiosis: "Meiosis"
modeMitosis: "Compare: mitosis"
s1t: "Meiosis divides twice: what does the first division separate, and what does the second?"
c1btitle: "Counts in each cell (across: stage)"
s1lgM: "Pink: from the mother"
s1lgP: "Cyan: from the father"
s1lgChr: "Green line: chromosomes (count centromeres)"
s1lgDna: "Orange line: DNA molecules (count chromatids)"
stageSlider: "Stage"
playStages: "Play from the start"
swap1: "Crossing over"
reroll1: "New line-up and crossover points"
:::

What to watch: under “Meiosis”, drag the stage from 0 to 8 and follow the green line: it halves at stage 5 (end of division I), doubles briefly at stage 7 as the chromatids part, and is back at 3 once the cells have split. The orange line doubles at stage 1 and halves at stages 5 and 8. Then switch “Crossing over” off and see how many kinds of gamete there are at the end. Switch to “Compare: mitosis”: the green line doubles at anaphase, then returns to 6. {#s1hint .hint i18n=text}

::: strings
s1readout: "{mode} · stage {s} “{name}”: cells: {cells}; in each cell: {chr} chromosomes, {dna} DNA molecules."
s1tailMeiosis: "At the end: 4 cells with {n} each, exactly half the starting {two}; {rec} of the chromatids carry a swapped stretch. {kinds}"
s1kinds4: "All four gametes are different."
s1kinds2: "With no crossing over there are only 2 kinds of gamete, two of each."
s1tailMitosis: "At the end: 2 cells with {two} each, as many as at the start, and the two cells hold identical chromosomes."
:::

## Meiosis vs mitosis: what is the difference? {#step4 h2=h4t pre=1}

::: strings
nav4: "vs Mitosis"
:::

::: html step4-1
k4: "vs Mitosis"
:::

::: html step4-2
x4t1r0b: "Meiosis"
x4t1r0c: "Mitosis"
x4t1r1a: "Purpose"
x4t1r1b: "making sperm and eggs"
x4t1r1c: "growth, repair, replacing cells"
x4t1r2a: "DNA copied"
x4t1r2b: "once"
x4t1r2c: "once"
x4t1r3a: "Divisions"
x4t1r3b: "two"
x4t1r3c: "one"
x4t1r4a: "Daughter cells"
x4t1r4b: "4, with half the chromosomes (n)"
x4t1r4c: "2, with the full number (2n)"
x4t1r5a: "Homologs pair up"
x4t1r5b: "yes, with crossing over"
x4t1r5c: "normally not"
x4t1r6a: "Genetically"
x4t1r6b: "usually all different (identical in twos if no crossing over)"
x4t1r6c: "identical to each other and to the parent cell"
:::

The comparison follows <a class="xlink" href="https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis" rel="noopener">OpenStax</a>. Switch the animation above to “Compare: mitosis” to see its chromosome number end where it began, at 6. For the cell around it all, see [[cell-structure|cell structure]]. For the problem that each stage of mitosis solves, see [[how-cells-divide#ch6|What Is Mitosis?, chapter 6]]. {#x4p2 .explain}

## Independent assortment: how many kinds of gamete? {#step2 h2=h2t pre=1}

::: strings
nav2: "Assortment"
:::

::: html step2-1
k2: "Assortment"
:::

From the random orientation of the pairs alone, n pairs give 2ⁿ kinds, so a human can make 2²³ = **8,388,608**. With one gamete from each parent, a child has about 70 trillion possible combinations, before counting crossing over. {#x2p1 .explain}

Leave crossing over aside for now. At metaphase I each homologous pair sits in the middle of the cell, and whether the maternal copy faces up or down is random and **independent of every other pair**. This is **independent assortment**. Each pair has 2 ways to face, so n pairs give 2 × 2 × … × 2 = 2ⁿ combinations (the multiplication rule is in [[genetics-probability#step2|Genetics & Probability: how probabilities of two traits multiply]]). The top panel is the latest line-up: chromosomes above the dashed middle line go into one cell, those below into the other. The bottom panel tallies every gamete by type: the little squares under each bar are that gamete’s “recipe”, pair 1, 2, … from top to bottom, coloured by whether that pair came from the mother or the father. {#s2e .explain}

::: html step2-2
s2t: "Each pair faces one way or the other — how many kinds of gamete does that make?"
s2lgLast: "Orange bars: the two kinds made by the latest division"
s2lgExp: "Dashes: expected count per kind"
nSlider: "Homologous pairs n"
once2: "Run 1 meiosis"
many2: "Run 50 more"
clear2: "Clear"
:::

What to watch: with n = 3, press “Run 1 meiosis” a few times; each time only two bars grow, by 2 each. Then press “Run 50 more” and all 8 bars climb to near the dashed line. Set n to 4: the kinds double to 16 and each gets half as many gametes. {#s2hint .hint i18n=text}

::: strings
s2readout: "n = {n}: there are 2{ns} = {types} kinds of gamete. Meioses so far: {runs}, making {gam} gametes and covering {seen} of the kinds; each kind should average {exp}. {note}"
s2note1: "Note: leaving out crossing over, one meiosis makes only 2 kinds of gamete (two of each, complementary to each other); it takes many divisions to fill in every combination."
s2human: "Humans have 23 pairs, so independent assortment alone gives 2²³ = {human} kinds of gamete."
s2empty: "n = {n}: there are 2{ns} = {types} kinds of gamete. Press “Run 1 meiosis” to see what a single division makes."
:::

## What is crossing over, and how does it make new combinations? {#step3 h2=h3t pre=1}

::: strings
nav3: "Crossing over"
:::

::: html step3-1
k3: "Crossing over"
:::

While the homologs are paired in prophase I, a maternal and a paternal chromatid swap a stretch, so one chromosome ends up with genes from both. Each human pair normally crosses over at least once; without that, the homologs easily separate wrongly in division I (<a class="xlink" href="https://openstax.org/books/biology-2e/pages/11-1-the-process-of-meiosis" rel="noopener">OpenStax</a>). {#x3p1 .explain}

A **gene** is a stretch of DNA on a chromosome; different versions at the same spot are **alleles**, written here A/a and B/b. The maternal chromosome carries A and B, the paternal one a and b. Without any swapping, gametes could only be AB or ab (the “parental” types), and genes inherited together like this are said to be **linked**. During pairing, one maternal and one paternal chromatid can break at the same point and swap their far ends: **crossing over**. This page assumes exactly one swap per meiosis at a random point. Only a swap that lands between A and B gives the “recombinant” gametes Ab and aB, and only 2 of the 4 chromatids take part. The share of recombinant gametes among all gametes is the **recombination frequency**. At 50% the four kinds of gamete are equally common, just as if the two genes sat on different chromosomes. The top panel shows the four chromatids; the bottom panel logs the recombination frequency measured at each distance. {#s3e .explain}

::: html step3-2
s3t: "Two genes on the same chromosome — can they be split up?"
s3lgCross: "White line: crossover point"
s3lgDot: "Dots: frequency measured at that distance (bigger = more gametes)"
distSlider: "Distance from A to B (share of chromosome length)"
once3: "Run 1 meiosis"
many3: "Run 100 more"
clear3: "Clear"
:::

::: html step3-3
:::

::: strings
s3readout: "Distance {d}: meioses: {runs}; gametes: {total}, of which AB {AB}, ab {ab}, Ab {Ab}, aB {aB}. Measured recombination frequency {rf}%, theory {exp}%."
s3empty: "Distance {d}: theory says recombination frequency = distance ÷ 2 = {exp}%. Press “Run 1 meiosis” to see where a swap lands."
s3between: "The latest crossover fell between A and B, so 2 gametes are recombinant."
s3outside: "The latest crossover did not fall between A and B, so all 4 gametes are parental."
s3hint: "What to watch: at the default distance press “Run 100 more” and see the dot land near the line. Then measure a short and a long distance. Even at the largest distance the frequency only gets close to {max}%, because each swap involves just half of the chromatids."
:::

## Why are siblings different, and how much do they share? {#step6 h2=h6t pre=1}

::: strings
nav6: "Siblings"
:::

::: html step6-1
k6: "Siblings"
:::

Each child gets a random gamete from each parent, so siblings share half on average and are practically never identical. Identical twins are the exception: they come from one fertilised egg. For how much this shuffling makes brothers and sisters differ in height, see [[how-genes-become-traits#ch5|how genes shape height]]. {#x6p1 .explain}

In each of the father’s pairs, one chromosome came from his father and one from his mother; he passes one of the two at random. The same goes for the mother and her parents. At any one position, two children get the same grandparent’s copy with probability 1/2, independently of every other position. Crossing over is ignored here; only whole chromosomes are counted. The top panel is the latest pair of siblings: each chromosome pair is two cells, the left one from the father and the right one from the mother, coloured by the grandparent it first came from; a green dot marks positions where both children match. The bottom panel is the spread of the “shared share” over many sibling pairs. {#s4e .explain}

::: html step6-2
s4t: "Two children of the same parents — how many chromosomes do they share on average?"
s4lgGF: "Paternal grandfather"
s4lgGM: "Paternal grandmother"
s4lgMGF: "Maternal grandfather"
s4lgMGM: "Maternal grandmother"
s4lgSame: "Green dot: both children match here"
pairsSlider: "Chromosome pairs n"
once4: "One pair of siblings"
many4: "200 more pairs"
clear4: "Clear"
:::

What to watch: with n = 23 press “200 more pairs” a few times; the spread piles up around 50%. Drag n down to 2: the spread is wide, and siblings matching on all 4 is no longer rare. The more pairs, the more reliably the share sits near one half. {#s4hint .hint i18n=text}

::: strings
s4one: "This pair shares {k}/{two} chromosomes ({pct}%). One pair says little about the spread; make more. Theory: 50%, with a standard deviation of {sdT} points. The chance that all {two} match is 1/2{ts} = 1/{inv}."
s4readout: "The latest pair shares {k}/{two} chromosomes ({pct}%). Pairs so far: {runs}; their mean is {mean}% with a standard deviation of {sd} points (theory: 50% and {sdT} points). The chance that all {two} match is 1/2{ts} = 1/{inv}."
s4empty: "n = {n}: on average siblings share 50%, standard deviation {sdT} points; the chance that all {two} match is 1/{inv}. Press “One pair of siblings”."
:::

## What if chromosomes fail to separate? How Down syndrome arises {#step7 h2=h7t pre=1}

::: strings
nav7: "Nondisjunction"
:::

::: html step7-1
k7: "Nondisjunction"
:::

A mistake in division I makes all four gametes abnormal; in division II, half are still normal (<a class="xlink" href="https://openstax.org/books/biology-2e/pages/13-2-chromosomal-basis-of-inherited-disorders" rel="noopener">OpenStax</a>). One extra chromosome 21 causes Down syndrome. {#x7p1 .explain}

**Nondisjunction** means chromosomes that should separate do not, and both go into the same cell. Only the faulty pair is drawn (say human chromosome 21); the other 22 pairs divide normally and are just counted. Nondisjunction in division I: both homologs go the same way and the other cell gets none. In division II: the two sister chromatids in one cell fail to part. The last row joins each gamete with a normal egg (23 chromosomes) and counts the zygote: one extra is a **trisomy** (trisomy 21 is Down syndrome), one missing is a **monosomy**. {#s5e .explain}

::: html step7-2
ndNone: "Normal division"
ndI: "Nondisjunction in division I"
ndII: "Nondisjunction in division II"
s5t: "One pair fails to separate — what happens to the gametes and the zygote?"
s5lgEgg: "Light grey: the copy brought by the egg"
s5lgBad: "Orange outline: abnormal chromosome count"
:::

What to watch: press the three buttons in turn and count the normal gametes: 4, 0, 2. Then read the bottom row: 47 is a trisomy, 45 a monosomy. {#s5hint .hint i18n=text}

::: strings
s5readout: "{mode}: the 4 gametes have {gam} chromosomes; {normal} of them are normal. The zygotes have {zyg}. {tail}"
s5tailNone: "All normal."
s5tailI: "A division I mistake: all 4 gametes are abnormal, two with one extra and two with one missing."
s5tailII: "A division II mistake: only the 2 gametes from the faulty cell are abnormal; the other 2 are normal."
:::

## Common questions about meiosis {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
k8: "Questions"
:::

Where and when does meiosis happen? {#x8h1 .sub tag=h3 i18n=text}

In humans, in the testes and the ovaries. In males it runs continually from puberty. In females the egg cells begin before birth, pause in prophase I for years, go on shortly before ovulation and finish the second division only if a sperm arrives (<a class="xlink" href="https://en.wikipedia.org/wiki/Meiosis" rel="noopener">Wikipedia</a>). {#x8p2 .explain}

Does one meiosis make four eggs? {#x8h3 .sub tag=h3 i18n=text}

No. When an egg forms, the cytoplasm is shared very unevenly: one large egg results, and the rest are tiny polar bodies that break down. It is sperm formation that gives four working cells. {#x8p4 .explain}

At which step is the number halved? {#x8h5 .sub tag=h3 i18n=text}

At the end of division I. Each cell then has one of every pair, though each still consists of two sister chromatids. Division II parts the chromatids, and when it is over each cell has as many chromosomes as at the end of division I. {#x8p6 .explain}

Why does the risk of trisomy rise with the mother’s age? {#x8h7 .sub tag=h3 i18n=text}

Egg cells wait in prophase I for decades, and the older they are, the more often chromosomes separate wrongly; the risk climbs faster after 35 (<a class="xlink" href="https://openstax.org/books/biology-2e/pages/13-2-chromosomal-basis-of-inherited-disorders" rel="noopener">OpenStax</a>). For personal risk and prenatal tests, ask a doctor. For why chromosomes that have waited for decades separate wrongly more often, see [[how-cells-divide#ch9|What Is Mitosis?, chapter 9]]. {#x8p8 .explain}

Does meiosis create new genes? {#x8h9 .sub tag=h3 i18n=text}

Mostly it recombines versions that already exist. New versions come from mutation; see [[how-evolution-works#ch2|how evolution works]]. {#x8p10 .explain}

## Summary and self-check {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s6fin: "<strong>Halving:</strong> copy once, divide twice, and 2n becomes n; fertilisation restores 2n, so the count holds steady across generations. <strong>Division I separates homologs, division II separates sisters</strong>: the count halves at the end of division I. <strong>Shuffling:</strong> pairs face independently, so n pairs give 2ⁿ kinds of gamete; crossing over recombines genes on the same chromosome, more often the farther apart they are, but never above 50%. <strong>Consequences:</strong> full siblings share about half their chromosomes and are almost never identical; and one pair dividing wrongly can give a zygote with 47 or 45."
quizPrompt: "Quick check: how many chromosomes are in one normal human sperm cell?"
quizA: "46, the same as a body cell"
quizB: "23, one from each homologous pair"
quizC: "92, because the DNA was copied"
check: "Check"
boundary: "Where the model stops: the divisions are drawn with 3 pairs, not to scale; the animation and the two-gene model assume exactly one evenly random swap per pair, while real cells vary in the number of swaps, nearby swaps interfere, and frequency is not strictly a straight line in distance; the sibling model ignores crossing over (which makes identical siblings even less likely); sex chromosomes are not drawn, nor is the uneven “one big, three small” division in egg formation."
linksTitle: "Where to next"
lk1: "→ Genetics & Probability: how probabilities of two traits multiply"
lk2: "→ DNA Replication: how copied strands are shared"
lk3: "→ Genetics & Probability: where a child’s alleles come from"
lk4: "→ Natural Selection: how differences between individuals add up over generations"
:::
