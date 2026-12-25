---
lang: en
---

::: strings
doc.title: Every Number Was True, and the Conclusion Was Still Wrong
doc.desc: Nine ways true numbers can lead to false conclusions: regression to the mean, small samples, survivorship, multiple comparisons, Simpson’s paradox, base rates, relative risk, long-tailed averages and Goodhart’s law. Each one comes with a small model. First you build the illusion yourself, then you switch it off.
back: ← Knowledge index
lang.label: Language
:::

::: prose hero
Probability & Statistics · a long essay you can play with {#hero.kicker .kicker tag=div i18n=text}
:::

# Every Number Was True, and the Conclusion Was Still Wrong {#hero.title}

::: prose hero-2
Nine ways true numbers can lead to false conclusions. You can build each one yourself, then switch it off. {#hero.sub .sub i18n=text}
:::

::: prose hero-3
The scores weren’t miscalculated, and the improvement is real. So did the talking-to work? On these numbers alone, the answer is: we don’t know. This essay asks one question: **why can every number be accurate and the conclusion drawn from them still be wrong, and how can you tell?** Each of the nine chapters below shows one way of going wrong, with a small model. You can use the model to create the illusion, then find the switch that makes it disappear. {#hero.lead .lead}

This page was written by an AI. The models are small, and their parameters were chosen to make one mechanism visible. They are not measurements of reality. The chapters on medicine and investing only cover the structure of the numbers and are not advice. The 50 students at the start come from the model in Chapter 1, and their scores are simulated. {#hero.note .note}
:::

::: strings
hero.case: A middle school called in the 50 weakest students from its midterm exam and gave them a stern talking-to. By the final exam, those 50 had improved by an average of <b>{gain}</b> points.
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
toc.c1: Punished, they improve; praised, they slip
toc.c2: The best and the worst are both small schools
toc.c3: You only see the ones who came back
toc.c4: Try twenty things and one will work
toc.c5: Every group better, the total worse
toc.c6: Positive, yet most are not sick
toc.c7: Risk doubles, from 1 in 10,000 to 2 in 10,000
toc.c8: Most people are below the average
toc.c9: Once a number is used to judge people
toc.c10: Got a conclusion? Ask six questions
:::

::: prose page
Part one {#part1.kicker .kicker tag=div i18n=text}
:::

## Numbers that were picked {#part1.title}

::: prose page-2
The illusions in the first four chapters share one source: the numbers you see were selected for their size. The person doing the selecting may not have meant any harm, and often doesn’t realise it is happening. {#part1.p i18n=text}
:::

::: prose c1
### Punished, they improve; praised, they slip {#c1.title}

Those picked out for extreme results on one test drift back toward the average on the next. This happens even when nothing is done. {#c1.law .law i18n=text}

Every test score has two parts: real ability, plus luck on the day, such as whether the questions happened to suit you and whether you slept well. The students who score lowest are mostly those with low ability who also had bad luck. Next time the ability is still there, but the bad luck does not necessarily come back with it. {#c1.p1}

The psychologist Daniel Kahneman tells this story. A flight instructor in the Israeli Air Force told him that cadets who were praised after a beautifully flown manoeuvre usually did worse the next time, while those who were shouted at after a botched one usually did better. His conclusion: shouting works better than praise. What the instructor saw was real. The conclusion was wrong. {#c1.p2}
:::

::: prose c1-2
#### 500 students, two tests {#c1.h}

Each line is one student: the left end is the first score, the right end the second. Nothing was done to anyone in between. The blue lines are the lowest group on the first test, the gold lines the highest, and the thick dots mark each group’s average. First press “Retest”, then drag “Share of luck” down to 0 and see what happens. {#c1.how .how i18n=text}
:::

::: strings
c1.cv: Line chart of 500 students’ scores on two tests, with the lowest and highest groups coloured separately
c1.ctl.luck: Share of luck
c1.ctl.q: Pick the lowest and highest
c1.ctl.retest: Retest
c1.ctl.control: Scold only half, keep the other half as a control
c1.r.b1: Lowest group, first test
c1.r.b2: Lowest group, second test
c1.r.bd: Change in lowest group
c1.r.td: Change in highest group
c1.r.sd: Scolded half: change
c1.r.ud: Unscolded half: change
:::

::: prose c1-3
This is called **regression to the mean**. It is not a force pulling people back. It comes from how people are picked: if you select people by their first score, you also select the luck in that score. The more luck there is, the stronger the regression: with luck making up half of the score and the bottom 10% selected, the expected average gain is 8.8 points. Set luck to 0 and the regression disappears. The more extreme the selection, the bigger the regression. {#c1.a1}

The same pattern shows up everywhere. A rookie with a brilliant first season often has a “slump” in the second. People who go to the doctor when they feel worst usually feel somewhat better afterwards, whatever treatment they had. A junction that had a run of accidents got cameras installed, and the accidents fell the following year. In each case something extreme was selected first, and then compared with the next result. Most of the famous Dunning–Kruger chart can be drawn this way too; see <a href="../../../psychology/cognition/why-we-believe-wrong-things/#ch8">Confirmation Bias and the Dunning–Kruger Effect, chapter 8</a>. {#c1.a2}

How can you tell? Tick “Scold only half”: among the people picked out, half are left alone as a **control group**. If both halves improve by about the same amount, the improvement was not caused by the scolding. Step 5 of the site’s <a href="../../statistics/regression-correlation/#step5">Regression &amp; Correlation</a> page makes the same point with parents’ and children’s heights. {#c1.a3}

This model assumes each person’s ability stays the same between the two tests, and that luck is independent from one test to the next. Real students learn, and they also get tired. The control group helps here: these changes appear in both halves together and cancel out in the comparison. {#c1.limit .limit}
:::

::: strings
c1.out.luck: {v}%
c1.out.q: {k} each
c1.ax.t1: First test
c1.ax.t2: Second test
c1.say.zero: Luck share 0: scores are pure ability, both tests are identical, and there is no regression at all.
c1.say.main: The lowest {k} gained <em>{b}</em> points on average, and the highest {k} lost <em>{t}</em> points on average. Nobody in the model was scolded, and nobody was praised. With the current settings, the expected change is {e} points.
c1.say.control: The scolded half gained <em>{s}</em> points and the unscolded half <em>{u}</em> points. Nothing was done to either half in the model, so the gap between them is just luck (with only {h} people per half, a gap of two or three points is common). The unscolded half improved too, so the gain cannot be credited to the scolding.
:::

::: prose c2
### The best and the worst are both small schools {#c2.title}

The smaller the sample, the more its average swings around. So the top and bottom of any league table are full of small samples. {#c2.law .law i18n=text}

In the late 1990s the United States saw a movement to break large schools into smaller ones, and organisations including the Gates Foundation put large sums into it. One reason often cited was that small schools were especially common among the best-performing schools. {#c2.p1}

The statistician Howard Wainer and colleagues examined fifth-grade test scores from 1,662 schools in Pennsylvania. Of the top 50 schools, 6 belonged to the smallest 3%, four times what chance would predict. They also looked at the bottom 50: 9 of them were among the state’s 50 smallest schools. Small schools were over-represented at both ends. Naming the “bottom tenth” of a team of ten goes wrong for the same reason; see <a href="../../../society/work/why-performance-ratings-go-wrong/#ch6">Why Performance Reviews Go Wrong, chapter 6</a>. {#c2.p2}
:::

::: prose c2-2
#### 400 schools, no real difference between them {#c2.h}

Each dot is a school. The horizontal axis is enrolment, and the vertical axis is the school’s average score. Every student’s score comes from the same distribution, so no school is better or worse than another. Gold dots are the top 10, blue dots the bottom 10. The grey funnel shows the range where average scores would fall from luck alone. Press “Next year”, then raise “Real differences between schools”. {#c2.how .how i18n=text}
:::

::: strings
c2.cv: Scatter plot of enrolment against average score for 400 schools, with the range that luck alone would produce
c2.ctl.spread: Real differences between schools
c2.ctl.next: Next year
c2.ctl.reset: Back to year one
c2.r.top: Enrolment of the top 10 (median)
c2.r.bot: Enrolment of the bottom 10 (median)
c2.r.all: Enrolment of all schools (median)
c2.r.prev: Last year’s top 10: their average rank this year
:::

::: prose c2-3
The default state is year one, with no differences between schools. The median enrolment of the top 10 is 15.5 students, the bottom 10 is 18.5, and all 400 schools is 92. After one “Next year”, last year’s top 10 average 205th place, about the same as 10 schools picked at random. {#c2.a1}

The shape of the funnel comes from a relationship known for over two centuries: the random variation in an average is inversely proportional to the square root of the sample size. With 100 times more people, the variation is only 10 times smaller. A school with 16 students has ten times the random variation in its average score of a school with 1,600 students. Wainer called this “the most dangerous equation”, because people who don’t know it treat that variation as real performance. {#c2.a2}

How can you tell? Look at the funnel: if a school’s score sits inside the grey range, it cannot be told apart from any other school. Then look at the next year: schools with real ability stay near the top, while those that made the list by luck fall back toward the middle. Step 2 of the site’s <a href="../../basics/probability-frequency/#step2">Probability &amp; Frequency</a> page explains why more trials give steadier results. For what it tells you when twenty people look and nobody buys, see [[will-anyone-want-it#ch3|Minimum Viable Products and A/B Tests, chapter 3]]. {#c2.a3}

The schools in the model differ only in size. Real small schools may also differ in intake, location and funding. In the same data Wainer used, eleventh-grade results really did show higher averages for large schools. The funnel answers one question only: can luck explain this difference? {#c2.limit .limit}
:::

::: strings
c2.out.spread: {v} pts
c2.r.prev0: —
c2.ax.x: School enrolment (log scale) →
c2.ax.y: ↑ Average school score
c2.say.year0: Year {y}. Of the top 10, {tq} are among the smallest quarter of schools ({q1} students or fewer); of the bottom 10, {bq} are.
c2.say.later: Year {y}. Last year’s top 10 now rank <em>{r}</em> on average, out of 400 schools (the exact middle is 200).
c2.say.flat: There is no real difference between schools, so making the top 10 was all luck, and next year they drop back to the middle. This is the regression to the mean from Chapter 1.
c2.say.small: There is a small real difference between schools, but it is much smaller than the luck in small schools’ results, so most of the top 10 are still small schools that were lucky.
c2.say.real: The real difference between schools is large enough: the genuinely good schools stay near the top, and last year’s top 10 still rank high this year.
:::

::: prose c3
### You only see the ones who came back {#c3.title}

Once the losers disappear from the data, the average of those left looks good, even if no one has any real skill. {#c3.law .law i18n=text}

A fund brochure says: the average annual return of our funds over the past ten years is such-and-such. That figure can be entirely accurate. What it doesn’t say is how many funds were closed during those ten years. Funds that performed poorly are often liquidated or merged into others, and vanish from the statistics. {#c3.p1}

During the Second World War, the statistician Abraham Wald studied where to add armour to military aircraft. The version that gets retold most often: on returning planes, the places with many bullet holes don’t need armour, and the places with few holes do, because planes hit there never made it back. Many details of this story were added later, but the logic holds: you are checking only the planes that came back. {#c3.p2}
:::

::: prose c3-2
#### 1,000 funds with no skill at all {#c3.h}

Each line is one fund’s net asset value. Each fund’s yearly return is drawn from the same distribution, with a long-run average of 4% a year, and no fund has any skill. Funds whose value falls below the threshold at year-end are closed and disappear from the brochure. Once ten years have run, press “Five more years”. Then drag the threshold down to 0. {#c3.how .how i18n=text}
:::

::: strings
c3.cv: Net asset value curves of 1,000 funds over fifteen years, with funds below the threshold closed
c3.leg.surv: Average of surviving funds (what the brochure shows)
c3.leg.all: True average of all funds (4% a year)
c3.leg.dead: Closed funds
c3.ctl.bar: Close a fund once its value falls below this share of its start
c3.ctl.rerun: Run again
c3.ctl.more: Five more years
c3.ctl.dead: Show closed funds
c3.r.alive: Funds still open
c3.r.surv: Brochure average annual return (survivors only)
c3.r.all: Actual yearly average for all funds (including closed ones)
c3.r.after: Average annual return of surviving funds afterwards
:::

::: prose c3-3
In the first run you see when you open the page, the threshold is set at 80% of the starting value, and after ten years 726 funds remain. Their average annual return is 5.8%, while the actual yearly average across all funds is 4.0%, the figure set in the model. Press “Five more years”: these survivors average 4.5% over the next five years, back near 4%. As in Chapter 1, part of the good record of the selected group was luck, and luck does not stick around. {#c3.a1}

This is called **survivorship bias**. Drag the threshold to 0, and no fund is closed, so the brochure figure equals the true average. The higher the threshold, the more failures get deleted and the better the brochure looks. {#c3.a2}

How can you tell? Ask: how many started? Stories of successful start-ups, the secrets of long-lived people and “our most successful alumni” are all told by survivors, and so is a list of only the famous dynasties (see <a href="../../../history/states/why-dynasties-cycle/#ch1">Why Did Chinese Dynasties Rise and Fall?, chapter 1</a>). You need to see the ones that did not come back to know what the ones that did actually show. Ancient cemeteries set the same trap; see <a href="../../../history/economy/why-farming-began/#ch7">The Neolithic Revolution, chapter 7</a>. Lists of what viral hits have in common fall into it too; see [[why-some-things-go-viral#ch11|Why Do Some Things Go Viral?, chapter 11]]. Having the Earth as the only example is the same trap; see [[where-is-everybody#ch8|The Fermi Paradox Explained, chapter 8]]. {#c3.a3}

The funds in the model have no skill at all, whereas real fund managers vary in ability. Survivorship bias does not deny that difference; it makes you see the difference as bigger than it is. This chapter is about where numbers come from, not investment advice. {#c3.limit .limit}
:::

::: strings
c3.out.bar: {v}%
c3.out.never: Never close
c3.r.na: —
c3.ax.x: Years →
c3.ax.y: ↑ Net asset value (start = 1)
c3.ax.bar: Closure line
c3.say.run: Year {y}. Funds still open: {a}.
c3.say.ten: Year 10. Funds still open: {a}. The brochure’s average annual return is <em>{s}</em>; the actual average over every fund-year, closed funds included, is <em>{all}</em>. The whole gap comes from the funds that were closed.
c3.say.none: The threshold is 0, so no fund has been closed. The brochure figure is the true average of all funds, {s}.
c3.say.after: Five more years have passed and no fund has been closed. The funds that survived earlier have averaged <em>{x}</em> a year over these five years, back near 4%. They are not better than the others; they were just lucky before.
:::

::: prose c4
### Try twenty things and one will work {#c4.title}

Run enough tests and a “significant” result that is pure coincidence will turn up sooner or later. Reporting only that one is cherry-picking luck. {#c4.law .law i18n=text}

xkcd comic No. 882: someone claims that jelly beans cause acne. Scientists test it and find no link. What about one particular colour? They test twenty colours one by one, and the green group comes out at p < 0.05. Next day’s headline: “Green jelly beans linked to acne!” {#c4.p1}

p < 0.05 means: if the thing had no effect at all, the chance of getting a result this extreme by coincidence is under 5%. For one test, 5% seems small. For twenty independent tests, the chance that at least one comes out “significant” is 1 − 0.95²⁰, about 64%. Measuring many lines on a temple until a “golden ratio” turns up works the same way; see <a href="../../../math/arithmetic/is-the-golden-ratio-real/#ch8">Golden Ratio and Fibonacci Sequence in Nature, chapter 8</a>. Searching a million places in the DNA for links with a trait has to deal with this first; see <a href="../../../biology/cells/how-genes-become-traits/#ch6">How Genes Become Traits, chapter 6</a>. {#c4.p2}
:::

::: prose c4-2
#### Twenty studies, all testing things that do nothing {#c4.h}

Each dot is one study. The higher it sits, the more “significant” it is. The dashed line is the p = 0.05 threshold. Everything being tested does nothing. Press “Run another round” to see where the dots that cross the dashed line appear. Press “Run 200 rounds” to count how many rounds had at least one. Then press “Redo the significant ones”. {#c4.how .how i18n=text}
:::

::: strings
c4.cv: p-value for each study, and the significance threshold
c4.ctl.k: How many things tested at once
c4.ctl.round: Run another round
c4.ctl.many: Run 200 rounds
c4.ctl.rep: Redo the significant ones
c4.ctl.bonf: Tighten the threshold (0.05 ÷ number of tests)
c4.r.sig: Significant results this round
c4.r.share: Share of rounds with at least one significant result
c4.r.theory: Theoretical value
:::

::: prose c4-3
This is the **multiple comparisons** problem. Each test on its own is fine. The trouble comes from picking out the significant one from many and reporting it. For one thing tested, the chance of at least one false positive is 5%. For twenty, it is 64%. For sixty, it is over 95%. (One-in-a-million coincidences happen every day for the same reason; see <a href="../../basics/why-probability-fools-us/#ch8">Monty Hall Problem and Birthday Paradox, chapter 8</a>.) Brain imaging has its own case: the scan of a dead salmon lit up in 16 places; see <a href="../../../psychology/cognition/how-the-brain-divides-its-work/#ch8">Parts of the Brain and What They Do, chapter 8</a>. {#c4.a1}

How can you tell? Ask: how many things were tested? What were the results that weren’t reported? The most reliable check is to test again on new data. Press “Redo the significant ones”: most of them stop being significant, because they were doing nothing to begin with. You can also tighten the threshold by the number of tests: tick the box and watch the dashed line rise. Step 2 of the site’s <a href="../../inference/hypothesis-testing/#step2">Hypothesis Testing &amp; p-Values</a> page covers thresholds and the risk of convicting the innocent. {#c4.a2}

The model assumes everything tested is ineffective, and that the tests are independent of each other. In real research some things do work, and the problem is that from a single report you cannot tell which is which. Tightening the threshold has a cost too: things that really do work become harder to detect. How should you read nine outcomes of which one just crosses the line? For a real case, see [[does-praise-help-children#ch2|Does Praise Help Children?, chapter 2]]. {#c4.limit .limit}
:::

::: strings
c4.out.k: {v}
c4.r.shareN: (rounds run: {n})
c4.ax.y: ↑ Higher = more significant (p-value)
c4.ax.x: Study number →
c4.ax.thr: Threshold
c4.say.none: No study crossed the threshold this round. Try a few more rounds.
c4.say.some: Significant this round: <em>{n}</em>. What they test does nothing, just like the rest; this time luck went their way.
c4.say.rep: Rerun on new data: <em>{m}</em> out of {n} still significant. Coincidences do not repeat on new data.
c4.say.many: Rounds run so far: {n}. In <em>{s}</em> of them at least one study was significant; the theoretical value is {t}.
:::

::: prose page-3
Part two {#part2.kicker .kicker tag=div i18n=text}
:::

## Compared with what? {#part2.title}

::: prose page-4
In the next four chapters the numbers were not picked. The error lies in the comparison: the two groups were different to begin with, the denominator was left unstated, or the wrong kind of “average” was used. {#part2.p i18n=text}
:::

::: prose c5
### Every group better, the total worse {#c5.title}

When data are combined, if the groups have different makeups, the overall conclusion can be the reverse of the conclusion within each group. {#c5.law .law i18n=text}

A 1986 UK study compared several kidney stone procedures. Here we take two: A is open surgery, and B is a minimally invasive percutaneous procedure. Combined, B had the higher success rate: 83% against 78%. Split by stone size: for small stones, A was 93% and B 87%; for large stones, A was 73% and B 69%. Within both groups, A was better. {#c5.p1}

The numbers are not wrong. The answer is in the headcounts: large stones are harder to treat, and more of them were assigned to A. Of A’s 350 patients, 263 had large stones; of B’s 350, only 80 did. {#c5.p2}
:::

::: prose c5-2
#### Two procedures, each taking on different shares of hard cases {#c5.h}

The width of each bar is the number of patients in that group; the filled height is the success rate. The white horizontal line is the combined success rate for each procedure. Within-group success rates are fixed at the 1986 figures; you only change how many large-stone patients each procedure took. Watch when the combined line flips. {#c5.how .how i18n=text}
:::

::: strings
c5.cv: Success rates of two procedures by stone size, with bar widths showing number of patients
c5.ctl.a: Share of A’s patients with large stones
c5.ctl.b: Share of B’s patients with large stones
c5.ctl.rand: Random assignment (same mix in both)
c5.ctl.real: Back to the 1986 assignment
c5.t.head: Success rate
c5.t.small: Small stones
c5.t.large: Large stones
c5.t.all: Combined
c5.t.A: A: open surgery
c5.t.B: B: minimally invasive
:::

::: prose c5-3
This is **Simpson’s paradox**. Stone size affects both which procedure was chosen and whether the procedure succeeded. A factor like this, hidden behind the scenes and pushing both sides at once, is called a **confounder**. It is also the most common reason why correlation is not causation: ice-cream sales and drownings rise together because of hot weather. See step 3 of <a href="../../statistics/regression-correlation/#step3">Regression &amp; Correlation</a>. {#c5.a1}

In the model, when B’s large-stone share stays at the 1986 figure of 23%, a large-stone share for A above 52% is enough to flip the combined result to B being better. Press “Random assignment”: both groups have 49% large stones, A’s combined rate is 83% and B’s is 78%, in line with the within-group results. {#c5.a2}

How can you tell? Ask how people were allocated to each group. If the grouping depends on a factor that affects the outcome, compare within the groups. The cleanest way is to allocate by lottery, which is why clinical trials use randomisation. {#c5.a3}

Comparing within groups is not a cure-all: which factor to split by depends on understanding causation, which the data cannot tell you. For example, splitting by something that only appears after treatment can also produce false conclusions. The model changes only the headcounts; the within-group success rates come from the 1986 patients, and a different set of patients might not match. This is not medical advice. {#c5.limit .limit}
:::

::: strings
c5.out.share: {v}%
c5.t.cell: {p}%<small>{n} patients</small>
c5.ax.small: Small
c5.ax.large: Large
c5.ax.A: A: open surgery
c5.ax.B: B: minimally invasive
c5.say.flip: Combined, <em>B looks better</em>, but within each group A is better. A took on more large-stone patients, which pulled its combined rate down. Once A’s large-stone share falls below <em>{x}</em>, the combined result flips back.
c5.say.ok: Combined, <em>A looks better</em>, consistent with the within-group results.
c5.say.rand: The two groups have the same share of large stones, so the combined figure compares two groups with the same mix. It agrees with the within-group results: A is better.
:::

::: prose c6
### Positive, yet most are not sick {#c6.title}

What a test result means depends on how common the condition was before the test. {#c6.law .law i18n=text}

Suppose a disease affects 1% of a population. A test detects 90% of those who have it, and wrongly flags 5% of the healthy as positive. You test positive. How likely is it that you have the disease? {#c6.p1}

Many people’s first instinct is 90%. Picture 10,000 people and count: among 100 sick people, 90 test positive; among 9,900 healthy people, 495 are wrongly flagged. That makes 585 positives in total, of whom only 90 are truly sick: about 15%. Looking for “signs” in children’s drawings fails in the same place; see <a href="../../../childhood/learning/why-children-draw-that-way/#ch8">Why Do Children Draw That Way?, chapter 8</a>. {#c6.p2}
:::

::: prose c6-2
#### 10,000 people, one test {#c6.h}

Each small square is a person. Gold is a true positive, red a false positive, dark gold a sick person the test missed, and dark squares are correct negatives. Drag “Prevalence” to see the same test used on different populations. Watch what share of the positives are truly sick. {#c6.how .how i18n=text}
:::

::: strings
c6.cv: Grid of test results for 10,000 people
c6.leg.tp: True positive
c6.leg.fp: False positive
c6.leg.fn: Missed cases
c6.leg.tn: Correct negatives
c6.ctl.prev: Prevalence before testing
c6.ctl.fpr: Share of healthy people wrongly flagged as positive
c6.ctl.all: Population screening (1%)
c6.ctl.clinic: People with symptoms who come in (30%)
c6.r.tp: True positives
c6.r.fp: False positives
c6.r.ppv: Share of positives who are truly sick
c6.r.sens: Share of sick people who test positive
:::

::: prose c6-3
This is **base rate neglect**. “90% of sick people test positive” and “90% of positives are sick” are two completely different statements. The first describes the test itself. The second also depends on how many sick people there are in the group to begin with. The same test, used on people who come in with symptoms, 30% of whom have the disease, gives about 89% of positives who are truly sick; used for population screening, only about 15%. {#c6.a1}

How can you tell? When you hear “very accurate”, ask two things: how common is the condition before testing, and what is the false positive rate? The rarer the thing, the more likely false positives are to outnumber true ones. This is not just a medical issue: airport security alarms, fraud-detection flags and facial-recognition matches all share this structure. {#c6.a2}

The site’s <a href="../../inference/bayes-diagnostics/#step1">Bayes Diagnostics</a> page breaks this down further with a thousand dots standing for a thousand people, and the <a href="../../inference/bayes-updating/#step1">Bayes</a> page shows how a second test changes the judgement. {#c6.a3}

This only covers the structure of the numbers. It is not medical advice. Real diagnosis does not rely on a single test. Doctors combine symptoms, repeat tests and other checks, and each step changes how common the condition was before the test. {#c6.limit .limit}
:::

::: strings
c6.out.prev: {v}%
c6.out.fpr: {v}%
c6.say: {pos} people test positive in total, and {tp} of them are truly sick: <em>{ppv}</em>. The share of sick people who test positive stays at 90% throughout; only the number of people who were sick before the test changes.
:::

::: prose c7
### Risk doubles, from 1 in 10,000 to 2 in 10,000 {#c7.title}

“Risk up 100%” is only a ratio. If you don’t know the starting level, it says almost nothing. {#c7.law .law i18n=text}

In October 1995, the UK Committee on Safety of Medicines issued a warning: third-generation combined oral contraceptives carried about twice the risk of venous blood clots of the older pills. The news spread widely. A later study estimated that in the five months after the warning, the conception rate in Britain rose by more than 7% and the abortion rate by more than 9%. {#c7.p1}

“Twice” may well be correct. But twice what? The reference figures given in the British National Formulary were, per 100,000 young women a year: about 5 cases among those not on the pill, about 15 on the older pills, and about 25 on the third-generation pills. Per 10,000 women, that is a rise from 1.5 to 2.5 cases a year: about one extra case. Studies disagree on the exact ratio, but they all put the difference at one or two extra cases per 10,000 women a year. {#c7.p2}
:::

::: prose c7-2
#### Two groups of 10,000 people each {#c7.h}

The left group of 10,000 people was not exposed to a risk factor; the right group of 10,000 was. The highlighted dots are the people who fell ill. Drag “Baseline risk” and “Relative risk” and count how many extra dots appear on the right. Then press the two buttons to compare. {#c7.how .how i18n=text}
:::

::: strings
c7.cv: Distribution of cases in two groups of 10,000 people each
c7.ctl.base: Baseline risk (per 10,000 people)
c7.ctl.rr: Relative risk (times the unexposed rate)
c7.ctl.rare: Doubling a rare event
c7.ctl.common: Doubling a common event
c7.r.u: Among 10,000 unexposed people
c7.r.e: Among 10,000 exposed people
c7.r.d: Extra (or fewer) per 10,000 people
c7.r.rel: Relative change
c7.r.nn: Average number exposed for one extra case
:::

::: prose c7-3
This is the difference between **relative risk** and **absolute risk**. Both are “doubling”. Starting at 1 in 10,000, doubling adds one extra case per 10,000 people, so on average one person in 10,000 exposed gets sick. Starting at 1,000 in 10,000, doubling adds 1,000 extra cases per 10,000 people: one extra case for every ten people. {#c7.a1}

Good news works the same way. “The new drug cuts the risk of death by 50%” could mean a drop from 2% to 1%, or from 2 in 10,000 to 1 in 10,000. In the first case, one death is avoided for every 100 people treated; in the second, you need 10,000 people treated for each death avoided. {#c7.a2}

How can you tell? When you hear a percentage rise or fall, ask: from how much to how much? How many people does it take for one extra (or one fewer) case? {#c7.a3}

A small absolute risk does not mean you can ignore it: 1 extra case in 10,000 becomes several hundred cases across several million people. The contraceptive example also shows that changing a decision because of a relative risk can have other consequences: that warning was followed by more unplanned pregnancies. You need both numbers to compare. This is not medical advice. {#c7.limit .limit}
:::

::: strings
c7.out.base: {v} in 10,000
c7.out.rr: {v}×
c7.r.nnInf: No extra cases
c7.ax.u: Not exposed
c7.ax.e: Exposed
c7.say.up: Relative risk says “up {rel}”; absolute risk says the count per 10,000 people goes up by <em>{d}</em>. Both are true, but they sound completely different.
c7.say.down: Relative risk says “down {rel}”; absolute risk says the count per 10,000 people goes down by <em>{d}</em>.
c7.say.same: Relative risk is 1, so the two groups are the same.
:::

::: prose c8
### Most people are below the average {#c8.title}

When a distribution has a long tail, extreme values pull the mean away, so most people fall below it. {#c8.law .law i18n=text}

Fifty ordinary office workers sit in a bar. A very rich man walks in, and the bar’s “average wealth” jumps many times over. Not one person has become any richer. {#c8.p1}

Incomes, house prices, city populations and book sales often have this shape: most sit bunched on the left, with a few stretching out a long tail to the right. Project overruns look like this too: the middle one is on budget while the average is far over; see <a href="../../../society/work/why-projects-run-late/#ch6">Why Projects Run Late, chapter 6</a>. {#c8.p2}
:::

::: prose c8-2
#### Monthly incomes of 1,000 people in an imaginary town {#c8.h}

The bars show the income distribution. The blue line marks the median (the income of the person right in the middle), and the gold line marks the mean. Drag “Income spread” to see how the two lines separate, then press “A very rich man moves in”. {#c8.how .how i18n=text}
:::

::: strings
c8.cv: Histogram of 1,000 people’s monthly incomes, with median and mean marked
c8.leg.med: Median
c8.leg.mean: Mean
c8.ctl.s: Income spread
c8.ctl.rich: A very rich man moves in (5,000,000 a month)
c8.r.med: Median
c8.r.mean: Mean
c8.r.ratio: Mean as a multiple of the median
c8.r.below: People earning below the mean
:::

::: prose c8-3
The income spread σ is the standard deviation of log income: the larger σ, the longer the right tail. By the formula, with σ = 1 the mean is 1.65 times the median, and 69% of people earn less than the mean. In the model, the 1,000 people are drawn at random: the mean is about 7,800, the median about 4,900, a ratio of 1.61. When the rich man moves in, the mean jumps to about 12,800 while the median barely moves, and the share below the mean becomes 84%. {#c8.a1}

Both numbers are true, but they answer different questions. The mean answers “if the total were split evenly, how much would each person get?”, which suits totals. The median answers “what is a typical person like?”. “Average income went up” may mean most people’s incomes rose, or only the incomes at the very top did. Step 1 of the site’s <a href="../../statistics/mean-median-mode/#step1">Mean, Median, Mode</a> page makes the same point using a boss’s salary. {#c8.a2}

How can you tell? When you hear “average”, ask: is it the mean or the median? Does the distribution have a long tail? {#c8.a3}

The model uses a log-normal distribution, a common approximation; the very top of real income distributions is often more extreme than this. The town and the amounts are imaginary. {#c8.limit .limit}
:::

::: strings
c8.ctl.richOff: The rich man leaves
c8.out.s: σ = {v}
c8.r.ratioV: {v}×
c8.ax.x: Monthly income →
c8.ax.more: Higher
c8.say: The mean is <em>{r}</em> times the median, and <em>{b}</em> of people earn less than the mean.
c8.say.rich: One person moves in, pushing the mean up to <em>{m}</em>, while the median barely moves. Now <em>{b}</em> of people are below the mean.
:::

::: prose page-5
Part three {#part3.kicker .kicker tag=div i18n=text}
:::

## Numbers under watch {#part3.title}

::: prose page-6
The last way of going wrong is not in the statistics but in people: once a number is used to reward and punish, it changes on its own. {#part3.p i18n=text}
:::

::: prose c9
### Once a number is used to judge people {#c9.title}

Once a measure becomes the basis for rewards and punishments, people improve the number, not necessarily the thing it was meant to represent. {#c9.law .law i18n=text}

A customer service centre wants to know who is doing well, so it looks at “tickets closed per hour”. At first the number is quite accurate: those who do well do close more tickets. Then the company pays bonuses based on it, and the people at the bottom start copying those at the top. Some learn to close tickets before customers confirm the problem is solved. The problem isn’t fixed, the customer opens a new ticket, and that counts as another one. {#c9.p1}

The economist Charles Goodhart wrote in 1975, discussing monetary policy, that any statistical regularity observed will tend to break down once it is used for control. The version by anthropologist Marilyn Strathern in 1997 is better known: when a measure becomes a target, it ceases to be a good measure. A company’s profit figure works the same way: once bonuses and the share price hang on it, it gets polished; see <a href="../../../investment/basics/how-to-read-financial-statements/#ch9">How to Read Financial Statements, chapter 9</a>. Examinations can go the same way; for the eight-legged essay, see <a href="../../../history/states/how-the-keju-selected-officials/#ch7">How the Keju Worked, chapter 7</a>. Scores for translation software have the same weakness; see [[how-machine-translation-works#ch6|How Does Google Translate Work?, chapter 6]]. {#c9.p2}
:::

::: prose c9-2
#### 200 customer service agents, rewarded and punished by tickets closed {#c9.h}

Each person’s ability is fixed. The only choice is how much effort goes into gaming the count. True quality = ability × the share of effort spent on real work; tickets closed = true quality + tickets from gaming + a little random noise. In each round, the people with the lowest counts copy the methods of those with the highest. The top chart shows two averages; the bottom chart shows the correlation between tickets closed and true quality (1 means tickets closed rank people exactly by true quality, 0 means no relation), as a thin line for each round and a thick line for the average of the last 10 rounds. The readouts also average the last 10 rounds and compare them with the first 10. Watch it run, then drag “Reward and punishment strength” to 0 and start again. {#c9.how .how i18n=text}
:::

::: strings
c9.cv: Averages of tickets closed and true quality across rounds, and the correlation between them
c9.leg.m: Tickets closed (metric)
c9.leg.q: True quality
c9.leg.r: Correlation
c9.ctl.ease: How easy it is to game the count
c9.ctl.p: Reward and punishment strength (people forced to copy each round)
c9.ctl.step: Fast-forward 20 rounds
c9.ctl.reset: Start over
c9.r.round: Round
c9.r.m: Average tickets closed (start = 100)
c9.r.q: Average true quality (start = 100)
c9.r.r: Correlation between the two
c9.r.top: Of the top 20 by tickets, how many are truly top 20
:::

::: prose c9-3
With the default settings, run for 100 rounds (comparing the average of the last 10 with the first 10): average tickets closed rose about 40%, to 1.41 times the starting level; average true quality is only 0.43 of its starting level; and the correlation between the two fell from 0.70 to 0.18, so tickets closed can barely tell who really does good work. This is **Goodhart’s law**. {#c9.a1}

Two switches turn it off. Drag reward and punishment strength to 0, and nobody is forced to copy anyone, so tickets closed remain a good measure. Lower “How easy it is to game the count”, so that gaming is slower than real work, and rewarding by tickets closed does not make quality worse. The model’s conclusion is not “don’t use metrics”. It is that whether a metric goes bad once rewards hang on it depends on what the cheapest way to make it look good is. {#c9.a2}

This is the same equation as Chapter 1, with one more term. There the score was ability + luck; here tickets closed = ability + luck + what people do for the number. In the model, the first two terms do not change because you watch them, but the third does. How can you tell? Ask: is this number used for evaluation? Who benefits if it looks good? Is anyone spot-checking the thing it was meant to represent? {#c9.a3}

The people in the model only copy and are never found out. Real organisations audit, change the rules, and catch people who game the numbers. But the audit is itself a measure. {#c9.limit .limit}
:::

::: strings
c9.ctl.pause: Pause
c9.ctl.play: Play
c9.out.ease: {v}
c9.out.p: {v}%
c9.r.topV: {v} of 20
c9.ax.x: Round →
c9.ax.top: ↑ Average
c9.ax.bot: ↑ Correlation
c9.say.none: No one is rewarded or punished by tickets closed, so there is no reason to game the count. Tickets closed remains an honest measure.
c9.say.honest: Gaming is less profitable than doing real work, and rewarding by tickets closed actually selects people who do real work. The metric and quality stay together.
c9.say.early: Round {r}. No clear change yet; let it run a little longer.
c9.say.drift: Tickets closed are at <em>{m}</em> their starting level, true quality at <em>{q}</em>. Nobody has become less capable; they have just learnt to make the number look good.
:::

::: prose c10
### Got a conclusion? Ask six questions {#c10.title}

First ask how the number reached you, then ask what it shows. {#c10.law .law i18n=text}

{.qs}
1. **How were these people picked?** Extremes picked by score regress (<a href="#c1">Chapter 1</a>), small samples crowd the top and bottom of league tables (<a href="#c2">Chapter 2</a>), survivors are all that is left (<a href="#c3">Chapter 3</a>), and one significant result was picked out of many tests (<a href="#c4">Chapter 4</a>). These four share one switch: **look again on new data**. The “Retest”, “Next year”, “Five more years” and “Redo the significant ones” controls in the four models all do exactly this. You can also trace where a number came from, as with “23 minutes to refocus after an interruption”; see <a href="../../../psychology/cognition/what-switching-tasks-costs/#ch5">Is Multitasking a Myth?, chapter 5</a>. {#c10.q1}
2. **Is there a group that was not treated?** Without a control, “they got better afterwards” cannot tell you whose doing it (<a href="#c1">Chapter 1</a>). {#c10.q2}
3. **Who went into which group, and does the comparison still hold after the split?** When the groups differ in makeup, the combined comparison can be the reverse of each group’s comparison (<a href="#c5">Chapter 5</a>). {#c10.q3}
4. **What is the denominator?** How common was the condition before testing (<a href="#c6">Chapter 6</a>), and how big was the number before it doubled (<a href="#c7">Chapter 7</a>)? {#c10.q4}
5. **Which “average” is meant?** In a long-tailed distribution, the mean can be far from the typical person (<a href="#c8">Chapter 8</a>). {#c10.q5}
6. **Is this number being watched and used to judge?** A number used to reward and punish changes on its own (<a href="#c9">Chapter 9</a>). {#c10.q6}
:::

::: prose c10-2
To look more closely at any of these ideas, try these pages: {#c10.more i18n=text}
:::

::: strings
c10.l1: Regression & Correlation · step 5: why children’s heights regress toward the mean
c10.l2: Hypothesis Testing & p-Values · step 1: what p-values look like when the same experiment is run many times
c10.l3: Bayes Diagnostics: the denominator behind a positive result
c10.l4: Central Limit Theorem: why the wobble of an average shrinks with the square root of the sample size
c10.end: None of these six questions needs a formula. They need a habit: when you see a number, don’t rush to ask how big it is; first ask how it reached you. Go back to the 50 students at the start: they were picked by their scores (question one), and there was no control group (question two). So that {gain}-point improvement cannot tell you whether the talking-to worked. An argument without numbers can be taken apart in the same way; see <a href="../../../philosophy/reasoning/how-arguments-work/#ch11">Logical Fallacies and Valid vs Sound Arguments, chapter 11</a>.
:::

::: prose footer
Models in the essay: two tests of ability plus luck (regression to the mean); average scores of schools of different sizes (De Moivre’s square-root relationship); random-return funds with a closure threshold (survivorship bias); independent zero-effect tests (multiple comparisons); a weighted average of two groups (Simpson’s paradox); expected counts for 10,000 people (base rates, relative and absolute risk); log-normal incomes (mean and median); an evolutionary model of copying a metric (Goodhart’s law). The random parts use fixed seeds, so you see the same thing every time you open the page. All of them are simplifications for teaching. {#foot.models i18n=text}

Sources for the real numbers: Kahneman and the flight instructor, see Tversky & Kahneman (1974), Science 185:1124, and Kahneman (2011), Thinking, Fast and Slow, chapter 17; school data, see Wainer (2007), “The Most Dangerous Equation”, American Scientist 95(3); Wald’s story and how far it can be trusted, see AMS Feature Column, “The Legend of Abraham Wald” (2016); jelly beans, see xkcd 882; kidney stone data, see Charig et al. (1986), BMJ 292:879; the consequences of the 1995 contraceptive warning, see Del Bono, Francesconi & Best (2011), University of Essex Discussion Paper 696; absolute clot risks, see Drife (2001), BMJ 323:119; Goodhart (1975) and Strathern (1997), European Review 5(3). {#foot.sources i18n=text}
:::

::: strings
foot.site: Probability & Statistics · knowledge.integ.life
how: How to play
unit.pt: {v} pts
unit.pct: {v}%
unit.people: {v} students
:::
