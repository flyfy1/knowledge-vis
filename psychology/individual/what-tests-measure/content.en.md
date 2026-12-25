---
lang: en
title: What Do IQ, Big Five and MBTI Tests Actually Measure? · A long read you can play with
desc: What an IQ of 100 means, how far a score moves on a retest, how accurate the MBTI is next to the Big Five, what tests predict, and how to read a report.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pts: {v} points
u.rank: percentile {v}
u.range: percentile {a} to {b}
u.times: {v} times in 100
u.to: {a}–{b}
:::

# What Do IQ, Big Five and MBTI Tests Actually Measure? {#hero}

::: strings
kicker: Psychology · Individual differences · A long read you can play with
:::

How can one number<br>stand for a person? {.sub}

The short answer first. **An IQ score is a rank: where you stand among people your age. A good IQ test measures that quite steadily, and its link with school results is strong by the standards of psychological testing. But it carries error, and it says little about any one person. The Big Five describe personality as five continuous scales, with a fair amount of evidence behind them. Most of what the MBTI picks up is on those same scales; its trouble is that it cuts each scale in the middle and calls the halves types.** Chapters 1 and 2 cover where a score comes from and how much error it holds. Chapters 3 and 4 ask what “accurate” means and whether there is one general kind of clever. Chapters 5 to 7 look at how scores change and what they predict. Chapters 8 and 9 are about personality tests, Chapter 10 about how tests have been misused, and Chapter 11 about the frontier. Chapter 12 shows how to read a report. {.lead}

This essay was written by an AI and needs no statistics. The people and questions in the models are all invented. No item from any real test appears here, and nothing on this page will score you or your child or put a label on either of you. Sources are listed at the end. For some I read only the abstract, and I say so where I use them. {.note}

## What does an IQ score of 100 mean? {#ch1}

::: strings
toc: What an IQ of 100 means
:::

IQ is not an amount of anything in your head. It is a rank, rewritten on a scale with an average of 100 and a standard deviation of 15. {.law}

A growth chart says a child is at the 84th percentile for height. You understand at once: about 84 of every 100 children that age are shorter. An IQ of 115 says the same kind of thing in different units.

It did not start out that way. In 1905 two Frenchmen, Alfred Binet and Théodore Simon, put together a set of tasks to find schoolchildren who needed extra help. The later “intelligence quotient” was a division: mental age over actual age, times 100. An eight-year-old who did as well as the average ten-year-old scored 125. That is where the “quotient” comes from. It breaks down for adults. What would it mean for a forty-year-old to perform “like a fifty-year-old”?

Today's tests do not divide. They rank. First a large, representative group takes the test and its results are recorded. These are the **norms**. Your number of right answers is then placed in that group and converted to the matching score.

::: diagram dg-ladder keys=dg.ladder
cap: Figure 1. Ranks and standard scores (to scale). The area under the curve is people; the figures show how many score below each mark.
aria: A bell curve from 55 to 145 points. About 2.3% of people are below 70, 16% below 85, 50% below 100, 84% below 115 and 97.7% below 130.
below: people below this score
mid: about 68% are between 85 and 115
:::

So “about {=ch1.two}% of people score between 85 and 115, and only about {=ch1.p130}% above 130” is not a discovery about human beings. It follows from the conversion rule. People often say that intelligence is naturally bell-shaped, but this bell is drawn on. The model below lets you watch it being drawn.

::: lab ch1-model
model.title: Build the ruler yourself: from right answers to a standard score
model.how: An invented test of 60 questions and an invented crowd. The top chart is how many they got right; the bottom chart is the converted score. Drag “difficulty” first: see how lopsided the top becomes, and whether the bottom changes. Then switch “compared with” and watch the same person's score move.
model.note: The questions, the crowd and the difficulty are my own settings and match no real test.
ctl.hard: Difficulty
ctl.raw: This person's right answers
ctl.group: Compared with
g.now: people their age today
g.old: a group tested 30 years ago
g.strong: a selective class
d.easy: very easy
d.easyish: fairly easy
d.mid: medium
d.hardish: fairly hard
d.hard: very hard
cv.aria: Two bar charts, the number of right answers above and the standard scores below, with one person's place marked in gold in both
cv.raw: right answers (how many people)
cv.scale: standard score (how many people)
read.rank: People below them
read.score: Standard score
read.mean: Group's average right
read.top: Score for a perfect paper
say.now: {raw} right answers sit at the {rank}% mark among people their age today, which converts to <em>{score}</em>. The top chart {shape}; the bottom one is still roughly a bell, because the conversion looks only at rank.
say.old: Still {raw} right answers, not one more. Against people tested 30 years ago that is <em>{score}</em>; against people today it is {base}.
say.strong: Still {raw} right answers. In a class whose average is one standard deviation higher, that becomes <em>{score}</em>; against people their age today it is {base}.
shape.left: is bunched on the right with a tail to the left
shape.right: is bunched on the left with a tail to the right
shape.sym: is roughly symmetrical
:::

Make the test very easy and everyone in the top chart piles up on the right, while the bottom chart keeps its bell shape, only with wide, coarse steps on the right. Now look at “score for a perfect paper”. When the questions are too easy, getting them all right is worth only about {=ch1.easyTop}. The people with full marks still differ from one another, but this test can no longer tell. That is a ceiling effect.

Next, “compared with”. Thirty right answers score 100 against people today, {=ch1.strong} in a selective class, and {=ch1.old} against a group from 30 years ago. **The person has not changed. The ruler has.** Chapter 5 comes back to that last button.

For how a bell curve can grow by itself, see [[binomial-normal#step3|Binomial to Normal]]: add up many small, unrelated influences and you often get one. That is why heights come close to a bell. IQ scores form a bell first of all because of the conversion.

**The limit of this chapter.** A rank has an order but no distances. From 100 to 115 and from 115 to 130 are both 15 points, but that does not mean the “amount of cleverness” rises equally. Nor is someone who scores 140 “twice as clever” as someone who scores 70. For using standard deviations to compare two different exams, see [[what-standard-deviation-means#ch7|Standard Deviation vs Variance, chapter 7]]. {.take}

## How accurate is one IQ score? Taking the test twice {#ch2}

::: strings
toc: How accurate one score is
:::

Every score is a range, not a point. The steadier the test, the narrower the range, but it never shrinks to a point. {.law}

You weigh a little more in the evening than in the morning, and you do not conclude that you have become someone else. Tests are the same. How you slept, whether you happened to know those particular answers and how strict the marker was all push a score up or down.

How steady a test is goes by the name of **reliability**. The plainest way to measure it is to test the same people twice and see how well the two rankings agree, using the correlation r: 1 is perfect agreement and 0 is none. Correlation itself is covered in [[regression-correlation#step0|Regression & Correlation]].

The classical idea is simple: score = a stable part + error. Reliability is the share that is stable. Once you know it, you can work out the margin of error on a single score.

::: lab ch2-model
model.title: The range behind one score
model.how: One invented person, one invented test. Drag reliability from 0.82 to 0.98, then down to 0.6, and see whether the two curves widen or narrow. Then move the score close to the cut-off and watch the chance that they “really” clear it.
model.note: Compare the widths of the two curves, not their heights. Errors are treated as bell-shaped, the standard assumption of classical test theory. The cut-off of 115 is an arbitrary choice of mine. The starting value of 0.82 comes from children retested almost three years later; within one sitting a good IQ test reaches about 0.98.
ctl.x: The score this time
ctl.r: Reliability
cv.aria: The horizontal axis is the score. The gold curve shows where the stable level may be, the dashed blue curve what a second test may give, the bar the usual 95% range and the red line the cut-off
cv.true: where the stable level may be
cv.again: what a retest may give
cv.band: 95% range
cv.cut: cut-off 115
read.sem: Standard error of measurement
read.band: 95% range
read.best: Best guess at the stable level
read.ten: People 10+ points apart on a retest
read.over: Chance the stable level clears the cut-off
say.wide: A score of {x} is more honestly written <em>{lo} to {hi}</em>. If 100 people sat it again, about {ten} would be 10 or more points away from their first score.
say.tight: With a reliability of {r}, the range shrinks to <em>{lo} to {hi}</em>. One sitting is already steady. The question left is whether it will be the same in a few years.
say.edge: The score is less than 3 points from the cut-off, and the chance that the stable level clears it is <em>{over}%</em>. At this distance a single test cannot tell.
:::

How steady are real tests? Within one sitting, the best IQ tests are remarkably so. For the fourth edition of a widely used adult test, the Wechsler scale, the standard error of measurement averages about 2.16 points. That figure is printed in a US Supreme Court opinion that we will come to. Working backwards, it implies a reliability of about {=ch2.rel}.

A few years later the agreement is looser. A 2013 study (I read only the abstract) followed 344 American pupils who took the Wechsler children's test twice, on average 2.84 years apart, because they were being assessed for special education. The total scores correlated 0.82, and 25% of the pupils moved by 10 points or more. Put 0.82 into the model above and it gives {=ch2.ten}%, close to what was counted. The model knows only the correlation. It was not tuned to the 25%.

A 2024 analysis of 205 long-term studies (I read only the abstract) adds detail. Scores are least steady in preschool children and much steadier in adults. In children, enough stability for decisions about one individual can be expected only after the age of seven, and only over short intervals. The longest example comes from Scotland: 106 people took the same test at 11 and at 90, and the results still correlated 0.54 (abstract only).

This range can be a matter of life and death. The United States does not allow the execution of people with an intellectual disability. Florida used to refuse to hear further evidence from anyone who had scored above 70. In 2014 the Supreme Court ruled 5 to 4 that this was unconstitutional, and its reason was measurement error: a score of 71, the opinion says, is generally considered to reflect a range between 66 and 76.

::: diagram dg-cases keys=dg.cases
cap: Figure 2. An invented person takes five different tests (to scale). I made up the scores. Each test is assumed to have a reliability of 0.96, and the bars are 95% ranges. The last row is the average of the five, provided their errors are unrelated.
aria: Five dots at 107, 112, 110, 117 and 114 points, each with a bar reaching about 6 points either way. A red line marks a cut-off of 115; only the dot at 117 is to its right. The last row is the average, 112, with a bar of about 2.6 points either way that does not reach the line.
line: cut-off 115
avg: average
t1: test 1
t2: test 2
t3: test 3
t4: test 4
t5: test 5
:::

And when one person has several scores, how should they be combined? In Figure 2 the highest score clears the line, the lowest falls well short, and the average does not clear it either. The average has a narrower range because the five errors partly cancel. If one thing affected all five, such as nerves on every occasion, they would not. The law has no ready answer. In May 2026 the US Supreme Court had a case about how to count several IQ scores together, but it dismissed the case without giving a rule.

Notice the “best guess” in the model as well. It is always closer to 100 than the score itself. For a score of 130 and a reliability of 0.82 it is {=ch2.best130}. Some of the people with high scores were having a lucky day. That is regression to the mean; see [[numbers-lie#c1|Chapter 1 of Every Number Was True, and the Conclusion Was Still Wrong]].

**The limit of this chapter.** The margin of error covers only “the same test again”. It leaves out differences between one publisher's test and another's, the effect of practice, and real change in the person. Where to draw a cut-off, and whether it is worse to admit wrongly or reject wrongly, is a separate question: see [[signal-detection#step5|step 5 of Signal Detection Theory]]. {.take}

## What makes a test accurate? Reliability and validity {#ch3}

::: strings
toc: Reliability and validity
:::

Measuring steadily is not the same as measuring the right thing. No test is “valid” in itself; a particular use of it either has evidence behind it or does not. {.law}

Measure your shoe size twice and you get 42 both times. The ruler is very steady. Now use shoe size to choose an accountant, and its steadiness is no help at all.

Whether it is steady is reliability. Whether it is right for the job is **validity**. The testing standards published jointly by three American professional bodies (the 2014 edition, which I read as quoted by others) call validity the degree to which evidence and theory support an interpretation of test scores for a proposed use. The definition is not about the test. It is about **interpretations and uses**.

::: diagram dg-valid keys=dg.valid
cap: Figure 3. Two steps separate a score from a decision, and each step needs its own evidence (schematic).
aria: Three boxes from top to bottom: score, interpretation, use. Beside the arrows are the questions each step has to answer.
s: Score: 41 right answers
q0: Much the same next time? (reliability)
i: Reading: “she reasons well”
q1: Does another method agree?
q2: Same meaning for everyone?
u: Use: “admit her to this course”
q3: Do high scorers really do better?
q4: By how much? Any better way?
:::

So “are IQ tests accurate?” has no single answer. Accurate for what? For looking at a pupil's strengths and weaknesses there is a good deal of evidence. For predicting who will be a good colleague there is much less; Chapter 7 has the numbers. Whether someone deserves respect is not a question any test can answer.

Personality tests are no different. A questionnaire can be steady and give similar results twice, but “so you should go into sales” is a new claim and needs new evidence.

Reliability puts a ceiling on validity. A ruler that does not agree with itself cannot agree closely with anything else. The reverse does not hold: agreeing with itself is no guarantee that it agrees with the world.

**The limit of this chapter.** Scholars still argue over how validity should be defined. Some say it should mean only “does it really measure that thing?” and that uses do not belong in it. Neither side would call a test valid just because it is reliable. {.take}

## Is there one general intelligence? The g factor debate {#ch4}

::: strings
toc: The g factor debate
:::

Scores on all kinds of mental tasks tend to rise and fall together. That is a fact. Whether a single ability lies behind it is not settled. {.law}

The pupil who is good at languages is usually not bad at maths either. You may know an exception, but across a few hundred people the pattern almost never fails. Remembering words, turning shapes, doing sums and spotting patterns all correlate positively with one another.

In 1904 the Englishman Charles Spearman saw this among boys at a preparatory school. Even telling musical pitches apart went along with schoolwork.

::: diagram dg-spear keys=dg.spear
cap: Figure 4. Spearman's correlation table from 1904; the brighter the cell, the more two subjects rise and fall together. I checked the pitch and music rows against his text; the other cells follow a later reprint.
aria: A six by six table: classics, French, English, maths, pitch and music. Correlations run from 0.40 to 0.83 and are all positive.
classics: Classics
french: French
english: English
maths: Maths
pitch: Pitch
music: Music
c1: Cl
c2: Fr
c3: En
c4: Ma
c5: Pi
c6: Mu
:::

His proposal was that every result is made of one common factor plus something particular to that subject. He called the common part **g**, for general intelligence. Rebuild the whole of Figure 4 from a single factor and most cells come out close; the worst is off by {=ch4.miss}. That one factor accounts for {=ch4.share}% of all the differences in the results.

Modern tests show it too. In 2026 a group of independent researchers reanalysed the standardisation data of the Wechsler adult test's fifth edition, 2,020 people. The common factor accounted for 40.4% of all the differences. They also judged that the separate part-scores the publisher reports are not dependable enough to be read on their own. Most researchers today describe abilities in layers.

::: diagram dg-tree keys=dg.tree
cap: Figure 5. Abilities in layers (schematic, only a few branches). The lower you go, the more specific. It is a way of organising correlations, not a parts list for the brain.
aria: A three-layer tree. At the top is g; in the middle reasoning, verbal knowledge, working memory and processing speed; at the bottom individual tasks.
g: g: what rises and falls together
a: reasoning
b: verbal
c: memory
d: speed
t: the individual tasks
:::

Now the part that is truly disputed. If one factor can rebuild the table, does that prove there is a thing called g in the head? In 1916 the Englishman Godfrey Thomson showed that it does not (I have his argument from later accounts). Suppose there is no general ability at all, only a great many unrelated small skills, and each task happens to use some of them. Two tasks that share skills will rise and fall together.

::: lab ch4-model
model.title: A world with no general ability still produces a g
model.how: Six tests, A to F, each draw on many small unrelated skills. The lower left half of the table shows the correlations they produce; the upper right half is the same table rebuilt from one common factor. First drag “how many skills each test uses” and compare the halves. Then drag “share open to all tests”, and finally press “Spearman's table”.
model.note: Each pool holds 2,000 skills; that number and each test's appetite are my settings. I tried others: with 100 to 20,000 skills per pool, dealt 20 times each, the table always stays close to a single factor. Fewer skills only add more chance error (the worst cell goes from under {=ch4.pool20000} to {=ch4.pool100}). The method was checked on Spearman's table: its six loadings match the published ones.
ctl.reach: How many skills each test uses
ctl.mix: Share open to all tests
btn.deal: Deal the skills again
btn.spear: Spearman's table
btn.base: Back to the start
cv.aria: A six by six table: the lower left half holds the correlations between the tests, the upper right half the correlations rebuilt from one common factor
cv.low: lower left: actual
cv.up: upper right: one factor
read.share: Common factor's share
read.miss: Worst cell is off by
read.range: Correlations between tests
say.fit: The halves are almost the same, and the common factor accounts for <em>{share}%</em>. Yet nothing in this world is a general ability. There are only many small unrelated skills.
say.part: One factor is no longer enough: the worst cell is off by {miss}. Tests in one family (A, B, C or D, E, F) are more alike. That is the middle layer of Figure 5.
say.split: The two families share no skills now, and correlations between them are almost 0. One factor cannot rebuild this table; the worst cell is off by <em>{miss}</em>. Real test data do not look like this.
say.spear: This is the table from 1904. One factor rebuilds it fairly well, with the worst cell off by {miss}. But one factor also rebuilds the world with no general ability (press “Back to the start”), so <em>the table alone cannot tell you which world you are in</em>.
:::

At the starting settings the correlations between the six tests run from {=ch4.lo} to {=ch4.hi}, one factor accounts for {=ch4.lshare}%, and the rebuilt table is off by less than {=ch4.lmiss}. It looks exactly as if there were a g. Open it up and there is none inside.

A third account, the **mutualism model**, came in 2006 from the Dutch psychologist Han van der Maas and colleagues. Abilities start out unrelated but help one another as we grow: more words make reading faster, and faster reading brings more knowledge. In time they too rise and fall together, again with no need for a g (I read only the abstract). A newer account, **process overlap theory**, says that different tasks draw on overlapping sets of processes for attention and control. In that view g is the result of the overlap and not an ability (abstract only).

The other side has solid evidence too. In a 2004 study 436 adults took three sets of tests built on different ideas of intelligence. A g was worked out from each set, and the three correlated 0.99, 0.99 and 1.00 (abstract only). Change the questions and people come out in almost the same order, so g is not an accident of one set of tests. Critics can reply that the same thing would happen in the world above with no general ability (I checked with the model: the two g factors again correlate close to 1), because both sets draw on the same pool of skills. The finding rules out “g is a coincidence of who wrote the questions”. It does not rule out “g is many things added together”.

So what can we say? **The correlations are a fact, g is a very good summary of them, and its cause is still argued over.** “IQ tests measure g” is a statement in statistics. It does not mean that intelligence has been located in the brain. For how to find the main direction in a table like this, see [[eigenvectors#step1|Eigenvalues & Eigenvectors]].

**The limit of this chapter.** The model does not prove Thomson right. It shows only that the table of correlations cannot choose between the explanations. For that we need other evidence: how children develop, what brain injuries do, whether training one ability lifts others. So far it does not all point one way. {.take}

## Why did IQ scores rise for a century, and why have some stopped? The Flynn effect {#ch5}

::: strings
toc: The Flynn effect and its reversal
:::

During the twentieth century people in many countries answered more and more questions correctly, far too fast for genes to be the reason. In recent decades scores in some countries have stalled or slipped back. {.law}

Take a test from your grandparents' day, mark today's young adults with the norms of that time, and the average comes out well above 100. This is the **Flynn effect**, after James Flynn, the researcher who made it widely known.

A 2015 analysis brought together 31 countries and almost 4 million people (I read only the abstract). Total scores rose by an average of 0.28 points a year, nearly 3 per decade. The largest gains were not in knowledge but in reasoning.

::: diagram dg-flynn keys=dg.flynn
cap: Figure 6. Average gain per decade for different kinds of test, 1909 to 2013 (to scale). The authors also note that gains have been smaller in more recent decades.
aria: Four bars: reasoning 4.1 points, spatial 3.0, total score 2.8, knowledge 2.1.
top: points gained per decade
fluid: Reasoning
spatial: Spatial
full: Total score
crystal: Knowledge
:::

Go back to the model in Chapter 1 and choose “a group tested 30 years ago”. The same person, with no extra right answers, goes from 100 to {=ch1.old}. That is why tests need new norms every ten or twenty years, and why a score that does not name the edition and the year of its norms is incomplete.

The rise probably has several causes. Longer schooling, better nutrition and health, and a more abstract everyday life are the ones most often named. There is no agreed answer on how much each contributed. What is clear is that one or two generations are too short for genes to change that much.

Then came the reversal. Norwegian men used to take the same test before military service. Its norms stayed the same for decades, and the only change in the questions was that the arithmetic part became multiple choice in the early 1990s.

::: diagram dg-norway keys=dg.norway
cap: Figure 7. Average scores of Norwegian conscripts by year of birth (to scale; only the four points given in the paper's text). The axis runs from 98 to 103, which makes the changes look larger than they are.
aria: Line chart: those born in 1962 average 99.5, in 1975 102.3, in 1989 99.4 and in 1991 99.7.
y: average score
x: year of birth
:::

Those born around 1975 scored highest, and the average then went down. In 2018 two Norwegian economists compared brothers within the same families. Both the rise and the fall showed up between brothers, at about the same size as in the whole country. Children of the same parents cannot differ because “one kind of family has more children” or “another kind of people moved in”, so the cause has to be looked for in the environment. The authors do not say which part of it.

Other countries vary. An American study of online volunteers (more than 390,000 people, 2006 to 2018) found falling scores for verbal reasoning and pattern-type tasks and rising ones for rotating shapes in three dimensions (measured only from 2011). Volunteers are not a random sample, so treat this one with some caution.

**The limit of this chapter.** A change in scores is not automatically a change in ability. A 2026 analysis of more than 3,500 estimates (I read only the abstract) points out that about 94% had never been checked for whether the same questions measure the same thing in both generations. So “we are 15 points cleverer than our grandparents” and “people are getting stupider” both claim too much. {.take}

## Can you raise your IQ? What schooling, practice and coaching do {#ch6}

::: strings
toc: Can you raise your IQ?
:::

Scores can go up. The evidence is best for schooling. Taking the test again helps too, but that is mostly familiarity. “Brain training” has not produced reliable gains. {.law}

The second time through the same escape room, you are bound to be faster. Nobody would say that you became cleverer that week. So when something “adds points”, the first question is whether it raised the ability or only the familiarity.

::: diagram dg-change keys=dg.change
cap: Figure 8. Average changes in IQ points (to scale). The first three bars are three research methods from one analysis. The people and the time spans differ between bars, so compare them only roughly.
aria: Bars: one more year of school, by three methods, 1.2, 2.1 and 5.2 points; adoption into a better-off home about 4.4; repeating a similar test about 3.9; working-memory training, no reliable gain in reasoning.
s1: Extra school year (before and after)
s2: Extra school year (law reforms)
s3: Extra school year (entry cut-offs)
ad: Adopted brothers (Sweden)
re: Repeating a similar test
wm: Working-memory training
none: no reliable gain
:::

- **Schooling.** A 2018 analysis of 42 data sets and more than 600,000 people found that an extra year of school adds 1 to 5 points. Its strength is that it used three different ways to rule out “clever people stay in school longer anyway”, and all three showed a gain. But you cannot multiply the yearly figure indefinitely. Nobody gains 50 points from ten extra years of study. {#n1}
- **Home.** Sweden has 436 sets of full brothers in which one stayed with his birth family and another was adopted, usually into a more educated home. At 18 to 20, when they were tested for military service, the adopted brothers averaged 4.4 points more (I read only the abstract). {#n2}
- **Taking it again.** Across 50 studies, a second go at the same kind of test raised results by 0.26 standard deviations on average, or about {=ch6.retest} points. Identical questions, or coaching as well, raised them more (I read only the abstract). {#n3}
- **Test preparation.** According to press reports of a 2009 review, coaching for the American SAT added about 30 points on average, out of 1600. {#n4}
- **Working-memory training.** People get better at the kind of task they train on. But a 2016 analysis of 87 papers found no reliable gains in reasoning, reading or arithmetic over control groups who had spent their time on something else (abstract only). For what working memory is, see [[memory-attention#step0|Attention, Memory & Interference]]. {#n5}

One often-quoted finding needs correcting. A 2011 paper reported that paying people could raise their IQ scores a great deal, which suggested that much of a score is willingness to try. In May 2025 its authors retracted it, because it had relied on an old study with fraudulent data. Without that study the effect was smaller, and after correcting for publication bias it was no longer significant. Effort surely matters when you take a test, but this paper can no longer tell us how much.

**The limit of this chapter.** Everything in Figure 8 is an average over a group, and individuals vary widely. A higher score also does not mean that the skills you use in life have grown by the same amount. If the goal is to learn something, practising that thing pays better than practising test questions; see [[why-we-forget|Why We Forget What We Studied, and What Makes It Stick]]. {.take}

## Does IQ predict grades, job performance and income? {#ch7}

::: strings
toc: What scores predict
:::

Across a large group, IQ scores go clearly with schooling and much more weakly with job performance and income. For one person, they leave a range so wide that almost anything fits. {.law}

The forecast gives a 70% chance of rain and you take an umbrella. Sensible. If someone says “so it will certainly rain at three”, you know they have misused it. The same goes for predicting people from scores.

::: diagram dg-corr keys=dg.corr
cap: Figure 9. Correlations between intelligence test scores and various outcomes (to scale). Bars are estimates corrected for error; dots are the averages actually observed. They come from several pooled analyses whose corrections differ. No dot is shown for the older job studies.
aria: Bars: years of education 0.56, school grades 0.54, occupational status 0.43, job performance 0.31 in twentieth-century studies and 0.22 in twenty-first-century ones, income 0.20.
edu: Education
grade: School grades
occ: Job status
job20: Performance, older studies
job21: Performance, newer studies
inc: Income
key: dots: as actually observed
:::

Job performance appears twice because the figure has been revised. For years textbooks gave 0.51. In 2022 Paul Sackett and colleagues argued that earlier work had over-corrected and brought it down to 0.31. **Structured interviews**, with the same questions and the same marking scheme for everyone, came out ahead at 0.42. In a paper published in 2024 they looked only at studies from this century and got 0.22, with just 0.16 actually observed.

Not everyone accepts the revision. In 2023 Deniz Ones and Chockalingam Viswesvaran replied that the old corrections were right and that the new figures underrate intelligence tests. The quarrel is over how to correct. The corrected figure also depends on how reliable managers' ratings are assumed to be, and those ratings are not very reliable themselves; that is the subject of [[why-performance-ratings-go-wrong#ch3|Why Performance Reviews Go Wrong, chapter 3]].

What does a correlation feel like? Drag it and see.

::: lab ch7-model
model.title: Once you know the score, how much is still unknown?
model.how: Each dot is an invented person, with test rank across and later outcome up. Press “job performance”, then “school grades”, and see how scattered the cloud is. Then drag “this person's test rank” and look at how long the gold bar is.
model.note: Both sides are assumed to be bell-shaped and the relation a straight line. Real data are not this tidy. The values 0.20, 0.22 and 0.54 are estimates corrected for error; those actually observed are lower.
ctl.r: Correlation
ctl.q: This person's test rank
btn.inc: income 0.20
btn.job: job performance 0.22
btn.grade: school grades 0.54
btn.re: retest years later 0.82
cv.aria: A scatter plot with test rank across and outcome rank up; a gold bar marks where the middle 80% of people with this score end up
cv.x: test rank (percentile)
cv.y: outcome rank
read.mid: Typical outcome rank
read.range: Middle 80% end up
read.pair: Of two people, the higher scorer does better
read.top: Test top 10% who are also in the outcome top 10%
say.weak: From percentile {q} on the test, anywhere from percentile {lo} to {hi} is common later on. Pick any two people and bet on the higher scorer: you are right <em>{pair} times</em> in 100. A coin gives 50.
say.mid: The link is now plain to see, but the range still runs from percentile {lo} to {hi}. Bet on the higher scorer of any two people and you are right <em>{pair} times</em> in 100.
say.strong: Nothing in life is predicted this well; it is more like taking the same test again years later. Even so, you would be wrong <em>{wrong} times</em> in 100.
say.zero: Score and outcome are unrelated, so knowing the score tells you nothing. You might as well toss a coin.
:::

A correlation of 0.54 is among the best that psychological tests can offer. Even so, for a pupil at the 84th percentile on the test, the middle 80% of grades run from percentile {=ch7.lo} to percentile {=ch7.hi}. Pick any two pupils, bet that the higher scorer has the better grades, and you are right {=ch7.pair54} times in 100. For job performance at 0.22 you are right {=ch7.pair22} times. Of the top 10% on the test, only {=ch7.top22}% are also in the top 10% for performance; blind guessing gives 10%.

And those figures are already corrected for error. Use one actual test score to guess actual grades and the correlation is 0.44, which makes you right {=ch7.pair44} times in 100. For actual ratings of job performance it is 0.16, and you are right {=ch7.pair16} times.

A prediction like that may be of some use to a large employer sorting thousands of applications. As an answer to “am I good enough?” it offers next to nothing.

Two more cautions. First, **correlation is not cause.** Children with high scores often have better-off homes and better schools too. The figures for education, job status and income in Figure 9 come from a 2007 pooled analysis, which concludes that intelligence is not an overwhelmingly better predictor of success than parents' social position or school grades. For how to separate such things, see [[how-we-know-what-causes-what#ch1|How Do We Know What Causes What?]] Second, when a society picks people by scores and diplomas, the picking itself creates a correlation; see [[when-buyers-cant-see-quality#ch6|diplomas as signals]].

**The limit of this chapter.** These figures come from the countries and occupations that have been studied, mostly Western ones. Jobs differ a great deal, and the chart shows only averages. For how the figure for structured interviews came down from 0.51 to 0.42, and why some object, see [[do-job-interviews-predict-performance#ch5|Do Job Interviews Predict Performance?, chapter 5]]. {.take}

## What are the Big Five personality traits, and where do they come from? {#ch8}

::: strings
toc: The Big Five
:::

The Big Five were not thought up by someone in an armchair. They come from gathering thousands of words that describe people, seeing which ones go together, and counting the groups. {.law}

Think of how you would describe a colleague to a friend: “talkative”, “reliable”, “a worrier”. If a difference between people matters, language usually has a word for it. In the 1930s two American psychologists combed a large dictionary and wrote down almost 18,000 terms that can tell one person from another (as later accounts report). Later researchers shortened the list, asked many people to describe themselves and others with it, and looked for words that rise and fall together, as in Chapter 4. Again and again, about five groups were left.

::: diagram dg-five keys=dg.five
cap: Figure 10. Five scales. Both ends have their uses and their troubles (schematic; the adjectives are my choice). Everyone has a place on every line, and most people are near the middle.
aria: Five horizontal lines with adjectives at both ends: extraversion, conscientiousness, agreeableness, openness and emotional sensitivity.
e: Extraversion
e1: quiet, likes solitude
e2: sociable, talkative
c: Conscientiousness
c1: easygoing, flexible
c2: orderly, punctual
a: Agreeableness
a1: blunt, combative
a2: considerate, obliging
o: Openness
o1: practical, likes routine
o2: curious, likes novelty
n: Emotional sensitivity
n1: calm, seldom worries
n2: sensitive, anxious
:::

(Research papers usually call the fifth one “neuroticism”. It sounds like an illness but is not a diagnosis. It says only how readily someone's mood swings.) {#aside .eg}

What is the evidence?

- **Quite stable, but able to change.** In 152 long-term studies, retested after six or seven years, people of college age correlated about 0.54 and those between fifty and seventy about 0.74 (I read only the abstract). Over an average of 24 weeks, therapy and other programmes moved personality scores by about 0.37 standard deviations, most of all emotional stability (abstract only). {#n1}
- **They predict some things, modestly.** Across 54 meta-analyses, conscientiousness correlates about 0.28 with academic results and 0.20 with job performance (abstract only). Put 0.28 into the Chapter 7 model and you guess right {=ch8.pair28} times in 100. {#n2}
- **Most findings hold up when repeated.** In 2019 someone reran 78 published links between personality and life outcomes. In 87% the result was significant in the same direction, and it was typically 77% as strong (abstract only). For psychology that is a very good record; compare [[why-we-choose-badly#ch7|Chapter 7 of Why We Choose Badly]]. {#n3}

There are clear weaknesses as well. The Big Five **describe** differences and do not explain them. “He is late because he is low in conscientiousness” only says the same thing twice. They rely on people filling in a form about themselves, and people can pretend or simply not know. And they may not fit everyone. When researchers gave a similar questionnaire to 632 Tsimane adults, who live by foraging and farming in the Bolivian Amazon, they found no solid support for the five groups (abstract only). Whether there should be five or six is also disputed.

**The limit of this chapter.** The Big Five give you five numbers, not a kind of person. If a report measures the Big Five and then tells you that you are a “blue leader type”, it has thrown away more than half of what it measured. That is the subject of the next chapter. For whether birth order changes these five numbers, see [[does-birth-order-shape-personality#ch5|Does Birth Order Affect Personality?, chapter 5]]. {.take}

## How accurate is the MBTI, and why does your type change? {#ch9}

::: strings
toc: How accurate is the MBTI?
:::

The MBTI's four scales do pick up something real. Slicing each of them in two to make letters is the main source of its trouble. {.law}

Suppose everyone over 170 cm were called a “tall type” and everyone under it a “short type”. Someone of 169.8 and someone of 170.2 would become two kinds of people, and either might change type between morning and evening. Height is real. The “type” was made with a knife.

The MBTI was built by Katharine Briggs and her daughter Isabel Myers from Carl Jung's theory of types. It asks four things and gives you a letter for each: extraversion E or introversion I, sensing S or intuition N, thinking T or feeling F, judging J or perceiving P. That makes 16 combinations.

The key question is whether people really fall into two heaps. If there were two kinds, the scores should show two humps. A 2002 study looked at the MBTI scores of about 12,000 people and found that the “two humps” reported earlier had been produced by a setting in the scoring software. With a finer setting, most people were in the middle (I read only the abstract).

::: lab ch9-model
model.title: Make one cut: how much is lost?
model.how: The curve shows an invented crowd's scores on one scale, and the dashed line is the cut. Red marks the people whose letter would change on a retest. Look at the starting picture, then drag the retest correlation. Then switch to “two kinds, well apart” and see how much red disappears, and try “two kinds, overlapping”.
model.note: “Close to the cut” means within half a standard deviation. I assume the cut is exactly in the middle, the four scales are unrelated and errors are bell-shaped, so these percentages are estimates; in real retests somewhat more people keep all four letters (see below). The publisher reports retest correlations between 0.81 and 0.86. Both “two kinds” worlds are my own settings: when well apart, {=ch9.hump}% of the real differences come from which heap a person is in, and when overlapping, {=ch9.blur}%.
ctl.r: Retest correlation
ctl.w: Which world
w.one: most in the middle
w.two: two kinds, well apart
w.blur: two kinds, overlapping
cv.aria: A curve of scores with a vertical line dividing people into two letters; the red part shows people whose letter would change on a retest
cv.a: letter one
cv.b: letter two
cv.flip: letter changes on a retest
cv.x: score on the scale
read.same: One letter stays the same
read.four: All four letters stay the same
read.near: People close to the cut
read.nearflip: Their chance of a new letter
say.one: A retest correlation of {r} makes this a fairly steady questionnaire. Once cut in two, though, only about <em>{four}%</em> of people keep all four letters in this simplified model. Most of those who change were near the middle to begin with.
say.two: If there really were two clearly separate kinds of people, then with the same retest correlation of {r} about <em>{four}%</em> would keep all four letters. That is what a theory of types should lead us to see. In the actual scores, the middle is the fullest part.
say.blur: If the two kinds overlap a good deal, about <em>{four}%</em> keep all four letters, and the two humps have merged into one. So “no two humps” rules out two clearly separate kinds, but not every possible grouping.
say.high: Even with a retest correlation as high as {r}, about {four}% keep all four letters. Few personality questionnaires get that high.
say.low: With a retest correlation of only {r}, just {four}% keep all four letters.
:::

Start with what has been counted. In a 1983 study 50% of people changed at least one letter when they were retested after five weeks. The 1998 MBTI manual reported that 35% changed after four weeks (I have both figures from a 2005 review). The publisher's website says today that about 50% of people get the same four letters on a retest, without giving the interval. **The questionnaire is not bad, yet about a third to a half of people change type.** So the often-repeated “half of people get a different type after five weeks” does have a source, though other counts are lower.

Now for the reason. The publisher reports that 1,721 adults took it twice within 15 weeks and that the four scales correlated between 0.81 and 0.86. For a questionnaire that is good. Put those two numbers into the model above, and one letter stays the same for {=ch9.s81}% to {=ch9.s86}% of people, while all four stay the same for {=ch9.f81}% to {=ch9.f86}%. That is my estimate, not a count, and it is somewhat below the 50% to 65% actually counted. The four-week and five-week counts cover shorter intervals and earlier versions of the test, and a real cut that is not exactly in the middle also lets more people keep their type. What the model does show is the principle: each scale is fairly steady by itself, but cut all four and put the letters together, and the result is much less so.

And what does it measure? In 1989 two psychologists who work on the Big Five gave 468 people both questionnaires.

::: diagram dg-mbti keys=dg.mbti
cap: Figure 11. How the MBTI's letters line up with the Big Five (schematic). The four linked pairs correlate between 0.44 and 0.74 in size, figures I took from a later copy of the table. One of the Big Five is not asked about at all.
aria: On the left the four MBTI pairs, on the right the Big Five. E/I links to extraversion, S/N to openness, T/F to agreeableness and J/P to conscientiousness. Emotional sensitivity has no link.
m: MBTI
b: Big Five
m1: E / I
m2: S / N
m3: T / F
m4: J / P
b1: extraversion
b2: openness
b3: agreeableness
b4: conscientiousness
b5: emotional sensitivity
no: no match
:::

Each letter pair matches one of the Big Five, and emotional sensitivity is missing. The authors concluded that the data give no support to “qualitatively distinct types”, but that the four scales do measure part of normal personality (I read only the abstract).

Then why does your type description always sound so much like you? In 1949 the psychologist Bertram Forer gave 39 students a personality test. A week later each received a “personal” analysis and rated it out of 5. The average was 4.26. Everyone had been handed the same text (I have this from later accounts). It is now called the Barnum effect. A sentence like “You expect a lot of yourself, though now and then you would rather take it easy”, which I made up, seems true to almost anyone. **Feeling accurate is not evidence of being accurate.**

A few things that often get mixed up:

- **The 16Personalities website is not the MBTI.** The free test that many people take comes from there. The company says itself that the two only share four-letter codes, and that it uses its own model with an extra A/T scale. It also says its test has been taken more than 1.5 billion times (the company's own figure, June 2026). {#n1}
- **Do not hire with it.** The Myers & Briggs Foundation's code of ethics calls it unethical to use MBTI results to screen job applicants. 16Personalities also says that type should not be used as a hiring screen. If the people who make the tests say so, asking for a type on a job application makes no sense. {#n2}
- **The evidence for the Enneagram is weaker.** A 2021 review of 104 samples found mixed evidence of reliability and validity, and statistical analysis usually turned up fewer than nine factors (I read only the abstract). {#n3}

**The limit of this chapter.** Using four letters to start a conversation, “I need time alone” or “I like to plan first”, does no harm, and for many people it is the first time they have put their preferences into words. The trouble starts when it becomes fate: I am this type, so that job or that person is not for me. {.take}

## How have intelligence tests been misused, and what is a fair test? {#ch10}

::: strings
toc: Misuse and fairness
:::

The same questions can be used to find out who needs help or to decide who does not deserve to belong. The difference is not in the questions but in the hands that use them. {.law}

A thermometer can tell a nurse whom to look after. It can also be used to turn people with a fever away at the door. The markings are the same.

::: diagram dg-time keys=dg.time
cap: Figure 12. Some dates in the history of intelligence testing (spacing to scale).
aria: Timeline: 1905 Binet and Simon's test; 1916 the American revision; 1917 to 1918 mass testing in the US Army; 1924 Virginia's sterilisation law; 1927 Buck v. Bell; 1974 the law is repealed; 2002 the governor apologises; 2014 the Supreme Court recognises measurement error.
y1: Binet and Simon, Paris
y2: Stanford revision, US
y3: US Army testing
y4: Virginia sterilisation law
y5: Buck v. Bell
y6: the law is repealed
y7: Virginia's governor apologises
y8: Court: scores have error
:::

Binet set out to help. The debate at the time was whether children with learning difficulties should be sent to boarding schools attached to an asylum or be taught in special classes at ordinary schools. He and Simon wanted objective evidence for that decision. They held that intelligence is shaped by the environment, can change, and should be compared only among children of similar backgrounds (according to later scholarship).

In the United States the uses changed. During the First World War the army gave group tests to almost 2 million recruits, and testing entered everyday life. In the same years eugenics was in fashion, with its demand that the “feeble-minded” should not have children. The state of Virginia used intelligence tests to look for people it called feeble-minded. In 1924 it passed a law allowing forced sterilisation, and in 1927 the Supreme Court upheld it by 8 to 1 in Buck v. Bell.

Carrie Buck was the first person sterilised under that law. She had been declared feeble-minded mainly because of how others saw her behaviour: she was pregnant and unmarried, and she said she had been raped. Historians have since found the diagnosis to be false, and her daughter made the honour roll at primary school. According to Encyclopedia Virginia, about 8,300 people were sterilised in the state by 1972, and an estimated 60,000 across thirty states. The law was repealed in 1974, and the governor apologised in 2002.

Another widespread story is still disputed: did intelligence tests bring about the American law of 1924 restricting immigration? In 1983 two Harvard scholars went through the records of Congress and found almost no support for it. The law does not mention intelligence, and in more than 600 pages of debate test results came up once and were rebutted the same day. They added that they had not been able to check every page of the hearings. In 1985 the same journal printed two replies. In one of them Franz Samelson, a historian of psychology, criticised them for leaving out important material, and in 1986 four more scholars published a rebuttal (I have these from later accounts). Those who see an influence point out that it need not appear in the debates. A eugenics report given to the House immigration committee used test results. Robert Yerkes, a psychologist who had worked on the army tests, wrote to a publisher to hurry out a book on the intelligence of immigrants before Congress took up the question (from a letter quoted later). The argument is about how much the tests mattered. Neither side denies that the law was racially biased.

To call a test fair today, at least three questions have to be asked:

- **Do the questions mean the same thing?** If an item can be answered only by someone who knows a certain culture or language, it measures more than reasoning. Test makers check each item: do people of equal ability but different backgrounds have the same chance of getting it right? {#n1}
- **Does it predict equally well?** Does the same score point to the same outcome for people of different backgrounds? {#n2}
- **Is the use justified?** Passing the first two does not mean that a test should decide who gets an opportunity. That is a question of values, and data cannot answer it. {#n3}

One more piece of logic. People often quote “the heritability of IQ”. Heritability is about differences inside one group in one environment. It cannot explain why two groups differ, nor does it mean that scores cannot be changed. Its definition and the usual misreadings are the subject of [[how-genes-become-traits#ch7|How Genes Become Traits, chapter 7]]. For the same reason, this essay does not compare the average scores of any groups.

**The limit of this chapter.** The examples are all American because those records are the easiest to consult; other countries have histories of their own. Some definitions of fairness conflict and cannot all be met at once, which this essay does not go into. {.take}

## What happens when AI takes an IQ test? The frontier in 2026 {#ch11}

::: strings
toc: The frontier (2026)
:::

There are many new sources of data, but the old questions stay the same. Is it steady? Does it mean the same thing? What is it for? {.law}

This is what I could find by the end of 2026, each with how sure I am.

- **An AI's high score does not mean what a person's does.** (Fairly sure) In a preprint of May 2026, Google researchers gave several large models an adapted Wechsler adult test. On language and working memory they beat 98% of people. On visual reasoning they were in the lowest 1%. In people these scores rise and fall together; in machines they do not, so human norms do not apply. The questions may also have been in the training data; see [[what-a-frontier-model-takes#ch7|benchmark contamination]]. {#f1}
- **Reading intelligence from a brain scan is harder than hoped.** (Fairly sure) A 2022 study of about 50,000 people found that links between brain images and thinking or mental health are weaker than once believed. It takes thousands of people to reproduce them, and a typical study at the time had about 25 (abstract only). {#f2}
- **Phones can guess a little about personality.** (Fairly sure) After 30 days of phone records from 624 volunteers, an algorithm's guesses at the Big Five correlated about 0.37 with the questionnaire (abstract only). As Chapter 7 shows, that is very inexact for one person. Used on a large scale without people knowing, it is enough to worry about privacy. {#f3}
- **Personality tests for chatbots.** (Even odds) A 2025 study of 18 models found that larger ones answer questionnaires consistently and can be adjusted to show a chosen “personality” (abstract only). That shows they can play a part steadily. It does not show that they have a personality. {#f4}
- **What causes g.** (Unsettled) One common cause, abilities that help one another, and overlapping skills all still have supporters. {#f5}
- **How to combine several scores.** (Unsettled) The case in Chapter 2 shows that the law still has no rule. {#f6}

Where I might be wrong: this chapter will age fastest. Models are improving quickly at reading images, and “the lowest 1%” may soon be out of date.

**The limit of this chapter.** I have not checked the new tests in use in every country, and I have not assessed any commercial testing company. {.take}

## How do you read a test report? {#ch12}

::: strings
toc: How to read a report
:::

Do not ask “what number am I?” Ask “compared with whom, how big a gap counts, and what will it be used to decide?” {.law}

Six questions work for any assessment, whether it is an IQ score, a personality profile or the “talent portrait” your company hands out.

{.qs}
- **Compared with whom?** Which country, what age and what year do the norms come from? If the report does not say, treat it as unknown (Chapters 1 and 5). {#q1}
- **How wide is the range?** A proper report gives a confidence interval. If this one does not, add a few points either way in your head. Two part-scores three to five points apart usually do not differ (Chapter 2). {#q2}
- **What use does it claim?** Ask for evidence for that use. “The reliability is 0.9” is not an answer (Chapter 3). {#q3}
- **How strong is the prediction?** Ask for the correlation. At about 0.2, guessing which of two people will do better is only slightly better than a coin (Chapter 7). {#q4}
- **Scales or types?** If it gives a type, ask how close you were to the cut (Chapter 9). {#q5}
- **Who pays if the decision is wrong?** The more a decision matters, the less it should hang on one score. {#q6}

About children, just this: an assessment is useful when a teacher or parent suspects a learning difficulty and the result would change the help the child gets, and it should be done by a qualified professional; US regulations require such evaluations to use a variety of tools and never a single measure as the only basis. {#kids}

Most free online IQ tests say nothing about their norms or their error. Without those two things, the three-digit number has no meaning.

A score is a rank, measured imperfectly, once. It can help you ask questions: why is this high and that low, and would more support help? It cannot tell you who someone is or how far they will go. A good test prints its margin of error beside the number. A good user reads that line. {#sum .sum}

::: footer
**How this was written.** Written from scratch by an AI (Claude Code, claude-opus-5-6), which wrote both the Chinese and the English edition. Sources were checked one by one while writing. For many only the abstract was read, as the text says, and a few old findings are known to me only through later accounts, also marked. The models were tested against separately written simulations, printed tables and published figures. A separate AI session reviewed it independently. No professional psychologist has reviewed it. It does not replace a professional assessment.

**Main sources.** Spearman 1904 (<a href="https://psychclassics.yorku.ca/Spearman/chap5.htm">chapter five of the original</a>); <a href="https://www.govinfo.gov/content/pkg/USREPORTS-572/pdf/USREPORTS-572-701.pdf">Hall v. Florida 2014</a>; <a href="https://www.supremecourt.gov/opinions/25pdf/24-872_ec8f.pdf">Hamm v. Smith 2026</a>. Retesting: Watkins and Smith 2013, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11626988/">Breit et al. 2024</a>, Deary et al. 2013. The g factor: <a href="https://doi.org/10.1037/0033-295X.113.4.842">van der Maas et al. 2006</a>, <a href="https://doi.org/10.1016/S0160-2896(03)00062-X">Johnson et al. 2004</a>, <a href="https://doi.org/10.3390/jintelligence9030034">Conway et al. 2021</a>, <a href="https://doi.org/10.1177/10731911251412219">Canivez et al. 2026</a>. The Flynn effect: <a href="https://doi.org/10.1177/1745691615577701">Pietschnig and Voracek 2015</a>, <a href="https://doi.org/10.1073/pnas.1718793115">Bratsberg and Rogeberg 2018</a>, Dworak et al. 2023, Oberleiter et al. 2026. Schooling: <a href="https://doi.org/10.1177/0956797618774253">Ritchie and Tucker-Drob 2018</a>.

Prediction: Roth et al. 2015, Strenze 2007, <a href="https://doi.org/10.1037/apl0000994">Sackett et al. 2022</a> and <a href="https://doi.org/10.1037/apl0001159">2024</a>; against the revision, <a href="https://doi.org/10.1017/iop.2023.43">Ones and Viswesvaran 2023</a>. Personality: <a href="https://doi.org/10.1177/0956797619831612">Soto 2019</a>, <a href="https://doi.org/10.1111/jopy.12683">Zell and Lesick 2022</a>, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4104167/">Gurven et al. 2013</a>. MBTI: <a href="https://doi.org/10.1111/j.1467-6494.1989.tb00759.x">McCrae and Costa 1989</a>, <a href="https://doi.org/10.1207/S15327752JPA7801_11">Bess and Harvey 2002</a>, <a href="https://www.myersbriggs.org/research-and-library/validity-reliability/">the foundation's</a> and <a href="https://www.themyersbriggs.com/en-US/Support/MBTI-Facts">the publisher's</a> data, <a href="https://doi.org/10.1037/1065-9293.57.3.210">Pittenger 2005</a> (for McCarley and Carskadon 1983 and the 1998 manual). History: <a href="https://encyclopediavirginia.org/entries/buck-carrie-1906-1983/">Encyclopedia Virginia</a>, <a href="https://gwern.net/doc/iq/1983-snyderman.pdf">Snyderman and Herrnstein 1983</a>; against them, Samelson 1985, McPherson 1985 and Gelb et al. 1986 (the first two through <a href="https://darkwing.uoregon.edu/~hubin/3_FINAL.pdf">chapter three of Hubin's thesis</a>). The full list, with how much of each was read, is in BRIEF.md in this page's directory.
:::
