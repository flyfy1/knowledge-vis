---
lang: en
title: How Do We Know What Causes What? · A Hands-on Essay
desc: Do children who eat breakfast do better at school because of the breakfast? When two things always appear together, how can we tell that one causes the other? Starting from causal diagrams: confounding, reverse causation and selection, randomised trials, difference in differences, instrumental variables, regression discontinuity, statistical power and the replication crisis, with six hands-on models, ending at the frontier of synthetic control, causal forests and the large replication projects of 2026.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.n: {v} people
u.pct: {v}%
u.pts: {v} points
u.x: {v}×
:::

# How Do We Know What Causes What? {#hero}

::: strings
kicker: Probability & Statistics · Statistical Inference · A Long Essay You Can Play With
:::

Two things keep showing up together,<br>how do we tell that one causes the other, and not something else that causes both? {.sub}

Children who eat breakfast do better at school, people who drink coffee live longer, neighbourhoods that installed cameras had less theft, and the minimum wage went up without employment falling. Each of these sentences says "A causes B", but what the data show directly is only that "A and B appear together". **Going from "appear together" to "one causes the other", which alternatives have to be ruled out, and what tools can rule them out?** Chapter 1 draws the four sources of correlation as arrow diagrams and explains why "control for everything you can" can go wrong. Chapter 2 covers the cleanest tool: randomised assignment by coin toss. Chapters 3 to 5 are three tools for when you cannot run an experiment: before-and-after comparisons with a control group, borrowing a variable that moves only the cause, and comparing people on either side of a cut-off. Chapter 6 asks another question: if the study is designed correctly, is the sample big enough, and will the result replicate? Chapter 7 is the frontier, and chapter 8 gives you three questions for reading any "study finds" headline. {.lead}

This essay was written by AI. Every model is a small toy: the numbers are computed by the code on the page and do not come from any real study, but the structure follows the textbook methods (Angrist and Pischke, *Mostly Harmless Econometrics*; Hernán and Robins, *Causal Inference: What If*). Each chapter ends with a paragraph saying what its model leaves out. Before reading, it helps to know what a regression slope and a correlation coefficient are ([[concept:regression-correlation]]), what a p-value is ([[concept:hypothesis-testing]]), and what a confidence interval is ([[concept:confidence-interval]]). For the basic arithmetic of probability, see [[bayes-updating#step0|Bayes · Check the Base Rate Before the Evidence, step 0]]. Some of the traps in [[numbers-lie|Every Number Was True, and the Conclusion Was Still Wrong]] come up again here, and this essay takes them further. {.note}

## Where Correlation Comes From {#ch1}

::: strings
toc: Where Correlation Comes From
:::

Two quantities move together. Either A is pushing B, or B is pushing A, or a third thing is pushing both, or you are seeing only a selected part of the data. Correlation by itself cannot tell these four apart; to separate them, you first have to draw who pushes whom. {.law}

Ice-cream sales and drownings rise together. Nobody concludes that ice cream drowns people: hot weather pushes up both. But change the sentence to "children who eat breakfast every day do better at school", and many people will go straight to "making children eat breakfast raises their grades". Perhaps it does. Or perhaps children whose families make them breakfast are also children whose families check their homework. In the data, these two worlds look exactly the same.

[[numbers-lie|Every Number Was True, and the Conclusion Was Still Wrong]] shows one consequence of this with Simpson's paradox: the conclusion can flip depending on whether you look at the groups together or separately ([[numbers-lie#c5|chapter 5 of that essay]]). This chapter draws the structure behind it. Statisticians use arrows for "who pushes whom", and the resulting picture is called a **causal diagram** (a directed acyclic graph). With only three variables, there are four possible sources of correlation, shown below.

::: diagram dg-four keys=dg.four
cap: Figure 1. The four sources of correlation between two quantities. X is the cause you suspect, Y is the outcome, Z is a third thing, and S is the "selected in" condition. Schematic.
aria: Schematic with four small diagrams. Cause: X points to Y. Reverse: Y points to X. Common cause: Z points to both X and Y. Selection: X and Y both point to S, and you look only at the people in S
h1: Cause
h2: Reverse causation
h3: Common cause
h4: Selection
c1: X pushes Y
c2: Y pushes X
c3: Z pushes both
c4: look only at those in S
f: In the data, all four look like "X and Y move together"
:::

The last source is the easiest to miss. It is the [[numbers-lie#c3|survivorship bias]] story from chapter 3 of *Every Number Was True*: looking only at the planes that flew back, the places where the bullet holes appear coincide with "the places that don't matter". Here is another example. A school admits students on the total of a written exam and an interview. Among the admitted students, those who do well on the written exam tend to do a little worse at interview. This is not because people who are good at exams are bad at talking. It is because a student with a weak written score gets in only if the interview is exceptionally good. Both the written and the interview scores push students toward being admitted, and you are looking only at the admitted students.

The model below turns each arrow into a coefficient: each unit more of the quantity at the tail of an arrow adds "strength" units to the quantity it points to, plus a small independent random wobble. You can rewire the arrows and watch the regression slope change.

::: lab ch1-model
model.title: Three variables, four wirings
model.how: Choose whether there is an arrow between X and Y, and which way it points, then choose what role Z plays. Each dot in the scatter is a person, coloured by their Z (cyan low, gold high). Tick "compare only people with similar Z" and watch the gold line's slope. The green reading is what you would get by personally raising X by 1 and seeing how much Y really moves.
ctl.xy: X and Y
ctl.z: Z's role
opt.none: None
opt.conf: Common cause
opt.med: Middle step
opt.coll: Common outcome
ctl.c: Strength of the arrow between X and Y
ctl.s: Strength of the two arrows from Z
ctl.adj: Compare only people with similar Z
dag.aria: Causal diagram for the current wiring
dag.ctl: Controlled for
cv.aria: Scatter plot: X on the horizontal axis, Y on the vertical axis, colour is Z; the white line is the regression line for everyone, the gold line is the regression line for a narrow band of people with similar Z
cv.x: X
cv.y: Y
cv.all: Slope for everyone
cv.slice: People with similar Z
read.naive: Slope of Y on X
read.adj: Among people with similar Z
read.truth: Real change in Y from personally raising X by 1
read.r: Correlation coefficient
na: —
say.cyc: Y pushes X, and X pushes Y through Z, which closes a loop. A causal diagram must have no loops ("acyclic"), and this model does not handle that kind of wiring.
say.match: The slope you see, <em>{e}</em>, is exactly the true effect {t}. With this wiring, comparing directly is correct.
say.fixed: Compare people with similar Z and the slope becomes <em>{e}</em>, exactly the true effect {t}. Z is a common cause, and controlling for it blocks the "false" path.
say.conf: The slope is {e}, but the true effect is only <em>{t}</em>. The extra comes from Z: people with high Z have high X and also high Y. This is confounding. Try ticking "compare only people with similar Z".
say.rev: The slope is {e}, but if you personally move X, Y does not move at all (true effect <em>{t}</em>): Y is pushing X. From the data alone, reverse causation and forward causation look the same.
say.over: After controlling for Z the slope becomes {e}, but the true effect is <em>{t}</em>. Z sits on the path along which X acts, so controlling for it wipes out the effect too.
say.coll: The slope was {n} to begin with, but when you look only at people with similar Z it becomes <em>{e}</em>. Z is a common outcome of X and Y, and selecting people by it creates a correlation out of nothing. This is "selection".
say.other: The slope you see is {e} and the true effect is {t}. They differ: this path contains both causation and something else mixed in.
:::

The default wiring is: no arrow between X and Y, Z pushes both with strength 1. The regression slope of Y on X is {=ch1.naive}, and the correlation coefficient is {=ch1.r}. It looks as if each unit more of X brings half a unit more of Y, but if you personally adjust X, Y does not move at all. Tick "compare only people with similar Z" and the slope returns to {=ch1.adj}. This is **confounding**, and Z is called the **confounder**. "Comparing people with the same Z" is called **controlling for** Z. Putting Z into the regression does the same thing (in this model the two are exactly equal).

This number can be computed directly. Let X = Z + noise and Y = Z + noise, each with noise variance 1. Then X has variance 2, the covariance of X and Y is 1, and the slope = covariance ÷ variance of X = 1/2. Now add a true arrow X → Y of strength 0.5. The slope becomes {=ch1.naiveXY}, where 0.5 is the true effect and the other 0.5 comes in through Z. Controlling for Z gives {=ch1.adjXY}, which leaves exactly the true part. In general, with Z → X of strength a, Z → Y of strength b, and X → Y of strength c, the slope = c + ab/(a² + 1). The size of the confounding bias depends on how hard Z pushes on both sides at once.

Reverse the arrow between X and Y (Y → X) and set Z to "none": the slope is {=ch1.rev}. The correlation has not gone anywhere, yet the effect of X on Y is zero. The data by themselves cannot tell which way the arrow points. What can separate them is other information: which event came first, whether there is a plausible mechanism, or, as in chapter 2, deliberately pushing X yourself.

So is it safe to control for every variable you can measure? No. Replace Z with a "middle step" (X → Z → Y): the slope {=ch1.med} is the true effect, but controlling for Z gives {=ch1.medAdj}. You have blocked the very path along which X acts. Replace it with a "common outcome" (X → Z ← Y): X and Y are actually unrelated, and the slope is {=ch1.coll}. Look only at people with similar Z and the slope becomes {=ch1.collAdj}, a negative correlation appears out of nothing. This is the admissions example above: looking only at admitted students amounts to controlling for a common outcome.

So what you should control for depends on the shape of the diagram. You control for common causes (closing the "back doors" by which you can travel from X back and around to Y). You do not control for middle steps, and you do not control for common outcomes. This rule is called the **back-door criterion**, proposed by the computer scientist Judea Pearl in the 1990s. It makes a point that is often overlooked: **the more variables you put into a regression, the less likely it is to be closer to causation.** Deciding what to include depends on your assumptions about the arrows, and the data cannot make that decision for you.

The models use only straight-line relationships and normal distributions, and the diagram is known. In real problems the hardest part is precisely that you do not know what the diagram looks like, and you do not know whether there is an unmeasured Z: whether anyone at home checks the homework is a question that no survey asked. A confounder you did not measure cannot be controlled for. The methods in the chapters below are all ways of comparing people without needing to have measured Z. For a real case, whether job stress explains why lower-ranking civil servants have more heart disease, see [[what-stress-does#ch8|What Stress Does to Your Body and Brain, chapter 8]]. Taking “after” for “because of” is a common fallacy; see [[how-arguments-work#ch6|Logical Fallacies and Valid vs Sound Arguments, chapter 6]]. For whether arguments make couples unhappy or the reverse, see [[what-couples-arguments-predict#ch6|Can Arguments Predict Divorce?, chapter 6]]. For why a search for a “chopsticks gene” is sure to find one, see [[how-genes-become-traits#ch6|How Genes Become Traits, chapter 6]]. Comparing firstborns from different families misleads in the same way; see [[does-birth-order-shape-personality#ch4|Does Birth Order Affect Personality?, chapter 4]]. {.take}

## Why Random Assignment Works {#ch2}

::: strings
toc: Why Random Assignment Works
:::

Let a coin decide who gets the treatment. The coin does not know anyone, so measured and unmeasured differences are split evenly between the two groups. What remains is due to chance alone, and chance shrinks with the square root of the number of people. {.law}

Suppose a new drug is about to launch. If doctors decide who gets it, they will probably give it to patients who look strong enough to cope. If patients sign up themselves, the people who are eager to try the new drug may already be more active about their health. Either way, the people who take the drug recover better, and that may simply be because they were healthier to begin with. Health is the Z of chapter 1, and it is often impossible to measure accurately.

In 1948 the British Medical Research Council published a trial of streptomycin for pulmonary tuberculosis. Which patients received the drug and which were only put to bed was decided by random numbers. It is often regarded as the first modern randomised controlled trial. The logic was clarified in the 1920s and 1930s by the statistician Ronald Fisher, working on agricultural experiments: rather than trying to control every possible difference, make sure that the assignment is unrelated to any difference at all.

::: diagram dg-coin keys=dg.coin
cap: Figure 2. Coin-toss assignment: which group a person lands in has nothing to do with how healthy they were to begin with, so the two groups end up with similar makeup and the only systematic difference left is whether they took the drug. Schematic.
aria: Schematic: a row of people, some healthy and some frail, pass through a coin toss into a drug group and a control group; both groups have similar proportions of healthy and frail people
top: People who signed up for the trial
key: Green: healthier   Red: frailer
coin: Coin
t: Drug group
c: Control group
f1: The groups differ only in drug use
f2: What is left is chance, shrinking as n grows
:::

In the model below, each person has an unseen health level H (mean 0, standard deviation 1), and recovery score = 1 × took drug + 2 × H + random wobble. The drug's true effect is 1. Under "self-selection", healthier people are more willing to take the drug (you take it if H plus a little random whim is above 0). Under "coin toss", exactly half take the drug, decided at random. The estimate is simple: the average score of the drug group minus the average score of the control group.

::: lab ch2-model
model.title: Self-selection or a coin toss
model.how: Choose the assignment method and drag the number of participants. Top: this one trial. Each dot is a person's health level, gold if they took the drug and cyan if not; the vertical lines are the group averages. Bottom: the same trial repeated 200 times, with a histogram of the estimated effects; the green line is the true effect of 1. Press "Re-split" to draw a new set of people.
ctl.mode: Assignment method
opt.self: Self-selection
opt.random: Coin toss
ctl.n: Number of participants
btn.redraw: Re-split
cv.aria: Top: health levels of the two groups and their averages; bottom: histogram of the effect estimates from 200 repeated trials, with the green line marking the true effect
cv.t: Health level, drug group
cv.c: Health level, control group
cv.h: Effect estimated in each of 200 repeated trials
cv.true: True effect
read.gap: Health gap between the groups in this trial
read.est: Effect estimated in this trial
read.mean: Average of the 200 estimates
read.sd: Spread of the 200 estimates (standard deviation)
say.self: With self-selection, the drug group is healthier to begin with: the average of the 200 estimates is <em>{m}</em>, which overshoots the true 1 by {b}. More people does not shrink this bias; it only makes the wrong answer look more precise.
say.random: Coin-toss assignment: the average of the 200 estimates is <em>{m}</em>, very close to the true 1; the spread of each estimate is {s}. Quadruple the number of people and the spread roughly halves.
:::

With self-selection, the two groups differ in average health by {=ch2.gap} standard deviations (this can be computed directly), so the estimated effect averages {=ch2.selfEst}, overshooting the true 1 by {=ch2.bias}. Raise the number of people to 2,000 and the histogram narrows, but it sits entirely in the wrong place. **The bias does not disappear as the sample grows.** More people only make you more confident in a wrong answer.

With a coin toss, the centre of the histogram is at 1. What remains is chance. With 20 people, the typical difference in health between the two groups is {=ch2.gap20} standard deviations, the estimates scatter with a spread of {=ch2.se20}, and about 95% of trials fall between {=ch2.lo20} and {=ch2.hi20}. Even a randomised small trial can miss badly on its own ([[numbers-lie#c2|small samples]] in chapter 2 of *Every Number Was True*). With 2,000 people, the gap between the groups is only {=ch2.gap2000} and the spread is {=ch2.se2000}. The formula for the spread is √((2² + 1) × 4 / n): multiply the number of people by 100 and the spread is divided by 10. This spread is exactly what a confidence interval measures ([[concept:confidence-interval]]).

This is a randomised controlled trial (RCT). It does not guarantee that the two groups are identical. It guarantees that any difference between them comes only from chance, and the size of that chance can be calculated. This is how vaccine trials are read: vaccinated and placebo groups are assigned at random, and efficacy = 1 − (attack rate in the vaccinated group ÷ attack rate in the placebo group) ([[how-vaccines-work#ch4|chapter 4 of How Vaccines Protect You and the People Around You]]). That figure is a relative risk, and it should be read together with the absolute risk ([[numbers-lie#c7|chapter 7 of Every Number Was True]]). A website A/B test is the same thing: visitors are randomly assigned to two versions. If you care more about earning while you test than about measuring the difference precisely, you can, as in [[bandit-arms#step2|Multi-Armed Bandits · Explore or Exploit, step 2]], send more people to the version that is currently ahead. The cost is that the estimate becomes less clean.

Random assignment solves only one problem: the two groups starting out different. Several others remain. Some patients assigned to the drug do not take it (so formal analyses usually count people by the group they were assigned to, which is called intention-to-treat analysis). People who know they are on the drug feel better (hence placebos and double-blinding). The people in a trial are not like you in age, condition or country, so it is not obvious that the results carry over (external validity). More fundamentally, many questions cannot be studied by experiment: you cannot randomly make people smoke, or randomly make one state raise its minimum wage. The next three chapters cover what to do then. For what a lottery for places in bilingual preschools can show, see [[how-a-home-language-gets-lost#ch10|Can You Forget Your Native Language?, chapter 10]]. Whether teaching founders to test their hypotheses helps has been tried with random assignment too; see [[will-anyone-want-it#ch9|Minimum Viable Products and A/B Tests, chapter 9]]. {.take}

## When You Cannot Experiment: Before-and-After Plus a Control Group {#ch3}

::: strings
toc: Before-and-After Plus a Control Group
:::

A before-and-after comparison within the treated place counts changes that would have happened anyway. A comparison of treated and untreated places counts pre-existing differences between the places. Subtract the change in the control group from the change in the treated group, and both problems cancel, provided the two groups were moving in parallel to begin with. {.law}

A housing estate installs cameras, and a year later theft is down 30%. Does that show the cameras work? If theft citywide fell 25% over the same year, the cameras deserve credit for at most those remaining 5 percentage points. Conversely, if you compare "estates with cameras" against "estates without", the ones that installed cameras may have been newer, better managed to begin with. Each simple comparison goes wrong in one direction, but the two can correct each other: **the change in the treated group before and after the policy, minus the change in the control group over the same period.** This is called **difference in differences**.

The best-known example is New Jersey in 1992. That April, New Jersey raised its minimum wage from $4.25 to $5.05 an hour, while eastern Pennsylvania, just across the border, did not change its rate. The economists David Card and Alan Krueger surveyed the number of employees at about 410 fast-food restaurants in the two states, once before and once after the increase.

::: diagram dg-did keys=dg.did
cap: Figure 3. Card and Krueger (1994), difference in differences. Solid lines show the average full-time-equivalent employment per restaurant in each state, with the figures taken from Table 3 of the paper; the dashed line is where New Jersey would have been had it fallen like Pennsylvania. Drawn to scale. The paper reports 2.76; here the four rounded averages from the table are subtracted directly, and the small difference comes from rounding.
aria: Two lines: Pennsylvania falls from {=dg.ck.pa0} to {=dg.ck.pa1}; New Jersey rises from {=dg.ck.nj0} to {=dg.ck.nj1}; the dashed line shows where New Jersey would have been at {=dg.ck.cf} had it fallen like Pennsylvania, and the actual gap from that line is {=ch3.ck}
y: FTE employees per restaurant
pa: Pennsylvania (no increase)
nj: New Jersey (increased)
cf: If it had fallen like Pennsylvania
v1: {=dg.ck.pa0}
v2: {=dg.ck.pa1}
v3: {=dg.ck.nj0}
v4: {=dg.ck.nj1}
v5: {=dg.ck.cf}
gap: {=ch3.ck}
t0: February 1992
t1: November–December 1992
f: Gap = change in New Jersey − change in Pennsylvania
:::

New Jersey rose from 20.44 to 21.03, a gain of 0.59 people. Pennsylvania fell from 23.33 to 21.17, a loss of 2.16 people. The difference in differences = 0.59 − (−2.16) = {=ch3.ck} people: in the state that raised its minimum wage, relative to the state that did not, each restaurant actually gained almost 3 employees. This runs against the simple supply-and-demand picture in which higher wages mean fewer hires. [[where-wages-come-from#ch2|Chapter 2 of Where Wages Come From, and What AI Changes]] explains how economists use "monopsony" to account for it, along with the debate that followed. David Neumark and William Wascher redid the study with payroll records from fast-food chains and found New Jersey's employment fell relative to Pennsylvania's. Card and Krueger, using government employment-insurance records, found the two states roughly the same. This chapter does not judge who is right; it looks at what the method depends on.

The method rests on an unseen assumption: **without the minimum-wage rise, New Jersey would have moved in step with Pennsylvania** (the parallel-trends assumption). The dashed line in the figure is this assumption drawn out. The model below lets you break it directly. It has two imaginary cities and five periods, with the policy starting between period 0 and period 1. All numbers are exact averages with no sampling error, so every bias you see comes from the assumption.

::: lab ch3-model
model.title: What happens when parallel trends fail
model.how: Drag "how much faster the treated group would have grown each period", which is the difference between the two groups' trends without the policy, and drag the "true effect of the policy". Look at whether the gold line (treated group) and the cyan line (control group) run in parallel in the three periods before the policy, then see what each of the three comparisons gives.
ctl.delta: How much faster the treated group would grow each period
ctl.tau: True effect of the policy
cv.aria: Line chart of averages over five periods: gold for the treated group, cyan for the control group, and a grey dashed line for the treated group's counterfactual projected from the control group's trend
cv.x: Period
cv.y: Average
cv.policy: Policy starts
lg.t: Treated group
lg.c: Control group
lg.cf: Counterfactual "no policy" under the difference-in-differences assumption
read.before: Treated group, before versus after only
read.cross: Both groups, after the policy only
read.did: Difference in differences
read.truth: True effect
read.pre: Change in the gap between the groups in the three pre-policy periods
say.par: The two groups run in parallel before the policy, so the difference in differences <em>{d}</em> is exactly the true effect {t}. Before-and-after alone gives {b}, and comparing the two groups after the policy gives {c}; both are wrong.
say.up: The treated group was already growing faster. In the three pre-policy periods, the gap between the groups had already shifted by {p}. The difference in differences gives <em>{d}</em>, counting this pre-existing trend as the policy's doing.
say.down: The treated group was already falling behind. In the three pre-policy periods, the gap between the groups shifted by {p}. The difference in differences gives <em>{d}</em>, understating the true effect of {t}.
:::

In the default world, the two groups run in perfect parallel before the policy and the true effect is 1. Before-and-after comparison of the treated group alone gives {=ch3.bef} (the control group falls over the same period and cancels out the effect). Comparing the two groups after the policy gives {=ch3.cross} (the places already differed by 4). The difference in differences gives {=ch3.did}, exactly right. Set "how much faster the treated group would grow each period" to 0.5 and the difference in differences becomes {=ch3.did5}; the extra 0.5 is the one-period trend difference. The data do leave a trace of it: in the three pre-policy periods, the gap between the groups had already shifted by {=ch3.pre5}.

This is how to check the parallel-trends assumption: **plot several periods before the policy** and see whether the two groups have been running in parallel. Nearly all current papers include such a chart (called an event-study plot). Card and Krueger had only two surveys and could not do this. If New Jersey had been growing 1 person per restaurant faster than Pennsylvania before the policy, then 1 of the 2.75 would be trend and the policy effect would shrink to {=ch3.ck1}. Another common trap is to start an intervention at the worst moment: install cameras in the year crime peaked, and crime would have fallen back somewhat the following year anyway. This is regression to the mean ([[numbers-lie#c1|chapter 1 of Every Number Was True]]). A control group can remove this component too, provided the control places experienced the same fall-back.

The same method is used for tariffs: the price rise on a tariffed product is measured against the price change over the same period for similar goods that were not tariffed ([[who-pays-a-tariff#ch8|chapter 8 of Who Pays a Tariff]]). Difference in differences does not solve everything. The two groups can affect each other (New Jersey workers may cross the river to work in Pennsylvania). The policy may not start on the same day for everyone (chapter 7 explains what goes wrong then). And "parallel" depends on the scale you measure in: trends may be parallel in headcounts but not in percentages. Parallel trends before the policy do not prove that they would have stayed parallel afterwards; they only make the assumption more believable. For why an improvement plan cannot take all the credit when the lowest-rated staff do better, see [[why-performance-ratings-go-wrong#ch4|Why Performance Reviews Go Wrong, chapter 4]]. {.take}

## Borrowing a Variable That Moves Only the Cause {#ch4}

::: strings
toc: Borrowing a Variable That Moves Only the Cause
:::

If you find something that pushes X, can affect Y only through X, and is unrelated to the unseen confounders, you can estimate the effect using only the part of X that this thing moves. The price is that the weaker it pushes, the less stable the estimate, and the more it quietly slides back toward the biased old answer. {.law}

How much more income does an extra year of schooling bring? A direct comparison overstates it: people who are cleverer and come from better-off families stay in school longer and also earn more. "Ability" is the unmeasured Z. In 1991 Joshua Angrist and Alan Krueger came up with an idea. Compulsory schooling laws in most US states said you could not leave school before age 16, and children entered school together by year of birth. Those born early in the year started school at an older age, so by 16 they had completed less schooling, and the ones who wanted to leave could do so sooner. The quarter in which someone is born has little to do with how clever they are or how rich their family is, yet it does push the number of years they stay in school.

A variable like this is called an **instrumental variable**. It must satisfy three conditions. First, it really does push X (relevance). Second, it is unrelated to the hidden confounders. Third, it affects Y only through X, with no other route (exclusion). The last two cannot be verified from the data; they have to be argued.

::: diagram dg-iv keys=dg.iv
cap: Figure 4. An instrumental variable Z pushes the cause X, and X pushes the outcome Y; an unseen U influences both X and Y. Z must be unrelated to U and cannot affect Y directly. Schematic.
aria: Schematic: Z points to X, and X points to Y; a dashed circle U points to both X and Y; a dashed path from Z around to Y is crossed out
u: Unseen confounder
z: Instrument
x: Cause
y: Outcome
no: Z may not affect Y except through X
ex: Example: birth quarter → schooling → earnings
f: Estimate = effect of Z on Y ÷ effect of Z on X
:::

The estimation is simple. Measure how much Z changes X and how much Z changes Y, and divide the second by the first: that is the effect of X on Y. Because Z affects Y only through X, all of Y's change is carried by X. Here is an invented example: if people born early in the year get on average 0.1 more years of schooling and earn 0.8% more, then each extra year of schooling is worth 0.8% ÷ 0.1 = 8%.

The problem lies in the divisor. The effect of birth quarter on years of schooling is very small. In 1995 John Bound, David Jaeger and Regina Baker found that the version of the Angrist and Krueger design that used many interactions of birth quarter explained only one or two hundredths of one percent of the variation in schooling. When they replaced the real birth quarter with randomly drawn fake quarters, they still obtained estimates close to the original, and close to the ordinary regression answer. This is the **weak-instrument** problem. The model below demonstrates it.

In the model, each sample has 500 people: X = instrument strength × Z + U + noise, and Y = 0.5 × X + U + noise. The true effect of X on Y is 0.5, and the unseen U makes the ordinary regression come out too high. The same study is repeated 400 times, to see where each of the two estimators lands.

::: lab ch4-model
model.title: When the instrument gets weak
model.how: Drag the instrument strength and watch the gold histogram (400 instrumental-variable estimates) widen and shift its centre. The green line is the true effect of 0.5, and the red line is the typical result from ordinary regression. The F in the readout is the "first stage" test: how strongly the instrument moves X.
ctl.pi: Instrument strength
cv.aria: Histogram of 400 instrumental-variable estimates; green line for the true effect, red line for ordinary regression, gold line for the median of the instrumental-variable estimates
cv.x: Estimated effect
cv.out: {k} more estimates off the chart
lg.true: True effect 0.5
lg.ols: Ordinary regression
lg.iv: Instrumental-variable estimate (median)
read.F: First-stage F (median)
read.med: Median of the instrumental-variable estimates
read.range: Middle 90% falls between
read.rng: {a} to {b}
read.ols: Ordinary regression (median)
read.far: Share more than 1 away from the true value
say.strong: Strong instrument (F about {f}): the 400 estimates cluster around the true effect of 0.5, median <em>{m}</em>; ordinary regression stubbornly sits at {o}.
say.weak: Weak instrument (F about {f}): the estimates scatter widely, {p} are more than 1 away from the truth, and the median slides to <em>{m}</em>, toward the ordinary regression's {o}.
:::

At instrument strength 0.5, the first-stage F is about {=ch4.F5}, and the median instrumental-variable estimate is {=ch4.med5}, almost exactly the true 0.5. Ordinary regression stubbornly gives {=ch4.ols5}, and more people will not change that. Lower the strength to 0.1 and F falls to about {=ch4.F1}: the middle 90% of estimates runs from {=ch4.q05_1} to {=ch4.q95_1}, {=ch4.far1}% of studies are more than 1 away from the true value, and the median slides to {=ch4.med1}. At 0.02 the instrument has almost no grip: the median is {=ch4.med02}, close to the ordinary regression's {=ch4.ols02}. **A weak instrument is not only unstable; it pulls you back to the original biased answer**, and it can look as though a different method has confirmed the same conclusion.

So when you read an instrumental-variable study, look at the first-stage F first. In 1997 Staiger and Stock warned that an F below 10 signals a weak instrument. In 2022 Lee, McCrary, Moreira and Porter showed that for the usual t-test to have a true 5% error rate, F must exceed 104.7. In the model, at strength 0.2 F is about {=ch4.F2}, just above 10, and the middle 90% of estimates still runs from {=ch4.q05_2} to {=ch4.q95_2}.

Strength can be read from the data, but exclusion cannot. The best-known dispute is over colonial institutions. Acemoglu, Johnson and Robinson (2001) used early colonists' mortality rates as an instrument for the institutions that colonists set up. Critics argued that many of the mortality data were borrowed from neighbouring countries and were not consistently defined, and that after correcting them the estimates became very unstable ([[why-some-countries-got-rich#ch8|chapter 8 of Why Some Countries Got Rich]]). In macroeconomics the difficulty is that arrows run both ways: when inflation rises, central banks raise interest rates and unemployment follows. To read "the effect of unemployment on inflation" from data, you need a change that pushes only one side, such as shocks that hit each region on its own ([[what-makes-prices-rise#ch3|the Phillips curve in chapter 3 of What Makes Prices Rise, and Fall]]).

The model assumes that each person responds to the instrument in the same way. In the real world they do not: a change in birth quarter only shifts the schooling of people who were inclined to leave early, and makes no difference to those who were going to university anyway. Angrist and Imbens showed in the 1990s that in this case the instrumental-variable estimate measures the average effect for "the people the instrument moves" (the local average treatment effect), not the effect for everyone. A different instrument answers a question about a different group. {.take}

## People on Either Side of a Cut-Off {#ch5}

::: strings
toc: People on Either Side of a Cut-Off
:::

When a rule cuts sharply at a score, people just above and just below the line are nearly identical, except that one side gets the benefit and the other does not. Comparing people right next to the cut-off on each side is an almost natural randomised experiment. The cost is that it answers only a question about people near the cut-off, and the experiment breaks down as soon as people can move their own scores. {.law}

A scholarship is given only to students who score 60 or more. Years later, the scholarship recipients do better. That does not show the scholarship works: students who score 90 were always going to outperform those who score 30. But what about students who score 59 and those who score 60? A one-point difference is mostly luck: whether you slept well that day, whether you guessed a multiple-choice question correctly. Near the cut-off, who receives the scholarship is almost random.

This idea is called **regression discontinuity**. The psychologists Donald Thistlethwaite and Donald Campbell used it in 1960 for American National Merit scholarships. A well-known later example is Israel's "Maimonides rule": a class with more than 40 students must be split in two, so in a grade with 40 students and one with 41, class sizes differ by almost half. Angrist and Lavy (1999) used this to find that smaller classes improved the results of fourth- and fifth-grade students, with no detectable effect in third grade.

::: diagram dg-rd keys=dg.rd
cap: Figure 5. Regression discontinuity: the outcome changes smoothly with the score but jumps at the cut-off, and the height of the jump is the effect. Only people just on either side of the cut-off are compared. Schematic, not to scale.
aria: Schematic: horizontal axis is the score; points and line to the left of the cut-off are cyan, to the right gold; the two lines break at the cut-off, with the right side higher, and a narrow gold band lies around the cut-off
y: Later result (schematic)
win: Only people just either side are compared
jump: Jump = effect
l: Did not get the scholarship
r: Got the scholarship
cut: Cut-off: 60 points
f: The further from the cut-off, the less alike
:::

In practice, you take a stretch of data on each side of the cut-off (the width of that stretch is called the "window"), fit a straight line to each side, and see how far apart the two lines are at the cut-off. How wide to make the window is the most important choice in this method. The model below has 2,000 people, with scores spread evenly between 20 and 100, and later results that rise along a curve; the scholarship adds 3 points to results.

::: lab ch5-model
model.title: How wide a window
model.how: Drag the window width and the curvature of the curve. Each dot above is a two-point bin of average results; the gold band is the window, and the two straight lines are fitted within the window. Below, the number of people in each bin. The "average bias" and "spread" readings come from repeating the same study 200 times. Tick "people can move their scores" to let some of those just below the cut-off push their scores over it.
ctl.h: Window (points on each side of the cut-off)
ctl.k: Curvature of the curve
ctl.manip: People can move their scores
cv.aria: Top: binned average results against score, with the two fitted lines inside the window; bottom: the number of people in each score bin
cv.x: Exam score
cv.y: Later result
cv.cnt: People
cv.cut: Cut-off
read.est: Jump estimated from this one dataset
read.truth: True effect
read.bias: Average bias over 200 studies
read.sd: Spread over 200 studies
say.good: Window of {h} points: average bias over 200 studies is only {b}, with a spread of {s}. Narrow enough to ignore the curvature, wide enough not to be too noisy.
say.wide: Window of {h} points is too wide: a straight line cannot capture the curve, average bias is <em>{b}</em>, and the curvature is taken for (or cancels) the jump. The spread is only {s}, a very stable wrong answer.
say.narrow: Window of {h} points is narrow: almost no bias, but only a few people are left on either side, spread <em>{s}</em>, so a single study can miss badly.
say.manip: Some people have moved their scores over the cut-off: the bin just below the cut-off is noticeably smaller and the bin above it larger. Those who moved were more motivated, so the two sides are no longer comparable: average bias over 200 studies is <em>{b}</em> (with a wide window, the bias from curvature adds on top).
:::

With the default window of 10 points and curvature 1, the average bias over 200 studies is {=ch5.bias10} and the spread is {=ch5.sd10}: the estimate is reliable. Widen the window to 40 points and the spread falls to {=ch5.sd40}, but the average bias becomes {=ch5.bias40}. A straight line is fitted across a stretch of curve, so the curve's bend is read as a drop at the cut-off: the 3-point effect is cancelled out, and the average estimate is almost 0, sometimes even negative. This bias can be computed exactly. When the curve contains a term "curvature × x³", fitting a straight line to each side produces a bias of −0.4 × curvature × (window/20)³, which for a 40-point window equals {=ch5.cf40}. Shrink the window to 3 points and the bias almost vanishes, but the spread rises to {=ch5.sd3}. Current practice lets the data choose the window, trading off bias against spread, and reports whether the conclusion changes across several window widths.

Regression discontinuity is most vulnerable when people can move their own scores. Tick "people can move their scores": students who were within 3 points of the cut-off and were more motivated mostly found a way (a re-mark, late submission of materials, asking a teacher) to push their score over the line. In the head-count chart below, the bin just under the cut-off suddenly shrinks and the bin just above it grows; the estimated bias becomes {=ch5.biasM}. This is why regression discontinuity studies almost always check first whether the head count is smooth across the cut-off (McCrary's density test, 2008). Conversely, people bunching at a threshold is informative in itself: when a tax rate changes at a certain income, how far people shift their income to stay below it is one way to measure how sensitive people are to tax ([[where-taxes-fall#ch11|the taxable-income elasticity in the frontier chapter of Where Taxes and Price Caps Really Fall]]).

Regression discontinuity answers only a question about people near the cut-off. A scholarship that helps students who score 60 does not necessarily help students who score 30 or 90 in the same way. The model simplifies: scores are spread evenly, the effect is a fixed number, and only people within 3 points below the cut-off manipulate their scores. {.take}

## How Big a Study Must Be, and Do Results Replicate? {#ch6}

::: strings
toc: How Big a Study Must Be, and Do Results Replicate?
:::

If a study has too few people, it will usually fail to detect a real effect even when one exists. And once it does detect one, the reported effect is often exaggerated. Multiply this by thousands of studies across a whole field and you get the "replication crisis". {.law}

The earlier chapters asked whether a comparison was done correctly. This chapter asks a different question: if it was done correctly, is the number of people big enough? Headlines often report that "a study finds people who do something every day are more likely to be some way", and a year or two later another study says there is no such effect. Nobody has necessarily cheated; often both studies were simply too small.

The probability that a study detects a real effect that exists is called its **statistical power**. It depends on how large the effect is, how many people are in the study, and how high the bar for significance is set. A low-power study has two problems. First, a real effect will usually go undetected. Second, and more insidious: across a large batch of studies, how many of the results reported as "significant" are real depends on the power and on how many of the ideas being tested were true to begin with. This is the same arithmetic as a [[bayes-diagnostics#step3|positive predictive value]]: p < 0.05 is like a positive test, and "how many of the ideas were true to begin with" is the base rate ([[numbers-lie#c6|chapter 6 of Every Number Was True]]).

::: diagram dg-funnel keys=dg.fun
cap: Figure 6. 1,000 ideas were tested, and 100 of them are true. The significance bar stays at 5%, but power falls from 80% to 20%, and the share of true results among the significant ones drops from {=dg.fun.ppv8}% to {=dg.fun.ppv2}%. The bars below are drawn to scale.
aria: Schematic: of 1,000 ideas, 100 are true and 900 false; at 80% power, {=dg.fun.t8} true ones are detected and {=dg.fun.f} false ones pop up, giving {=dg.fun.s8} significant results, of which {=dg.fun.ppv8}% are true; at 20% power, {=dg.fun.t2} true ones are detected and {=dg.fun.f} false ones pop up, giving {=dg.fun.s2} significant results, of which {=dg.fun.ppv2}% are true
top: 1,000 ideas tested
split: 100 are true, 900 are false
h8: Power 80%
h2: Power 20%
a8: {=dg.fun.t8} true ones detected
a2: {=dg.fun.t2} true ones detected
b8: {=dg.fun.f} false ones pop up
b2: {=dg.fun.f} false ones pop up
c8: {=dg.fun.s8} significant in total
c2: {=dg.fun.s2} significant in total
d8: {=dg.fun.ppv8}% of them are true
d2: {=dg.fun.ppv2}% of them are true
f: Same bar, lower power: less credible results
:::

The model below is a "field": many experiments, each comparing two groups of equal size. Effect size is measured in standard deviations (0.2 is considered small, 0.5 medium). You can set how large the effect is, how many people are in each group, and what share of the ideas being tested are really true, then press the button to run 100 studies.

::: lab ch6-model
model.title: 100 studies in one field
model.how: Drag the effect size, the number of people per group, and the share of ideas that are truly real, and choose the significance bar. The readings are exact expected values; the grid is one random batch of 100 studies. Green squares are real effects detected, red are false positives, purple are real effects that were missed, and grey are non-effects that were correctly not flagged. Press "Run 100 studies" for another batch.
ctl.d: Effect size (standard deviations)
ctl.n: People per group
ctl.p: Share of ideas that are truly real
ctl.alpha: Significance bar
btn.run: Run 100 studies
cv.aria: 100 squares, one per study, coloured to show true positives, false positives, missed real effects or true negatives
lg.tp: Real, detected
lg.fp: False, but significant
lg.miss: Real, but missed
lg.null: False, and not significant
read.power: Statistical power
read.ppv: Share of significant results that are real
read.exag: Average exaggeration of significant true effects
read.rep: Share that are significant again when repeated at the same size
say: In this batch of 100 studies, {r} had real effects; {s} were significant, of which {fp} were false. Among the real effects, the ones that were detected are reported on average at {m}, while their true size is {d}.
say0: In this batch of 100 studies, {r} had real effects; {s} were significant, of which {fp} were false.
:::

The default is a moderately pessimistic field: an effect of 0.3 standard deviations, 30 people per group, and 20% of the ideas being tested are real. Power is only {=ch6.pow}%: a real effect is detected about one time in five. Only {=ch6.ppv}% of the significant results are real, and the real effects that do get detected are exaggerated on average to {=ch6.exag} times their true size. With small samples, only the runs that happen to overshoot the estimate can clear the bar (Gelman and Carlin, 2014, called this a "Type M" error). Repeat the study at the same size and only {=ch6.rep}% are significant again. Raise the number of people per group to 300: power is {=ch6.pow300}%, {=ch6.ppv300}% of significant results are real, the exaggeration falls to {=ch6.exag300} times, and {=ch6.rep300}% are significant on repeat. To get 80% power for this effect, you need {=ch6.n80} people per group.

What if you tighten the bar from 0.05 to 0.005? With 30 people per group, false positives drop, and the share of significant results that are real rises to {=ch6.ppv005}%, but power falls to {=ch6.pow005}%. A stricter bar only trades one kind of error for the other; the real fix is more people, or effects that are bigger to begin with. A 2013 study that pooled 49 meta-analyses in neuroscience estimated that the median power of studies in the field was only around 21%, close to the default here.

Reality is worse than the model, because the model assumes each study runs one test and is published regardless of outcome. In the real world, two things inflate false positives. First, the same data can be analysed in many ways, and one of them will usually come out significant ([[numbers-lie#c4|multiple comparisons in chapter 4 of Every Number Was True]]). Second, significant results are more likely to be published, while non-significant ones stay in the drawer. "p < 0.05" then turns from a test into a ticket to publication, and so it becomes a target to chase ([[numbers-lie#c9|Goodhart's law]]). AI model leaderboards have the same problem: two models a point or two apart are often within the noise of which test questions were sampled ([[what-a-frontier-model-takes#ch7|chapter 7 of What It Takes to Build and Run a Frontier Large Language Model]]).

In 2015 the Open Science Collaboration redid 100 studies published in leading psychology journals. In the originals, 97% of results were significant; in the replications, only 36% were, and effect sizes were on average halved (the correlation coefficient fell from 0.403 to 0.197). Experimental economics fared somewhat better. Camerer and colleagues (2016) redid 18 laboratory experiments published in two leading economics journals, and 11 (61%) replicated, with effect sizes on average 66% of the originals. In 2018 they redid 21 social-science experiments published in *Nature* and *Science*, and 13 (62%) replicated, with effects about half the originals. The Many Labs 2 project redid 28 classic effects in 125 samples across 36 countries, and 15 (54%) were significant in the original direction. Taken together, these figures are what people mean by the **replication crisis**.

The model takes the share of true ideas and the effect size as known. In a real field neither is known, so the share of a field's conclusions that are true can only be estimated, and different estimates can differ a great deal. A failure to replicate does not necessarily mean the original conclusion was false: the replication may involve a different population, a different time and different methods, and the replication itself has power problems. For what failed replications mean for science, see [[how-science-decides#ch10|What Is Falsifiability?, chapter 10]]. The famous marshmallow prediction first came from 35 children; for what happened when it was repeated, see [[can-children-wait#ch2|The Marshmallow Test and Self-Control, chapter 2]]. For how far the claim that media multitasking harms attention shrank when repeated, see [[what-switching-tasks-costs#ch8|Is Multitasking a Myth?, chapter 8]]. For why a sample of thirty-odd children cannot give a country’s percentage, see [[how-attachment-works#ch4|Attachment in Children, chapter 4]]. {.take}

## Where the Frontier Is {#ch7}

::: strings
toc: Where the Frontier Is
:::

The skeleton of the method took shape in the 1990s, and its key figures were recognised with Nobel prizes in economics in 2019 and 2021. The frontier lies in three places: how difference in differences should be computed when policies roll out at different times; using machine learning to find out "for whom" an effect holds; and how much pre-registration and replication, as institutions, actually make results reliable. {.law}

Each claim below is dated and sourced, and falls into one of three groups: conclusions that are settled, methods or measurements that have been demonstrated, and claims by one side or matters still in dispute.

::: diagram dg-synth keys=dg.synth
cap: Figure 7. Synthetic control: when no single control region matches the treated region exactly, several untreated regions are combined with weights so that the combination tracks the treated region before the policy; the gap between the two lines after the policy is the effect estimate. Schematic, not to scale.
aria: Schematic: a solid gold line is the state that implemented the policy, and a dashed cyan line is a synthetic control built from weighted other states; before the policy the two lines coincide, after it the gold line falls, and the gap between the lines is marked as the effect
t: Policy starts
d: Other regions (different weights)
s: Synthetic control
tr: Treated region
pre: Before the policy, the two lines match
gap: Gap = effect
f: The control is not picked; it is constructed
:::

### Settled {#h.est .sub3}

- The 2019 Nobel Prize in Economic Sciences went to Banerjee, Duflo and Kremer "for their experimental approach to alleviating global poverty"; the 2021 prize went to Card "for his empirical contributions to labour economics" and to Angrist and Imbens "for their methodological contributions to the analysis of causal relationships". The methods in chapters 2 to 5 are the core of those two prizes (Nobel Prize announcements, October 2019 and October 2021). {#e1}
- When policies start at different times in different places, the usual two-way fixed effects regression no longer equals the difference in differences of chapter 3. Goodman-Bacon (2021, *Journal of Econometrics* vol. 225, no. 2) showed that it is a weighted average of many two-group, two-period comparisons, some of which use places already treated as controls. de Chaisemartin and D'Haultfœuille (2020, *American Economic Review* vol. 110, no. 9) showed that the weights can be negative, so even if every place's effect is positive, the regression coefficient can come out negative. Callaway and Sant'Anna (2021) and others offer alternative estimators, and most current papers now use these or report them alongside. {#e2}
- The threshold for weak instruments has been redrawn: Lee, McCrary, Moreira and Porter (2022, *American Economic Review* vol. 112, no. 10) showed that for the usual t-test to have a true 5% error rate, the first-stage F must exceed 104.7, well above the 10 used for decades (chapter 4). {#e3}
- Pre-registration changes what gets published: Scheel, Schijen and Lakens (2021, *Advances in Methods and Practices in Psychological Science* vol. 4, no. 2) compared 152 ordinary papers with 71 registered reports (where the research plan is reviewed and the paper is published regardless of outcome). The share in which the first hypothesis was supported was 96% for ordinary papers and 44% for registered reports. {#e4}

### Demonstrated {#h.demo .sub3}

- Synthetic control: Abadie, Diamond and Hainmueller (2010, *Journal of the American Statistical Association* vol. 105, no. 490) built a weighted combination of other US states that stood in for a "California without Proposition 99", and estimated that the 1988 anti-smoking initiative reduced California cigarette sales by about 26 packs per person per year by 2000. The idea of the method is shown in Figure 7. {#d1}
- Using machine learning to estimate "for whom" a treatment works: Wager and Athey (2018, *JASA* vol. 113, no. 523) introduced causal forests, which use random forests to estimate heterogeneous treatment effects by person characteristics and give confidence intervals; Chernozhukov et al. (2018, *The Econometrics Journal* vol. 21, no. 1) introduced double machine learning, which uses machine learning to control for large numbers of variables without letting its errors contaminate the causal estimate. Both still require the premise of chapter 1: that all the variables you should control for have been measured. {#d2}
- Large-scale redoing in economics and political science: Brodeur et al. (*Nature* vol. 652, 2026) organised teams to redo 110 papers (79 in economics and 31 in political science). More than 85% could reproduce the original numbers using the original data and code; after a reasonable alternative analysis, 72% of the significant results stayed significant in the same direction, and the median recalculated effect size was 99% of the original's. The sample was not randomly drawn. {#d3}
- The US SCORE project (Center for Open Science and partners, released 1 April 2026, with papers collected in a *Nature* special collection): it replicated 164 papers in the social and behavioural sciences published between 2009 and 2018 using new data. 49% replicated in significance and direction, and the replication effect sizes (average correlation 0.10) were less than half the originals' (0.25). Of 143 papers reanalysed with the original data, 74% at least approximately reproduced the original numbers, and 54% reproduced them exactly; when 100 papers were each re-analysed by at least five independent analysts using their own reasonable methods, 74% of those re-analyses reached the same conclusion. The authors caution that these papers predate recent reforms. {#d4}

### Claimed or disputed {#h.claim .sub3}

- "Rigorous methods can give a high replication rate": Protzko and colleagues published a paper in *Nature Human Behaviour* in November 2023 claiming that, with pre-registration, large samples and similar practices, new findings replicated with an effect size of 97% of the original. The paper was retracted on 24 September 2024. The retraction notice said that its description of pre-registration was inaccurate and that some analyses had been decided after looking at the data. All the authors agreed to the retraction, because the paper wrongly stated that the whole study was pre-registered, but they disputed the notice's other concerns. So how high the replication rate is under pre-registration still has no clean answer. {#c1}
- The minimum-wage conclusion for New Jersey: Neumark and Wascher (2000) used payroll data from about 230 restaurants and concluded that employment in New Jersey fell relative to Pennsylvania. Card and Krueger (2000), using US Bureau of Labor Statistics employment-insurance records, found employment growth about the same or slightly faster in New Jersey. Both data sources have flaws, and the argument carried on into later studies with larger samples ([[where-wages-come-from#ch2|chapter 2 of Where Wages Come From, and What AI Changes]]). {#c2}
- Causal methods are being used to answer questions about AI's effect on jobs: researchers compare occupations and groups with different degrees of exposure to AI, before and after AI became widespread. Essentially this is the difference in differences of chapter 3. Whether exposure is effectively randomly assigned, and whether occupations were on parallel paths to begin with, is exactly what is being argued about now ([[where-wages-come-from#ch10|the frontier chapter of Where Wages Come From, and What AI Changes]]). The size of the taxable-income elasticity in tax research is also part of the same methodological debate ([[where-taxes-fall#ch11|the frontier chapter of Where Taxes and Price Caps Really Fall]]). {#c3}

## Wrap-up: Reading a "Study Finds" Headline, Three Questions {#ch8}

::: strings
toc: Wrap-up: Three Questions
:::

{.qs}
- **Compared with what?** Where does the control group come from: a coin toss (chapter 2), the other side of a policy boundary (chapter 3), a variable that moves only the cause (chapter 4), the other side of a cut-off (chapter 5), or people who chose for themselves? If people chose for themselves, ask: what might push both the "cause" and the "outcome" (chapter 1)? {#q1}
- **Which unseen assumption does it rest on, and is that assumption believable?** Every method has one: difference in differences rests on parallel trends, instrumental variables on exclusion, regression discontinuity on people being unable to move their scores, and controlling for variables on "everything that should be controlled for has been measured, and nothing that shouldn't has been included". Good studies state the assumption and show that it holds wherever it can be checked (the periods before the policy, the head counts on either side of the cut-off). {#q2}
- **How big is it, was it pre-registered, and has anyone redone it?** A small study can have a correct method and still have significant results that are exaggerated (chapter 6). A study that registered in advance what it would test, or whose conclusions have been redone by others with new data, is far more credible. A single study, however elegant, is only a lead. {#q3}

In one sentence: correlation tells you there is something worth investigating; causation needs a credible control group to answer it, and every control group rests on an assumption. Good research lets you see that assumption, and is large enough, and robust enough, to survive being redone. {#sum .sum}

::: footer
**Sources.** J. Angrist and J.-S. Pischke, *Mostly Harmless Econometrics*, 2009. M. Hernán and J. Robins, *Causal Inference: What If*, 2020. J. Pearl, *Causality*, 2000. Medical Research Council, "Streptomycin Treatment of Pulmonary Tuberculosis", *BMJ* 2(4582), 1948. D. Card and A. Krueger, "Minimum Wages and Employment: A Case Study of the Fast-Food Industry in New Jersey and Pennsylvania", *AER* 84(4), 1994; Reply, *AER* 90(5), 2000. D. Neumark and W. Wascher, Comment, *AER* 90(5), 2000. J. Angrist and A. Krueger, "Does Compulsory School Attendance Affect Schooling and Earnings?", *QJE* 106(4), 1991. J. Bound, D. Jaeger and R. Baker, "Problems with Instrumental Variables Estimation When the Correlation Between the Instruments and the Endogenous Explanatory Variable Is Weak", *JASA* 90(430), 1995. D. Staiger and J. Stock, "Instrumental Variables Regression with Weak Instruments", *Econometrica* 65(3), 1997. D. Lee, J. McCrary, M. Moreira and J. Porter, "Valid t-Ratio Inference for IV", *AER* 112(10), 2022. G. Imbens and J. Angrist, "Identification and Estimation of Local Average Treatment Effects", *Econometrica* 62(2), 1994. D. Acemoglu, S. Johnson and J. Robinson, *AER* 91(5), 2001; D. Albouy, *AER* 102(6), 2012. D. Thistlethwaite and D. Campbell, "Regression-Discontinuity Analysis", *Journal of Educational Psychology* 51(6), 1960. J. Angrist and V. Lavy, "Using Maimonides' Rule to Estimate the Effect of Class Size on Scholastic Achievement", *QJE* 114(2), 1999. J. McCrary, "Manipulation of the Running Variable in the Regression Discontinuity Design", *Journal of Econometrics* 142(2), 2008.

Open Science Collaboration, "Estimating the Reproducibility of Psychological Science", *Science* 349(6251), 2015. C. Camerer et al., *Science* 351(6280), 2016; *Nature Human Behaviour* 2, 2018. R. Klein et al., Many Labs 2, *AMPPS* 1(4), 2018. K. Button et al., "Power Failure", *Nature Reviews Neuroscience* 14(5), 2013. A. Gelman and J. Carlin, "Beyond Power Calculations", *Perspectives on Psychological Science* 9(6), 2014. J. Ioannidis, "Why Most Published Research Findings Are False", *PLoS Medicine* 2(8), 2005. A. Goodman-Bacon, *Journal of Econometrics* 225(2), 2021. B. Callaway and P. Sant'Anna, *Journal of Econometrics* 225(2), 2021. C. de Chaisemartin and X. D'Haultfœuille, *AER* 110(9), 2020. A. Abadie, A. Diamond and J. Hainmueller, *JASA* 105(490), 2010. S. Wager and S. Athey, *JASA* 113(523), 2018. V. Chernozhukov et al., *The Econometrics Journal* 21(1), 2018. A. Scheel, M. Schijen and D. Lakens, *AMPPS* 4(2), 2021. J. Protzko et al., *Nature Human Behaviour* 8, 2023, and its retraction notice (24 September 2024). A. Brodeur et al., *Nature* 652, 2026. Center for Open Science, SCORE project release (1 April 2026). Nobel Prize in Economic Sciences announcements, 2019 and 2021.

**Models.** Chapter 1: a linear structural-equation model with three normally distributed variables; the covariances are computed exactly from (I − B)⁻¹; "compare only people with similar Z" takes the partial regression coefficient (the two are equal under normality); the scatter is a fixed-seed sample of 300 people. Chapter 2: recovery score = 1 × drug + 2 × health + noise; the self-selection rule is "health + noise > 0"; each setting is repeated 200 times. Chapter 3: exact averages for two groups over five periods. Chapter 4: 500 people per sample, Y = 0.5X + U + noise, each instrument strength repeated 400 times; the instrumental-variable estimator has no finite mean, so only the median and quantiles are reported. Chapter 5: 2,000 people, score = 50 + 4x + curvature × x³ + 3 × scholarship + noise (where x is the score minus 60, divided by 20); a straight line is fitted on each side within the window, repeated 200 times. Chapter 6: power of the two-sided normal test, positive predictive value, and the exaggeration factor for significant estimates are exact formulas; the grid is one random draw. All parameters were chosen for the model, and random numbers use a fixed seed. This essay was written by Claude (Anthropic's AI) and independently reviewed by another Claude instance on 2026-12-02.
:::
