---
lang: en
---

::: strings
back: ← Knowledge Index
category: Probability & Statistics
stage: University
langLabel: Language
navLabel: Step navigation
foot: Built with Claude Sonnet via Mini Claude Code · 由 Claude Sonnet（Mini Claude Code）构建
pageTitle: The Poisson Process · The Pattern in Random Arrivals
tagline: Radioactive counts, people joining a queue: arrivals are random yet follow exact statistics — gaps are exponential, counts per window are Poisson.
:::

## What is a Poisson process? {#step0 h2=s0t pre=1}

::: strings
nav0: 0 Random arrivals
:::

::: html step0-1
s0step: "STEP 0 · "
s0k: A steady average rate
:::

A **Poisson process** is a model of events that happen at random moments but at a steady average rate: calls reaching a help desk, clicks of a Geiger counter, raindrops landing on a tile. It rests on three conditions. What happens in one stretch of time does not affect any other stretch; the average rate **λ** stays the same; and two events never happen at the same instant. Every formula in the table follows from these three. Use it as a summary to come back to: step 1 explains the exponential distribution, step 2 the Poisson distribution, and step 4 what merging streams and keeping each event with probability p do. {#s0a .explain}

::: html step0-3
foH1: "Question"
foH2: "Distribution"
foH3: "Mean or rate"
fo1: "How many events in a time t?"
fo1a: "Poisson:<br>P(k) = e<sup>−λt</sup>(λt)<sup>k</sup>/k!<br>P(none) = e<sup>−λt</sup>"
fo1b: "mean λt"
fo2: "How long until the next event?"
fo2a: "Exponential: density λe<sup>−λt</sup>"
fo2b: "mean 1/λ"
fo3: "How long until the n-th event?"
fo3a: "Gamma (also called Erlang)"
fo3b: "mean n/λ"
fo4: "What if two independent streams merge?"
fo4a: "Again a Poisson process"
fo4b: "rate λ₁ + λ₂"
fo5: "What if each event is kept with probability p?"
fo5a: "Again a Poisson process"
fo5b: "rate pλ"
:::

Every moment is random, yet the long-run rate is steady {#s0h .sub tag=h3 i18n=text}

This step asks: what does “events arriving randomly at a constant average rate” look like? Let the **rate λ** be the average number of arrivals per second (λ = 2 means 2 per second on average). Each arrival is a vertical line on the timeline, and the staircase below counts the running total N(t); the violet dashed line is the expected λt. **What to do:** press Replay to watch the count build up, then change λ; the staircase wobbles around the dashed line but never hugs it. This is a pseudo-random simulation, not measured data. {#s0e .explain}

::: html step0-2
s0cv: Top: arrival times (ticks); bottom: running count staircase and the expected line
replay: ▶ Replay (8 s)
newrun: New random run
rateL: Average rate λ (per second)
:::

::: strings
timeline: arrival times (0–20 s)
timeAxis: time t (s)
countAxis: running count N(t)
expLine: expected λt (λ = {l})
s0ro: λ = {l} per second; at t = {tm} s there have been {n} arrivals against an expected λt = {exp}; measured average rate N/t = {rate}.
:::

## What distribution do waiting times between arrivals follow? {#step1 h2=s1t pre=1}

::: strings
nav1: 1 The gaps
:::

::: html step1-1
s1step: "STEP 1 · "
s1k: The gaps between arrivals
:::

This step asks: what pattern do the gaps between neighbouring arrivals follow? Measure every gap and draw a histogram (bar height is “density”: the share of gaps in a bin divided by the bin width, so the areas add up to 1). The orange line is the theoretical **exponential distribution** λ·e<sup>−λt</sup>, with mean 1/λ. **What to do:** press “Add samples” repeatedly: the cyan bars settle onto the orange line. With few samples they are ragged; the shape only emerges with many. Change λ: the whole curve stretches sideways but keeps its shape, and the shortest gaps are always the most common. {#s1e .explain}

Why exponential? “The gap is longer than t” means “nothing happens in the next t”, and the table in step 0 gives that chance as e<sup>−λt</sup>. At t = 1/λ it is e<sup>−1</sup> ≈ 37%: only a little over a third of the gaps are longer than average. {#s1d .explain}

::: html step1-2
s1cv: Gap histogram (cyan bars) and the exponential curve (orange line)
addGaps: Add samples
resetData: Clear and new random run
:::

::: strings
gapAxis: gap (s)
densAxis: density
legTheory: theory: exponential distribution
legData: data: {n} gaps
s1none: "λ = {l}: no gaps yet. Press “Add samples”. The theoretical mean is 1/λ = {th} s."
s1ro: λ = {l}: {n} gaps so far, sample mean {m} s against the theoretical 1/λ = {th} s; the rate recovered from the data is {lh} per second.
:::

## How many arrivals fall into a fixed-length window? {#step2 h2=s2t pre=1}

::: strings
nav2: 2 Counts per window
:::

::: html step2-1
s2step: "STEP 2 · "
s2k: Count what lands in a window
:::

This step asks: cut time into equal windows and count the arrivals in each; how are the counts distributed? Each window holds m = λ·w arrivals on average, and the counts follow the **Poisson distribution** P(k) = e<sup>−m</sup>·m<sup>k</sup>/k! (orange dots); the cyan bars are the actual shares over 300 windows ([[probability-distribution#step2|variance]] measures how far counts stray from the mean). The Poisson distribution has a signature: **variance = mean**, so their ratio (the “dispersion ratio”) is about 1. **What to do:** change λ or the window length and check that the bars keep hugging the dots; as the mean grows the shape turns into a symmetric bell. Insurers often model the number of claims in a year this way; [[risk-pooling#step1|Risk Pooling, step 1]] shows how the loss per person steadies as more people share it. Pricing the last few seats on a plane also starts from how many people will turn up; see [[how-prices-are-chosen#ch7|How Do Companies Set Prices?, chapter 7]]. For why the chance of getting none at all is so often 37%, see [[what-is-eulers-number#ch6|What Is Euler's Number (e)?, chapter 6]]. People waiting for an elevator in the morning rush arrive in bursts like this too; see [[how-elevators-work#ch9|Can an Elevator Fall?, chapter 9]]. {#s2e .explain}

::: html step2-2
s2cv: Share of windows with k arrivals (cyan bars) against the Poisson distribution (orange dots)
winL: Window length w (s)
:::

::: strings
kAxis: arrivals in a window k
fracAxis: share
legPmf: Poisson P(k)
legWin: measured: {n} windows
s2ro: λ = {l}, window {w} s: theoretical mean m = {m}; measured mean {mu}, variance {va}, dispersion ratio {fano} (Poisson should give about 1).
:::

Where does the Poisson formula come from? {#s2fh .sub tag=h3 i18n=text}

Cut 10 seconds into n equal slices. In each slice, toss an unfair coin: with probability p = λ × 10/n there is an event, otherwise there is none. The number of events then follows the [[binomial-normal#step2|binomial distribution]], which counts the successes in n independent tries (cyan bars), and its mean is np = 10λ however finely you cut. The orange dots are the Poisson distribution with the same mean. {#s2f .explain}

::: html step2-3
slCv: Top: one draw, with the slices that hold an event; bottom: binomial distribution (cyan bars) and Poisson distribution (orange dots)
slN: Number of slices n
slDraw: Draw again
slTry: "Try it: keep λ at 0.4 and move n from 10 to 2000. The largest difference between a bar and its dot falls from 0.055 to 0.0002, and the variance climbs from 2.4 up to the mean, 4. Then set n = 10 and raise λ to 0.8: the fit gets worse, because a slice can hold only one event."
:::

::: strings
slX: number of events k
slTop: one draw: 10 s cut into slices
slBin: binomial, n = {n}
slRo: "n = {n}, p = {p}: mean np = {m}, variance np(1 − p) = {v}. Largest difference between a bar and its dot: {g}. Events in this draw: {k}."
:::

## Having already waited a while, is the remaining wait shorter? {#step3 h2=s3t pre=1}

::: strings
nav3: 3 No memory
:::

::: html step3-1
s3step: "STEP 3 · "
s3k: No memory
:::

This step asks: if you have waited s seconds with nothing arriving, how much longer must you wait? The orange bars keep only the samples whose gap exceeds s, subtract the s seconds already waited, and show the distribution of the **remaining wait**; the cyan outline is the distribution of all gaps. **Memorylessness** means the two have the same shape and the remaining wait still averages 1/λ — how long you have waited tells you nothing about the future. **What to do:** drag s: the orange sample shrinks (the readout gives the count and the theoretical survival chance e<sup>−λs</sup>) but its shape keeps tracking the cyan line. This is special to the exponential; it is not true of waiting times in general. {#s3e .explain}

For contrast, choose “Uniform gaps”: every length between 0 and 2/λ is equally likely, so they also average 1/λ. Take λ = 1. After 1 second with nothing, at most 1 second is left, and 0.5 second on average, so now the time already waited does count. For why “lightning never strikes twice” is wrong, see [[how-lightning-forms#ch4|How Does Lightning Form?, chapter 4]]. {#s3d .explain}

::: html step3-2
s3cv: All gaps (cyan outline) and the remaining wait after s seconds (orange bars)
waitedL: Already waited s (s)
kindE: Exponential gaps
kindU: Uniform gaps
:::

::: strings
waitAxis: time (s)
legAll: all gaps: {n}
legRem: remaining wait for gaps > {s} s: {n}
s3ro: Waited {s} s: {n} samples survive (share {frac}; theoretical survival chance {surv}); the remaining wait averages {m} s against 1/λ = {th} s.
s3few: "Waited {s} s: only {n} of the 8000 samples are longer than that (theoretical share {surv}), too few for an average. The theory still says 1/λ = {th} s."
s3ev: "Uniform gaps, waited {s} s: {n} samples survive (share {frac}); the remaining wait averages {m} s against {th} s for a fresh start."
s3evNo: "Uniform gaps, waited {s} s: no gap is longer than 2/λ = {mx} s, so every wait is already over."
:::

A bus every 10 minutes on average: how long do you wait? {#s3bh .sub tag=h3 i18n=text}

Compare two timetables over a 20-hour day. **Regular:** a bus exactly every 10 minutes. **Random:** the buses form a Poisson process, also with one every 10 minutes on average. In both cases 400 passengers turn up at random moments and take the next bus. Guess first: with the random timetable, how long is the average wait? {#s3b .explain}

::: html step3-3
bs5: 5 minutes
bs10: 10 minutes
bs20: 20 minutes
bsCv: Top: two hours of buses (vertical lines) and passengers (dots, each with a line to the bus they take); bottom: how long the passengers waited
bsReg: Regular timetable
bsRnd: Random timetable
bsGo: Send 400 passengers
bsNew: Another day
bsTry: "Try it: send the passengers with each timetable, then look at another day. In the upper picture, see which gaps the dots land in."
:::

::: strings
bsGuess: "Your guess: {g} minutes. Now choose the random timetable and send the passengers."
bsOk: "Your guess of 10 minutes is right: over many days the average settles at 10."
bsNo: "Your guess was {g} minutes, but over many days the average settles at 10."
bsTop: buses and passengers, first 2 hours (min)
bsBot: share of passengers
bsX: wait (min)
bsMean: average wait
bsIdle: "{k}: {b} buses in this day, one every {h} min on average. Nobody has turned up yet."
bsPart: "{n} of 400 passengers so far."
bsRoReg: "Regular: the 400 passengers waited {w} min on average (over many days: 5). Every gap is 10 min."
bsRoRnd: "Random: the 400 passengers waited {w} min on average (over many days: 10). The gaps average {h} min counted bus by bus, but {g} min counted passenger by passenger. Gaps longer than 10 min are {hl}% of all gaps, yet {pl}% of the passengers landed in one."
:::

A long gap covers more of the day than a short one, so more passengers land in it. That is the **inspection paradox**: the gap a random passenger meets averages 20 minutes, twice the average gap between buses, and half of that gap is still to come. {#s3c .explain}

## Stack two Poisson streams: is the result still Poisson? {#step4 h2=s4t pre=1}

::: strings
nav4: 4 Merge and thin
:::

::: html step4-1
s4step: "STEP 4 · "
s4k: Merge and thin
:::

This step asks: what do you get by merging two independent random arrival streams? Cyan is the stream of rate λ₁, violet the stream of rate λ₂, orange their merge; green keeps each event of the merged stream with probability p (“thinning”). The results: the merged stream is again a Poisson process with rate λ₁ + λ₂; the thinned stream is again Poisson with rate p·(λ₁ + λ₂). **What to do:** change the rates and p and compare the counts after each row’s label; in the readout, “measured” is the average rate from a separate 300-second simulation. {#s4e .explain}

The reason shows up in a tiny slice of time Δt. Stream A has an event in it with probability λ₁Δt and stream B with probability λ₂Δt; both at once is so rare that it can be ignored, so the merged stream has probability (λ₁ + λ₂)Δt. Thinning multiplies each slice’s probability by p. The slices still do not affect each other, so both results are Poisson processes. The same slice also tells you where an event of the merged stream came from: from A with probability λ₁/(λ₁ + λ₂), whatever the events before it were. {#s4d .explain}

::: html step4-2
s4cv: Four rows of arrival times: stream A, stream B, merged, thinned
rateA: Stream A rate λ₁
rateB: Stream B rate λ₂
keepP: Keep probability p
:::

::: strings
rowA: Stream A (λ₁ = {l})
rowB: Stream B (λ₂ = {l})
rowM: Merged
rowT: Each kept with p = {p}
s4ro: Theory: merged rate λ₁ + λ₂ = {sum}, thinned rate p·(λ₁ + λ₂) = {thin}; in a separate 300 s simulation the measured merged rate is {meas}, the measured thinned rate {tm} with dispersion ratio {tf} (near 1 for a Poisson process); the merge shows {n} events in the 30 s drawn.
:::

## Does this data look like a Poisson process? {#step5 h2=s5t pre=1}

::: strings
nav5: 5 Is it Poisson?
:::

::: html step5-1
s5step: "STEP 5 · "
s5k: Use it to judge
:::

This step asks: given a list of arrival times, how can you tell whether it is a Poisson process? Three arrival patterns share an average rate of 2 per second: **random** (Poisson), **regular** (nearly equal gaps), and **clumped** (small bursts at a time). Split 200 s into 200 windows of 1 s, count each, and compute the **dispersion ratio** = variance ÷ mean. Poisson gives about 1; regular gives below 1 (very even counts); clumped gives above 1 (some windows empty, some crowded). **What to do:** see whether the histogram hugs the orange dots and how far the ratio is from 1, pick a kind and press Check; “Next data” clears your pick. For why work that arrives at random can make a one-day job wait a week, see [[why-projects-run-late#ch5|Why Projects Run Late, chapter 5]]. {#s5e .explain}

::: html step5-2
s5cv: Top: arrivals in the first 30 s; bottom: share of 1 s windows by count, with a Poisson of the same mean
kind_poisson: Random (Poisson)
kind_regular: Regular (even gaps)
kind_bursty: Clumped (in bursts)
chk5: Check
nx5: Next data
:::

::: strings
first30: arrivals in the first 30 s
s5ro: Data set {idx}: window count mean {mu}, variance {va}, dispersion ratio {fano}. Pick a kind, then check.
s5roOk: Correct: this is {kind}, dispersion ratio {fano}.
s5roNo: Not quite: you picked {guess}, but it is actually {kind} (dispersion ratio {fano}).
docTitle: "Poisson Process: Definition, Formulas and Worked Examples"
:::

When busy and quiet hours alternate {#s5vh .sub tag=h3 i18n=text}

A phone line is open from 8:00 to 20:00. Its rate λ(t), in calls per hour, follows the orange curve, which was made up for this page. As long as the calls do not affect each other, the number of calls in a time window is still Poisson, and its mean is the shaded **area** under the curve. The cyan bars count the calls in that window on 500 simulated days. {#s5v .explain}

::: html step5-3
vrCv: "Top: call rate through the day with a time window shaded; bottom: number of calls in the window over 500 days (cyan bars) and the Poisson distribution (orange dots)"
vrA: Window starts at
vrW: Window length (hours)
vrTry: "Try it: with a 1-hour window, move the start from 8:00 to 16:30. The area goes from 3.5 to 13.9 calls, the bars move right and spread out, but the dispersion ratio stays near 1, between 0.86 and 1.14 wherever you put the window."
:::

::: strings
vrTop: calls per hour
vrX: calls in the window k
vrDays: "{n} days"
vrRo: "{a}–{b}: the area is {L} calls. Over 500 days: mean {m}, variance {v}, dispersion ratio {r}."
:::

Now ignore the clock and put the counts of all 12 hours of every day into one heap: mean 8.28, variance 19.84, dispersion ratio 2.4. Each hour on its own is Poisson, but the hours have different means, and that adds to the variance. So a ratio above 1 can mean clumps or a changing rate; to tell them apart, compare the same hour on many days. {#s5p .explain}

::: html step5-4
recapTitle: Recap
recap1: Poisson process: independent arrivals at a constant rate λ; gaps are exponential (mean 1/λ), counts per window are Poisson (mean λw, variance also λw).
recap2: No memory: how long you have waited does not change how much longer you wait; independent Poisson streams add their rates when merged, and random thinning scales the rate.
recap3: To judge data, check whether the dispersion ratio is near 1: below 1 means too regular, above 1 means clumped, or a rate that changes.
modelTitle: Scope and limits of this model
modelText: Scope: constant rate, independent arrivals, no simultaneous arrivals. Real data often break these conditions. Customers who arrive in groups, such as a coach party, push the dispersion ratio above 1. Appointments, or a machine working in a fixed rhythm, make arrivals more regular than Poisson, with a ratio below 1; so does a counter that goes blind for a moment after each click (its dead time). Every “data set” on this page is simulated with pseudo-random numbers, not measured; “new random run” just changes the seed.
link1: → Probability distributions: how expectation and variance quantify spread
link2: → Monte Carlo: how frequencies approach probabilities
link3: → Central limit theorem: why Poisson looks like a bell when the mean is large
:::

## Worked examples: calls, visitors and a list of counts {#step6 h2=s6t}

::: strings
nav6: 6 Examples
:::

STEP 6 · Do the sums {#s6k .step-kicker i18n=text}

A help desk gets 6 calls an hour on average {#s6h1 .sub tag=h3 i18n=text}

::: html step6-1
ex1: "Exactly 4 calls in 30 minutes: the mean is λt = 6 × 0.5 = 3, so P(4) = e<sup>−3</sup> × 3⁴/4! = 0.0498 × 81/24 ≈ <b>0.168</b>."
ex2: "No call for the next 20 minutes: λt = 6 × 1/3 = 2, so the chance is e<sup>−2</sup> ≈ <b>0.135</b>."
ex3: "The average gap between calls is 1/λ = 1/6 hour = <b>10 minutes</b>. If you have already waited 20 minutes, the average wait still ahead of you is 10 minutes, as step 3 shows."
:::

A shop has two doors: 2 and 3 visitors a minute {#s6h2 .sub tag=h3 i18n=text}

::: html step6-2
ex4: "If the two streams are independent, visitors arrive at 2 + 3 = <b>5 a minute</b>."
ex5: "Nobody comes in for 30 seconds: λt = 5 × 0.5 = 2.5, so the chance is e<sup>−2.5</sup> ≈ <b>0.082</b>."
ex6: "Each visitor independently buys something with probability 1/5. Arrivals of buyers form a Poisson process with rate 1 a minute, and the chance that no buyer arrives in 3 minutes is e<sup>−3</sup> ≈ <b>0.050</b>."
:::

Could these counts come from a Poisson process? {#s6h3 .sub tag=h3 i18n=text}

::: html step6-3
ex7: "Ten one-minute counts: 2, 0, 3, 1, 4, 2, 1, 3, 0, 4. They add up to 20, so the mean is <b>2</b>."
ex8: "The squared distances from 2 add up to 20 as well, so the variance is 20/10 = <b>2</b> and the dispersion ratio is 1."
ex9: "That agrees with a Poisson process but does not prove it. With only ten windows and a mean of 2, true Poisson data give a ratio anywhere from about 0.35 to 1.7 nine times out of ten."
:::

## Common questions about the Poisson process {#step7 h2=s7t}

::: strings
nav7: 7 Q&A
:::

STEP 7 · Questions {#s7k .step-kicker i18n=text}

What is the difference between a Poisson process and a Poisson distribution? {#fq1 .sub tag=h3 i18n=text}

The process describes **when** events happen along a time line. The distribution describes **how many** of them fall in one window. Count the events of a Poisson process in a window of length t and the count follows a Poisson distribution with mean λt. {#fa1 .explain}

What is Poisson sampling, and is it the same thing? {#fq2 .sub tag=h3 i18n=text}

It is a different idea. In survey statistics, **Poisson sampling** means going through a list and deciding for each item separately, with its own probability, whether it joins the sample. The sample size is therefore random, unlike in simple random sampling, where you fix it in advance. If every item has the same probability, the method is also called Bernoulli sampling: include each of 1,000 people with probability 0.02 and the sample has 20 people on average, with a standard deviation of √(1000 × 0.02 × 0.98) ≈ 4.4. In engineering, the same words can mean taking measurements at the times of a Poisson process. {#fa2 .explain}

Why does the wait for a bus feel longer than the average gap? {#fq3 .sub tag=h3 i18n=text}

If buses came as a Poisson process, one every 10 minutes on average, you would wait 10 minutes on average, not 5; the bus stop in step 3 lets you try it. A smaller example shows why. If the gaps alternate between 5 and 15 minutes, they average 10, but three quarters of the time falls in the long gaps, so the average wait is 0.25 × 2.5 + 0.75 × 7.5 = 6.25 minutes, not 5. The wait is shortest when all the gaps are equal. {#fa3 .explain}

What if the rate changes during the day? {#fq4 .sub tag=h3 i18n=text}

Then it is a non-homogeneous Poisson process, with a rate λ(t) that depends on time. The count in a stretch of time is still Poisson, as the phone line in step 5 shows. The gaps no longer follow one exponential distribution. Pooling busy and quiet hours pushes the dispersion ratio above 1: if half the hours average 2 events and half average 8, the pooled counts have mean 5 and variance 5 + 9 = 14, a ratio of 2.8. {#fa4 .explain}

How is it related to flipping coins? {#fq5 .sub tag=h3 i18n=text}

A Poisson process is what is left when you toss an unfair coin in every tiny slice of time and make the slices ever thinner; step 2 lets you do the cutting. The variance np(1 − p) of the binomial distribution then approaches its mean np, which is why a Poisson count has variance equal to its mean. {#fa5 .explain}

Page complete. {#done .readout .success i18n=text}
