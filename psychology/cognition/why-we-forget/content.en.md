---
lang: en
---

::: strings
doc.title: Why We Forget What We Learned, and How to Make It Stick · An Interactive Essay
doc.desc: The forgetting curve, the spacing effect, how much work review takes, testing yourself versus rereading, and why “feeling that you know it” is unreliable. Every chapter uses a published model or published experimental data, marks which numbers are model output and which were measured, and says how solid each conclusion is.
nav.back: ← Knowledge Index
nav.lang: Language
:::

::: prose hero
Psychology & Cognition · An Interactive Essay {#hero.kicker .kicker tag=div i18n=text}
:::

# Why We Forget What We Learned {#hero.title}

::: prose hero-2
Why do we forget what we have learned?<br>How should we schedule review so it sticks? {#hero.sub .sub}

In one experiment, university students spent four 5-minute sessions rereading a short passage, about 14 readings in all. A week later they could write down only about four-tenths of it (Chapter 7). This essay asks a single question: **why do we forget what we have learned, and what kind of review keeps it longer?** Each chapter answers one part of that question. Each uses a published model or a set of published experimental data, and you can drag and switch the controls to see how the results change. By the end you will have four things: the shape of forgetting, why spaced review helps, how to decide how long to wait between reviews, and why your own feelings can mislead you. {#hero.lead .lead}

An AI wrote this page. How reliable psychological findings are varies a great deal, so each conclusion is marked with a confidence level, and effect sizes are given as the range reported in the literature. **The charts show two kinds of numbers: those the model calculates, and those measured in experiments**, and each chart says which it is. All models are simplifications. Their parameters come from one particular experiment or dataset, so a different person or different material would give different numbers. This page explains the mechanisms only. It does not promise any learning result, and it does not promote any method or software. Sources are listed at the bottom of the page. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: The Shape of Forgetting
ch2.title: Each Memory Decays Exponentially, but the Average Does Not
ch3.title: Four Reviews Spaced Out Beat Four Crammed Together
ch4.title: How Long to Wait Depends on How Long You Need to Remember
ch5.title: Reviews Get Spaced Further Apart
ch6.title: The More You Remember, the More You Review
ch7.title: Testing Yourself Works Better Than Rereading
ch8.title: Feeling That You Know It Is Not the Same as Remembering It
ch9.title: How Reliable Each Conclusion Is
ch10.title: Before You Study Next Time, Ask Three Questions
:::

::: prose ch1
Forgetting is fast at first and then slows down, so the loss gets smaller over time. It does not work like “losing a fixed fraction every day.” {#ch1.law .law}

In 1879 and 1880, the German psychologist Hermann Ebbinghaus ran experiments on himself. He memorized rows of meaningless syllables such as “dax, bup, loz” until he could recite them perfectly, then, after a delay, relearned the same row and recorded how much less time the relearning took. That proportion is called the **savings score**. If the first learning took 10 minutes and relearning took 6, the savings is 40%. If everything has been forgotten, the savings is 0. This covers long-term memory over days to years. For working memory and interference over seconds, see <a href="../memory-attention/">“Psychology &amp; Cognition · Attention, Memory &amp; Interference”</a>. {#ch1.p1}
:::

::: strings
dg1.aria: How savings is calculated: the first learning took 10 minutes, relearning after a delay took 6 minutes, so 4 minutes were saved, a savings of 40%
dg1.learn: First learning, until recited
dg1.t10: 10 min
dg1.relearn: After a delay, relearning until recited
dg1.t6: 6 min
dg1.saved: 4 min saved
dg1.formula: Savings = 4 ÷ 10 = 40%
dg1.cap: Ebbinghaus's “savings method” (using the example in the text): instead of asking how many items you still remember, measure how much less time relearning takes than the first learning. The more you have forgotten, the less you save.
:::

::: prose ch1-2
He tested seven delays, from 19 minutes to 31 days. His results, published in 1885, were: savings of 58.2% after 19 minutes, 33.7% after one day, and 21.1% after 31 days. Most of the loss happened in the first hour, and over the following month only another dozen or so percentage points disappeared. In 2015, Murre and Dros at the University of Amsterdam repeated the experiment using his original method (the subject was Dros himself, who studied for about 70 hours in total), and they compared it with two subjects from a German replication in 1991. The four curves look very similar. {#ch1.p2}
:::

::: prose ch1-3
### Two curves, and which one fits the four measured datasets better {#ch1.model.title}

Choose a dataset and a curve type. Drag “decay rate” to see how the curve fits the seven points, or press “Best fit” to let the program find the closest curve. The horizontal axis is logarithmic: each step to the right multiplies the time by 10. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Seven measured savings points against time, with an adjustable exponential or power-law curve
ch1.leg.data: Measured savings
ch1.leg.curve: Your curve
ch1.ctl.data: Data
ch1.data.ebb: Ebbinghaus 1885
ch1.data.mack: Mack 1991
ch1.data.seitz: Seitz 1991
ch1.data.dros: Dros 2015
ch1.ctl.family: Curve
ch1.family.exp: Exponential
ch1.family.pow: Power law
ch1.btn.fit: Best fit
ch1.ctl.decay: Decay rate
ch1.read.ssd: Sum of squared errors for this curve
ch1.read.best: The best this type of curve can reach
ch1.read.first: First point: curve / measured
ch1.read.last: 31 days: curve / measured
:::

::: prose ch1-4
For Ebbinghaus's data, the closest power law is Q ≈ 1.39 × t<sup>−0.130</sup> (t in seconds). This matches the values of 1.4 and 0.13 that Murre and Dros report in Table 5 of their paper. With the same two parameters, the best exponential has a sum of squared errors of 0.058, against 0.0024 for the power law, about 24 times larger. The exponential's problem is easy to see. It either matches the steep early drop and then falls to zero too quickly, or it matches the flat tail and gives only 0.40 at the start, where the measured value is 0.58. {#ch1.p3}

This is the pattern in this chapter. Exponential decay means that “every fixed interval of time, the remainder halves,” which is roughly how a drug's concentration falls in the blood (see <a href="../../../biology/body/body-in-balance/#ch2">“How the Body Stays in Balance,” Chapter 2, “Half-lives and plateaus”</a>). Memory does not behave that way. The first hour after learning sees a steep drop, but a day later the rate of loss is already much slower. The simplest formula describing this “slowing down” is a **power law**. On logarithmic axes a power law is a straight line, which is why psychologists often plot forgetting curves against a logarithmic time axis (for exponentials and logarithmic scales, see <a href="../../../math/algebra/exponents-logarithms/#step2">“Exponents and Logarithms,” Step 2</a>). {#ch1.p4}

A power law is not the only answer. Murre and Dros also tried a sum of two exponentials. It has four parameters, and they compared it using AIC, which penalizes extra parameters. Averaged over the four datasets, it beat the power law by 1.5 AIC units. By the convention they cite, a difference must be 2 or more to count as meaningful. They also cautioned that adding more exponential terms makes it easier to fit any curve at all. More parameters make it easier to match a handful of points; see <a href="../../../computing/ml/overfitting/">“Overfitting”</a>. They also noticed that all four datasets sit slightly above the fitted curve on day 1 or day 2 (at least one point per dataset lies more than one standard error above), like a small rebound after a night's sleep. Sleep research predicts such a rebound, but the authors say this kind of experiment needs more work before it can be confirmed, and that it cannot on this evidence be attributed to sleep. For how much sleep helps memory, see <a href="../../../health/body/what-sleep-does/#ch5">Stages of Sleep, chapter 5</a>. {#ch1.p5}

<span class="tag h">Fairly confident</span>The “fast then slow” shape has been replicated many times over more than a century. <span class="tag m">Uncertain</span>The specific formula: each of the four datasets has only one participant, the material is meaningless syllables, and the savings score is not the same as “can you recall it,” as we usually mean. All three limits how far the result can be generalized. Each dataset has only seven points, so “the power law fits better than the exponential” holds only for these datasets. It does not prove that forgetting is a power law. Young children forget faster; see [[why-we-cannot-remember-being-babies#ch4|Why Can’t We Remember Being Babies?, chapter 4]]. {#ch1.limit .take}
:::

::: strings
ch1.unit.half: Memory half-life {v}
ch1.unit.a: Exponent a = {v}
ch1.cv.x: Time since first learning (log scale)
ch1.cv.y: Savings
ch1.cv.t20m: 20 min
ch1.cv.t1h: 1 hour
ch1.cv.t9h: 9 hours
ch1.cv.t1d: 1 day
ch1.cv.t6d: 6 days
ch1.cv.t31d: 31 days
ch1.say.off: This curve's sum of squared errors is <em>{ssd}</em>, which is {x} times the best this type of curve can do ({best}). Press “Best fit” to see how closely it can match.
ch1.say.expbest: This is the closest exponential curve, with a sum of squared errors of <em>{ssd}</em>, which is {ratio} times the best power law ({pbest}). It gives only {f1} at the first point, where the measured value is {d1}: to match the flat tail after the first drop, an exponential cannot also follow the steep early fall.
ch1.say.expclose: This is the closest exponential curve, with a sum of squared errors of <em>{ssd}</em>, only {ratio} times the best power law ({pbest}). This dataset's last point is especially low (only {dlast} left at 31 days), which pulls the tail down, so both curve types fit poorly.
ch1.say.powbest: This is the closest power law: savings ≈ {mu} × t<sup>−{a}</sup> (t in seconds), with a sum of squared errors of <em>{ssd}</em>. With the same two parameters, the best exponential has an error {ratio} times larger.
:::

::: prose ch2
If every memory decays exponentially at its own rate, but the rates differ a lot, then averaging them gives a curve with a long, slowly falling tail, shaped like a power law. {#ch2.law .law}

The curve in the previous chapter is an average over many experiments on a whole row of syllables. Within a row of thirteen syllables, the first two and the last three are almost never forgotten, while those in the middle are forgotten fastest (Murre and Dros measured this in their replication). The same is true of the words you study: some are still remembered a month later, while others are gone the next day. {#ch2.p1}

Suppose each memory on its own decays exponentially, with its own memory half-life. The fast ones disappear quickly, leaving mainly the slow ones. As time goes on, the memories that remain are, on average, more resistant to forgetting, so the overall curve falls more and more slowly. {#ch2.p2}
:::

::: strings
dg2.aria: Twelve memories grouped by how fast they fade, in three colours: 12 learned, 8 left after 1 day, 4 left after 7 days, and most of the rest slow to fade
dg2.d0: Learned
dg2.d1: After 1 day
dg2.d7: After 7 days
dg2.n12: 12 items
dg2.n8: 8 items
dg2.n4: 4 items
dg2.fast: Fast
dg2.mid: Medium
dg2.slow: Slow
dg2.cap: Schematic, not to scale: each dot is one memory, its colour shows how fast it fades, and dashed circles mark those already forgotten. The fast ones go first, and the survivors are increasingly slow. So a third is gone by day 1, and then only half of what remains disappears over the next six days: the overall loss keeps slowing down.
:::

::: prose ch2-2
### The average of many exponential curves {#ch2.model.title}

Drag “spread of rates” to see how the thin lines (individual memories) and the thick line (the average) change. When the spread is 0, every memory forgets at the same rate, and the average is a single exponential. The larger the spread, the longer the average curve's tail. The dashed line is a single exponential with the same average speed but no spread. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Twenty-four thin exponential decay curves, their average (thick line), and a single exponential with the same average speed (dashed line)
ch2.leg.items: Individual memories
ch2.leg.mean: Average
ch2.leg.single: Single exponential
ch2.ctl.half: Memory half-life (by average speed)
ch2.ctl.cv: Spread of rates
ch2.btn.reseed: Draw a new set of memories
ch2.read.d1: Average: still remembered after 1 day
ch2.read.d7: Average: after 7 days
ch2.read.d30: Average: after 30 days
ch2.read.single: Single exponential: after 30 days
:::

::: prose ch2-3
There is an exact result here. If decay rates across memories follow a gamma distribution, the average curve is exactly (1 + t/β)<sup>−α</sup>. It is roughly exponential at first and becomes a power law later, and the smaller α is (the larger the spread), the flatter the tail. Fix the half-life corresponding to the average speed at 1 day. With no spread, after 30 days the remainder is 2<sup>−30</sup>, essentially 0. With a coefficient of variation of 1, 4.6% remains. With a coefficient of variation of 2, 33% remains. {#ch2.p3}

So the good fit of the power law in Chapter 1 does not necessarily mean that each individual memory decays as a power law. Murre and Dros also point out that Ebbinghaus's curve is itself an average over syllables in different positions within a row, some learned very firmly and some barely learned. They say this “may explain part of the shape of the curve.” The FSRS scheduler in Chapter 5 uses a forgetting curve of the form (1 + F·t/S)<sup>−0.1542</sup> (0.1542 is the default value). Read through this chapter's lens, that corresponds to a coefficient of variation of about 2.5. {#ch2.p4}

This average curve can also be read another way: pick one memory at random and ask how long it lasts. The answer is a distribution whose tail thins according to a power law (called a Lomax distribution in statistics). Most memories fade quickly, while a few last a very long time. This is the long tail discussed in <a href="../../../probability/everyday/numbers-lie/#c8">“Numbers Don't Lie, but the Conclusions Can Be Wrong,” Chapter 8</a>: extreme values pull the mean upward, and the median better represents the “typical” case. Once the coefficient of variation exceeds 1 (α below 1), “how long a memory lasts on average” is infinite in mathematical terms, and only the median remains meaningful. Stock-price moves in finance have similar power-law tails, known as fat tails; see <a href="../../../probability/stochastic/random-walks/#ch5">“Random Walks and Brownian Motion,” Chapter 5</a>. {#ch2.p5}

Machines forget too, following rules that people have written. When a CPU cache is full, a replacement policy chooses a line to evict (<a href="../../../computing/systems/how-cpu-caches-work/#ch4">“How CPU Caches Work,” Chapter 4</a>). Redis's LFU keeps an access counter for each key, the counter decays over time, and keys that are no longer accessed gradually “cool down” and are evicted first when memory runs short (<a href="../../../computing/software/how-redis-answers-in-microseconds/#ch8">“How Redis Responds in Microseconds,” Chapter 8</a>). Linear-attention models compress everything they have read into a fixed-size matrix, and when too much is written, old content blurs (<a href="../../../computing/ml/how-hybrid-attention-remembers/#ch3">“How Hybrid Attention Remembers Long Texts,” Chapter 3</a>). Gated DeltaNet's approach is to multiply the whole memory by a decay gate smaller than 1 at each step (<a href="../../../computing/ml/how-hybrid-attention-remembers/#ch5">same essay, Chapter 5</a>). If the gate is fixed, what remains follows an exponential curve. These are only analogies: how machines forget is designed, while how people forget is measured. {#ch2.p6}

<span class="tag h">Fairly confident</span>The mathematics is exact: the average of a gamma distribution is this curve. <span class="tag l">Only one explanation</span>This chapter does not prove that real memory rates follow a gamma distribution, or that individual memories really decay exponentially. It shows only that seeing a power-law average does not by itself imply that each individual memory is a power law. {#ch2.limit .take}
:::

::: strings
ch2.unit.days: {v} days
ch2.cv.x: days
ch2.cv.y: Proportion still remembered
ch2.say.none: Spread of 0: every memory has a half-life of {h} days, so the average curve is this exponential itself, with <em>{s30}</em> remaining after 30 days.
ch2.say.same: With a spread this small, both the average and the single exponential have almost entirely faded after 30 days (both at <em>{m30}</em>), and the average curve still looks very close to an exponential. Only when the spread is made larger does the tail become noticeably longer.
ch2.say.some: After 30 days, the average still has <em>{m30}</em> remaining, while a single exponential with the same average speed has only {s30}. The longer the time, the bigger the gap between the two. Well beyond {beta} days, each 10-fold increase in time multiplies the average by roughly 10<sup>−{alpha}</sup>.
ch2.say.wide: The spread is very large: after 30 days the average still has <em>{m30}</em> remaining, against {s30} for a single exponential. At this point the average curve's tail is very flat, close to the forgetting curve used by the scheduler in Chapter 5 (where the exponent 0.1542 corresponds to a coefficient of variation of about 2.5).
:::

::: prose ch3
With the same number of reviews, spacing them out leads to better retention over time than doing them all in one go. This is the spacing effect. {#ch3.law .law}

For one word, you can read it four times in one evening, or once a day over four days. The time spent is the same. If the test is five minutes away, the four readings in one go may be better. If the test is in a week, the result reverses. {#ch3.p1}

Why? One well-known explanation comes from the cognitive architecture ACT-R. Pavlik and Anderson (2003) used it to fit an experiment on Japanese–English vocabulary. Each practice trial leaves a “memory trace,” and the trace's strength decays over time following a power law, as in Chapter 1. The new idea is this: **how fast the trace from one practice session decays depends on how strong your memory is at the moment of practice**. Practicing when the item is still fresh produces a new trace that decays quickly. Practicing after a delay, when you have become a bit rusty, produces a trace that decays slowly. {#ch3.p2}
:::

::: strings
dg3.aria: Two schedules, four practice trials each: massed, the decay rate on the 4th trial is 0.41 and recall after one week is 0.10; once a day, the decay rate is 0.28 and recall after one week is 0.31 (ACT-R model)
dg3.massed: Crammed: 30 s apart
dg3.test: Test after 1 week
dg3.dM: 4th trial: d = 0.41
dg3.pM: 0.10
dg3.spaced: Once a day
dg3.dS: 4th trial: d = 0.28
dg3.pS: 0.31
dg3.axis: Time → (schematic, not to scale)
dg3.cap: ACT-R model (parameters from Chapter 3): each dot is a practice trial, and each trial leaves a memory trace whose decay rate is d. When crammed, the 4th trial happens while the item is still fresh, so d is large and the trace fades quickly. With one trial a day, d is small. On the right is the recall probability for a test one week later, also model output. The time axis is schematic only.
:::

::: prose ch3-2
### ACT-R activation model: the same number of practice trials, different spacing {#ch3.model.title}

Choose the number of practice trials and the gap between them, then drag “test in how many days.” The gold line is your schedule. The teal line is the same number of trials with each one only 30 seconds apart, i.e. “crammed.” The two points on the left are the results of a test 5 minutes after the final practice trial. The small chart below compares eight gaps side by side: at the test time you chose, which gap works best. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Recall probability over time, from the ACT-R model: your review schedule and the crammed schedule
ch3.leg.yours: Your schedule
ch3.leg.massed: Crammed (30 s apart)
ch3.model.aria2: Recall probability for eight review gaps at the same test time
ch3.ctl.n: Number of practice trials
ch3.ctl.ri: Test in how many days
ch3.ctl.gap: Gap between trials
ch3.gap.30: 30 seconds
ch3.gap.600: 10 minutes
ch3.gap.1d: 1 day
ch3.gap.2d: 2 days
ch3.gap.4d: 4 days
ch3.gap.7d: 7 days
ch3.gap.14d: 14 days
ch3.gap.30d: 30 days
ch3.read.yours: Your schedule, at the test:
ch3.read.massed: Crammed, at the test:
ch3.read.now: 5 min later: yours / crammed
ch3.read.best: Best gap for this test
:::

::: prose ch3-3
The default is 4 practice trials, one per day, with a test one week later. The model gives a recall probability of 0.31. With the same 4 trials but only 30 seconds apart, the probability is only 0.10. But if the test comes 5 minutes after practice, the crammed schedule is better: 0.82 versus 0.76. The reason lies in the trace left by the 4th practice trial. When crammed, its decay rate is 0.411. With one practice a day, it is only 0.281. The more familiar the item is when you practice it, the more that practice is “wasted.” {#ch3.p3}

Now drag “test in how many days” again. With 4 practice trials and a test tomorrow, the best of the eight gaps is 10 minutes. With a test in one week, the best is 2 days. With a test in one month, the best becomes 14 days. The later the test, the longer the best gap. The next chapter checks this against real data. {#ch3.p4}

The conclusion itself (spaced practice beats massed practice) is one of the most robust findings in psychology. Cepeda and colleagues' 2006 review found 839 comparisons across 317 experiments in 184 articles. As for why, ACT-R's “the more familiar, the faster the new trace decays” is only one of several explanations. Other theories hold that spacing makes each learning episode more varied, or that every review requires more effort to retrieve the item. {#ch3.p5}

<span class="tag h">Very confident</span>The spacing effect exists. <span class="tag m">Uncertain</span>The specific numbers: the model parameters a = 0.167, c = 0.232, s = 0.252, τ = −0.669 and h = 0.031 were fitted by Pavlik and Anderson to one experiment (40 people, Japanese–English vocabulary, tested after a 1-day or 7-day delay). This is one parameter set, not an agreed range. “Two practice sessions more than an hour apart count as two sessions, and the time between sessions is multiplied by h” is a simplification of this model. Test times beyond 7 days are extrapolations. The numbers in the charts are model output, not measurements. For using spacing to learn foreign words, see [[why-learning-a-language-is-hard#ch6|How Long Does It Take to Learn a Language, and Why Is It Hard for Adults?, chapter 6]]. {#ch3.limit .take}
:::

::: strings
ch3.unit.times: {v} times
ch3.unit.days: {v} days
ch3.unit.day1: 1 day
ch3.cv.x: Days since the last practice trial
ch3.cv.y: Recall probability (model)
ch3.cv.now: 5 min
ch3.cv2.y: At the test
ch3.say.massed: You have chosen the crammed schedule. Tested 5 minutes later, the model gives <em>{now}</em>. By day {ri} only {p} remains. For this test time, the model's best gap is {best}, reaching {bp}.
ch3.say.cross: Tested 5 minutes after practice, the crammed schedule is better ({mnow} versus {now}). By day {ri}, your schedule pulls ahead: <em>{p}</em> versus {m}. This is the crossover that is typical of the spacing effect.
ch3.say.both: Whether the test is 5 minutes later ({now} versus {mnow}) or on day {ri} (<em>{p}</em> versus {m}), your schedule is better.
ch3.say.worse: Tested on day {ri}, your schedule (<em>{p}</em>) does worse than the crammed one ({m}). The gap is too long: the earlier traces have faded almost completely before the next practice trial. For this test time, the model's best gap is {best}.
ch3.say.crossbest: Tested 5 minutes after practice, the crammed schedule is better ({mnow} versus {now}). By day {ri}, your schedule pulls ahead: <em>{p}</em> versus {m}. And at this test time, the {gap} you chose is the best of the eight gaps.
ch3.say.same5: Tested 5 minutes after practice, the two schedules are about equal ({now} and {mnow}). By day {ri}, your schedule is clearly better: <em>{p}</em> versus {m}.
ch3.say.tie: Tested on day {ri}, your schedule (<em>{p}</em>) and the crammed one ({m}) are about equal. For this test time, the model's best gap is {best}, reaching {bp}.
ch3.gapS.0: 30 s
ch3.gapS.1: 10 min
ch3.gapS.2: 1 day
ch3.gapS.3: 2 days
ch3.gapS.4: 4 days
ch3.gapS.5: 7 days
ch3.gapS.6: 14 days
ch3.gapS.7: 30 days
:::

::: prose ch4
The best review gap grows with how long you need to remember, but it takes up a shrinking share of that period. {#ch4.law .law}

How long should you wait between reviews if you need to remember something for a test one week away, versus one year away? In 2008, Cepeda, Vul, Rohrer, Wixted and Pashler recruited 1,354 people online. Each person learned 32 trivia facts (for example, “Which European country most likes spicy Mexican food? Norway”), studying until they had answered each one correctly once. After a delay of 0 to 105 days, they reviewed the facts once more. After a further delay of 7, 35, 70 or 350 days, they took a final test. {#ch4.p1}
:::

::: strings
dg4.aria: Procedure of Cepeda et al. 2008: first learning, a gap of 0 to 105 days, second learning, a retention period of 7, 35, 70 or 350 days, and a final test
dg4.s1: 1st learning
dg4.s1b: 32 facts, each right once
dg4.gap: Gap: 0 to 105 days
dg4.s2: 2nd learning
dg4.s2b: Each fact, twice more
dg4.ri: Retention period: 7, 35, 70 or 350 days
dg4.test: Final test: recall first, then five choices
dg4.cap: The procedure of Cepeda et al. 2008 (schematic, not to scale): 1,354 people were each randomly assigned to one of 26 combinations of gap and retention period. Only two intervals varied: how long between the two learning sessions, and how long after the second session before the final test.
:::

::: prose ch4-2
### Cepeda et al. 2008 measured data: spacing and retention period {#ch4.model.title}

Choose how long you need to remember (the number of days between the last review and the final test). The top chart shows this group's final recall scores at each gap. The points are read from Figure 3a of the paper (error about ±0.02), and the lines only connect them. The bottom chart shows how the best gap changes with the retention period. Gold dots are the optimal values from the paper's spline interpolation. Hollow circles are the best of the gaps actually tested. The teal line is the paper's fitted ridgeline of optimal gaps. The purple dashed line is the ACT-R model from the previous chapter, applied to the same experimental design. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Final recall as a function of the gap between two learning sessions, for four retention periods (measured)
ch4.model.aria2: Best gap as a function of retention period: measured, the paper's fitted surface, and the ACT-R model
ch4.leg.spline: Measured: interpolated optimum
ch4.leg.tested: Measured: best tested
ch4.leg.surface: Paper's fitted surface
ch4.leg.actr: ACT-R model (Chapter 3)
ch4.ctl.ri: How long to remember
ch4.ri.7: 7 days
ch4.ri.35: 35 days
ch4.ri.70: 70 days
ch4.ri.350: 350 days
ch4.read.tested: Best of the gaps tested
ch4.read.spline: Interpolated optimum (share of period)
ch4.read.gain: Extra retention versus a zero gap
ch4.read.actr: Optimum from the ACT-R model
:::

::: prose ch4-3
The best gaps measured for the four retention periods were 1, 11, 21 and 21 days. The paper fits a smooth curve through the points with splines, and the resulting optima are about 3, 8, 12 and 27 days, which are 43%, 23%, 17% and 8% of the retention period. Compared with back-to-back sessions, the best gap adds 10%, 59%, 111% and 77% to final recall. The pattern is: **the longer you need to remember, the longer the best gap, but its share of the retention period shrinks**, from about four-tenths for a week to under one-tenth for a year. {#ch4.p2}

The chart also shows a second point. The curve is steep to the left of the optimum and gentle to the right. Making the gap too short costs much more than making it too long. The authors note that a gap somewhat longer than the optimum costs far less than one somewhat shorter. So when you are unsure, a longer gap is the safer choice. {#ch4.p3}

Look at the purple line in the lower chart. When the ACT-R model from the previous chapter (with the same parameters) is applied to this experiment, it too says that the longer the retention period, the longer the best gap. But its optimal gap stays at roughly four-tenths to half of the retention period throughout, and it does not shrink to under one-tenth as the data do. This matches the authors' own remarks: they simulated the Pavlik and Anderson model and could not fit both “the optimal gap grows” and “its share shrinks” at once. The teal line is the authors' own fitted surface. At 350 days it gives an optimal gap of 23.6 days, about 7%, consistent with the “23 days, 7%” in the paper. But at 7 days it gives an optimum of about 5 days, longer than the 3 days from the interpolation. {#ch4.p4}

<span class="tag h">Fairly confident</span>The direction: the optimal gap grows with the retention period. Cepeda's 2006 review saw this in many short-term experiments. <span class="tag m">Uncertain</span>The specific percentages: only this one large study measured them. The material was trivia, the participants were online volunteers, each condition had 23 to 79 people, and there was only one review before the final test. The points in the chart were read off the paper's figure by me, and are not numbers the authors published. The optimal gaps and gain percentages in the text are the paper's own figures. {#ch4.limit .take}
:::

::: strings
ch4.unit.days: {v} days
ch4.unit.pct: {v} days ({p}%)
ch4.unit.gain: {v}%
ch4.cv.x: Days between the two learning sessions
ch4.cv.y: Final recall (measured)
ch4.cv2.x: How long to remember (days, log)
ch4.cv2.y: Optimal gap (days, log)
ch4.cv2.half: 50% of the period
ch4.cv2.tenth: 10%
ch4.say.ri: To remember for {ri} days: among the gaps tested, <em>{tested}</em> days works best. The paper's interpolated optimum is about {spline} days, which is {pct}% of the retention period. Compared with two sessions back to back (gap 0), the best gap adds {gain}% to final recall. The ACT-R model from the previous chapter gives an optimum of {actr} days here, {apct}% of the period.
:::

::: prose ch5
Reviewing a memory just as it is about to fade makes it more stable, so the next review can wait longer. The gaps between reviews keep growing. {#ch5.law .law}

Combining Chapters 3 and 4 suggests a practice: rather than reviewing on fixed days, calculate when a memory will drop to a certain level, and review before that. Spaced-repetition software such as Anki works this way. This chapter uses version 6 of the open-source scheduler **FSRS**. It gives each memory two numbers: **stability S** (how many days until the probability of recall falls to 90%) and **retrievability R** (the probability of recalling it right now). Splitting “how firmly it is held” from “can I recall it at this moment” into two numbers goes back to the two-component idea of long-term memory proposed in 1995 by Woźniak (the author of SuperMemo) and colleagues. {#ch5.p1}

FSRS's rules can be written as follows. The forgetting curve is R = (1 + F·t/S)<sup>−0.1542</sup>, the “average of many exponentials” from Chapter 2. After a successful review, S is multiplied by a factor greater than 1. **The lower R is at the moment of review (the closer to forgetting), the larger the factor**. This is the spacing effect from Chapter 3, written in a different form. If a review fails to recall the item, S drops sharply. You set a “target retention,” for example 90%, and the scheduler puts the review on the day R falls to 90%. {#ch5.p2}
:::

::: strings
dg5.aria: The FSRS cycle: after a review, retrievability returns to 100% and then falls over time. The review happens when it reaches the target retention, the result rewrites stability, and the cycle returns to the start
dg5.b1: Reviewed: R = 100%
dg5.decay: R falls over time
dg5.b2: R hits target: review
dg5.good: Recalled: S grows
dg5.again: Missed: S drops
dg5.cap: One turn of FSRS (schematic): each card keeps only two numbers, stability S and retrievability R. R falls over time, and the card is reviewed when it reaches the target retention you set. The result of the review rewrites S, R returns to 100%, and the next turn begins.
:::

::: prose ch5-2
### One card over a year: FSRS-6 review schedule {#ch5.model.title}

Drag “target retention.” The curve shows this card's retrievability R (model output). Each time it reaches the target line, the card is reviewed. After each review, R returns to 100%, and then it falls more slowly. The model assumes that the item is recalled every time. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Retrievability of one card over a year: a sawtooth curve that returns to the peak after each review, with gaps that grow longer
ch5.leg.r: Retrievability R
ch5.leg.target: Target retention
ch5.leg.review: Review
ch5.ctl.r: Target retention
ch5.read.n: Reviews in one year
ch5.read.first: First gap
ch5.read.last: Last gap within the year
ch5.read.s: S after the last review
:::

::: prose ch5-3
At a target of 90%, after learning, reviews fall on days 2, 13, 59 and 222: 4 times in one year. Raise the target to 97% and reviews fall on days 1, 3, 7, 14, 27, 49, 85, 143 and 233, 9 times in one year. The gaps grow longer and longer. This pattern is called **expanding intervals**. It is not an arbitrary rule like “1, 2, 4, 7, 15 days.” It follows from “review just as the memory is about to fade” together with “the closer to forgetting, the more a review gains.” {#ch5.p3}

Note that this chart assumes every review succeeds. In practice, at a 90% target, roughly one review in ten fails. The card's stability then drops and the gaps become short again. The next chapter combines hundreds or thousands of cards, failures included. {#ch5.p4}

<span class="tag m">Uncertain</span>FSRS is an engineering model, not a law derived from psychology experiments. This page uses its default parameters (21 of them, taken from the open-source implementation py-fsrs). Its developers trained the algorithm on the review records of many Anki users. I have not verified which dataset the default parameters were trained on. This page simplifies the model: it counts only “recalled” and “not recalled,” with no same-day relearning steps and no random noise. When you use the software yourself, it refits the parameters to your own review history, so the numbers will differ. FSRS-6 also adjusts the forgetting-curve exponent (0.1542 here) for each person's records. As of 2026-12-02, the open-source implementation py-fsrs (v6.3.4, released 2026-11-29) still uses FSRS-6. The developers' public benchmark (srs-benchmark) already lists the next version, FSRS-7, whose forgetting curve takes a form with more parameters. {#ch5.limit .take}
:::

::: strings
ch5.unit.times: {v} times
ch5.unit.days: {v} days
ch5.cv.x: Day
ch5.cv.y: Retrievability R (model)
ch5.say.some: Target {r}%: after learning, this card is reviewed on day <em>{days}</em>, {n} times in one year. The gaps stretch from {first} days to {last} days.
:::

::: prose ch6
The daily review load grows with the number of items learned, but more and more slowly. The closer the target retention is to 100%, the faster the load rises. {#ch6.law .law}

Expanding intervals sound effortless: each card needs fewer reviews over time. But new cards keep arriving every day, and each one still needs reviewing for many years. How many reviews do you have to do each day? And how much more work does it cost to remember a little more? {#ch6.p1}
:::

::: prose ch6-2
### Thousands of cards: how many reviews per day (FSRS-6 simulation) {#ch6.model.title}

Set the number of new cards per day and the target retention, and see the number of reviews per day over three years (7-day average). Whether each review succeeds is decided randomly, with probabilities given by the model. The random seed is fixed, so results are reproducible. The grey dashed line shows the review load at a 90% target, for comparison. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: Reviews per day over three years: the current setting compared with a 90% target
ch6.leg.now: Current setting
ch6.leg.base: 90% target
ch6.ctl.n: New cards per day
ch6.ctl.r: Target retention
ch6.read.y1: Reviews per day at the end of year 1
ch6.read.y3: Reviews per day at the end of year 3
ch6.read.total: Total reviews in year 1
ch6.read.known: Still recalled at the end of year 3
:::

::: prose ch6-3
The default setting is 20 new cards per day with a 90% target. The simulation gives about 150 reviews per day at the end of year 1, and about 220 at the end of year 3. The review load keeps climbing, but more and more slowly. Over three years, the number of cards learned is three times the number at the end of year 1, while the daily review load has risen by only about half. It never fully levels off, because every card keeps owing its next review, only further and further in the future. The review load is roughly proportional to the number of new cards per day: double the new cards, and the reviews roughly double too. {#ch6.p2}

Now raise the target from 90% to 97%. The daily review load at the end of year 1 rises from about 150 to about 310, and the total number of reviews in year 1 is 2.3 times the original. Yet the share recalled after three years only rises from 95% to 99%. The reason is in Chapter 5: a higher target means shorter gaps for each card, so the number of reviews in one year rises from 4 to 9. The last few percentage points are the most expensive. {#ch6.p3}

<span class="tag m">Uncertain</span>All these numbers are model output, not anyone's measured workload. Real review load also depends on the difficulty of the cards, your own forgetting rate, repetition on the day you learn new cards, and whether you review on schedule. In the model, cards never “graduate,” and reviews you do incidentally while using the material are not counted. What the model can show is the proportions: the review load is roughly proportional to new cards per day, and a target closer to 100% is more expensive. {#ch6.limit .take}
:::

::: strings
ch6.unit.cards: {v} cards
ch6.unit.per: about {v} times
ch6.unit.total: {v} times
ch6.unit.pct: {v}%
ch6.cv.x: Year
ch6.cv.y: Reviews per day (7-day average)
ch6.say.base: With a 90% target and {n} new cards per day: at the end of year 1, about <em>{y1}</em> reviews per day are needed; at the end of year 3, about {y3}. After three years, about {known}% of the cards you have learned are still recalled.
ch6.say.up: Target {r}%: about <em>{y1}</em> reviews per day at the end of year 1, which is {x} times the load at a 90% target. The share recalled after three years rises from {kb}% to {known}%. Those few extra percentage points cost {x} times the review load.
ch6.say.near: Target {r}%: very close to the 90% target. About <em>{y1}</em> reviews per day at the end of year 1 (about {yb} at 90%), and {known}% recalled after three years ({kb}% at 90%). A gap this small is about as large as the random variation in the simulation.
ch6.say.down: Target {r}%: about <em>{y1}</em> reviews per day at the end of year 1, only {x} times the load at a 90% target. But the share recalled after three years falls from {kb}% to {known}%.
:::

::: prose ch7
After reading a passage, closing the book and trying to write it out helps you remember more a week later than rereading does. But on a test five minutes later, rereading has a slight edge. {#ch7.law .law}

When reviewing, most people reread their notes or textbook. The alternative is to close the book and try to recall the material, even if you cannot get it all and no one checks your answers. Which works better? {#ch7.p1}

In 2006, Roediger and Karpicke had university students read two popular-science passages of a little over two hundred English words each (about the sun and sea otters), scored by breaking each into 30 “idea units.” In Experiment 1, each passage was first read for 7 minutes. Then one passage was reread for 7 minutes, and the other was followed by a 7-minute free-recall test with no feedback. The students were then divided into three groups, tested after 5 minutes, 2 days or 1 week. In Experiment 2, students studied one passage in four 5-minute sessions, in one of three schedules: all four sessions spent reading (SSSS, called “4 reading sessions” below), three reading sessions and one test (SSST, “3 reading + 1 test”), or one reading session and three tests (STTT, “1 reading + 3 tests”). The final test came 5 minutes or 1 week later. In a 5-minute session, people read the passage on average about three and a half times. {#ch7.p2}
:::

::: strings
dg6.aria: Three schedules in Roediger and Karpicke's Experiment 2: 4 reading sessions, 3 reading + 1 test, 1 reading + 3 tests; recall after one week was 40%, 56% and 61%
dg6.phase: 4 × 5 min
dg6.week: 1 week
dg6.r1: SSSS
dg6.S: S
dg6.a1: 40%
dg6.r2: SSST
dg6.T: T
dg6.a2: 56%
dg6.r3: STTT
dg6.a3: 61%
dg6.final: Final test 5 min or 1 week later
dg6.cap: The three schedules in Roediger and Karpicke 2006, Experiment 2 (schematic): each cell is 5 minutes. “S” (study) is rereading the passage repeatedly within those 5 minutes (about three and a half times on average). “T” is closing the book and writing out what you can recall, with no feedback. On the right is the recall percentage after one week (measured).
:::

::: prose ch7-2
### Roediger and Karpicke 2006: rereading and self-testing (measured data) {#ch7.model.title}

Choose the experiment and the final test delay. The lines show each group's recall percentage against test delay. The vertical bar marks the delay you chose. There is no model here: all the values are averages reported in the paper. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Recall percentage for each study method at different test delays (measured)
ch7.ctl.exp: Experiment
ch7.exp.1: Experiment 1 (120 people)
ch7.exp.2: Experiment 2 (180 people)
ch7.ctl.delay: Final test
ch7.delay.5min: After 5 min
ch7.delay.2d: After 2 days
ch7.delay.1w: After 1 week
ch7.read.diff: Test minus reread
:::

::: prose ch7-3
Results of Experiment 1: after 5 minutes, the reread group recalled 81% and the tested group 75%. After 2 days, the figures were 54% versus 68%. After 1 week, 42% versus 56%. What the tested group remembered after one week is about the same as what the reread group remembered after two days (56% and 54%). Experiment 2 is more extreme. After one week, the 1-reading + 3-test group recalled 61%, while the 4-reading-session group recalled only 40%. The latter had read the full text 14.2 times in total, against 3.4 times for the former. Measured as the proportion of the 5-minute score forgotten over one week, the 4-reading-session group lost 52%, the 3-reading + 1-test group lost 28%, and the 1-reading + 3-test group lost only 14%. {#ch7.p3}

This is called the **testing effect**, also known as retrieval practice. Two points are worth noting. First, the test gave no feedback, so the tested groups only “reviewed” the roughly seven-tenths of the material they could recall, and still won. Second, the 5-minute result is the reverse, which matches the massed review in Chapter 3: a method that looks better in the short term can be worse in the long term. The psychologist Bjork called methods that are harder in the moment but better over time **desirable difficulties**. {#ch7.p4}

This is not a single study. Rowland's 2014 meta-analysis pooled 61 studies with 159 effect sizes. Testing compared with rereading had an average effect of g = 0.50 (95% confidence interval 0.42–0.58). The effect was larger when the final test came more than a day later (g = 0.69) and smaller within a day (g = 0.41). Yang and colleagues' 2021 review pooled 222 classroom studies with 48,478 students. The overall average effect of classroom quizzes compared with various controls was g ≈ 0.50. But the control matters: compared with doing nothing or an unrelated task, g ≈ 0.61; compared with rereading, g ≈ 0.33; compared with other study methods that require active processing (such as concept mapping), only about 0.10, not statistically significant. Feedback after a quiz makes the effect larger (g ≈ 0.54 with feedback, 0.37 without). {#ch7.p5}

<span class="tag h">Very confident</span>For tests more than a day later, self-testing beats rereading. This has been repeated many times, including in classrooms. <span class="tag m">Uncertain</span>Over a few minutes, which method wins is not consistent. Rowland notes that results for this short interval vary across studies. Rowland also found signs of possible publication bias (published studies show larger effects), so the average effect may be somewhat overstated. Roediger and Karpicke used short passages and free recall. With problem solving or skills, the effect size may differ. {#ch7.limit .take}
:::

::: strings
ch7.cond.SS: Reread
ch7.cond.ST: Tested once
ch7.cond.SSSS: 4 reading sessions
ch7.cond.SSST: 3 reading + 1 test
ch7.cond.STTT: 1 reading + 3 tests
ch7.unit.pct: {v}%
ch7.unit.pp: {v} percentage points
ch7.cv.y: Recall percentage (measured)
ch7.say.e1.5min: Tested 5 minutes later, the reread group remembered more: <em>{ss}%</em> versus {st}%. Immediately after reading, extra rereading really does help.
ch7.say.e1.2d: Tested 2 days later, the result reverses: the group that was tested remembered more, <em>{st}%</em> versus {ss}%, a gap of {diff} percentage points.
ch7.say.e1.1w: Tested 1 week later, the group that was tested remembered more: <em>{st}%</em> versus {ss}%, a gap of {diff} percentage points. What the tested group remembered after one week is about the same as what the reread group remembered after two days ({ss2}%).
ch7.say.e2.5min: Tested 5 minutes later, the more reading, the higher the score: <em>{a}%</em> for 4 reading sessions, {b}% for 3 reading + 1 test, and {c}% for 1 reading + 3 tests.
ch7.say.e2.1w: Tested 1 week later, the order is completely reversed: <em>{c}%</em> for 1 reading + 3 tests, {b}% for 3 reading + 1 test, and only {a}% for 4 reading sessions. The 4-reading-session group read the full passage {ra} times in total, while the 1-reading + 3-test group read it only {rc} times.
:::

::: prose ch8
Study methods that feel smooth in the moment (rereading, massed practice) often lead people to overestimate what they will remember a week later. Methods that feel harder can produce better long-term retention. {#ch8.law .law}

If spacing and self-testing are this useful, why do most people still reread their notes several times the night before an exam? One reason is that **the feeling of “I've got it” comes from how easily the material reads right now, not from how much will still be there a week later**. On the fourth reread, every sentence looks familiar, so you naturally feel you know it. Statements you have heard before seem truer for a similar reason; see <a href="../why-we-believe-wrong-things/#ch5">Confirmation Bias and the Dunning–Kruger Effect, chapter 5</a>. {#ch8.p1}
:::

::: prose ch8-2
### Predictions and results (measured data) {#ch8.model.title}

Switch between two studies to compare which method learners thought was better with which one actually was. All the numbers are reported in the papers. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Learners' self-judgments compared with actual performance (measured)
ch8.ctl.study: Study
ch8.study.rk: Roediger & Karpicke 2006
ch8.study.kb: Kornell & Bjork 2008
:::

::: prose ch8-3
After Experiment 2, Roediger and Karpicke asked each person to predict, on a scale of 1 to 7, how much they would remember a week later. The 4-reading-session group averaged 4.8, the 3-reading + 1-test group 4.2, and the 1-reading + 3-test group 4.0. Their actual results a week later were 40%, 56% and 61%. The most confident group did the worst on the test. {#ch8.p2}
:::

::: strings
dg7.aria: Kornell and Bjork's design: in blocked study, one painter's pictures appear together. In interleaved study, pictures by different painters are mixed. The test asks who painted a picture you have not seen before
dg7.massed: Blocked: one painter's pictures together
dg7.spaced: Interleaved: mixed with other painters' pictures
dg7.test: Test: a picture you have not seen
dg7.q: ?
dg7.guess: Who painted this?
dg7.cap: Kornell and Bjork 2008 design (schematic): each square is a landscape painting, and the colour represents the painter. Each painter contributed 6 paintings. For half the painters the pictures were studied in a block, and for the other half they were interleaved. The test used new paintings the students had not seen.
:::

::: prose ch8-4
Kornell and Bjork's 2008 study was more direct. 120 university students looked at landscape paintings by 12 painters, 6 paintings per painter. For half the painters, their paintings were studied in a block (massed). For the other half, their paintings were interleaved with those of other painters (interleaved, which means spaced). They then looked at new paintings they had not seen before and guessed who had painted each one. On the first block of test paintings, the proportion correct was 0.61 for interleaved study and 0.35 for blocked study. 78% of people did better under the interleaved condition, yet 78% also said after the test that blocked study was equally good or better. Taking the two experiments together, 85% of people were at least as good with interleaved study, while 83% thought blocked study was at least as good. {#ch8.p3}

This is why the schedulers in Chapters 5 and 6 are useful: they do not ask whether you feel you know the material. They test you on the day it matters. It is also why Chapter 7's “rereading wins on a test 5 minutes later” can mislead you. What you see when you check yourself right after studying is exactly that short-term advantage. If the score you check right after studying becomes your goal, it will reward rereading. Once a measure becomes a target, it stops measuring what it was meant to measure. This is a small example of <a href="../../../probability/everyday/numbers-lie/#c9">Goodhart's law</a>. {#ch8.p4}

It helps to think about this in terms of <a href="../signal-detection/#step3">signal detection theory</a>. This is an analogy, not how these two studies were analyzed. “Do I know this?” is a judgment. The evidence is a sense of familiarity and fluency. You have a criterion, and when the feeling crosses it, you say “I know it.” Rereading raises the whole familiarity signal, so it crosses the criterion more easily. But whether you can recall the material a week later depends on something else: your ability to actually retrieve it. The criterion for judging and the ability to discriminate are two different things. That is exactly why signal detection theory separates the criterion from sensitivity. {#ch8.p5}

<span class="tag h">Fairly confident</span>People often take “it reads smoothly” to mean “I've learned it.” Karpicke, Butler and Roediger (2009) surveyed 177 university students: 84% listed rereading among their study methods, 55% said rereading was their most-used method, and only 11% mentioned recalling and testing themselves. Kornell and Bjork's Experiment 2 has an online replication with higher statistical power (Verkoeijen and Bouwmeester 2014, 123 people). Interleaved study gave a hit rate of 0.75 versus 0.66 for blocked study, an effect size of d = 0.37, close to the original 0.41. Even after the test, 71% still said blocked study had helped them learn the most. <span class="tag m">Uncertain</span>The specific percentages: the participants in both studies were US university students, and the judgments were made in different ways. {#ch8.limit .take}
:::

::: strings
ch8.cv.pred: Prediction (1–7)
ch8.cv.act: Actual, after 1 week
ch8.cv.spaced: Interleaved: correct on the first test
ch8.cv.massed: Blocked: correct on the first test
ch8.cv.betterSpaced: People who did better when interleaved
ch8.cv.judgedMassed: People who judged blocked study as equal or better
ch8.say.rk: The 4-reading-session group was the most confident (predicted {j1}) but remembered the least a week later (<em>{a1}%</em>). The 1-reading + 3-test group was the least confident (predicted {j3}) and remembered the most ({a3}%). The order of confidence is exactly the reverse of the order of results.
ch8.say.kb: One set of painters' pictures was studied in a block, and another set was studied interleaved with the others. On the first test block, interleaved artists had <em>{s}</em> correct, blocked artists {m}. {bs}% of people did better when interleaved, but {jm}% thought blocked study was equally good or better.
:::

::: prose ch9
Spacing and self-testing are among the most repeated and robust findings in psychology. The specific optimal gaps, formulas and percentages are one notch less certain. {#ch9.law .law}

Psychology has been through a “replication crisis”: many textbook findings could not be reproduced when others tried. The common causes of failed replication are covered elsewhere on this site. Small samples make results fluctuate a lot (<a href="../../../probability/everyday/numbers-lie/#c2">“Numbers Don't Lie, but the Conclusions Can Be Wrong,” Chapter 2</a>). Trying many analyses and reporting only the significant one is another (<a href="../../../probability/everyday/numbers-lie/#c4">Chapter 4</a>). Retesting only the results with the largest effects tends to produce smaller ones next time (<a href="../../../probability/everyday/numbers-lie/#c1">Chapter 1, “regression to the mean”</a>). For what “significant” and p-values actually mean, see <a href="../../../probability/inference/hypothesis-testing/">“Hypothesis Testing and p-values”</a>. So it is worth going through the conclusions on this page one by one and stating how much evidence supports each. Effect sizes here use the standardized mean difference (d or g): 0.2 is small, 0.5 medium, and 0.8 large. {#ch9.p1}
:::

::: strings
ch9.t.finding: Finding
ch9.t.evidence: Evidence
ch9.t.size: Effect size
ch9.t.conf: Confidence
:::

::: prose ch9-2
Dunlosky and colleagues (2013) evaluated ten common study techniques and rated self-testing and spaced practice as “high utility,” and highlighting and rereading as “low utility.” This is their overall judgment based on the evidence, not the result of a single experiment. “Low utility” does not mean “useless”: Donoghue and Hattie (2021) pooled effect sizes for the same ten techniques, and rereading's average effect against various controls was d ≈ 0.47. That is smaller than spacing (0.85) and self-testing (0.74), but not zero. {#ch9.p2}
:::

::: strings
ch9.r1.f: Forgetting is fast at first and then slows (Chapter 1)
ch9.r1.e: Ebbinghaus 1885; replicated by two people in 1991 and one in 2015, with the same shape
ch9.r1.s: A shape, not an effect size
ch9.r1.c: <span class="tag h">Fairly confident</span>
ch9.r2.f: The forgetting curve looks more like a power law than a single exponential (Chapters 1 and 2)
ch9.r2.e: Four single-participant datasets, 7 points each. The curve is an average over items of different strengths, which by itself flattens the tail (Chapter 2)
ch9.r2.s: The best exponential's error is 1.2 to 24 times the best power law's
ch9.r2.c: <span class="tag m">Uncertain</span>
ch9.r3.f: Spaced practice beats massed practice (Chapter 3)
ch9.r3.e: Cepeda 2006 review: 317 experiments, 839 comparisons; Donoghue and Hattie 2021 pooled 150 effects
ch9.r3.s: Average d ≈ 0.85 (Donoghue and Hattie); in Cepeda 2008, the best gap versus a zero gap, d ≈ 1.1
ch9.r3.c: <span class="tag h">Very confident</span>
ch9.r4.f: The optimal gap grows with the retention period but shrinks as a share of it (Chapter 4)
ch9.r4.e: The direction is seen in many short-term experiments; the long-term specific percentages come mainly from one study, Cepeda 2008
ch9.r4.s: The optimum is about 43% of the period (one week) down to 8% (one year)
ch9.r4.c: <span class="tag m">Uncertain</span>
ch9.r5.f: Self-testing beats rereading, more clearly when the test comes more than a day later (Chapter 7)
ch9.r5.e: Rowland 2014: 61 studies, 159 effects; Yang 2021: 222 classroom studies
ch9.r5.s: g ≈ 0.41 (within a day) to 0.69 (more than a day); in classrooms, g ≈ 0.50 against all controls, and g ≈ 0.33 against rereading
ch9.r5.c: <span class="tag h">Very confident</span>
ch9.r6.f: Rereading is better after 5 minutes (Chapter 7)
ch9.r6.e: Seen in both of Roediger and Karpicke's experiments; short-interval results vary across meta-analyses
ch9.r6.s: Experiment 1: 81% versus 75%, d = 0.52
ch9.r6.c: <span class="tag m">Uncertain</span>
ch9.r7.f: Feeling that you know it is not the same as remembering it (Chapter 8)
ch9.r7.e: Several studies; Kornell and Bjork's Experiment 2 has a high-power replication
ch9.r7.s: About 80% of people judged the direction wrongly (in these two studies)
ch9.r7.c: <span class="tag h">Fairly confident</span>
ch9.r8.f: The specific numbers of ACT-R and FSRS (Chapters 3, 5 and 6)
ch9.r8.e: Each has its own fitted parameters; they are model output, not measurements
ch9.r8.s: —
ch9.r8.c: <span class="tag l">Illustrative only</span>
:::

::: prose ch10
First ask how long you need to remember, then decide how long to wait. Replace rereading with recall. Set your target by the amount of review you can afford. {#ch10.law .law}

This page cannot guarantee that you will remember better. Every person and every kind of material is different, and each number here comes with its own conditions. But it can help you ask the right questions when you plan your reviews. {#ch10.p1}

{.plain .qs}
1. **How long do I need to remember it?** For a test next week, or something you need a year from now? The answer determines the gap (Chapter 4). In Cepeda and colleagues' experiments, to remember for a week, a gap of one to three days works best. To remember for a year, three to four weeks works best. When unsure, choose a longer gap: the authors note that performance rises steeply with gap and then falls gently, so a gap that is too short costs far more than one that is too long. {#ch10.q1}
2. **Am I recalling, or just rereading?** Closing the book and writing things out, doing problems, or explaining the material to someone else are all recall (Chapter 7). Look things up only where you could not remember them. That look-up is the feedback. {#ch10.q2}
3. **How much review can I afford?** The number of new items you add each day and how firmly you want them held determines the daily review load (Chapter 6). Raising the target from 90% to close to full retention costs more than twice the reviews. For most material, 90% may be enough. Deciding each day whether to review items that are about to fade or learn new ones is a question of allocation, and it has a bit in common with the <a href="../../../probability/stochastic/bandit-arms/#step2">multi-armed bandit</a> problem of exploring new options versus exploiting known good ones. This is only an analogy: the schedulers in Chapters 5 and 6 do not compute it that way. {#ch10.q3}

One reminder runs through the whole essay: **do not judge a method by how it feels right now** (Chapter 8). Finding something hard, or failing to recall it, is often not a sign of failure. It is often a sign that review is working. To know whether a method works, test yourself a week later. {#ch10.p2}

Back to the opening questions. *Why do we forget?* Memory decays over time, fast at first and then more slowly, and different memories decay at very different rates. *How do we make it stick?* Review by recalling, just as the memory is about to fade but before it is gone, and let the gaps between reviews grow with how long you need to remember. But none of these methods will feel smoother in the moment, which is why they are the easiest to abandon. {#ch10.sum .sum tag=div}

Related pages: <a href="../memory-attention/">“Psychology &amp; Cognition · Attention, Memory &amp; Interference”</a> covers working memory, retrieval cues and interference. <a href="../signal-detection/#step3">“Signal Detection Theory”</a> covers criteria and discrimination ability. <a href="../../../biology/body/body-in-balance/#ch2">“How the Body Stays in Balance,” Chapter 2, “Half-lives and plateaus”</a> covers exponential decay. <a href="../../../math/algebra/exponents-logarithms/#step2">“Exponents and Logarithms”</a> covers exponential functions and logarithmic scales. <a href="../../../computing/ml/overfitting/">“Overfitting”</a> explains why more parameters make it easier to “fit” anything. {#ch10.links style="margin-top:2em"}
:::

::: prose footer
<p>**Sources** (item-by-item verification notes are in BRIEF.md in the same folder)</p><p>Chapter 1: Murre J.M.J., Dros J. (2015). Replication and analysis of Ebbinghaus' forgetting curve. *PLoS ONE* 10(7): e0120644 (savings values in Table 3; power-law fits in Table 5). Ebbinghaus H. (1885). *Über das Gedächtnis*. Heller O., Mack W., Seitz J. (1991). *Zeitschrift für Psychologie* 199: 3–18 (as cited by Murre and Dros).</p><p>Chapter 3: Pavlik P.I., Anderson J.R. (2003). An ACT-R model of the spacing effect. *Proceedings of the 5th International Conference on Cognitive Modeling*, 177–182 (equations 1–4, parameters in Table 1). Journal version: Pavlik & Anderson (2005), *Cognitive Science* 29: 559–586 (abstract only read). Cepeda N.J. et al. (2006). *Psychological Bulletin* 132: 354–380 (PDF opened on 2026-12-02; the counts and conclusions were checked against the abstract on the first page; the body was not read paragraph by paragraph).</p><p>Chapter 4: Cepeda N.J., Vul E., Rohrer D., Wixted J.T., Pashler H. (2008). Spacing effects in learning: A temporal ridgeline of optimal retention. *Psychological Science* 19: 1095–1102 (points read from Figure 3a; optimal gaps, gain percentages and fitted surface from the text).</p><p>Chapters 5–6: Woźniak P.A., Gorzelańczyk E.J., Murakowski J.A. (1995). Two components of long-term memory. *Acta Neurobiologiae Experimentalis* 55: 301–305 (full text; definitions of stability and retrievability). The FSRS-6 algorithm description (open-spaced-repetition/awesome-fsrs wiki, “The Algorithm”) and the default parameters of the open-source implementation py-fsrs (checked against the py-fsrs v6.3.4 source on 2026-12-02; parameters and formulas unchanged). For the version situation, see the notes in open-spaced-repetition/srs-benchmark (checked 2026-12-02).</p><p>Chapters 7–8: Roediger H.L., Karpicke J.D. (2006). Test-enhanced learning. *Psychological Science* 17: 249–255. Kornell N., Bjork R.A. (2008). Learning concepts and categories: Is spacing the “enemy of induction”? *Psychological Science* 19: 585–592. Rowland C.A. (2014). *Psychological Bulletin* 140: 1432–1463. Yang C. et al. (2021). *Psychological Bulletin* 147: 399–435 (full text: overall effects and effects grouped by control condition and feedback). Karpicke J.D., Butler A.C., Roediger H.L. (2009). *Memory* 17: 471–479 (full text, Table 1). Verkoeijen P.P., Bouwmeester S. (2014). Is spacing really the “friend of induction”? *Frontiers in Psychology* 5: 259 (full text).</p><p>Chapter 9: Donoghue G.M., Hattie J.A.C. (2021). A meta-analysis of ten learning techniques. *Frontiers in Education* 6: 581216. Dunlosky J. et al. (2013). *Psychological Science in the Public Interest* 14: 4–58 (abstract only read; the “high utility” and “low utility” ratings are stated in the abstract, and also cited through Donoghue and Hattie's summary).</p><p>This page was written by an AI. The models are simplifications and do not constitute study, medical or any other advice.</p> {#footer .wrap tag=div}
:::

::: strings
common.listsep: ", "
common.colon: ": "
u.sec: {v} s
u.min: {v} min
u.hours: {v} hours
u.days: {v} days
u.pct: {v}%
:::
