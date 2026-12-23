---
lang: en
title: Is Multitasking a Myth? What Context Switching Costs Your Attention · A Hands-on Essay
desc: How much does task switching slow you down? Test yourself, then trace the 40% and 23-minute claims, attention residue, phones at the wheel and Pomodoro.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.day: {v} day
u.days: {v} days
u.x: {v}×
u.ms: {v} ms
u.sec: {v} s
u.min: {v} min
u.hour: {v} h
:::

# Is Multitasking a Myth? What Context Switching Costs Your Attention {#hero}

::: strings
kicker: Psychology · Cognition · A Hands-on Essay
:::

You go back and forth between two jobs.<br>Where does the time go? {.sub}

**When two jobs both need thought, you are mostly not doing them at once. You are taking turns, and each change of turn has a cost.** But there are several costs, and they differ enormously in size. In the laboratory, changing a simple rule usually slows you by a few tenths of a second, and by more than a second when the task is harder. Being interrupted for a few seconds makes you more likely to pick up at the wrong step. At work, people who put a job down and return to it the same day do so after about 25 minutes on average, but they spend that time mostly on other work, not on recovering their focus. And slicing several jobs up to do them in rotation makes most of them finish later, even if switching takes no time at all. So neither "multitasking costs you 40% of your time" nor "it takes 23 minutes to refocus" is what the research measured. Nor is switching always bad. This essay asks you to measure yourself first, then goes through the evidence piece by piece. {.lead}

You need no psychology to read this. The essay was written by an AI. The numbers in the models are my own settings, and I say so where they appear. The research figures come from the papers listed at the end; for many I could read only the abstract, and the closing list says which. Averages describe groups, not you. This is about research and is not an assessment of anyone's attention. {.note}

## How much does switching tasks slow you down? Test yourself {#ch1}

::: strings
toc: Test yourself: a change of rule
:::

Same digits, same two buttons, only the rule changes, and you will probably be a little slower. That little can be measured, but one round measures it very roughly. {.law}

You are answering a message when a colleague asks you something. You look up, answer, look down, and need a moment to find your thread. The word "multitasking" covers that and two other things:

::: diagram dg-three keys=dg.three
cap: Figure 1. Three things that all get called multitasking. Chapter 2 is about switching back and forth, chapter 3 about doing two things at once, and chapters 5 to 7 about keeping several jobs open. Schematic; lengths are not real times.
aria: Three timelines. In the first, two tasks overlap completely; in the second, they alternate in small slices; in the third, each takes long stretches and they interrupt each other.
a: Truly at the same time
b: Rapidly back and forth
c: Several jobs open, changing now and then
t: Time →
:::

The test below measures the simplest step of the second kind. A digit appears, with the rule for this trial above it: is it **odd or even**, or is it **above or below 5**? Press left for odd or below 5, right for even or above 5. Sometimes the rule is the same as on the trial before and sometimes it is the other one, in random order, half and half.

::: lab ch1-model
model.title: How much does a change of rule slow you down?
model.how: Press Start, then answer as fast as you can without mistakes, using the F and J keys or the two large buttons. First come 12 practice trials that do not count, then 49 real ones, about two minutes in all. The first real trial does not count either, since nothing comes before it. Until you start, the chart shows an invented reader, to show what a result looks like.
st.ready: Press Start when you are ready
st.again: You can add another round; results are pooled
st.warm: Practice {i} / {n}
st.count: Trial {i} / {n}
cue.par: Odd or even?
cue.mag: Above or below 5?
key.l: <kbd>F</kbd>Odd<br>Below 5
key.r: <kbd>J</kbd>Even<br>Above 5
ctl.early: Tell me the rule 0.8 s early (for chapter 2)
ctl.true: Invented reader: true cost
btn.go: Start
btn.again: Another round
btn.stop: Stop (discards this round)
btn.fake: Another invented reader
btn.clear: Clear my results
cv.aria: Two rows of dots, the upper for reaction times when the rule stayed the same and the lower for when it changed, with a vertical line at each median
cv.x: Reaction time (ms)
cv.same: Same rule
cv.other: Other rule
cv.med: Median
cv.fake: An invented reader
cv.you: Your result
read.rep: Same rule, median
read.sw: Other rule, median
read.cost: Cost of the change
read.ci: Rough range of the cost
read.err: Errors: same · other
read.out: Trials left out
read.late: You: rule shown with the digit
read.early: You: rule shown early
say.fake: This is an invented reader whose true cost is set to {real} ms. This round measured <em>{cost} ms</em>, range {lo} to {hi}. Press "Another invented reader" and watch the measurement jump about.
say.few: Too few usable trials for a reliable result. Try another round, without rushing.
say.clear: Over {n} usable trials, the change of rule cost you <em>{cost} ms</em>, rough range {lo} to {hi}. Look at your errors too: if you were fast but often wrong, part of the cost is hiding there.
say.unclear: Over {n} usable trials the difference was <em>{cost} ms</em>, rough range {lo} to {hi}, which includes zero or points the other way. This round shows no clear cost. That does not mean there is none; there may be too few trials.
:::

**The result is about you, on this device, in these few minutes, with these two rules.** It is not an ability test, it cannot be compared with anyone else's, and it does not tell you how you do at work. Screens and keyboards add delays of their own, so times measured in a web page come out too long. Both kinds of trial suffer the same delay on the same device, so the difference between them is affected much less. One more thing: when the rule changes, the line of text above the digit changes too, so part of the "cost" may just be the time to read that line again. Your results stay in this page's memory. They are not saved or sent anywhere, and they are gone when you close the page.

How it is scored: practice, the first trial of each round, wrong answers, the trial right after a wrong answer, answers faster than 0.2 s or slower than 4 s, and trials during which you left the page are not timed. I take the median of the rest and subtract. The "rough range" is the middle 95% from resampling your own answers 1,000 times. I checked the scoring on invented answers: with a true cost of 200 ms, the average over many rounds comes back to 200. But for this invented reader, **a single round can easily land anywhere from {=ch1.lo} to {=ch1.hi}**. Four rounds narrow that to {=ch1.lo4} to {=ch1.hi4}. So do not celebrate or worry over one round.

While answering you are also choosing between speed and accuracy. That choice is separate from how well you can tell the answers apart, and [[concept:signal-detection-theory|signal detection theory]] is about separating the two. Here I do something simpler: the errors are shown next to the times, for you to judge. {.take}

## How long does task switching take, and does it waste 40% of your time? {#ch2}

::: strings
toc: Tenths of a second, and the "40%"
:::

The laboratory cost of a switch is solid: from a few tenths of a second to a little over a second per change of rule. Preparing shrinks it but often does not remove it. The "40%" is not in the paper it is credited to; it began as an estimate one of the authors gave a reporter. {.law}

Psychologists call this small delay the **switch cost**. They measure it as you just did, by comparing trials that repeat the rule with trials that change it.

::: diagram dg-trials keys=dg.trials
cap: Figure 2. A run of trials. Gold ones change the rule, blue ones do not. The switch cost is the typical gold time minus the typical blue time.
aria: Five boxes in a row: parity 7, parity 4, size 3, size 8, parity 6. The second and fourth repeat the rule of the trial before; the third and fifth change it.
par: Parity
mag: Size
first: first
same: same
other: other
:::

In 1995 Rogers and Monsell had the rule change on every second trial, completely predictably. People still slowed down on the trial with the change. Lengthening the gap between trials to 0.6 seconds made the cost smaller. But with 1.2 seconds a sizeable part was still there, and only on the first trial after the change. That remainder is called the **residual cost**. Later reviews, in 2003 and 2010, agree: preparation helps, but usually does not clear the cost.

::: diagram dg-prep keys=dg.prep
cap: Figure 3. More time to prepare makes the cost smaller but does not remove it. One example from another early set of experiments (reading colour words, as reported in the 2001 paper). To scale.
aria: Two bars: with 0.02 seconds to prepare the cost is about 180 ms; with 1.1 seconds, about 135 ms.
a: 0.02 s to prepare: slower by (ms)
b: 1.1 s to prepare: slower by (ms)
:::

You can try this in <a href="#ch1">the test in chapter 1</a>. Tick "Tell me the rule 0.8 s early", do a round, and compare the last two numbers. The time from your answer to the next digit is one second in both settings; only the time to prepare differs. One round is very noisy, so it takes several to see a direction.

Why is there a cost at all? There is evidence for two explanations. It takes time to put the new rule in place, and the old rule does not leave at once and gets in the way. How much each contributes is still argued over.

### Where does "40% of productive time" come from? {#h.forty .sub3}

"Multitasking wastes up to 40% of your productive time" is usually credited to a 2001 paper by Rubinstein, Meyer and Evans. I read that paper. In four experiments with 12 to 36 young adults each, people alternated between sorting tasks or sums, and were on average 0.6 to 1.1 seconds slower each time. With familiar, simple rules the cost in one condition was only 0.06 seconds. **The paper contains neither "40%" nor "productive time".** The press release from the same year says "several tenths of a second".

The earliest place I found is a CNN report from August 2001. Meyer, one of the authors, is describing offices where people type, answer phones and talk to colleagues all at once. Not being able to concentrate for tens of minutes at a time, he says, "may mean it's costing a company as much as 20 to 40 percent" in lost efficiency. That was his estimate for offices. The report does not say how he reached it, and the experiments did not measure it. Later the 20 disappeared, and so did the "may".

::: diagram dg-forty keys=dg.forty
cap: Figure 4. The route of the "40%". It is in neither the paper nor the press release. The earliest place I found is a 2001 news report, which gives a range. By 2006, on a public information page of the American Psychological Association, only the top of the range was left. There may be earlier sources.
aria: Five boxes from top to bottom: the 2001 paper, 0.6 to 1.1 seconds per switch; the 2001 press release, several tenths of a second; a CNN report in August 2001, Meyer estimates as much as 20 to 40 percent; the association's 2006 web page, as much as 40 percent; later articles, multitasking wastes 40%.
a1: 2001 · The paper
a2: 0.6 to 1.1 s slower per switch
b1: 2001 · The press release
b2: Says "several tenths of a second"
c1: August 2001 · CNN report
c2: Meyer: may cost "20 to 40 percent"
d1: 2006 · Association web page
d2: Meyer has said "as much as 40 percent"
e1: Later articles and slides
e2: “Multitasking wastes 40% of your time”
:::

Could 40% be right? Take the paper's first experiment (this is my arithmetic, not the authors' claim). In its three conditions, people switching on every card took 1.8 to 3.1 seconds per card, and the extra time, compared with not switching, made up {=ch2.s2}%, {=ch2.s1}% and {=ch2.s3}% of that. So if you **change task every two or three seconds**, and the rules are complicated, something like 40% is possible. Nobody works that way.

Multiplying in the other direction is no better. Switch every three minutes at 0.6 seconds each and you lose {=ch2.thin}%. Is switching nearly free, then? No. The experiment changes between two well-practised rules, both held entirely in mind. At work you change between a contract, a piece of code and a conversation, and you have to find the place again and remember what you had done and why. **That is a different cost, and this experiment did not measure it.** So tenths of a second can neither be scaled up to 40% of a day nor used to show that switching costs nothing.

Computing has a **context switch** too: the processor puts one program down and picks up another, at a direct cost of usually one to a few microseconds (see [[how-an-os-shares-a-cpu#ch1|How One CPU Runs a Hundred Programs at Once, chapter 1]]). There is a likeness: one set of working state is put away and another laid out, and things run slowly for a while afterwards. But the machine saves its state exactly, and people do not. It is a comparison, not an equation. {.take}

## Can you really do two things at once? Walking, music, phones at the wheel {#ch3}

::: strings
toc: Two at once: walking, music, driving
:::

Whether two things can be done together depends on whether they compete for the same step. If both need a decision now, one usually waits. Practice can make the wait much shorter, but it is hard to promise zero. {.law}

Walking and chatting mostly works. Answering email in a meeting means missing things. What is the difference? One common explanation is a **central bottleneck**: seeing and hearing can overlap, and so can moving, but the step "decide what to do about this" handles roughly one thing at a time. [[memory-attention#step0|Attention, Memory & Interference]] covers another limit, how little we can hold in mind at once.

::: lab ch3-model
model.title: How long does the second task wait?
model.how: Two tasks arrive one after the other. Each has three steps, look, decide and act, and only the gold "decide" steps cannot overlap. The step lengths are my settings. Drag the gap to 0, then to 800, and see the red box vanish. Then cut the first task's deciding time to 100, which is what practice might do.
ctl.gap: Second task arrives after
ctl.b1: First task: deciding
ctl.b2: Second task: deciding
cv.aria: Upper part: time bars for the steps of both tasks, with waiting marked by a dashed red box. Lower part: a curve of the second task's reaction time against the gap
cv.look: Look
cv.think: Decide
cv.act: Act
cv.wait: Wait
cv.t1: First task
cv.t2: Second task
cv.x: Second task arrives after (ms)
cv.y: Reaction time, second task (ms)
read.one: First task takes
read.two: Second task takes
read.alone: Second task alone
read.wait: Spent waiting
say.wait: The second task waited <em>{wait} ms</em>. Alone it takes {alone} ms; now it takes {two} ms. The sooner it arrives, the longer it waits.
say.free: The two decisions did not collide. The second task takes {alone} ms, the same as alone.
:::

At the opening settings the second task waits {=ch3.wait} ms and goes from {=ch3.alone} to {=ch3.rt2}. Cut the first task's deciding time to 100 ms and the wait drops to {=ch3.short}. This is one way practice can help: you have not learned to decide two things at once, you decide so briefly that they no longer collide. A 2001 experiment reported that after practice some people did two simple tasks with almost no interference. In 2004 another team disagreed and argued that the bottleneck was still there. The dispute is not fully settled, and it concerns very simple key-press and speaking tasks.

### Is hands-free calling safe while driving? {#h.drive .sub3}

A 2018 meta-analysis pooled 93 studies with 4,382 people (I read the abstract). Talking on a phone while driving slowed reactions and made people miss more, **with hands-free phones as well as handheld ones**. Talking with a passenger had effects of similar size. But one simulator experiment found that passengers, who can see the road, change the conversation when traffic gets difficult; a person on the phone cannot. Typing is worse, because the eyes leave the road: at 100 km/h a car covers {=ch3.metres} metres each second.

Some results point the other way. A 2016 review pooled six studies that recorded real driving (again I read only the abstract). Reaching for a phone, dialling and texting, which take the eyes off the road, did raise the risk of a crash or a similar dangerous event. Simply talking on a handheld phone showed no increase, though the authors wanted more research on that. Slower reactions in a laboratory do not have to turn into crashes in the same proportion.

And the official figures? The US road safety agency NHTSA reports that 3,208 people died in crashes involving distracted drivers in 2024. Such crashes were 8% of fatal crashes, and 437 of the deaths involved phone use. The counts come from police records, few drivers may admit to having been on the phone, and the report itself warns of underreporting. Using another method, the same agency put the number for 2019 at about 10,000. In Great Britain in 2025, use of a mobile device was recorded in 3.2% of 996 fatal collisions. That includes pedestrians using one, and the report gives a similar warning that records are incomplete. So **nobody knows the exact share, but the case against looking at a phone while driving does not rest on it**. Most people slow down a little even in the chapter 1 test, sitting still with two buttons.

### Does music or a podcast hurt your work? {#h.music .sub3}

::: diagram dg-music keys=dg.music
cap: Figure 5. How much worse reading comprehension is with background sound, in standard deviations: 0.2 is usually called small and 0.5 medium. From a meta-analysis of 65 studies. To scale.
aria: Four bars: music with lyrics 0.35, intelligible speech 0.34, all music together 0.19, noise 0.17.
a: Music with lyrics
b: Speech you can understand
c: All music together
d: Noise
:::

When you read, words you can understand get in the way most, whether sung or spoken. Music without lyrics does about as much as ordinary noise. A set of experiments in 2023 agreed: songs with lyrics made memory and reading somewhat worse, and quiet instrumental music showed no clear effect. These effects are small, and they are averages. An earlier meta-analysis adds that background music pulls different ways: it disturbs reading but slightly helps sports performance and mood.

Podcasts? Sixty-one medical trainees listened while walking on a treadmill or sitting, and brain-wave recordings (usable for 55 of them) showed no difference in attention. Forty-one people who listened while driving a simulator learned about as much as when they only listened. But that second study measured **what they learned from the podcast, not how safely they drove**.

This model has one bottleneck and fixed step times, and it says nothing about where the eyes point, so it does not explain the main danger of texting at the wheel. I looked up no studies on walking; that part is everyday experience, and looking at a phone while crossing a street is another matter. {.take}

## Why do a few seconds of interruption cause mistakes? {#ch4}

::: strings
toc: A few seconds, and you lose your place
:::

An interruption of a few seconds costs almost no time, but it can make you lose your place, so that you skip a step or do one twice. {.law}

You are cooking and someone asks where the keys are. You answer and turn back: did I put the salt in? You have not forgotten how to cook. You have forgotten **where you were**.

A 2014 study measured just this. In two experiments, 300 students in all worked through a fixed sequence of seven steps again and again, and were sometimes interrupted. In one, interruptions averaged 2.8 seconds, and **sequence errors** on the next step rose from 2.0% to 4.3%, about double. In the other they averaged 4.4 seconds, and errors rose from 1.8% to 5.8%, about triple. Errors that had nothing to do with order did not increase. So what failed was not attention in general but the marker that says "I am here".

::: lab ch4-model
model.title: How long until you lose your place?
model.how: In this model the right step is "brighter" than its neighbours, and during an interruption that lead fades at a steady rate. I set the rate from the 2.8-second result alone, to see whether it can guess the 4.4-second one. The usual error rate is set to 2%, close to the 2.0% and 1.8% in the experiments; the shape of the fading is my assumption. Drag the length of the interruption, then set "Left a marker" to 50%.
ctl.t: Length of interruption
ctl.fade: How fast it fades
ctl.p0: Usual error rate
ctl.note: Left a marker: fades less by
btn.run: Interrupt 2,000 more times
cv.aria: A curve of how many times more likely sequence errors become as the interruption gets longer; two open circles are experimental results, and the grey area has no data from this experiment
cv.x: Length of interruption (s)
cv.y: Sequence errors, times the usual rate
cv.model: Model
cv.data: Experiment
cv.now: Your setting
read.base: Next step wrong, usually
read.after: Next step wrong, interrupted
read.times: Compared with usual
read.sim: 2,000 random interruptions, wrong
say.near: After {t} seconds away, the chance of a wrong next step is {p}, <em>{x} times</em> the usual rate.
say.far: After {t} seconds the model says <em>{x} times</em> the usual rate. But the grey area has no data from this experiment. This only extends the curve; do not take it literally.
:::

At 4.4 seconds the model guesses {=ch4.x} times, and the experiment found 3. Changing the usual error rate from 0.5% to 5% moves the guess only between {=ch4.xHi} and {=ch4.xLo}, so it does not hang on the 2%. Using the unrounded error rates instead, the model guesses {=ch4.raw}% for the longer interruptions, and the experiment found 5.8%. Still, with only two points, from two different groups of people, many curves would fit. **This shows that a slowly fading marker is a workable idea, not that it is what happens.**

Other studies fill in some gaps. The longer and more demanding the interruption, the slower people are to pick up again; the interruptions in that study lasted up to a minute. When 54 students were interrupted while writing essays, the essays got worse. In another experiment, giving readers 15 seconds before the interruption to wrap up removed the harm to comprehension. And a 2021 meta-analysis of 33 laboratory experiments found that aids such as cues and markers help people resume faster and more accurately on average.

In a hospital this is more than a nuisance. Observers in two Sydney hospitals watched 98 nurses give 4,271 medicines. Each interruption went with about 12% more procedural slips and about 13% more clinical errors. But this was observation, not a randomised experiment. Busy moments bring more interruptions as well, so not all of the difference can be blamed on them.

The model treats all interruptions alike and lets nobody check their work. In real procedures many errors are noticed and put right. {.take}

## Does it take 23 minutes to refocus after an interruption? {#ch5}

::: strings
toc: What the "23 minutes" measured
:::

"23 minutes" is how long people were away from a piece of work before they came back to it. In between they usually did about two other jobs. It is not the time a brain needs to regain focus. {.law}

The number nearly always appears as "research shows it takes 23 minutes and 15 seconds to refocus after every interruption". I looked for its source and found two groups of people and two similar numbers.

**The one in a published paper is 25 minutes 26 seconds.** In 2005 Mark, González and Harris reported following 24 information workers for about three days each, noting what they did moment by moment. Of their stretches of work, 57% were interrupted, including by themselves. Of the interrupted work, 77.2% was picked up again the same day. **For those that were**, the average gap was 25 minutes 26 seconds, with 2.26 other pieces of work in between.

**The "23 minutes 15 seconds" comes from an interview.** In 2006 Gloria Mark told Gallup's business magazine about a study that followed 36 people. Of the interrupted work, 81.9% was resumed the same day, after 23 minutes 15 seconds on average, with about two other tasks in between. I found no paper that prints this number. The one often cited for it is from 2008, and I read it: 48 people answering email in a laboratory. The number is not there.

::: diagram dg-return keys=dg.return
cap: Figure 6. What those 25 minutes contain. The violet line marks roughly what was measured, from leaving to returning; most of it goes on other work. Schematic, not to scale.
aria: A timeline: the job in hand, an interruption, then about two other pieces of work, then back to the first job. A violet line marks the stretch in between, about 25 minutes on average.
a: This job
b: Interrupted
c: About 2 other jobs
d: Back
e: About 25 min on average
:::

So it does **not** say that you need 23 minutes to recover, that each glance at a message costs 23 minutes, or that ten interruptions cost you four hours. People may come back late because something else was more urgent, or because they were waiting for someone. But this does **not mean there was no cost**. The workers said that having other jobs in between was very disruptive, and Mark says in the interview that finding your way back takes effort. How many minutes that effort is worth, neither study measured.

The average itself can mislead. The paper gives a standard deviation of 54 minutes 48 seconds, more than twice the average. Since no gap can be shorter than zero, this means that a few were very long and most were much shorter. If I assume a common lopsided shape (my assumption, not the paper's), the middle gap was only about {=ch5.med} minutes.

::: diagram dg-tail keys=dg.tail
cap: Figure 7. With the same average, the middle case is much shorter. The curve is a shape I fitted to the paper's average and standard deviation, not the raw data. Horizontal axis to scale.
aria: A curve with a long tail to the right, with its middle value at about 11 minutes and its average at about 25.
med: Middle: about 11 min (my assumption)
mean: Average: 25 min
x: Minutes until coming back
:::

What did the 2008 paper find? A surprise. People interrupted every two minutes **finished their emails faster**, not counting the interruptions themselves: about 20.5 minutes against 22.8 without interruptions. They made no more errors, though they wrote a little less. The cost showed up elsewhere: they reported more stress, more frustration and more effort.

Another study logged the computer activity of 27 Microsoft employees for two weeks. After going to look at an alert, they were away for 8 to 10 minutes on average, and it took another 11 to 17 minutes before they were back at work on what they had left, often after looking through other windows. This too was observation of ordinary work, with nothing randomised.

::: diagram dg-clocks keys=dg.clocks
cap: Figure 8. Four times that all get called "switching cost". They differ more than a thousandfold and cannot be converted into one another. The axis is logarithmic: equal distances multiply the time by equal amounts. From the studies in chapters 2, 5 and 6.
aria: Four bars on a logarithmic time axis: changing a rule in the laboratory, 0.06 to 1.4 seconds; picking up an email again after answering a chat message, about 1.6 seconds; back to work after a computer alert, 19 to 26 minutes; returning the same day to work put down, about 25 minutes on average.
a: Changing a rule in the lab
b: Lab: answer a chat, pick up again: 1.6 s
c: Alert, then back to focused work
d: Back to a job the same day (average)
s: 0.1 s
s1: 1 s
s10: 10 s
m1: 1 min
m10: 10 min
h: 1 h
:::

One more famous number: "email lowers your IQ by 10 points, more than cannabis". In 2010 the psychologist who ran that test wrote a note about it. It was a small job commissioned by a PR company, with 8 people. While phones rang and emails flashed beside them, their scores fell from 143.38 to 132.75. It was never published beyond a press release and has been, the note says, "widely misrepresented". It shows that people do worse on a test with distractions going on, not that email damages intelligence.

Observing real work shows what happens but not what causes it. The 24 people came from two teams in one outsourcing company, before smartphones were common. Today's number could be larger or smaller. {.take}

## What is attention residue, and are interruptions always bad? {#ch6}

::: strings
toc: Attention residue, useful interruptions
:::

Leaving one thing unfinished can indeed make the next one go a little worse. But interruptions can be good or bad, depending on what they are, when they come and whose time you count. {.law}

The meeting is over and you sit down to write a report, but you are still thinking about the sentence nobody finished. In 2009 Sophie Leroy gave this a name: **attention residue**.

The figures below come from the manuscript as submitted and may differ slightly from the published version. In the first experiment, 78 undergraduates did a word puzzle for five minutes and then reviewed résumés. Those whose puzzle could be finished averaged 55.3 points on the résumés; those whose puzzle could not, 44.7. But finishing alone was not enough. People who finished under time pressure averaged 64.6; those who finished without it averaged only 47.0, about the same as people who had not finished.

::: diagram dg-residue keys=dg.residue
cap: Figure 9. Score on the next task, depending on whether the one before was finished. First experiment, 78 undergraduates, to scale. The high score for "finished" comes mainly from the half who finished under time pressure. People within each group differed a lot too: the standard deviations were about 18 to 20 points.
aria: Two bars: 55.3 points when the earlier task was finished, 44.7 when it was not.
a: Earlier task finished
b: Earlier task not finished
:::

The second experiment (84 undergraduates) looked for the residue with a different task. People who had not finished were quicker to recognise words from the earlier task, a sign that it was still on their minds. People who had finished without time pressure were just as quick. But note that residue and performance were measured in **two separate experiments**. The paper did not directly show that one caused the other, and it did not measure how long residue lasts.

Has anyone repeated it? In 2018 Leroy and a colleague reported four more studies. People who expected to be short of time when they came back found it harder to concentrate on the interrupting task. Taking a moment before switching to plan where they were and what to do on return reduced the residue, and the interrupting task did not suffer. In 2020 a different team followed 20 crew members in simulated space missions through 477 changes of task and added an experiment with 346 people. They too saw one task drag on the next, and also found that engagement can carry over, which is the good side. These are extensions, and they point the same way. **But I found no report of anyone repeating the 2009 experiments as they were, successfully or not.**

### Is interrupting yourself better than being interrupted? {#h.self .sub3}

It seems that choosing your own moment should be better. Yet in one study (two experiments, with 28 and 21 people), people answered emails while chat messages also needed replies. When they chose for themselves when to reply, each email took slightly longer, not counting the chat itself: 24.8 seconds, against 23.4 when the chat window popped up by itself and 20.8 with no interruption. The pop-ups were timed to come at similar moments. The authors' explanation is that deciding "shall I look now?" itself takes about a second. What people do gain is that they tend to pick easy stopping points. The differences are small, and this was one email task in a laboratory.

### When do interruptions help? {#h.help .sub3}

- **When you are stuck.** In a 2017 study, people made to alternate constantly between two creative problems did better than people who changed once, halfway. The authors think that switching frees you from a rut. One repeat succeeded. A 2024 study did not find the gain in accuracy on one of the two kinds of problem, though people may have been faster. In a 2025 experiment, 152 knowledge workers were randomly assigned; those who went back and forth between a creative task and editing an email felt less drained and more motivated, but were no more creative. {#a1}
- **When there is a person in it.** In a three-week diary study of 111 employees, intrusions were draining, but contact with the other person also raised a sense of belonging, and that went with job satisfaction. {#a2}
- **When it is about what you are doing.** The 24 people in chapter 5 said interruptions on the same topic were often useful. That is how they felt; in the 2008 experiment, interruptions on the same topic saved no time. {#a3}

One side of the account is often left out. Your two minutes of interruption may save someone else a two-hour wait. Counting only what the interrupted person loses misses that half. {.take}

## Why does working on everything at once make everything late? {#ch7}

::: strings
toc: Three jobs in rotation, all late
:::

Slice up jobs of equal length and do them in rotation, and the average finish gets later even if switching takes no time. That is arithmetic, not psychology. {.law}

You have three jobs of one day each. Do them one by one and you deliver on days 1, 2 and 3: day {=ch7.turn} on average. Do a little of each in turn, and all three are "nearly done" until late on the third day, when they finish almost together: {=ch7.mix} days on average. There was no extra work, yet two people waited longer.

::: diagram dg-jug keys=dg.jug
cap: Figure 10. The same three days of work, arranged in two ways. Triangles mark each finish. Switching is set to cost nothing. To scale.
aria: Upper row: three jobs finish on days 1, 2 and 3. Lower row: three jobs in thin alternating slices all finish close to day 3.
turn: One at a time
mix: In thin slices, in rotation
x: Days
:::

::: lab ch7-model
model.title: One at a time, or in rotation?
model.how: The upper row does the jobs in turn, the lower row rotates; triangles mark finishes, and both are exact schedules. A day is 8 hours and all settings are mine. Look first with nothing lost at each switch, then set it to 10 minutes. Finally tick "The last job is short" and see what happens to the conclusion.
ctl.k: Number of jobs
ctl.w: Days of work in each
ctl.slice: Work this long, then switch
ctl.lose: Lost at each switch
ctl.short: The last job is short (a quarter of the work)
cv.aria: Two schedules, in turn above and in rotation below; colours are jobs and triangles mark when each is finished
cv.x: Days
cv.turn: One at a time
cv.mix: In rotation
read.turn: In turn: average finish
read.mix: In rotation: average finish
read.tlast: In turn: all done
read.mlast: In rotation: all done
read.lost: In rotation: lost in switching
read.third: Last job finishes on day: in turn → rotation
say.free: Switching costs nothing here, yet the average finish moves from day {turn} to <em>day {mix}</em>.
say.lose: Switching eats <em>{h} hours</em> in all. The average finish moves from day {turn} to day {mix}, and everything is done after {last} days.
say.short: The short job moves up from day {a} to <em>day {b}</em>. The average finish is day {turn} in turn and day {mix} in rotation. What changed is who finishes first.
:::

Now add a cost. Lose 10 minutes at each switch, with the same thin slices of 24 minutes, and it takes {=ch7.lastC} days to finish everything, {=ch7.lostH} hours of it lost in switching. That figure rests entirely on the 10 minutes, which are my setting and not something a study has measured; try your own.

Is there real data? In one Italian court cases are assigned to judges at random, which let three economists study the judges. They begin with an example: two cases of ten days each, worked on alternate days, are finished after {=ch7.b2} days on average; done one after the other, {=ch7.b1}. (Set the lab to two jobs, ten days, one day at a time, and you get the same.) In the real data, judges pushed by a rule into having more cases open at once took longer to finish them. I read the 2010 working paper; the study was formally published in 2015. It covers some twenty judges in one court.

Then why do computers rotate at all? Because they do not know which job is short, and do not want short ones stuck behind long ones. Tick "The last job is short" to see it. In turn, it finishes on day {=ch7.sTurn}; in rotation, on day {=ch7.sMix}, while the average finish barely moves ({=ch7.sAvgT} and {=ch7.sAvgM}). An operating system's [[concept:multilevel-feedback-queue|multilevel feedback queue]] is built for this. People have the same reason: **when something small can be finished quickly and someone is waiting for it, letting it in is right.** If you can tell which job is short, doing it first beats blind rotation.

This assumes every job can always go forward. If one is waiting for somebody's reply, working on another is of course better than sitting still. The point is not to go back and forth needlessly between two jobs that could both move. For why work that passes through other teams is slow as well, see [[why-projects-run-late#ch5|Why Projects Run Late, chapter 5]]. {.take}

## Do heavy media multitaskers have worse attention? {#ch8}

::: strings
toc: Do heavy multitaskers focus worse?
:::

The first study said that people who often use several media at once are more easily distracted. Put together, later studies mostly show a weak link with test performance, do not fully agree, and cannot tell cause from effect. {.law}

In 2009 Ophir, Nass and Wagner compared Stanford students who used several media at once a great deal with students who seldom did, 15 to 22 in each group for each test. The heavy users were worse at ignoring distractions and were slower, not faster, at switching tasks. It was a neat reversal and it travelled far: the people who multitask most are the worst at it.

Then others repeated it. In 2017 Wiradhany and Nieuwenstein ran 14 tests on two samples, themselves small (23 and 30 people). Only 5 reached statistical significance, and under a stricter analysis 2 held up. They also pooled 39 results, their own included, and found a weak difference, which was no longer significant after correcting for the tendency of small studies to report large effects. [[concept:meta-analysis-forest-plot|Meta-analysis and the forest plot]] explains such corrections, and [[concept:statistical-power-replication|statistical power and the replication crisis]] explains why small samples often start loud and end quiet.

A larger pooling in 2021 used 118 results. With questionnaires and tests together the correlation was about 0.14. **For actual performance on tests it was about 0.09.** For task switching in particular it was 0.03, which cannot be told apart from zero.

Others have found more. A 2023 pooling of 43 studies (I saw only a summary of its abstract) calls the link moderate, mainly for resisting distraction and for working memory, with no clear difference in flexible switching. A study of 924 people that year found about 0.2 on a test of sustained attention. So the 0.09 used below is one estimate among several.

::: diagram dg-pairs keys=dg.pairs
cap: Figure 11. How big is a correlation of 0.09? Pick two people at random, and the one who multitasks more has about a {=ch8.pair}% chance of doing worse on the test. With no relation at all it would be 50%. The conversion is mine and assumes bell-shaped distributions.
aria: One hundred dots, 53 of them red and 47 grey.
a: The heavier multitasker does worse
b: The heavier multitasker does better
:::

In other words, it accounts for {=ch8.r2}% of the differences between people. And nearly all these studies measured both things at one moment. So they cannot say whether multitasking harms attention, whether easily distracted people open more windows, or whether something else drives both.

Two other studies are worth knowing (I read only the abstracts). In one, how good people thought they were at multitasking did not match how they did, and those who multitasked most tended not to be the most able. In the other, 200 people did a memory task while driving a simulator. Nearly everyone got worse, and only 2.5% showed no loss. So if you feel you are an exception, the odds are against it, and the feeling itself is not evidence.

"Media multitasking" is mostly measured by asking people to recall their habits, which matches real use only loosely. Rough measurement makes a real relation look weaker. So "very small" is not the last word either. For why most cuts in a film go unnoticed, see [[how-film-editing-works#ch7|How Film Editing Works, chapter 7]]. {.take}

## Does the Pomodoro Technique work? And turning off notifications, or time blocking? {#ch9}

::: strings
toc: Pomodoro, notifications: the evidence
:::

Few of these methods have been tested with random assignment, and the results are duller than the advertising. The best supported advice: do not get interrupted in the middle of steps that matter, and write down where you are before you leave. {.law}

::: html ev-table keys=ch9.tb
h1: Method
h2: How it was tested
h3: What was found
a1: Pomodoro
a2: Three studies of 87, 94 and 176 students, at most a day long; the last two randomised
a3: No difference in work completed or test scores against choosing your own breaks; in one, less time was needed. Mixed results on fatigue and mood
b1: Notifications off or batched
b2: Three experiments with 237, 205 and 247 people, from a day to two weeks
b3: Batches three times a day: people felt better, but those in the same study who got none were more anxious. All off for a week: almost no change, and more fear of missing out. Off for a day: people reported better performance and less strain
c1: Time blocking
c2: 89 employees, randomised; software reserved calendar time automatically
c3: They felt they performed better. I found no experiment on the popular "time blocking" method as such
d1: Writing down the next step before leaving
d2: Four studies, from one research team
d3: Less residue, and the interrupting task did not suffer. The abstract does not say how the return to the first task went
e1: Seconds to wrap up, or a marker
e2: Single experiments, plus a pooling of 33 laboratory experiments
e3: Faster resumption and fewer errors, mostly in laboratories
:::

The **Pomodoro Technique** is 25 minutes of work and 5 of rest. In one study, 87 students used fixed or self-chosen breaks for a day; the fixed ones were 24 minutes on and 6 off, or 12 on and 3 off. Those on a fixed schedule studied for less time, felt less tired and distracted, and completed as much, which counts as a saving. A randomised experiment (94 people, two hours) saw no overall difference in fatigue, motivation, productivity or flow, and fatigue rose faster in the Pomodoro group. One from 2026 (176 people, using a shorter version of 12 minutes on and 3 off) found no difference in test scores, though the authors say their test may not have been sensitive enough, and a better mood among those who chose their own breaks. So **there is no evidence that 25 minutes is special**, and the three together show no steady benefit. Use it if you like it, and don't force it if you don't. Breaks as such have a little support: a meta-analysis found that pauses of up to ten minutes left people more energetic and less tired, with no significant effect on performance.

The three results on **notifications** disagree. One possible reason is that notifications are only one source of interruption. With the sound off, the habit of reaching for the phone is still there. [[how-habits-form#ch6|Chapter 6 of How Habits Form]] shows how to add friction to such a habit, and how to use an "if–then" plan to put something else in its place.

Nearly every "better" in the table is what people said, not output that was measured. They knew which method they were using, and expecting it to help can change how you feel.

The experiments were short, mostly with students or volunteers. A method with no average effect may still suit you, and one with an average effect may not. The last chapter suggests how to try one yourself. If the hard part is starting, not being interrupted, see [[what-keeps-us-going#ch3|Intrinsic vs Extrinsic Motivation, chapter 3]]. {.take}

## The frontier: what is still unknown about switching? {#ch10}

::: strings
toc: The frontier: what is not known
:::

Laboratories measure precisely, but with tiny tasks. In offices the tasks are real, but cause and effect are tangled. Most of the ground in between is still empty. {.law}

- **What does one real switch cost?** Tenths of a second is a change of rule; 25 minutes is time away. How much extra mental work it takes to put down a half-written report and pick it up again, I found no agreed number for. {#c1}
- **What is the residual cost?** Why does some of it remain with ample time to prepare? Did people not really prepare, does the old rule cling on, or is a switch complete only once you act? Several explanations stand side by side. {#c2}
- **How far can practice go?** Some people train away nearly all dual-task interference, but only on very simple tasks. Whether that carries over to real work is unclear. {#c3}
- **How long does attention residue last, and what ends it?** Large, exact repeats by other teams are missing. {#c4}
- **Who are the exceptions?** Do those 2.5% have a stable ability, or did they have a lucky day? {#c5}
- **Long randomised trials.** Notifications, protected time and limits on open projects could all be assigned at random, with output measured objectively over months. Most of what exists lasted days and measured feelings. {#c6}

Brain scans show more activity in frontal and parietal areas during switching, but a lit-up spot does not mean that "the switching centre" is there. [[how-the-brain-divides-its-work#ch8|Chapter 8 of Parts of the Brain and What They Do]] explains why: the spots measure blood flow, and they do not show whether the task could be done without that area. {.take}

## When is it worth switching tasks? {#ch11}

::: strings
toc: When is switching worth it?
:::

Ask less "can I multitask?" and more "if I stop here, can I pick it up again? And who is waiting?" {.law}

Each suggestion below says what it rests on: **tested**, **partly tested**, or **only arithmetic or inference**.

{.qs}
- **When driving, put the phone out of reach.** Hands-free is not free of cost either. (The danger is well studied; "out of reach" is inference) {#q1}
- **When the order of steps matters and mistakes are costly, finish the section before you respond.** If you must stop, note which step you are on. (The harm is tested; markers were tested in laboratories) {#q2}
- **Before leaving, write one line: where I am, what comes first when I return.** It takes less than a minute. Raise "Left a marker" in <a href="#lab4">the chapter 4 lab</a> to see what it would save if markers work. (Partly tested: it helps the next task; a faster return is inference) {#q3}
- **When two jobs could both move, finish one first, especially the short one.** Put your own jobs into <a href="#lab7">the chapter 7 lab</a>. (Arithmetic; data from one court point the same way) {#q4}
- **Let in the two-minute job someone is waiting for, but at the end of a section.** (Arithmetic, plus experiments in which people chose easy moments themselves; the rule itself is untested) {#q5}
- **When reading something hard, turn off songs with lyrics and nearby talk.** The effect is small, but so is the effort. (Tested) {#q6}
- **When you are stuck, change to something else.** (Results are mixed) {#q7}
- **Try Pomodoro, notifications off or protected time on yourself.** Pick one and alternate days with and without it for two weeks. Each day, record one thing you can count, such as paragraphs written, not how focused you felt. (Such a small experiment can fool you too: you know which days are which, and days differ. It is still a little better than going by feel) {#q8}

So where does the time go? A tiny part goes on changing rules, and you can nearly ignore it. Some goes on finding your place; nobody has measured well how much, but one written line may save part of it. And some is not lost at all, only late: every job is open, and none gets finished. As for the 40% and the 23 minutes, next time you meet them, ask: who was measured, and what was measured? {#sum .sum}

::: footer
**Read in full or in the relevant parts.** Rubinstein, Meyer and Evans 2001 (Journal of Experimental Psychology: HPP); Mark, González and Harris 2005 (CHI conference); Mark, Gudith and Klocke 2008 (CHI conference); Gloria Mark's interview with Gallup's business magazine; Iqbal and Horvitz 2007 (CHI conference); Leroy 2009 (manuscript as submitted); Katidioti et al. 2016 (Computers in Human Behavior); Parry and le Roux 2021 (Cyberpsychology); Vasilev et al. 2018 (Perspectives on Psychological Science); Kämpfe et al. 2011 (Psychology of Music); Coviello, Ichino and Persico (NBER working paper 16502, 2010; published 2015 in the Journal of the European Economic Association); Altmann, Trafton and Hambrick 2014 (Journal of Experimental Psychology: General); Ophir et al. 2009 (PNAS); Wiradhany and Nieuwenstein 2017 (Attention, Perception, & Psychophysics); Rioja et al. 2023 (Technology, Mind, and Behavior); Smits et al. 2025 and Göksu et al. 2026 (Behavioral Sciences); NHTSA, Distracted Driving in 2024; Great Britain road casualty statistics for 2025; Wilson's 2010 note on the "Infomania" experiment; the American Psychological Association's 2001 press release and 2006 web page; CNN's report of 7 August 2001.

**Abstract only.** Rogers and Monsell 1995; Monsell 2003; Kiesel et al. 2010; Schumacher et al. 2001; Tombu and Jolicoeur 2004; Pronk et al. 2020 (timing in web pages); Caird et al. 2018; Simmons et al. 2016; Drews et al. 2008; Souza and Barbosa 2023; Wolpaw et al. 2022; Jabbari et al. 2025; Monk et al. 2008; Foroughi et al. 2014 and 2015; Guo et al. 2021; Westbrook et al. 2010; Leroy and Glomb 2018; Newton et al. 2020; Puranik et al. 2021; Lu, Akinola and Mason 2017; Sio et al. 2024; Nuhn and Ohly 2025; Sanbonmatsu et al. 2013; Watson and Strayer 2010; Biwer et al. 2023; Albulescu et al. 2022; Fitz et al. 2019; Dekker et al. 2025; Ohly and Bastin 2023; Das Swain et al. 2023. For Kong et al. 2023 I saw only a summary of the abstract. Links are in BRIEF.md in this page's directory.

**Models.** The scoring in chapter 1 was checked on invented data with a known answer. The models and settings in chapters 3, 4 and 7 are this page's own, checked by other methods. The code is in models.js and tests/models.cjs. The essay was written by an AI (Claude). It is about research, and is not an assessment of anyone or personal advice.
:::
