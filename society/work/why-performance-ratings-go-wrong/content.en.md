---
lang: en
title: Why Performance Reviews Go Wrong: Rater Bias, Forced Ranking and the Peter Principle · A Hands-on Essay
desc: How accurate are performance reviews? What studies say about rater bias, forced ranking, the bell curve and the Peter principle, and what makes ratings fairer.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.x: {v}×
:::

# Why Performance Reviews Go Wrong: Rater Bias, Forced Ranking and the Peter Principle {#hero}

::: strings
kicker: Society · Work · A Hands-on Essay
:::

Change the manager and the same person gets a different rating.<br>So who is the number about? {.sub}

**Most performance reviews are not inaccurate because managers mean harm. One rating mixes three things: how the person did, how strict the rater is and what they value, and the luck of that year. When two managers rate the same person separately, they agree only in part: reviews of the research put the correlation between them anywhere from 0.45 to 0.65 (1 is perfect agreement, 0 is none).** So a rating is useful, but it cannot bear fine distinctions: the gap between 3.6 and 3.8 often means nothing. This essay first looks at what is inside a rating. Then it asks what evidence there is for forced ranking, for firing the bottom group, and for promoting the best worker to manager. Last, it looks at what really helps, and by how much. It is written both for people who are rated and for people who rate. {.lead}

You need no statistics to read this. The essay was written by an AI. The settings in the models are my own, and I say so where they appear. The research figures come from the papers listed at the end; I could read only the abstract of many of them, and those are marked. Research describes groups on average. It cannot tell you whether your own rating is right. Nothing here is legal or career advice. {.note}

## Why do different managers rate the same person differently? {#ch1}

::: strings
toc: Three things inside one rating
:::

Managers differ in how strict they are and in what they value. But a team with a high average may have a lenient manager, or it may really be stronger, and the ratings alone cannot tell you which. {.law}

Two restaurants each have four stars on the same site. One has customers who rarely give five; the other has customers who give five to nearly everything. The same four stars do not mean the same thing. Managers' ratings work the same way.

::: diagram dg-parts keys=dg.parts
cap: Figure 1. Three sources of one rating (schematic; the size of a box means nothing).
aria: Three boxes, each with an arrow to "Rating": the person rated, the rater, and luck and error.
p: The person rated
p2: how they did
r: The rater
r2: strictness and taste
n: Luck and error
n2: this year, this day
s: Rating
:::

The rater brings in two different things. One is **strictness**: some managers rate everybody a little higher, some everybody a little lower. The other is **a personal view**: of the same employee, one manager thinks "solid" and another thinks "slow". Strictness can be adjusted afterwards. A personal view cannot, because it differs from one employee to the next. [[signal-detection#step2|Signal Detection Theory, step 2]] draws a similar line: how well you can tell things apart is one matter, and how willing you are to say "yes" is another.

How much does strictness vary? Frederiksen, Kahn and Lange analysed ratings from 2004 to 2014 at a Scandinavian service company (published in 2020). On a scale of five, 91% of ratings were a 3 or a 4, and low ratings were hardly used. Moving to a manager who rates one standard deviation higher raised the chance of a 4 or 5 by 13.7 percentage points, or about 30% more than before.

It is tempting to stop there: lenient managers are giving marks away, so level the teams. But the paper has a second half. **The managers who gave higher ratings also led teams that did better on objective measures.** The authors conclude that at least part of the difference is real: some managers get more out of people. The objective measures cover only a few years and some of the branches, and this is one company, but it is enough to show that leniency and skill can look exactly alike.

::: lab ch1-model
model.title: Eight teams, eight managers
model.how: Each dot is a person. Cyan marks the true best quarter, and the gold line is the team average. I chose the settings; the unit is one standard deviation of the differences within a team. Look at raw ratings first, then press "Minus team average". Then drag "Real difference between teams" to 1 and see which method does better.
ctl.lam: How much strictness varies
ctl.tau: Real difference between teams
ctl.n: People per team
ctl.view: Which ratings to show
view.raw: Raw
view.cen: Minus team average
btn.new: New people
cv.aria: Eight columns of dots, one column per team, with the true best quarter in cyan and each team's average as a gold line
cv.x: Eight teams
cv.top: True best quarter
cv.mean: Team average
read.gap: Average gap in strictness, two managers
read.raw: Raw: picks the better of two people
read.cen: Minus team average: picks the better
say.raw: Take one person from each of two teams. Raw ratings pick the better one <em>{raw}</em> of the time; with the team average removed it is {cen}. Here most of the gap between teams is real, so levelling throws information away.
say.cen: Take one person from each of two teams. Raw ratings pick the better one {raw} of the time; with the team average removed it is <em>{cen}</em>. Here strictness matters most, so levelling helps.
say.same: Both methods do about equally well ({raw}). The error from strictness and the information lost by levelling roughly cancel out.
:::

At the default settings the two methods are almost tied: {=ch1.raw}% against {=ch1.cen}% (a coin would score 50%). Drag strictness to 1.2 and raw ratings fall to {=ch1.raw12}%, so levelling pays. Put it back to 0.8 and drag the real difference between teams to 1: raw ratings score {=ch1.rawT}%, and levelled ones only {=ch1.cenT}%. **"Every team must have the same average" is not a neutral rule. It assumes that all teams are equally strong.**

Real strictness also shifts with the person and the occasion, and it can be favouritism. The model leaves that out. {.take}

## What is the halo effect in performance reviews? {#ch2}

::: strings
toc: The halo effect: one strength lights up the rest
:::

The halo effect means that your overall impression of someone seeps into each separate rating. It does make ratings look more alike than they should. The trouble is that strengths often do come together, and from outside it is hard to say how much is halo. {.law}

A colleague speaks very clearly, and every presentation puts you at ease. At the end of the year you have to rate their planning. You have hardly ever seen them plan, but your hand slips and you give a high mark anyway.

::: diagram dg-halo keys=dg.halo
cap: Figure 2. How a halo lifts the other ratings. The person and the numbers are made up to show the idea.
aria: Four skills on a scale from 1 to 5. For speaking, the true level and the rating are both close to 4.7. For planning, teamwork and care, the true levels are between 2.2 and 3.4 but the ratings are all between 3.8 and 4.2.
a: Speaking
b: Planning
c: Teamwork
d: Care
real: True level
seen: The manager's rating
:::

Thorndike described this in 1920. In 2005 Viswesvaran, Schmidt and Ones pooled ninety years of studies (I read only the abstract). Correlations between the separate ratings given by one supervisor were inflated by 33% through halo, and by 63% when peers did the rating. But after they removed halo and other errors, **the separate ratings still shared one common factor, which made up 60% of the differences.** People who are good at one part of a job often are good at the others.

So if someone's ratings are all about the same, you cannot conclude that the manager was lazy. A 1993 review by Murphy, Jako and Anhalt even advised against using "halo scores" to judge the quality of ratings, because true and false agreement often cannot be separated (again, only the abstract).

For people who rate, there is a practical reminder here. Before each item, think of one thing you actually saw. If nothing comes to mind, write "not observed". That is more honest than a mark that fits your overall impression. Reaching a verdict first and then finding examples for it is a common human habit: see [[why-we-believe-wrong-things#ch1|Confirmation Bias and the Dunning–Kruger Effect, chapter 1]].

A halo has a dark side too: one bad incident can dim everything else. The reasoning is the same, but the figures above do not separate the two directions. {.take}

## How much do two managers agree? Inter-rater reliability {#ch3}

::: strings
toc: How far two managers agree
:::

The older, much quoted figure is 0.52. Newer reviews find 0.65, and official appraisals may be lower. People dispute more than the size: when two managers disagree, is that "error" at all? {.law}

Two managers both know Kim well. Each gives an overall rating without talking to the other. Do this for several hundred Kims, line up the two sets of ratings, and you can work out a correlation, the r of [[regression-correlation#step0|Regression & Correlation, step 0]]. Researchers call it **inter-rater reliability**.

::: diagram dg-irr keys=dg.irr
cap: Figure 3. The correlation between two supervisors' ratings of the same person's overall performance, to scale; 1 is perfect agreement. The five figures come from four research reviews that share some samples, so they should not be averaged again.
aria: Five bars: 1996 review 0.52; 2019 review, collected for research 0.61, official appraisals 0.45; 2024 review 0.65; 2024 review of direct supervisors only 0.65.
v: 1996 review
r: 2019: ratings made for research
a: 2019: official appraisals
z: 2024 review, 132 samples
s: 2024: direct supervisors only
:::

Each figure has its own story:

- **0.52** is from a 1996 review by Viswesvaran, Ones and Schmidt, the most quoted one for decades. {#i1}
- **0.61 and 0.45** are from a 2019 review by Salgado and Moscoso with 224 samples. Ratings made for research agreed more, and official appraisals agreed less. For most readers the second is the one that applies. {#i2}
- **0.65** appears twice, both times in 2024. Zhou and colleagues pooled 132 samples and found 0.57 for managers and 0.68 for other jobs, so they advise against using one overall average at all. Speer and colleagues kept only 22 samples in which both raters were direct supervisors, and also found 0.65; for ratings in real appraisals it was 0.60. {#i3}

The 2019 paper is open, and I used the paper itself. For the 1996 paper and the two from 2024 I read only the abstracts.

What does 0.52 feel like? Suppose that the real difference between people is exactly the part that managers see in common. Pick two people at random and let one manager's ratings decide who is better: the answer will be wrong {=ch3.wrong}% of the time. At 0.65 it is wrong {=ch3.wrong65}% of the time. That is far better than a coin, but still about one mistake in five.

::: lab ch3-model
model.title: Twenty people: how good is the ranking?
model.how: On the left, people are ordered by what managers see in common; on the right, by rating. Cyan lines are the top five on the left. The four numbered buttons are figures from the papers. Start with one rater, then drag to 3 and 5 and watch the lines flatten.
ctl.p: Part of a rating that raters share
ctl.k: Raters averaged
ctl.l: Part that is strictness
ctl.cal: First level each rater's strictness
btn.a: 0.21
btn.b: 0.45
btn.c: 0.52
btn.d: 0.65
btn.new: New people
cv.aria: Twenty lines from each person's place in the shared view on the left to their place by rating on the right; the more they cross, the worse the ranking
cv.left: Shared view
cv.right: By rating
read.agree: Correlation of two raters
read.rel: Reliability of the average
read.right: Picks the better of two people
read.top: True top five still in the top five
say.one: With one rater, <em>{wrong}</em> of pairs are in the wrong order. A second rater who knows the work equally well would correlate at {agree}.
say.many: Averaging {k} raters lifts reliability from {agree} to <em>{rel}</em>, and {wrong} of pairs are in the wrong order. This holds only if they judged separately and did not talk first.
:::

How much do extra raters help? There is a formula more than a hundred years old for this, the Spearman–Brown formula. Starting from 0.52, the average of two raters reaches {=ch3.k2}, three {=ch3.k3} and five {=ch3.k5}. The first extra raters are worth most. This is arithmetic, and it holds only if each of them has really seen the work and rates alone. Someone who does not know the work only adds noise.

So how much of a rating belongs to the rater? The best-known figures are from Scullen, Mount and Goff in 2000 (abstract only). They had two sets of managers, 2,350 and 2,142 people, each rated by seven people: bosses, peers, subordinates and themselves. I also checked the shares below against the table copied in Jackson and colleagues' 2020 paper. **The raters' own tendencies made up 62% and 53% of the differences in ratings. The performance of the person rated made up only 21% and 25%.**

::: diagram dg-shares keys=dg.shares
cap: Figure 4. Where differences in ratings come from, to scale. **The rows above and below the dashed line measure different things and cannot be compared.** The upper three are ratings of single skills by bosses, peers and subordinates; the lower one is a total score from supervisors. Adding items into a total cancels some of the chance, so the part for "the person rated" grows by itself. It does not show that ratings became more accurate. "The person rated" covers overall performance plus strengths and weaknesses on single skills. In the Hoffman row, overall performance is only 3.5%, and "other" includes 22% for bosses, peers and subordinates seeing different sides. Jackson and colleagues state that two of the seven authors had a financial interest in the rating processes studied.
aria: Four stacked bars, split by a dashed line. Above it, single skills rated from many sides. Scullen sample one: person 21%, rater 62%. Sample two: 25% and 53%. Hoffman 2010: 11% and 58%. Below it, supervisors' total scores. Jackson 2022: 50% and 50%.
multi: Single skills, rated from many sides
total: A different measure: totals, bosses only
s1: Scullen 2000, sample 1
s2: Scullen 2000, sample 2
h: Hoffman 2010
j: Jackson 2022, sample 1
p: The person rated
r: The rater
o: Other (viewpoint, item, error)
:::

This is often retold as "more than 60% of a performance rating measures the manager". That goes too far. First, these were ratings from many sides, made to help managers develop, not reviews that set a bonus. Second, they are shares for single skills; combine several and some of the chance cancels out. Third, later estimates vary widely. In 2020 Jackson and colleagues compared several studies. The part that is a rater's own view of a particular person ran from 25% to 62% (some of the studies count strictness separately), and they noted that the statistical method Scullen used had been criticised. In 2022 they analysed two sets of supervisors' ratings, of 392 and 342 people. With all items combined, the person and the rater came out at **about half each** in both sets. The paper states that two of its seven authors had a financial interest in the rating processes studied, and that the others were free to analyse the data as they chose; the result still needs repeating by another team. Half and half does fit with 0.52.

The real argument lies one level deeper. In 2000 Murphy and DeShon said that two managers see the same person in different settings, so a disagreement need not be an error, and this correlation should not be called reliability. Schmidt and colleagues answered in the same journal that, on that view, nothing could be measured at all (abstracts only for both papers). Jackson and colleagues tried a middle way. Borrowing an estimate from another kind of assessment, they counted a little over a third of the rater differences as true, and reliability came out a good deal higher. They call this a projection, and say the real share is not known.

So both slogans are wrong. "The ratings are all made up by managers" is wrong, and so is "the rating is what you are worth". The model takes what raters see in common as the standard, but they can also be wrong together. For how much interviews and intelligence tests predict about job performance, see [[what-tests-measure#ch7|What Do IQ, Big Five and MBTI Tests Actually Measure?, chapter 7]]. For why interviewers who sit together agree more without judging better, see [[do-job-interviews-predict-performance#ch7|Do Job Interviews Predict Performance?, chapter 7]]. {.take}

## Why does this year's top performer slip next year? {#ch4}

::: strings
toc: This year's best, next year's merely good
:::

People with the highest ratings mostly did well and also had a good year and a manager who rated them highly. Next year the ability is still there, but the luck may not be, so on average they move back towards the middle. {.law}

Last year's best salesperson is eighth this year. Some say success went to their head. The one who came last was given a talking-to, and is now in the middle. Some say the talk worked. Either story may be true, but you would see the same thing if nothing had happened at all.

This is **regression to the mean**. [[numbers-lie#c1|Every Number Was True, and the Conclusion Was Still Wrong, chapter 1]] and [[regression-correlation#step5|Regression & Correlation, step 5]] explain where it comes from. To know how far people slide back you need one number: how strongly this year's ratings correlate with next year's. A 2005 review by Sturman and colleagues pooled 22 samples with 4,294 people. Its Table 3 gives the correlation one year apart as about 0.58 for supervisors' ratings and 0.36 for objective measures, with little difference between simple and complex jobs. Three years apart, these fall to 0.36 to 0.42 and to 0.14 to 0.20. For all measures together it is about 0.46 one year apart, which I worked out from the formula in Table 2. (The paper adjusts supervisors' ratings for measurement error within the form, so raw ratings would correlate a little less.)

There are two reasons why ratings change. First, the measurement itself is unsteady: even with no time in between, the correlation is only 0.50 (objective measures in complex jobs) to 0.83 (supervisors' ratings in simple jobs). Second, people really change: with measurement error removed, stability over one year was 0.67 to 0.85. And take care: supervisors' ratings look steadier, but that does not make them more accurate. If the same supervisor rates in both years, their preferences are repeated too.

::: diagram dg-back keys=dg.back
cap: Figure 5. Where this year's top tenth stands next year, on average. The unit is a standard deviation and 0 is everyone's average. Correlations from Sturman and colleagues (2005), with 0.46 worked out from their formula; assumes a bell curve; to scale.
aria: Four bars. This year's top tenth is 1.75 above average. Next year it is 1.02 above by supervisors' ratings, 0.81 by all measures together and 0.64 by objective measures.
now: This year's top tenth
hi: Next year, supervisors' ratings (0.58)
mid: Next year, all measures together (0.46)
lo: Next year, objective measures (0.36)
:::

With the 0.58 for supervisors' ratings, the tenth of people who stood {=ch4.now} standard deviations above average this year stand only {=ch4.next} above it next year. They are still clearly better than most, but only {=ch4.hi}% of them are in the top tenth again. With 0.46 it is {=ch4.mid}%, and with the 0.36 for objective measures it is {=ch4.lo}%. **One year's ranking tells you something, but not very much.**

This changes how to judge what works. If the bottom group is put on an improvement plan and does better the next year, the plan cannot take all the credit. To know, you need a similar bottom group without a plan to compare with: see [[how-we-know-what-causes-what#ch3|How Do We Know What Causes What?, chapter 3]]. In the same way, if the winner slips after getting a prize, that does not prove the prize did harm.

It also points to something useful: two or three years of records are more reliable than the latest one, as long as neither the job nor the person has changed much.

People really do improve and decline, of course. The same review found that the correlation between two measurements falls the further apart they are, though it does not fall to zero. Regression to the mean only says that not every change is real. Late work is often not one person’s doing either; see [[why-projects-run-late#ch5|Why Projects Run Late, chapter 5]]. {.take}

## Does employee performance follow a bell curve? {#ch5}

::: strings
toc: Bell curve, or a few stars?
:::

In some jobs a few people do produce much of the output; in others performance looks more like a bell. Which one you see depends a great deal on what you count and for how long. Neither side of this dispute supports using the bell curve to hand out quotas. {.law}

In a library a few authors fill whole shelves, while many more wrote a single book. On a customer helpline, the gap between the fastest and the slowest is much less dramatic. So what shape should human performance have?

::: diagram dg-tail keys=dg.tail
cap: Figure 6. Two distributions with the same average (schematic; the shapes are drawn from formulas, not data).
aria: A cyan bell curve sits evenly around the average line. A gold curve is high at the low end and then trails a long tail to the right.
bell: Bell: most are in the middle
heavy: Long tail: most below average
avg: average
lo: low output
hi: high output
:::

In 2012 O'Boyle and Aguinis published an influential paper with 198 sets of data on 633,263 people: researchers, entertainers, politicians and athletes. They said 94% of the sets looked more like a long tail (a power law) than a bell. Note that they compared only these two shapes. With the distribution they found for researchers, the top 5% of people produce 26% of the output.

Beck, Beatty and Sackett replied that many long tails are **made by the measuring**. Count only awards, include only the top people, or look at one rare kind of behaviour, and you will get a long tail. With call times for 324 staff at an insurance company's call centre, laboratory tasks and other data, they showed that a bell fits better once many behaviours are added up and everybody is included. In 2017 another paper, with Aguinis as an author again, tried more shapes on 229 sets of data and revised the picture: three quarters of them looked most like an "exponential" kind of tail, longer than a bell but shorter than a pure power law.

The critics' point is the [[central-limit-theorem#step1|central limit theorem]]: add up many scattered results and the total looks more and more like a bell.

The model below takes this to the extreme: **everyone is equally good, and all the differences are luck.**

::: lab ch5-model
model.title: Equally good people: how different is their year?
model.how: The axis shows one person's output for a year, where 1 is average. Gold is the top 5%. I made up all three kinds of work: steady results, an occasional win, and rare jackpots. Choose "Occasional win" and drag the number of results from 1 to 50.
ctl.k: Results in a year
ctl.kind: Each result is
kind.steady: Fairly steady
kind.wins: Occasional win
kind.jackpot: Rare jackpot
cv.aria: Distribution of a year's output, with the top five percent in gold and a dashed line at the average
cv.x: Output in a year (average = 1)
cv.top: Top 5%
cv.avg: Average
read.top5: Output from the top 5%
read.top1: Output from the top 1%
read.p95: Bar for the top 5%, against the middle person
say.stars: The top 5% take <em>{top5}</em> of the output, and they look like stars. Yet nobody here is better than anyone else. It is all luck.
say.flat: With {k} results a year, the top 5% have only <em>{top5}</em> of the output (perfect equality would be 5%). Luck cancels out and the stars disappear.
:::

With one chance a year and an occasional win, the top 5% have {=ch5.w1}% of the output. With one a month it is {=ch5.w12}%, and with fifty a year {=ch5.w50}%. If each result is a rare jackpot, the top 5% have {=ch5.j1}%, although nobody here is better than anyone else. **It equals the paper's 26% because I set the size of the jackpots to land there, not because the model predicted it.** With a shorter tail it is {=ch5.thin}%, and with a longer one {=ch5.fat}%. So this shows that luck **can** do it, not that researchers got there by luck. After 12 results it is still {=ch5.j12}%. The tail I chose is so long that its variance is infinite. The central limit theorem then does not apply, and no number of results will make a bell: see [[central-limit-theorem#step5|step 5 of that lesson]]. Real output always has a ceiling, so it is never this extreme.

Do not read this backwards. It does not prove that stars are only lucky. It shows that **the shape of the output alone cannot separate skill from luck.** To separate them, see whether the same people are ahead again next year.

So should reviews use a bell curve? Note that O'Boyle and Aguinis deliberately **left out** ratings by supervisors. One reason was that some companies tell managers to rate on a bell curve, which will of course produce one. And Beck and colleagues said that a whole population is roughly bell-shaped. They did not say that every team of ten contains one failure.

In the model, results do not affect each other and people are identical. Real people differ, and well-known people get more chances. Both make the tail longer. {.take}

## Is forced ranking fair? Must every team have a worst performer? {#ch6}

::: strings
toc: Forced ranking: someone in every team must be last
:::

Forced ranking (stack ranking) stops everyone being "excellent", but it also assumes that every team is equally strong. The smaller the team and the less accurate the ratings, the more often the person labelled "bottom 10%" is not. {.law}

Take the weakest tenth of a whole school year. Will each class contain exactly its share? Of course not. Yet a rule that every team of ten must fail one person assumes just that.

::: diagram dg-quota keys=dg.quota
cap: Figure 7. Two teams must each name one person as last (invented people). The last in the strong team is better than the first in the weak team.
aria: On the left, a strong team of five dots, all high, with the lowest ringed in red. On the right, a weak team of five dots, all low, with the lowest ringed in red. A dashed line shows that the ringed dot on the left is above the highest dot on the right.
up: Higher = better
a: Strong team
b: Weak team
lab: Labelled as last
:::

Take the simplest step first. Suppose people in a large company are placed in teams at random. How likely is a team of ten to have nobody at all from the company's true bottom tenth? Multiply 0.9 by itself ten times: {=ch6.none}%. **More than a third of teams have no such person, and must still hand one over.**

Now add inaccurate ratings. With the newer figure of 0.65 as the reliability, only {=ch6.hit}% of the people labelled last really belong to the company's bottom tenth, so {=ch6.miss}% of the labels are wrong. With 0.45, the figure for official appraisals, {=ch6.hit45}% are right. Even if managers rated perfectly it would be only {=ch6.perfect}%, and all the remaining mistakes come from the rule of one per team.

::: lab ch6-model
model.title: One in ten from every team
model.how: Ten teams; height is true performance. Gold dots are the company's real bottom tenth, and red rings are the people each team hands over. Ideally every ring would sit on a gold dot. Look at the default, then drag the team size to 50. Then drag "Differences that lie between teams".
ctl.n: People per team (one in ten is named)
ctl.r: Reliability of ratings
ctl.tau: Differences that lie between teams
btn.new: Another company
cv.aria: Ten columns of dots, with the company's true bottom tenth in gold, red rings around the people each team named, and a dashed line at the bottom-tenth cut-off
cv.x: Ten teams
cv.lab: Labelled as last
cv.low: True bottom tenth
read.hit: Labelled people truly in the bottom tenth
read.none: Teams with no such person at all
read.above: Labelled people above company average
read.draw: Right labels in this draw
say.line: Of the people labelled last, only <em>{hit}</em> truly belong to the company's bottom tenth; {miss} do not. The chance that a team has no such person at all is {none}.
:::

Drag the team size to 50, with five people named, and {=ch6.n50}% of labels are right, because a large team looks more like the whole company. Small groups are more easily extreme: see [[numbers-lie#c2|Every Number Was True, and the Conclusion Was Still Wrong, chapter 2]]. On the other hand, if four tenths of the true differences lie between teams, only {=ch6.hitT}% are right, and {=ch6.aboveT}% of the people labelled are in fact above the company average.

Then why do companies do it? Because the opposite problem is real too. In the company in chapter 1, 91% of ratings were a 3 or a 4, and ratings that all look alike say almost nothing. A forced spread at least makes managers draw distinctions. But what it forces is distinctions, not accuracy.

The model takes the performance that raters see in common as the standard, and it has no managers playing the quota. Stories of people taking turns at the bottom, or of newcomers being used to fill it, are common, but I found no reliable figure for how often it happens. {.take}

## Does rank and yank work? Evidence on firing the bottom 10% {#ch7}

::: strings
toc: Rank and yank: simulations and evidence
:::

Simulations say it can, with most of the gain in the first few years. But they count people's potential, not work done. Experiments and company data show that people react: sometimes they work harder, sometimes they sabotage each other, and sometimes good people leave first. {.law}

Pull out the weakest tenth of a flower bed every year and plant new seedlings, and the average height will rise for a few years, because at first the weakest are really weak. Later, what you pull out and what you plant become more and more alike.

In 2005 Scullen, Bergey and Aiman-Smith tested this idea by simulation (abstract only). They concluded that firing a fixed share each year by forced distribution **could noticeably raise the average potential of a workforce, with most of the improvement in the first several years.** The gain was larger when more people were fired and when fewer left on their own. I wrote the model below separately. It does not copy their settings and only checks that the shape is the same.

::: lab ch7-model
model.title: Fire one in ten each year, for twenty years
model.how: The cyan line is the change in the team's average level, in standard deviations. The gold line then takes off the cost of replacing people and adds the effect on how everyone works. All settings are mine, and no study gives firm values for the last two. Watch the cyan line flatten, then drag the last slider to the left.
ctl.f: Fired each year
ctl.r: Reliability of ratings
ctl.v: Leaving on their own each year
ctl.h: Average level of new people
ctl.c: Cost of replacing one person
ctl.m: Effect on how everyone works
cv.aria: The team's average level over twenty years, rising fast and then slowly, with a second line after costs
cv.x: Year
cv.y: Above no firing (standard deviations)
cv.gain: Average level
cv.net: After costs and effect on work
read.one: Gain in year 1
read.five: Year 5
read.last: Year 20
read.wrong: Fired in year 1 but not in the bottom group
read.net: Year 20, after costs
say.gain: The average level is up {five} after five years and {last} after twenty; after costs, <em>{net}</em> is left. Of those fired in the first year, {wrong} were not in the true bottom group.
say.later: The level rises, but it takes until year <em>{y}</em> to make up for the costs and the lost effort. After twenty years the net result is {net}.
say.never: The level rises {last} in twenty years, but the costs and lost effort are larger, and twenty years do not make up for them: net <em>{net}</em>.
say.none: Nobody is fired, so nothing changes.
:::

At the default settings the average level rises {=ch7.one} standard deviations in the first year, {=ch7.five} by year five and {=ch7.last} by year twenty: the first five years bring {=ch7.share}% of the twenty-year gain. Fire half as many and it is {=ch7.f5} after twenty years; double the number who leave on their own and it is {=ch7.v2}. The directions match the paper. Even when the whole company is ranked together, {=ch7.wrong}% of those fired in the first year are not in the true bottom tenth.

Now move the last slider. If the system lowers everyone's output by 0.3 standard deviations, it takes until year {=ch7.even} to make up the loss. If it makes people work harder, the gain is larger. The simulation cannot say which it will be. For that you have to look at people.

**In the laboratory, both happened.** Berger, Harbring and Sliwka gave students a counting task, with other students as supervisors who rated them and so set their bonus (256 people in the working paper). With a forced spread of grades, output was 6% to 12% higher, though less clearly so for people who had first worked under free ratings. But when people were given an easy way to sabotage each other, forced distribution became harmful.

**In companies, I found no direct test**: no study that compared the output of firms that fire by quota with similar firms that do not. Four studies come near:

- Bond studied a multinational drug company with nearly 7,000 employees (that number is from a university press release; I read only the abstract of the paper). It capped the top two grades at 20%, so some people who had been nominated were moved down. **They were at least 34% more likely to leave of their own accord**, even though they were given larger bonuses. This tests a cap at the top, not firing at the bottom. {#y1}
- Yan and colleagues used online career histories, experiments and a survey. Under forced ranking, women stayed for a shorter time than men, and the gap narrowed when firms dropped it (abstract only). Career histories cannot fully rule out other causes. {#y2}
- The closest field evidence that removing weak performers helps comes from schools. Since 2009 the public schools of Washington, DC have rated teachers on several observed lessons and on student results, and a teacher below a **fixed line** can be dismissed. In 2015 Dee and Wyckoff found that teachers who fell just below the warning line were 11 percentage points more likely to leave of their own accord, and those who stayed improved their rating by 0.27 standard deviations. A follow-up in 2017 found that when teachers left because of low ratings and were replaced, students' results rose, by 0.14 standard deviations in reading and 0.21 in mathematics. I read only the abstracts of both. This is a fixed standard, not a quota: if everyone meets it, nobody has to go. {#y3}
- Kampkötter and Sliwka used data from a number of banks. Where managers spread their ratings more, later bonuses were higher, but at the lowest job levels it was the other way round (2018, abstract only). That is about spreading ratings, not about firing. {#y4}

So neither "rank and yank always works" nor "it always does harm" has been shown. The safer statement is that the gains shrink, the costs come every year, and the people you most want to keep may be the first to go. {.take}

## Are performance reviews biased by gender or race? {#ch8}

::: strings
toc: Bias: a small average gap does not mean none
:::

Supervisors give men and women very similar performance ratings on average, and the direction of the gap is not consistent. Larger gaps appear in ratings of "potential", in promotion and in pay. An average gap by itself neither proves bias nor rules it out. {.law}

Two people perform equally well: both "exceed expectations". When promotion comes up, one is called "a natural leader" and the other "very reliable". You see no difference on the performance form. It is on the next form.

Start with performance ratings. In 2012 Roth, Purvis and Bobko pooled studies from real workplaces. Women scored slightly **higher**, by 0.11 standard deviations. The authors estimate that in 80% of settings the true gap lies between 0.33 in favour of women and 0.12 in favour of men. In the same paper, ratings of "promotion potential" went the other way and were higher for men. In 2015 Joshi, Son and Roh pooled 93 samples from nearly thirty years, with 95,882 people, and found a gap of 0.04, this time slightly in favour of men; the more men in an occupation, the more the gap favoured men. I read only the abstracts of both.

::: diagram dg-gap keys=dg.gap
cap: Figure 8. What gaps of 0.11 and 0.27 standard deviations look like, to scale, assuming bell curves.
aria: Two pairs of bell curves that almost cover each other. The upper pair is 0.11 standard deviations apart and the lower pair 0.27.
a: 0.11 apart
b: 0.27 apart
x: low ratings ← → high ratings
:::

How large is 0.11? Pick one person at random from each group: the one from the group with the higher average has the higher rating {=ch8.roth}% of the time. For 0.04 it is {=ch8.joshi}%. With no gap it would be 50%.

Now rewards. In the same review by Joshi and colleagues, men were ahead by 0.56 standard deviations in pay, bonuses and promotions taken together, 14 times the gap in performance. **Differences in ratings do not explain differences in rewards.**

One link between them may be "potential". Benson, Li and Shue studied 29,809 employees of a large North American retail chain from 2011 to 2015. Women had higher performance ratings, but their potential ratings were 8.3% lower. The gap in potential ratings accounted for about half of the gap in promotions. Yet women went on to do better than men who had been given the same potential rating. That is one company. Another study, published in 2026, looked at 20,199 people in a multinational wholesale company in 30 European and Asian countries. There men were slightly ahead on both ratings. The gap was again larger for potential, but both were small and no longer statistically significant once differences between subsidiaries were allowed for, and ratings were linked to promotion in much the same way for men and women. **Two companies, two pictures.**

On race, McKay and McDaniel pooled 572 sets of data in 2006, on about 110,000 people, a large share of them from the US Employment Service. They found an average gap of 0.27 standard deviations between White and Black employees, with White employees higher ({=ch8.race}% by the same comparison). Results varied widely between studies: the average was 0.28 for subjective ratings and 0.22 for objective measures, and in five military data sets there was almost no gap, slightly the other way. The authors list several possible causes, among them biased rating and unequal opportunities, and say that their data could not test the part played by opportunity. So **the number cannot be reported as "0.27 of bias", nor as "0.27 less ability".**

Why is it so hard to separate them? To prove bias you need two people whose performance is identical and only their identity differs. That is rare in life but possible in an experiment. Rivera and Tilcsik showed people the same lecture transcript and changed only the instructor's gender. They also used a university's switch in teaching evaluations between a 10-point and a 6-point scale. In the most male-dominated fields, **the number of points on the scale changed the size of the gender gap** (abstract only). These were students rating teachers, not managers rating staff, but it shows that the design of a form is no small matter.

Averages can hide things. If the gap is large in some organisations and reversed in others, together they come out near zero. To know about your own workplace, you need its own data. For how much of the pay gap comes from negotiating, see [[how-negotiation-works#ch8|How Negotiation Works, chapter 8]]. For how small differences in interview marks grow from round to round before anybody is hired, see [[do-job-interviews-predict-performance#ch8|Do Job Interviews Predict Performance?, chapter 8]]. {.take}

## Is the Peter principle true? Do the best workers make good managers? {#ch9}

::: strings
toc: The Peter principle: top sellers as managers
:::

The Peter principle says that people rise until they reach a job they cannot do. A large study of sales workers supports a mild version: companies give too much weight to current results when they promote. "Promoting at random is better" holds only under one very strong assumption. {.law}

The fastest runner in class is not always the best coach. Running depends on your own legs; coaching depends on seeing what someone else is doing wrong. If the fastest runner is always made coach, the team loses a good runner and gets an ordinary coach.

Peter and Hull's book of 1969 was half a joke. It was 2019 before Benson, Li and Shue tested the idea on a large scale, with 131 US firms and 38,843 sales workers, 1,553 of whom became managers.

::: diagram dg-sales keys=dg.sales
cap: Figure 9. What twice the sales before promotion goes with. People without the doubling are set to 100; to scale.
aria: Three bars: baseline 100; chance of promotion 132; sales of each subordinate after promotion 93.9.
base: Baseline
prom: Chance of being promoted
team: Subordinates' sales, once a manager
:::

Twice the sales went with a 32% higher chance of promotion. After promotion, though, sales by each of the new manager's subordinates were on average 6.1% **lower**. So among those promoted, stronger sellers made weaker managers on average. A different part of a person's record was a better sign of who could lead: how often they had shared sales with colleagues. The authors estimate that choosing only for managerial skill would make managers up to about 30% better, before counting any loss of effort once good sales no longer lead to promotion.

But they are careful to say that **this does not have to be a mistake by the company.** Promotion is also a reward. If the best sellers knew they could never move up, they might stop trying so hard, and a company may knowingly give up some management quality for that. Some other limits matter too. This is sales, where results are easy to count and selling is very unlike leading. The data show only people who were in fact promoted; the authors used special methods to deal with that, but it was not a randomised experiment. Other lines of work may differ.

Then there is the more famous claim, "you might as well promote at random". It comes from a computer simulation published in 2010 by Pluchino, Rapisarda and Garofalo. A pyramid has six levels and 160 posts, and when somebody retires, a person from the level below moves up. Everything depends on one assumption: **is ability in the new post related to ability in the old one?**

::: lab ch9-model
model.title: Whom should you promote?
model.how: The pyramid, rewritten from the paper's rules; the axis shows the efficiency of the whole organisation. At 0, ability is drawn afresh in the new post. At 1, it carries over unchanged. Start at 0 and drag slowly to 1. I added the green line: choose by ability for the next post, when all you can see is a rather unreliable sign of it (correlation 0.5).
ctl.carry: How much ability carries over
cv.aria: Four curves showing the efficiency of an organisation over two hundred years under four promotion rules
cv.x: Year
cv.y: Efficiency of the organisation (%)
cv.best: Best
cv.random: Random
cv.worst: Worst
cv.fit: Next post
read.best: Promote the best now
read.random: Promote at random
read.worst: Promote the worst now
read.fit: Judge for the next post
say.low: Little ability carries over. Promoting the best changes efficiency by <em>{best}</em> points, worse than choosing at random ({random}). Looking at signs for the next post gives {fit}.
say.mid: Promoting the best no longer does harm ({best}), but looking at signs for the next post is better: <em>{fit}</em>.
say.high: Ability carries over almost unchanged, so promoting the best is a good rule: <em>{best}</em>.
:::

With the slider at 0, promoting the best changes efficiency by {=ch9.phB} points, promoting the worst by {=ch9.phW}, and choosing at random by {=ch9.phR}. The paper reports −10, +12 and +1. With the slider at 1, ability is unchanged: promoting the best gives {=ch9.csB} and promoting the worst {=ch9.csW}. The paper has no such case. When ability "carries over" there, it still moves up or down at random by as much as 1 point at each promotion, and the results are +9 and −5. With the paper's rule I get {=ch9.csB2} and {=ch9.csW2}. All six results point the same way as the paper's; only the size of this last one is far off. So "random is better" really means: **if you have no idea whether the two jobs are related, choosing at random at least will not go badly wrong.**

Most real jobs lie between the two ends. The green line says something more useful. Wherever the slider stands, even a weak hint about the next job raises efficiency by about {=ch9.phF} points (how good the hint is was my choice). For sales, a record of working with others may be that kind of hint.

Why does promoting the worst give −5 in the paper and only {=ch9.csW2} here? This one result is very sensitive to details. When ability shifts a little at each promotion, weak people easily drop below the line for dismissal and leave, so those who remain look better; without the shift the result is {=ch9.csW}. The paper does not spell out every detail. I tried several readings and none matched all six numbers, so I did not adjust the model to fit. Nobody in the model works harder in the hope of promotion or gets better with practice, and those are two real reasons why companies promote their best performers. {.take}

## What makes performance ratings more accurate, and by how much? {#ch10}

::: strings
toc: What helps, and by how much
:::

Several methods have evidence behind them, but most studies show that ratings became more consistent or better spread out, not that people worked better. Few give a reliable size for the effect, and I say where it is not known. {.law}

A better thermometer gives a number you can trust more, but it does not cure the fever. Improving ratings is the same. Keep two questions apart: is the measurement better, and did anyone do better work because of it?

**Ways to make ratings more accurate:**

- **Several raters, each rating alone.** The effect can be calculated: from 0.52 to {=ch3.k3} with three raters, and pairs in the wrong order fall from {=ch3.wrong}% to {=ch3.wrong3}%. Each rater must have seen the work. (Sound arithmetic) {#h1}
- **Agree on standards before rating.** Raters score a few examples and then compare them with what a 3 and a 5 should look like. This is called frame-of-reference training. A 2012 review says it improves accuracy, and some kinds of accuracy more than others. I read only the abstract and found no reliable overall size; the number passed around online traces back to a slide deck, so I do not use it. {#h2}
- **Split the rating into specific questions.** The evidence is mixed. An early study by Salgado and Moscoso found a reliability of 0.45 with one question and 0.64 with several. In their 2019 review, one question and several were almost equally reliable in ratings collected for research (0.62 and 0.61); several came out slightly ahead only after a statistical correction, and there were too few official appraisals with one question to compare. Other work has examples that point the other way. {#h3}
- **Compare people with each other, not only with a scale.** With 170 managers, Goffin and colleagues found that ratings made against colleagues predicted assessment results beyond what ordinary ratings did, and a review by Goffin and Olson also favours comparison. Comparing is not the same as a quota: you can say A is somewhat stronger than B without declaring that anyone fails. Abstracts only, with no pooled effect size. {#h4}
- **Take notes during the year.** DeNisi and Peters ran field experiments in two organisations. Managers who kept a structured diary remembered more, gave less inflated ratings, and separated people, and each person's strengths and weaknesses, more clearly. The authors themselves discuss how hard it is to judge ratings in the field. The abstract gives no size. {#h5}
- **Managers compare notes in a calibration meeting.** In one multinational, these meetings changed 25% of ratings, more often down than up. Managers became more consistent with each other and less lenient, but ratings also crowded closer to the middle. Abstract only, one company. The warning in chapter 1 applies here: compare examples, not averages. {#h6}

**Helping people do better is a different matter.** In 1996 Kluger and DeNisi pooled 607 effects (abstract only). Feedback helped on average (0.41 standard deviations), but **more than a third of the time it made performance worse.** It worked less well the more it pointed at the person and away from the task. Most of this was not about annual reviews. Another review, of 24 studies over time, found that improvement after feedback from many sides was generally small (abstract only).

There is one good example for conversation itself. Manthei, Sliwka and Vogelsang ran a randomised experiment in 224 stores of a retail chain. When store managers met their supervisors regularly to discuss what they had done to raise profit, **profits rose by about 7%.** Bonuses alone brought no significant increase. With both together, the benefit of the conversations disappeared. These were regular talks about the work, not annual ratings, and again it is one company.

I found no study that shows whether these methods add up when used together. And once ratings decide money, people will work on the rating, and not always on the work: that is [[numbers-lie#c9|Goodhart's law]]. For when money and rewards work, see [[what-keeps-us-going#ch6|Intrinsic vs Extrinsic Motivation, chapter 6]]. {.take}

## What is still unknown, and what can you do about your review? {#ch11}

::: strings
toc: What is unknown, and what you can do
:::

The arithmetic is clear, but much about real companies is still unknown. Until those gaps are filled, the safest course is not to let one number decide too many things. {.law}

### Still open {#h.open .sub3}

- When two managers disagree, how much is error and how much is each seeing a different side? There is no direct way to measure it. {#o1}
- What does firing by quota do to output and cooperation in real companies? I found no good controlled study. {#o2}
- What happens when ratings are abolished? Whoever decides promotions and bonuses will still compare people, only without a record. {#o3}
- Would ratings or comments written by an algorithm or a language model be more accurate? A model that learns from managers' past ratings will also learn their leniency and their bias. The test should not be whether it agrees with the manager, but whether it predicts what others see independently. {#o4}

### If you are being rated {#h.rated .sub3}

{.qs}
- **Treat a rating as one observer's opinion.** It carries information and a large error. Differences after the decimal point, or one place in a ranking, are usually not worth much worry. (Chapters 3 and 4, arithmetic and research reviews) {#q1}
- **Ask for examples and standards.** "What did you see that made you think so? What would the next level look like?" will get you a more useful answer than "Why only a 3?" (Chapters 2 and 10, clear reasoning, indirect evidence) {#q2}
- **Keep your own record.** Write down what you did, how it turned out and who saw it. Managers forget too. The research tested managers' diaries; I found nothing on whether employees' own notes help. (Chapter 10, an inference) {#q3}

### If you rate others {#h.rater .sub3}

{.qs}
- **Set the standard first, then look at people.** Write one observable sentence for each level, and try it out on the same example with other managers. (Chapter 10, evidence) {#q4}
- **Write a few lines every month, good and bad.** Otherwise the year-end rating may be mostly about the last few weeks. (Chapter 10, field experiments; "the last few weeks" is a common claim whose size I did not check) {#q5}
- **Find one or two people who really know the work. Write down your views separately, then meet.** If you talk first, several raters turn into one. (Chapter 3, arithmetic) {#q6}
- **Do not assume you are wrong because everyone on your team is good, and do not hunt for a worst performer in a small team.** But be ready to show examples. (Chapters 1 and 6, arithmetic, plus data from one company) {#q7}
- **Judge performance and the next job separately.** Ask: "Has this person already done what the new job needs, and how did it go?" When you discuss potential, ask the same questions and the same kind of examples for everyone. (Chapters 8 and 9, data from sales and retail) {#q8}

Back to the opening question: who is the number about? Part of it is you, part is the eyes that watched you, and part is the year you had. How large each part is depends on the job and the method, and research has not settled it; in one analysis of supervisors' total ratings, the first two were about equal. It is not a lie, and it is not a verdict. Used well, it starts a conversation. Used badly, it turns one person's opinion into a number that looks exact. {#sum .sum}

::: footer
**Read in full or in the relevant parts.** Benson, Li & Shue 2019 (Quarterly Journal of Economics, published version); Pluchino, Rapisarda & Garofalo 2010 (author's version); Salgado & Moscoso 2019 (Frontiers in Psychology); O'Boyle & Aguinis 2012 and Beck, Beatty & Sackett 2014 (Personnel Psychology); Jackson and colleagues 2020 (Journal of Applied Psychology, author's version) and 2022 (Human Performance, author's version); Frederiksen, Kahn & Lange 2020 (Journal of Political Economy, author's version); Sturman, Cheramie & Cashen 2005 (Journal of Applied Psychology, author's version); McKay & McDaniel 2006 (Journal of Applied Psychology); Joo, Aguinis & Bradley 2017 (Journal of Applied Psychology); Berger, Harbring & Sliwka (2010 working paper; the 6% to 12% and the sabotage result are from the abstract of the 2013 published version); Benson, Li & Shue on potential ratings (2021 draft; "about half" is from the abstract of the 2026 published version); Kordsmeyer and colleagues 2026; Manthei, Sliwka & Vogelsang (2019 working paper and the abstract of the 2023 published version).

**Abstract only.** Scullen, Mount & Goff 2000; Viswesvaran, Ones & Schmidt 1996; Viswesvaran, Schmidt & Ones 2005; Zhou and colleagues 2024; Speer and colleagues 2024; Murphy & DeShon 2000 and Schmidt and colleagues 2000; Murphy, Jako & Anhalt 1993; Scullen, Bergey & Aiman-Smith 2005; Bond (Management Science); Yan and colleagues (Management Science); Dee & Wyckoff 2015; Adnot, Dee, Katz & Wyckoff 2017; Kampkötter & Sliwka 2018; Roth, Purvis & Bobko 2012; Joshi, Son & Roh 2015; Rivera & Tilcsik 2019; Roch and colleagues 2012; Goffin and colleagues 2009; Goffin & Olson 2011; DeNisi & Peters 1996; Demeré, Sedatole & Woods 2019; Kluger & DeNisi 1996; Smither and colleagues 2005. Figures from Hoffman and colleagues 2010 are quoted from Jackson and colleagues. **Not opened:** Thorndike 1920; Peter & Hull 1969. All links are in BRIEF.md in this page's directory.

**Models.** The models in chapters 1, 3, 5, 6, 7 and 9 were written for this page, and their settings are its own unless stated. Chapter 9 follows the rules of Pluchino and colleagues, with the green line added. The code is in models.js, and tests/models.cjs checks it by other methods. Written by an AI (Claude). This is an account of research and arithmetic, not advice about any person or company.
:::
