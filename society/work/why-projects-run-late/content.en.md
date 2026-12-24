---
lang: en
title: Why Projects Run Late: The Planning Fallacy, Critical Path and Brooks's Law · A Hands-on Essay
desc: Why do projects run late even when every estimate is fair? Skewed tasks, waiting on other teams, the planning fallacy, Brooks's law, and what helps.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.day: {v} day
u.days: {v} days
u.pct: {v}%
u.x: {v}×
:::

# Why Projects Run Late: The Planning Fallacy, Critical Path and Brooks's Law {#hero}

::: strings
kicker: Society · Work · A Hands-on Essay
:::

Every estimate looks reasonable.<br>So why is the whole project always late? {.sub}

**A project can run late without anyone making a mistake. The time a task takes is lopsided: when things go well you finish a little early, and when they go badly you finish very late. Add up a string of "about this long" answers and the date is already too early. Then parallel tracks wait for each other, and work queues between teams, and it slips further.** Only on top of that come human habits: we are optimistic about our own work, and sometimes someone keeps the number low on purpose. This essay starts with arithmetic: ten unrelated tasks that each have an even chance of being on time have, together, only a {=ch1.on}% chance. Then it looks at what studies have measured, including some famous figures that do not hold up, and at which remedies have evidence behind them. If your work depends on other teams, chapter 5 was written for you. {.lead}

You need no statistics to read this. The essay was written by an AI. The days and percentages in the models are my own settings, and I say so where they appear. The research figures come from the papers listed at the end; for a few I could read only the abstract, and those are marked. Averages describe a group of projects, not the one on your desk. {.note}

## Why do projects take longer than planned, even with fair estimates? {#ch1}

::: strings
toc: Why fair estimates add up to a late date
:::

A task can finish only a few days early, but it can finish many days late. Add up the times by which each step is as likely as not to be done, and you do not get a date with even odds. You get one that is too early. {.law}

You are asked how long a small repair will take, and you say five days. If it goes well, four; if it goes very well, three. But if it uncovers another problem, it could be ten or fifteen. A task cannot take less than no time, and there is no limit at the other end, so its distribution trails a long tail to the right ([[probability-distribution#step0|Probability Distributions]] shows how to read such shapes).

So one task has several honest "estimates". The most common time is {=ch1.mode} days here. The time with even odds is 5 days. The average is {=ch1.mean} days. The time you can promise with 80% confidence is {=ch1.p80} days. The tail pulls the average up, just as a few large incomes pull up average income ([[numbers-lie#c8|Every Number Was True, and the Conclusion Was Still Wrong, chapter 8]]).

::: diagram dg-skew keys=dg.skew
cap: Figure 1. One task, four "estimates". The curve is this page's model (middle value 5 days, uncertainty 0.6, both my settings), with the horizontal axis to scale.
aria: A curve with a long right tail. Marked from left to right: most common 3.5 days, even odds 5 days, average 6.0 days, 80% sure 8.3 days.
mode: Most common
med: Even odds
mean: Average
p80: 80% sure
x: Days to finish this task
:::

Asked "how long will it take?", most people give one of the first two. Each is fair on its own. The trouble is in the adding: **averages can be added up; most common times and middle times cannot.** Take ten tasks quoted at 5 days each, so the plan says 50 days. The average total is {=ch1.avg} days, and if the tasks do not affect each other, the chance of being done in 50 is only {=ch1.on}%. With five tasks it is {=ch1.on5}%, with twenty {=ch1.on20}%. The longer the chain, the worse the odds, though nobody estimated badly.

If everyone quotes the most common time, the chance falls to {=ch1.onMode}%. If everyone quotes the average, the plan becomes {=ch1.planMean} days and the chance is {=ch1.onMean}%; with twenty tasks it is still {=ch1.onMean20}%. So lateness is not a law of nature. **It depends on which number people gave you.**

::: lab ch1-model
model.title: When will a chain of tasks be done?
model.how: Each task has a middle value of 5 days (my setting). Drag the number of tasks from 1 to 20 and watch the area left of the gold plan line shrink. Then switch the quoted number to "Average" and watch it recover.
ctl.n: Number of tasks
ctl.s: How uncertain each task is
ctl.r: Share due to a common cause
ctl.est: The number people quote
est.mode: Most common
est.median: Even odds
est.mean: Average
est.p80: 80% sure
ctl.book: The next step cannot start early (its day is booked)
cv.aria: Distribution of the total time, with lines at the planned date and the 80% date; the part before the planned date is green
cv.x: Days until everything is done
cv.plan: Plan
cv.p80: 80% sure
cv.on: On time
read.plan: Days in the plan
read.one: One task on time
read.on: Whole chain on time
read.p50: Even odds of being done
read.p80: 80% sure of being done
say.late: Each step has a {one} chance of being on time; all {n} together have <em>{on}</em>. To be 80% sure you would have to say <em>{p80} days</em>, not {plan}.
say.fair: This plan is roughly fair: the chance of being on time is <em>{on}</em>. For 80% confidence, say {p80} days.
say.safe: Every step has a margin, so the chain is on time with a chance of <em>{on}</em>. That is more margin than needed: {p80} days would give 80% confidence, and the plan has {plan}.
say.over: Every step has a margin, but early finishes are not passed on, so the chance of being on time is <em>{on}</em>.
:::

Did I pick a convenient level of uncertainty? Move that slider from 0.6 down to 0.3 and the chance is {=ch1.on3}%; up to 1, {=ch1.on10}%. Both are well under half. Other lopsided shapes with the same 5-day middle give {=ch1.gam}% (gamma), {=ch1.expo}% (exponential) and {=ch1.tri}% (triangular). The number changes; the direction does not. This kind of delay disappears only when the middle value equals the average, as it does when early and late are equally likely by the same amount. If tasks leaned towards finishing early, the result would reverse.

Two things change the result. First, **early finishes are often lost**. The next person's days are already booked, so delivering two days early helps nobody. Tick "cannot start early" and the chance drops from {=ch1.on}% to {=ch1.book}%. Even if everyone quotes the average, it falls from {=ch1.onMean}% to {=ch1.bookMean}%. Second, **bad news often comes together**: vague requirements or a key person off sick can slow many steps at once. If half the uncertainty comes from a common cause, the chance of being on time actually rises to {=ch1.onR}%, but the 80% date moves from {=ch1.p80f} to {=ch1.p80R} days. At the extreme, all ten tasks run fast or slow together and behave like one: the chance of being on time is back to one half, but 80% confidence takes {=ch1.p80All} days. So the {=ch1.on}% depends on the tasks being unrelated. **What does not depend on it is this: a 50-day date is far from one you can be 80% sure of.**

This model has a single track, a known number of tasks and no work added on the way. In real projects "we didn't know we needed this step" often hurts more than "this step took longer". {.take}

## Why does one late team hold up everyone? {#ch2}

::: strings
toc: One is late, everyone waits
:::

When several tracks must all arrive before work can go on, the slowest one decides. Tracks that are each reliable can be quite unreliable together. {.law}

Five people agree to meet at seven, and the car leaves when all are there. Each is on time 80% of the time, which sounds good. How often does the car leave on time? Multiply: 0.8 × 0.8 × 0.8 × 0.8 × 0.8 = {=ch2.all5}%. With three people it is {=ch2.all3}%, and with ten only {=ch2.all10}%.

::: diagram dg-merge keys=dg.merge
cap: Figure 2. The chance of being on time is multiplied once for every track you wait for. Each track is 80% reliable and independent of the others. To scale.
aria: Four bars: waiting for 1 track 80%, 3 tracks 51%, 5 tracks 33%, 10 tracks 11%.
a1: Waiting for 1 track
a3: Waiting for 3 tracks
a5: Waiting for 5 tracks
a10: Waiting for 10 tracks
:::

Projects are full of such meeting points. Integration needs the design, the interface and the legal review; a release needs every module. The effect is called **merge bias**: each track's plan looks sound, yet the date at the meeting point is too early. For five tracks to have an 80% chance of all arriving, each one needs {=ch2.need}%.

This is a different problem from the one in chapter 1. That one can be cured by quoting averages. This one cannot, because the average time of the slowest track is longer than the largest of the average times. Even if no task were lopsided and nobody were optimistic, waiting for everyone would still make you late.

It also points to a way out: **do not make everyone wait for everyone.** If five pieces can each be delivered on their own, on average {=ch2.ship} of them reach users on time. Bundled together, the chance that all five are on time is {=ch2.all5}%. That works only if a single piece is useful alone and splitting adds little work. Chapter 9 looks at the evidence.

Multiplying assumes the tracks do not affect each other. If the same events often delay them all, they tend to be on time together or late together, and the chance that all arrive is higher than the product. {.take}

## What is the critical path, and why does it move? {#ch3}

::: strings
toc: The critical path, and why it moves
:::

The critical path is the longest route from start to finish: a day lost on it is a day lost for the whole project. But it is the longest according to the plan. Once work begins, another route can become the longest. {.law}

Suppose you are launching an online sign-up form. Writing the requirements takes 4 days. Then three things run side by side: building it, 10 days; a legal review, 9 days; and another team opening an interface, 9 days. When all three are in, integration and testing takes 5 days. Draw tasks as boxes and "who waits for whom" as arrows and you have a network, or in mathematical terms a graph ([[graph-algorithms#step0|Graph Algorithms]] shows how to move around one).

::: diagram dg-net keys=dg.net
cap: Figure 3. A small project. Gold marks the critical path: 4 + 10 + 5 = 19 days. Legal and the interface each have one day to spare. I made up the durations, and box size does not show time.
aria: A flow chart. Requirements, 4 days, splits into three tracks: build 10 days, legal review 9 days, other team's interface 9 days. They join at integrate and test, 5 days. Requirements, build and test are gold, the critical path.
a: Requirements
b: Build
c: Legal review
d: Other team
e: Test
slack: 1 day spare
:::

The **critical path method** finds the longest route through such a network. It tells you two things: the earliest finish, and where you cannot afford a delay. If the build slips a day, everything slips a day. If legal slips a day, you can still make it. (Chip designers use the same term for the longest route a signal must travel. The carry that moves column by column through an adder is an example: see [[switches-that-compute#ch4|How a Pile of Switches Learned to Do Arithmetic, chapter 4]].)

But each number is an even-odds estimate. Let every task run short or long as in chapter 1 and work it out again. The chance of finishing in 19 days is {=ch3.on}%. Even odds take {=ch3.p50} days, and 80% confidence takes {=ch3.p80}. With the build as the only track the chance would be {=ch3.alone}%; the rest of the loss comes from waiting for the other two.

More important, the build turns out to be the slowest track only {=ch3.cB}% of the time. **In the other {=ch3.cO}%, the project is held up by one of the two tracks that had time to spare on paper.** If you watch only the build, you will more often than not be watching the wrong place.

::: lab ch3-model
model.title: When will the small project finish?
model.how: The durations are my settings. The curve is the exact result, computed cell by cell. Press "Run it 500 times" to see random draws pile up under it. Then drag legal and the other team down to 4 days and see the critical path settle; or cut the build to 8 days and see how much you save.
ctl.b: Build
ctl.c: Legal review
ctl.d: Other team's interface
ctl.s: How uncertain each task is
ctl.r: Share due to a common cause
btn.run: Run it 500 times
btn.reset: Reset
cv.aria: Distribution of the finish day with bars from random runs over it, and lines at the critical path date and the 80% date
cv.x: Days until everything is done
cv.exact: Exact result
cv.sim: 500 random runs
cv.plan: Critical path date
cv.p80: 80% sure
read.plan: Critical path says
read.on: Chance of making that date
read.p50: Even odds of being done
read.p80: 80% sure of being done
read.crit: Slowest track: build / legal / other team
say.line: The critical path says {plan} days, and the chance of making it is <em>{on}</em>. For 80% confidence, say <em>{p80} days</em>. The track that is longest on paper turns out slowest {top} of the time.
:::

Drawing at random and counting how often you are on time is the [[monte-carlo#step3|Monte Carlo method]], which many scheduling tools use. It is convenient, but the answer wobbles from run to run; this network is small enough to compute exactly.

Try one more thing. Work hard and cut the build from 10 days to 8. The critical path gets only one day shorter, because legal and the interface are now the longest. The 80% date moves only from {=ch3.p80d} to {=ch3.p808} days. **Time saved on one track is eaten by the others at the meeting point.**

A common cause has two sides here too. If half the uncertainty hits every task at once, the chance of being on time rises from {=ch3.on}% to {=ch3.onR}%, because the tracks are fast together and slow together. But when it is slow, it is slower.

This network has no rework, and nobody works on two tracks at once. The second case is common, and it means that two tracks that look independent are quietly waiting for each other. {.take}

## What is the planning fallacy, and how far off are people? {#ch4}

::: strings
toc: The planning fallacy: what was measured
:::

The planning fallacy is estimating this job as if all will go well, although you know that similar jobs ran late. Some studies show it clearly. But "people always underestimate time" goes further than the evidence. {.law}

The term comes from a 1979 paper by Kahneman and Tversky. The most quoted experiment is in a 1994 paper by Buehler, Griffin and Ross. They phoned 37 students at the University of Waterloo in Canada who were finishing an honours thesis, and asked when they would hand it in: their most accurate prediction, the date if everything went as well as possible, and the date if everything went as badly as possible.

::: diagram dg-thesis keys=dg.thesis
cap: Figure 4. Predicted and actual days to finish a thesis, to scale. The averages cover the 33 students who finished; 4 more had not finished when the records ended, so the true delay is probably larger.
aria: Four bars: if all goes well 27.4 days, most accurate prediction 33.9 days, if all goes badly 48.6 days, actual 55.5 days.
good: Predicted: all goes well
best: Predicted: most accurate
bad: Predicted: all goes badly
act: Actual
:::

Fewer than three in ten (29.7%) finished by their "most accurate" date. More than half missed even their "everything goes badly" date. But the same table holds a second half that is often left out: predicted and actual times had a correlation of 0.77. Students who said they needed longer did take longer. **The predictions were biased, but they were not empty.**

In the paper's second study, about a hundred students predicted when they would finish things they meant to do that week. Of the things finished by the follow-up call, 37% of school projects met the predicted time, and 43% of other jobs such as fixing a bicycle or writing a letter. Their average confidence was 74% and 70%. Confidence above the hit rate is the overconfidence described in [[why-we-choose-badly#ch5|Why We Choose Badly, Predictably, chapter 5]]. That chapter is about ranges that are too narrow; this one is about dates that are too early.

Why does it happen? When students thought aloud, nearly everything they said was about how they planned to do the work, and very little about how long it took last time. So a fourth study, with 123 students, made them connect the two: recall how close to a deadline they usually finish, then describe how that could happen again this time. The share finishing by their predicted time rose from 29% to 60%, and the average bias almost vanished.

That sounds like a cure, but it is not. **The bias went away; the accuracy did not improve.** A typical prediction was still nearly two days off, the same as without the reminder. Some people were now too early and others too late, and the errors cancelled out. Asking an onlooker is no cure either: in the fifth study, observers guessed too late, and their average error was no smaller.

Look wider and the picture changes again. In 2012 Halkjelsvik and Jørgensen reviewed the research on time predictions (I could read only the abstract). In engineering and management studies, underestimates were reported more often than overestimates. **In psychology studies they were not.** The authors also warn that the familiar pattern of overestimating small tasks and underestimating large ones may be partly an artefact of random error.

So these experiments show a real tendency. They do not tell you what to multiply your own estimate by. The participants were students at one university, the jobs were mostly coursework, and what was measured was the date of finishing, not the hours of work. A thesis that took 55 days was probably not 55 days of writing; much of the time went to other things. That leads to the next chapter. {.take}

## Why does a one-day job take a week when another team does it? {#ch5}

::: strings
toc: Hand-offs and queues: a day becomes a week
:::

The busier another team is, the longer your job waits, and the wait does not grow evenly: from 80% busy to 95% busy it multiplies. Every extra hand-off is another queue. {.law}

You need another team to change a setting. They say it is a day's work, and that is true. A week later it is still not done, and nobody has been lazy: there were other people's jobs in front of yours.

The simplest model of a queue goes like this. Jobs arrive at random (what that means is in [[poisson-process#step1|The Poisson Process]]). Each takes a day on average, some more and some less, and they are done in order. If the team is busy 80% of the time, a one-day job comes back after 1 ÷ (1 − 0.8) = {=ch5.one} days on average, a full working week. Four of those days are waiting. The rule is short: **time to get it back = time to do it ÷ share of time the team is free.** Halve the free time from 20% to 10% and the time doubles. Halve it again to 5% and it doubles again.

Now send the job through four teams in turn, each needing a day and each 80% busy.

::: diagram dg-line keys=dg.line
cap: Figure 5. One request passing through four teams, on average, to scale. Gold is someone working on it, grey is waiting in a queue: 4 days of work in 20.
aria: A 20-day timeline in four parts. Each part is 4 grey days of waiting followed by 1 gold day of work.
t1: Team A
t2: Team B
t3: Team C
t4: Team D
work: Being worked on: 4 days
wait: Waiting: 16 days
:::

Four days of work take {=ch5.mean} days on average. **Pressing people to do your job faster now helps little: if yours were done in half the time, each team would save half a day, and {=ch5.mean} days would become {=ch5.fast}.** A better question is whether one hand-off can go. Take out one team and the average falls from {=ch5.mean} days to {=ch5.k3}. Or can the teams be less full? At 50% busy it is {=ch5.m50} days, at 90% it is {=ch5.m90}, and at 95% it is {=ch5.m95}.

::: lab ch5-model
model.title: One request, several teams
model.how: Four teams, one day each and 80% busy are my settings. Drag "How busy the teams are" slowly from 50% to 95% and see where the curve turns steep. Then remove one hand-off and see what you save. The dashed cyan line assumes that every job is the same size.
ctl.k: Teams it passes through
ctl.h: Days of work at each team
ctl.rho: How busy the teams are
cv.aria: Average total days against how busy the teams are. The curve shoots up near 100%, and a dot marks the current setting
cv.x: How busy the teams are
cv.y: Average days
cv.var: Jobs of mixed size
cv.same: Jobs all the same size
cv.touch: Work only
read.work: Actual work
read.mean: Back after, on average
read.wait: Of which waiting
read.p80: One time in five, longer than
read.fewer: Saved by one hand-off fewer
read.same: If all jobs were the same size
say.line: The work takes {work} days, but you get it back after <em>{mean} days</em> on average; {share} of that is waiting. One time in five it takes more than {p80} days.
:::

Look at the reading for one time in five. The average is {=ch5.mean} days, but one request in five takes more than {=ch5.p80}. If you pass only the average on to the people waiting for you, you will often let them down.

Are there real data? In 2003 Herbsleb and Mockus studied the change records of two software departments in one company. Changes made by people at a single site took 5 and 7 days on average from first edit to last. Changes that needed more than one site took 12.7 and 18 days, about 2.5 times as long in both. Their analysis pointed to one reason: changes across sites involved more people, and the more people, the longer it took. This is a pattern in records, not a randomised experiment, and it is one company more than twenty years ago. But it points the same way as the arithmetic of one more wait per party.

The model treats each team as one person working in order, and that matters a great deal. If every team had two people who could stand in for each other, still 80% busy, the four teams would take {=ch5.two} days on average, not {=ch5.mean}. If jobs varied more in size, waits would be longer. If your job jumps the queue, you gain and others lose. If all jobs were the same size, and each team's queue were mostly other people's work, the waiting would halve ({=ch5.same} days for the same four teams, not {=ch5.mean}). The full theory of queues is planned as a separate essay, Why Lines Are Slow. How much of a delay should count against one person? For telling luck from ability in a rating, see [[why-performance-ratings-go-wrong#ch4|Why Performance Reviews Go Wrong, chapter 4]]. For why traffic jams form with no accident and no broken-down car, see [[why-cities-grow#ch9|Why Do Cities Grow, and Why Do Traffic Jams Happen for No Reason?, chapter 9]]. The ramps of a pyramid site jam as well; see [[how-the-pyramids-were-built#ch7|How Were the Pyramids Built?, chapter 7]]. {.take}

## How often do projects overrun, and what share of projects fail? {#ch6}

::: strings
toc: How many projects overrun or fail
:::

Overruns are common, but how common depends on which projects you count and which budget you start from. The average is often not the typical case: a few disasters pull it up. {.law}

Start with large construction. In 2002 Flyvbjerg, Holm and Buhl compared the final cost of 258 transport projects with the budget when the decision to build was made. Costs came in above budget in 86% of them, by 28% on average across all projects: 45% for rail, 34% for bridges and tunnels, 20% for roads. They saw no improvement between earlier and later decades. The sample was not random. It was made up of projects with usable data, as the authors themselves explain.

Now information technology. In 2022 Flyvbjerg and colleagues analysed cost ratios for 4,677 projects, out of a sample of 5,392. These data tell a very different story.

::: diagram dg-over keys=dg.over
cap: Figure 6. Actual cost as a multiple of the budget, to scale. The top three bars are averages for transport projects; the bottom two are the middle value and the average of the same 4,677 IT projects.
aria: Five bars: roads average 1.20 times budget, bridges and tunnels 1.34, rail 1.45; IT projects middle value 1.0, average 1.8. A line marks the budget.
road: Roads, average
fixed: Bridges, tunnels, average
rail: Rail, average
itmed: IT, middle project
itmean: IT, average
base: Budget
:::

The project in the middle spent exactly its budget, and overruns and underruns were about equally common. Yet the average project cost 1.8 times its budget. The whole difference is in the tail: a small number went wildly over, the most extreme being a small job budgeted at $1,500 that ended at $425,000. The authors argue that the tail follows a power law, where the average is unstable and the variance does not even exist; [[random-walks#ch5|Random Walks and Brownian Motion, chapter 5]] shows how such distributions behave. The lesson is that **"projects like this run 80% over on average" does not mean "yours will probably run 80% over".** It is closer to say that you have about an even chance of keeping to the budget, and a small chance of something far worse than you prepared for.

There is one more set of figures you may have seen: "only 16% of software projects succeed." It comes from the Standish Group's CHAOS report of 1994, which also gave an average cost overrun of 189% for "challenged" projects: those that were finished, but late, over budget or cut down, about 53% of the total. Treat these figures with care, for four reasons:

- **The sampling was never published.** When Jørgensen and Moløkken asked for a 2006 paper, they were told that explaining it would be like giving the business away for free. A later Standish document says that a random sample of IT executives had been asked to "share failure stories". The two authors do not claim to have proved the figures wrong. They say the figures should be doubted until the method is published. {#c1}
- **It is not even clear what 189% means.** Some passages say costs overran by 189%; others say projects cost 189% of the estimate, which is an 89% overrun. Reworking the report's own breakdown also gives about 89%. Nor is it consistent on whether cancelled projects are included. The three other surveys the authors found, from 1984 to 1992 and with successful projects included, gave averages near 33%. {#c2}
- **"Success" only means keeping to the first estimate.** The more generous the estimate, the easier it is to "succeed". Whether the result is useful, makes money or pleases its users does not count. {#c3}
- **Change how you estimate, and the success rate changes.** This has been checked with real records, in figure 7. {#c4}

::: diagram dg-chaos keys=dg.chaos
cap: Figure 7. The Standish definition applied to real company records, to scale (Eveleens and Verhoef 2010). Bars 1 and 4 look only at cost, bars 2 and 3 only at time, and cancelled projects are left out, so these are upper limits. The third bar mirrors the second: every error is the same size, but too low becomes too high.
aria: Four bars: company that estimates far too high 67%, company fairly close but too low 5.8%, the same errors turned the other way 94.2%, company with accurate cost estimates 59%.
x: Always far too high
l: Fairly close, but too low
f: Same errors, but too high
y: Accurate (cost only)
:::

The company with inflated budgets "succeeded" 67% of the time, though its estimates were the furthest from the truth. It had adopted the Standish definition as a target, so project managers asked for more than they needed. When a measure becomes a target it stops being a good measure: that is [[numbers-lie#c9|Goodhart's law]]. When shown the analysis, the chairman of Standish replied that everything in the reports should be considered "Standish opinion".

So when you read that some percentage of projects fail, ask three things. Who decides what counts as failure? Compared with which version of the plan? And how were the projects chosen? {.take}

## Are the estimates mistakes, or lies? {#ch7}

::: strings
toc: Mistake or lie?
:::

If people were only bad at estimating, they would miss in both directions and improve with time. Budgets for large construction lean one way and have not improved in decades, so some see intent. Critics answer that it depends on the day you start counting from. {.law}

The 2002 paper has the title "Underestimating Costs in Public Works Projects: Error or Lie?" Its argument runs like this. When 86% of projects miss on the same side, technical error cannot explain it. When nothing improves in seventy years, lack of experience cannot explain it either. But a low budget helps a project get approved, and that suits the people promoting it. So the best explanation, they say, is that some keep the figure low on purpose. In this paper that is mainly **a motive inferred from the shape of the data. It does not catch any person lying**, and it is no ground for accusing anyone on your own project.

In 2018 Love and Ahiaga-Dagbui attacked the paper sharply and called "error or lie" a false choice. Flyvbjerg and 13 co-authors answered point by point the same year. Optimism and deliberate underestimates can occur together, they wrote, and they had never claimed it must be one or the other. Nor is the shape of the data their only evidence: in interviews, planners had admitted to making forecasts look better so that a project would get its money.

In 2019 Love and other colleagues brought data on transport projects in Hong Kong worth about HK$115 billion. Of these, 47% deviated from the approved budget, and compared with the contract price, approved budgets were sometimes too low and sometimes too high. So they question the planning fallacy as the explanation. In another paper that year they argued that the data behind it have flaws of method. I read the reply in full but only the abstracts of the critics' three papers, so my account may lean towards the reply.

One central point in the dispute is where to start measuring. Flyvbjerg's side starts from the budget on the day of the formal decision to build. Love's side, as quoted in the reply, would start from the budget when the contract is signed.

::: diagram dg-base keys=dg.base
cap: Figure 8. One project, two starting points, two "overruns". I made up the numbers to show the idea.
aria: Steps rising over time: 100 when the decision is made, 130 when the contract is signed, 143 at the end. Counted from the decision the overrun is 43%; counted from the contract it is 10%.
d: Decision
s: Contract
f: Finished
r1: From the decision: +43%
r2: From the contract: +10%
:::

Start from the budget on the day of the decision, and every redesign, addition and forgotten item counts, so the overrun is large. (Flyvbjerg's side compares in constant prices, so inflation does not count as overrun.) Start from the day the contract was signed, and those are already in the price, so it is small. The two measures answer different questions. The first asks whether people knew the real cost when they said yes. The second asks whether construction was managed well. Neither is the one correct measure, as the reply itself says.

This is useful for ordinary projects too: **write down which version of the plan you mean.** Otherwise one side says the project is three months late, the other says two weeks, and both may be right.

Low estimates can also win without any bad intent. If several proposals compete and people pick the one that looks cheapest, the winner is often the one that was most underestimated. Everyone can be honest, and the choosing itself creates the bias. {.take}

## Does adding people to a late project make it later? {#ch8}

::: strings
toc: Brooks's law: does adding people help?
:::

Adding people costs something first: experienced people stop to teach, and everyone has more colleagues to keep in step with. If enough work is left, that cost is earned back. If little is left, it is not. {.law}

When you move house, two more friends usually speed things up. But if a report is due in three days, four people who have never seen the material will probably slow you down. In *The Mythical Man-Month* (1975) Fred Brooks turned the second case into a sentence: adding manpower to a late software project makes it later. That is **Brooks's law**.

The usual explanation has two parts (I have not opened the book; this is how the argument is generally told). New people must learn, and those who teach them are the busiest people on the project. And as the team grows, the number of pairs who may need to talk grows faster: n people make n(n − 1) ÷ 2 pairs.

::: diagram dg-links keys=dg.links
cap: Figure 9. From 6 people to 10, the pairs go from 15 to 45. That is an upper limit: in a team with a clear division of work, not every pair needs to talk.
aria: Two circles of dots. On the left, 6 dots all joined to each other, 15 lines. On the right, 10 dots all joined, 45 lines.
l: 6 people
r: 10 people
ll: 15 pairs
rl: 45 pairs
:::

Put both into a sum. Six experienced people have 100 person-days of work left. Four newcomers join and need 30 days to get fully up to speed. During that time each takes up 30% of an experienced person's day, and every extra colleague costs everyone 2% of the day in keeping in step. All of these are my settings. Without the newcomers the work is done in {=ch8.keep} days. With them it takes {=ch8.add}. Later, not sooner.

::: lab ch8-model
model.title: Is adding people worth it?
model.how: The lines show the work that is left; the first to reach zero wins. Start with the default, then drag "Work left" to 400 and see the result turn around. Then cut the time to get up to speed to 5 days.
ctl.w: Work left (person-days)
ctl.a: People added
ctl.t: Days to get up to speed
ctl.m: Share of an old hand's day per newcomer
ctl.c: Time lost per extra colleague
cv.aria: Two falling lines of remaining work over the days, grey without adding people and gold with
cv.x: Days from now
cv.y: Work left (person-days)
cv.keep: Nobody added
cv.add: People added
read.keep: Nobody added, done in
read.add: People added, done in
read.even: Adding pays if work left is over
read.links: Pairs in the team
say.later: Adding {a} makes it <em>{d} days later</em>. It would pay off only with more than {even} person-days left.
say.sooner: Adding {a} makes it <em>{d} days sooner</em>. It pays off above {even} person-days, and here there are {w}.
say.none: Nobody was added, so the two lines are the same.
say.never: So much time goes into keeping in step that, with these numbers, no amount of work would earn it back.
:::

If the same team has 400 person-days left, it needs {=ch8.keep4} days without the newcomers and only {=ch8.add4} with them. The dividing line is at about {=ch8.even} person-days. **So it is less a law than a sum. Adding people helps if you do it early, with plenty of work left that is easy to learn and easy to split. It does not help if it is late, with little left that is hard to teach and tangled together.**

Is there evidence? Some, but none of it tests that sentence directly.

- Staats, Milkman and Fox (2012) had business students build LEGO models in teams of two or four, assigned at random. Teams of four used more labour: {=ch8.more1}% more in one experiment (67 teams) and {=ch8.more}% more in another (26 teams). But mind the unit. The paper reports people × minutes. Dividing by the number of builders, which is my step, gives an average of about {=ch8.c4} minutes on the clock for teams of four in the second experiment and {=ch8.c2} for teams of two: **more labour, but less time.** The study's real finding is that people underestimate the extra labour a bigger team needs. And these teams had their full size from the start; nobody joined halfway. {#e1}
- Gote and colleagues (2022) analysed 201 open-source projects and found that each person produced less in larger teams. Earlier studies with similar data had found the opposite, which they thought sampling could explain; a 2024 paper that compared the two approaches (I read only the abstract) puts more of it down to how output was measured. Another group repeated the analysis on ten of the projects with four tools: the direction held, while the size of some results varied with the tool. This compares teams of different sizes. It is not an experiment in adding people to late projects; [[how-we-know-what-causes-what#ch1|How Do We Know What Causes What?]] explains why the difference matters. {#e2}
- Some data seem to point the other way. A 2007 working paper by Schweik and English found that open-source projects with more developers were more likely to succeed. The authors themselves call it a chicken-and-egg problem, since success also attracts developers. In 2009 QSM, a company that sells estimation software, looked at its own database: projects with large teams did not take notably longer, but they had more defects and cost several times the average. That is a company blog post without peer review, and it too compares team sizes, not people added halfway. {#e3}

I found no study that decided at random whether to add people. Brooks's sentence is best read as a well-argued warning, not a measured rule. {#lim}

The model assumes that work can be split freely. If what is left must be done by one person from start to finish, adding people does not help even when there is a lot of it. For why everything finishes late when one person juggles several jobs, see [[what-switching-tasks-costs#ch7|Is Multitasking a Myth?, chapter 7]]. {.take}

## What actually helps? Reference class forecasting and smaller steps {#ch9}

::: strings
toc: What has evidence behind it
:::

Instead of adding up steps, ask how many times over their plan similar projects ended up taking. That corrects the overall lean. It does not let you see into this one project, and it fails if you compare with the wrong kind. {.law}

The builder says three months. You could go through the job item by item. Or you could ask: of the last dozen homes where they said three months, how long did each take? The second approach is the **outside view**, and applied to projects it is called **reference class forecasting**. It has three steps. Collect finished projects of the same kind. For each, divide actual time by planned time. If you want 80% confidence, take a ratio that is larger than 80% of them, and multiply this plan by it.

It has a neat property. If the new project really is of the same kind as the old ones, then whatever the shape of the ratios, the {=ch9.k}th smallest of 19 old projects covers exactly {=ch9.cov}% of new ones on average. You do not need to know the shape. By contrast, "add 15% to the plan" covers only {=ch9.in}%, {=ch9.inT}% and {=ch9.in2}% in the three shapes I set up.

::: lab ch9-model
model.title: Forecasting a new project from old ones
model.how: The top row shows old projects and the bottom row 50 new ones, placed by actual time ÷ planned time. The gold line is the 80% limit from the old projects; the red line is the plan plus a margin. Press "New batch" several times to see how much a small class wobbles, then drag "New projects are harder".
ctl.shape: Shape of the ratios
sh.even: Lopsided
sh.tail: A few disasters
sh.two: Two kinds mixed
ctl.n: Old projects you have
ctl.mar: Margin added to the plan
ctl.off: New projects are harder
btn.new: New batch
cv.aria: Two rows of dots, old projects above and new projects below, with a gold line for the reference class limit and a red line for the plan plus a margin
cv.x: Actual time as a multiple of the plan
cv.past: Old projects
cv.next: 50 new projects
cv.out: Reference class limit
cv.in: Plan plus margin
read.b: Multiple from this batch
read.hit: Covered in this batch, reference class
read.cov: Covered in the long run, reference class
read.rng: With another batch, mostly between
read.in: Covered in the long run, plan plus margin
say.ok: In the long run the reference class covers <em>{cov}</em>; the target is 80%. But with only {n} old projects, a single batch will mostly cover between {lo} and {hi}.
say.off: The new projects are {off} times as hard as the old ones, so the reference class covers only <em>{cov}</em>. The method is right; the class is wrong.
:::

The model also shows its two weak points. With few old projects the result wobbles: with 19, different batches will mostly cover between {=ch9.lo}% and {=ch9.hi}%; with 4, between {=ch9.lo4}% and {=ch9.hi4}%. Choosing the wrong class is worse. If the new project is 30% harder than the old ones, your 80% confidence is really {=ch9.off}%.

What about real use? The UK Department for Transport has adjusted budgets this way since 2004. In its 2020 update, the middle one of 36 British IT projects ran 51% over schedule, counted from the final business case, and 80% confidence meant adding 140%. For 133 rail projects from around the world the figures were 20% and 61%.

There is evidence that it helps, but not a great deal:

- Batselier and Vanhoucke (2016) compared methods on real projects, and reference class forecasting beat Monte Carlo simulation and another common method for both cost and time. I read only the abstract. According to the British report, these were 56 construction projects, and the method wins only when the past projects are similar enough and numerous enough. The same report regards fewer than 20 as too few. {#r1}
- The academics who reviewed that report for the Department wrote that its claim that 20 to 30 past projects are enough could be better supported by comparing predictions with outcomes since 2004. In other words, **after more than ten years of use, a proper check of the books was still missing.** The report itself was written by a team that promotes the method. {#r2}
- The experiment in chapter 4 is the personal version of the warning: thinking about the past removed the bias and did not improve accuracy. {#r3}

And cutting projects into smaller pieces? The arithmetic gives three advantages: fewer tracks to wait for (chapter 2), smaller jobs in the queue (chapter 5), and bad news sooner. The evidence is much weaker. A 2018 paper by Jørgensen analysed 101 answers collected at a seminar in Norway. Among medium and large projects, those using agile methods were more often rated acceptable. But people rated their own projects, only nine of the medium and large ones used no agile methods, the author calls the results exploratory, and "agile" means more than small pieces. Sjøberg (2018; I read only the abstract) analysed more than 8,000 work items from five teams in one company over four years. The less a team had in progress at once, the sooner each item was done, but the less the team produced. That too is a correlation, not an experiment. In the British data, projects planned to last longer overran their costs by more, but the link was no longer significant once the type of project was taken into account.

So there are good reasons to work in smaller pieces, and it is worth trying. But it would be wrong to say that research has proved it makes projects finish on time. {.take}

## What is still not known about project delays? {#ch10}

::: strings
toc: The frontier: what is not known
:::

The arithmetic is settled. The part about people and organisations is still argued over. Here it is in three groups, by how sure we can be. {.law}

### Fairly certain {#h.est .sub3}

- Adding up middle values of lopsided tasks gives a date that is too early, and the more tracks you wait for, the less likely you are to be on time. This is mathematics; the only question is whether the assumptions fit your case. How large the effect is depends on how much the tasks share common causes, and that is rarely measured. {#f1}
- Students predict too early a date for their own coursework on average, and yet their predictions clearly track the outcome. {#f2}
- Large transport projects cost more on average than the budget at the decision to build. How much more depends on the starting point and the sample. {#f3}

### Shown, but within narrow limits {#h.demo .sub3}

- Reference class forecasting reduces the overall lean. There is little research on how useful it is for work of ordinary size. {#f4}
- Larger teams use more labour in total, and people underestimate this. What happens when you add people to a late project has not been tested directly. {#f5}
- Cost overruns in IT have a very heavy tail. Whether it is strictly a power law, and where it comes from, is open to argument; the paper's own explanation, that one fault sets off a chain of others, rests on a simulation. {#f6}

### Disputed, or unknown {#h.claim .sub3}

- How much of the underestimation in large construction is optimism, how much is strategy, and how much is a change of plan on the way. The answer shifts with the starting point. {#f7}
- How much sooner work finishes, in a randomised comparison, when it is cut into smaller pieces or when less is started at once. I found no such study. {#f8}
- Whether machine learning on old records can beat a simple multiple from similar projects. The test is not how well it fits old data, but whether its 80% really is 80% on projects it has not seen. {#f9}

## What can you do with your next plan? {#ch11}

::: strings
toc: Give a range, not a date
:::

Ask less often "when will it be done?" and more often "which date are you 80% sure of?" and "who are we waiting for?" Each of the seven points below says whether it rests on arithmetic or on evidence. {.law}

{.qs}
- **Ask what kind of number it is.** Is "five days" the time if all goes well, the even-odds time, or the time they are 80% sure of? Mix them in one sum and the date means nothing. (Chapter 1, arithmetic) {#q1}
- **Draw who waits for whom, and count the meeting points and hand-offs.** Watch every track that leads into a meeting point, not only the longest. Often the one that holds you up had time to spare. (Chapters 2 and 3, arithmetic) {#q2}
- **Ask other teams when they can start, not only how long it takes.** Get your request into their queue early. Send everything they need the first time, since each return trip is another queue. Removing one hand-off usually does more than chasing people. (Chapter 5, arithmetic, plus records from one company) {#q3}
- **Look up a few recent projects of the same kind and divide actual by planned.** Even five or six are better than none, but do not treat the result as exact. (Chapter 9, some evidence) {#q4}
- **Give a range, and say what would change it.** For the ten tasks in chapter 1 you could say: "Even odds by day {=ch1.p50}, 80% sure by day {=ch1.p80f}, and I will update this after step three." That is not dodging the question. It is telling people all you know. (Chapter 1, arithmetic) {#q5}
- **Do the sum before you add people.** How much work is left? Can it be split? Who will teach? If little is left, cutting the scope or moving the date is probably better. (Chapter 8, clear reasoning, limited data) {#q6}
- **Deliver on its own whatever is useful on its own.** You wait for fewer tracks each time, and you find out sooner how good your estimates are. (Chapters 2 and 9, clear arithmetic, weaker evidence) {#q7}

Back to the opening question: if every step is reasonable, why is the whole project late? Because finishing early gains little and finishing late has no limit; because we wait for each other, and we queue; because we think about the plan and not about last time. Most of this is nobody's fault, so it will not go away if everyone tries harder. But it can be counted in from the start. {#sum .sum}

::: footer
**Read in full or in the relevant parts.** Buehler, Griffin and Ross 1994 (Journal of Personality and Social Psychology; studies 1, 2, 4 and 5); Flyvbjerg, Holm and Buhl 2002 (Journal of the American Planning Association; author's version); Flyvbjerg and colleagues 2022 (Journal of Management Information Systems); Flyvbjerg and colleagues 2018, reply to critics (Transportation Research Part A; authors' version); Jørgensen and Moløkken 2006 (author's version); Eveleens and Verhoef 2010 (IEEE Software); Herbsleb and Mockus 2003 (IEEE Transactions on Software Engineering); Staats, Milkman and Fox 2012 (Organizational Behavior and Human Decision Processes); Gote and colleagues 2022 (arXiv 2201.04588); Hoess and colleagues, replication (arXiv 2510.06844, preprint); Schweik and English 2007 (working paper NCDG 07-009); QSM company blog, 2009 (by Kate Armel; not peer reviewed); Jørgensen 2018 (XP conference paper; author's version); UK Department for Transport, 2020 update of the optimism bias uplifts, and its peer review.

**Abstract only.** Halkjelsvik and Jørgensen 2012 (Psychological Bulletin); Love and Ahiaga-Dagbui 2018, Love, Sing, Ika and Newton 2019, and Love, Ika and Ahiaga-Dagbui 2019 (all in Transportation Research Part A); Gut and Goldman 2024 (arXiv 2408.04782); Sjøberg 2018 (ESEM conference paper); Batselier and Vanhoucke 2016 (Project Management Journal). **Not opened:** Brooks 1975, The Mythical Man-Month; Kahneman and Tversky 1979, cited through Buehler and colleagues; the 1994 Standish report, cited through the two critical papers above. All links are in BRIEF.md in this page's directory.

**Models.** The models in chapters 1, 3, 5, 8 and 9 and all their settings are this page's own. Chapters 1 and 3 are computed on a grid; chapter 5 uses the M/M/1 queue and the Pollaczek–Khinchine formula; chapter 9 uses order statistics. The code is in models.js, and tests/models.cjs checks it by other methods. Written by an AI (Claude). This is an account of research and arithmetic, not advice on any particular project.
:::
