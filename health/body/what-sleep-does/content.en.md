---
lang: en
title: Stages of Sleep: What Deep Sleep and REM Do · A Hands-on Long Read
desc: Stages of sleep explained with real overnight recordings: what deep sleep and REM do, how long a cycle lasts, how accurate trackers are, what short nights cost.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.min: {v} min
u.h: {v} h
u.hm: {v} h {m} min
u.x: {v}×
u.of: Night {v}
u.of12: agree on {v} of {n}
u.uv: {v} µV
u.range: {a} to {b} min
st.w: Wake
st.a: N1
st.b: N2
st.c: N3
st.r: REM
stl.w: wake
stl.a: N1 (just asleep)
stl.b: N2 (light sleep)
stl.c: N3 (deep sleep)
stl.r: REM sleep
:::

# Stages of Sleep: What Deep Sleep and REM Do {#hero}

::: strings
kicker: Health · The Body · A hands-on long read
:::

**An AI wrote this page, and no doctor has reviewed it.** Get medical help for symptoms, and do not change your medicines because of this page. {#nodoc .note}

We seem to do nothing for a third of every day.<br>Why does the body insist on it? {.sub}

Falling asleep is not switching off. Through the night the brain moves back and forth between several states. Light sleep takes up about half. Deep sleep comes mostly in the first part of the night, with large, slow brain waves, and it is also when much of the night's growth hormone is released. REM sleep grows towards morning: the brain is busy, the muscles are limp, and most dreams happen then. **What suffers first and most clearly from short sleep is attention. Sleep does help memory, though by less than is often claimed. Whether the brain "washes itself" during sleep is still disputed.** Science has no agreed answer to what sleep is ultimately for. Chapters 1 to 4 cover the stages, the cycle and sleep trackers; Chapters 5 and 6 memory and brain "washing"; Chapters 7 to 9 what short sleep does and how much you need; Chapters 10 and 11 what is still unknown and when to see a doctor. {.lead}

This essay was written by an AI that looked up its sources as it wrote. Most figures come from the abstracts of papers and some from full texts; the list at the end says which. The nights and brain waves shown here are real recordings from a public database, not drawings, except where a figure is marked as schematic or a model as my own. The page covers mechanisms and evidence. It cannot tell you whether you have a sleep problem, and it gives no treatment advice. Why we get sleepy in the first place is a separate subject and is not covered. An occasional bad night is common, so when you reach the experiments on short sleep, remember that they were laboratory schedules lasting many days. {.note}

## What Are the Stages of Sleep? {#ch1}

::: strings
toc: What are the stages of sleep?
:::

Sleep has four stages, three of non-REM sleep from light to deep (N1, N2, N3) plus REM sleep, and a night runs through them several times. {.law}

Watch someone fast asleep and you will see almost nothing change. Put a few electrodes on their scalp and the picture is quite different. Brain cells signal to one another with tiny electrical pulses ([[action-potential#step1|how a nerve cell fires]]). The activity of huge numbers of cells adds up to ripples that can be measured from outside, and the recording is called an **EEG**. When many cells work in step, the waves are large and slow. When each is busy with its own affairs, they are small and jumbled.

::: diagram dg-waves keys=dg.waves
cap: Figure 1: Real recordings. Five stretches of one person's EEG from a single night, 6 seconds each, all drawn to the same scale. Data: the Sleep-EDF database on PhysioNet (recording SC4002); a technician assigned the stages. I picked a stretch that shows each stage clearly; within a stage the size of the waves keeps changing.
aria: Five real EEG traces, from top to bottom: wake, N1, N2, N3 and REM sleep. The waves in N3 are clearly large and slow; those in wake and REM are small and fast.
w1: Wake
w2: small, fast waves
a1: N1: just asleep
a2: waves slow down; easily woken
b1: N2: light sleep, about half the night
b2: now and then a fast burst or a big wave
c1: N3: deep sleep
c2: large, slow waves
r1: REM: rapid eye movement sleep
r2: EEG looks awake, but muscles are limp
sec: 1 second
:::

Staging is done in a down-to-earth way. The night is cut into 30-second pieces, and a trained technician (or software) looks at the EEG, the eye movements and the tension in the chin muscles, then gives each piece a name. String the names together and you have a **hypnogram**, a map of the night. Below are {=ch1.n} nights slept at home by {=ch1.ppl} healthy people aged 25 to 34. All of them are real.

::: lab ch1-model
model.title: Real nights, and an alarm that rings early
model.how: Real recordings from the Sleep-EDF database on PhysioNet. Drag the first slider to change nights and see how much they differ. Then drag the second so the alarm rings early, and see which kind of sleep you lose most.
ctl.n: Choose a night
ctl.e: Alarm rings early by
cv.aria: Hypnogram. The x-axis is hours after falling asleep; the rows from top to bottom are wake, REM, N1, N2 and N3. Green dashed lines mark the end of each cycle, and everything after the alarm is dimmed
cv.x: Hours after falling asleep
cv.cyc: Green dashes: a cycle ends
read.age: Age
read.sl: Time asleep
read.d: Deep sleep
read.r: REM sleep
read.c: Length of each cycle, min
say.full: This sleeper got <em>{sleep}</em> of sleep, including {deep} minutes of deep sleep and {rem} minutes of REM, in {n} complete cycles.
say.cut: With the alarm {e} minutes early, this night loses {s}% of its sleep: <em>{d}%</em> of the deep sleep and <em>{r}%</em> of the REM.
:::

Across all the nights, N1 makes up {=ch1.a}% of sleep, N2 {=ch1.b}%, deep sleep {=ch1.c}% and REM {=ch1.r}%. The order follows a pattern too: {=ch1.d1}% of all deep sleep falls in the first third of the night, but only {=ch1.r1}% of REM does. So an alarm does not cut off an average slice. Take the {=ch1.cn} nights that lasted at least 7 hours and remove the final two. Total sleep falls by {=ch1.cs}%, deep sleep by only {=ch1.cd}%, and REM by {=ch1.cr}%.

"Which stage are you in now, and where are you likely to go next?" sounds like a [[markov-chains#step3|Markov chain]], a fixed table of odds. I counted that table from these nights and let it run a night by itself. Only {=ch1.chain}% of its deep sleep fell in the first third, which is an even spread. Real nights are not like that, so the brain must keep track not just of where it is but of how long it has already slept.

The recordings come from {=ch1.ppl} healthy people between 1987 and 1991. That is a small sample, scored by the rules of the time (the two deepest stages are merged into N3 here). Moving the alarm only trims a recording. When people really sleep too little for a long time, the brain rearranges its stages, and this lab cannot show that. {.take}

## How Long Is a Sleep Cycle? Is It 90 Minutes? {#ch2}

::: strings
toc: Is a sleep cycle 90 minutes?
:::

Ninety minutes is only a rough average; real cycles vary so much that you cannot time an alarm by them. {.law}

A popular recipe goes like this: a cycle lasts 90 minutes, so sleep for 6 hours or 7½ and the alarm will ring neatly between two cycles, and you will wake up fresh. One pass from light sleep to deep sleep to REM is indeed called a **sleep cycle**. The trouble is the "90".

A 2024 study counted 6,064 cycles in 369 people. The median was 96 minutes, with large differences between people, and the first cycle was consistently shorter than the later ones. The US National Heart, Lung, and Blood Institute says 80 to 100 minutes, four to six times a night. Our {=ch1.n} nights look similar. Their {=ch2.n} complete cycles have a median of {=ch2.med} minutes, but the middle 80% stretch from {=ch2.lo} to {=ch2.hi}, and only {=ch2.near}% fall between 85 and 95.

::: diagram dg-hist keys=dg.hist
cap: Figure 2: Real data: the lengths of 159 complete cycles from 39 nights. The two gold bars cover 80 to 100 minutes; the red dashed line is the familiar 90. Source: Sleep-EDF, PhysioNet.
aria: Bar chart. The x-axis is cycle length from 20 to 210 minutes and the y-axis the number of cycles. The tallest bar is at 90 to 100 minutes, but there are plenty from 60 to 160.
y: Number of cycles
x: Length of a cycle (minutes)
m90: 90 minutes
near: 80 to 100 minutes
:::

The errors also add up. Be off by ten or twenty minutes in each cycle and by the fourth nobody can say where you are. Exactly 6 hours after falling asleep, {=ch2.six} of these nights were still running: {=ch2.sl}% were in light sleep, {=ch2.sr}% in REM and {=ch2.sd}% in deep sleep. There is little deep sleep that late anyway, so if you do not wake from it, that is probably not because your arithmetic was good.

And the idea that only whole cycles count? I found no reliable evidence that sleep is wasted if you stop partway through one. Sleeping less to make the numbers fit trades certain sleep for a doubtful benefit.

There are different rules for counting cycles. Here a cycle needs at least 15 minutes of non-REM sleep followed by a period of REM. Another rule would change the numbers but not the conclusion that cycles vary a lot. {.take}

## Deep Sleep vs REM Sleep: What Is the Difference? {#ch3}

::: strings
toc: Deep sleep vs REM sleep
:::

In deep sleep brain activity is slow and orderly and the body slows with it; in REM sleep the brain is busy while the body can hardly move. {.law}

Wake someone from deep sleep and they are usually groggy, taking a while to work out where they are. Wake them from REM and they can often tell you a dream straight away. Both are "asleep", yet the difference is so large that once REM sleep was described in 1953, sleep could no longer be treated as a single thing.

::: diagram dg-cmp keys=dg.cmp
cap: Figure 3: The main differences between the two, compiled from the US National Heart, Lung, and Blood Institute and other sources.
aria: Two columns. Deep sleep: large slow brain waves, eyes mostly still, muscles relaxed, mostly early in the night, fewer dreams reported. REM sleep: brain waves like waking, eyes darting, muscles limp, mostly late in the night, many vivid dreams.
h1: Deep sleep
h2: REM sleep
a: Brain waves
a1: large and slow
a2: much like waking
b: Eyes
b1: mostly still
b2: darting in bursts
c: Muscles
c1: relaxed
c2: limp
d: When
d1: early in the night
d2: late in the night
e: Dreams
e1: fewer reported
e2: many, and vivid
:::

In **deep sleep**, heartbeat and breathing slow down. The body releases growth hormone during sleep, and in a study of 149 healthy men, middle-aged men had less deep sleep and also less growth hormone at night; the two fell together. That is a correlation and does not show which one drives the other. When people say deep sleep "repairs the body", this is the sort of finding they mean. What exactly gets repaired in humans is much less clear.

In **REM sleep** the eyes dart about under the lids while the muscles of the arms and legs go limp, so running in a dream does not make you run in bed. The body is also poor at controlling its temperature at this time (for how temperature is normally held steady, see [[body-in-balance#ch1|*How the Body Keeps Things Steady*]]). Occasionally the muscle brake fails and people act out their dreams by punching or kicking. That is a recognised sleep disorder, called REM sleep behaviour disorder, and the American Academy of Sleep Medicine has a guideline on it. Moving about in sleep can have other causes, which a doctor has to tell apart; Chapter 11 says when to go.

"REM means dreaming" is not quite right either. People woken from the other stages can report a dream or a thought about half the time, though it is usually shorter and plainer.

The share of deep sleep changes with age. A 2004 analysis of 65 studies and more than 3,500 people found that it falls through adulthood; a 2019 analysis of 169 studies found no clear decline. Both agree that total sleep gets shorter, by about 10 minutes per decade in the later one. Somewhat less deep sleep in later life is a common pattern. Whether someone who is asleep and dreaming counts as conscious depends on what the word means; see [[what-consciousness-is#ch1|What Is Consciousness?, chapter 1]]. For what has been measured about caffeine and sleep, see [[how-coffee-and-tea-extract#ch9|How Coffee and Tea Give Up Their Flavour, chapter 9]]. {.take}

## How Accurate Are Sleep Trackers? {#ch4}

::: strings
toc: How accurate are sleep trackers?
:::

A watch is fairly good at telling whether you are asleep and much worse at telling which kind of sleep it is, so one night's deep-sleep figure should not be taken seriously. {.law}

You wake up feeling fine, but your watch says you had only 38 minutes of deep sleep. Which should you believe? First look at where the "right answer" comes from. The 12 stretches below are real recordings, and you are the technician.

::: lab ch4-model
model.title: You decide: which stage are these 30 seconds?
model.how: Real recordings, Sleep-EDF database, PhysioNet. Gold is the EEG and blue is eye movement. Ask first whether the EEG waves are large and slow, then whether the eyes are moving and the chin muscles are tense. Pick a stage, then see what the technician chose.
ctl.prev: ← Previous
ctl.next: Next →
ctl.st: I say:
of: Stretch {v} of {n}
cv.aria: A real 30-second recording. The gold trace above is the EEG and the blue trace below is eye movement; the vertical bar on the right marks 75 microvolts
cv.x: Seconds
cv.eeg: EEG
cv.eog: Eyes
read.slow: Covered by large, slow waves
read.emg: Chin muscle activity
read.score: You and the technician
say.ask: One rule for deep sleep: slow waves, 0.5 to 2 a second and at least 75 microvolts from bottom to top, must fill at least 20% of the stretch. What do you think this one is?
say.yes: You agree with the technician: <em>{a}</em>. {why}
say.no: You said {b}; the technician said <em>{a}</em>. {why}
say.all: That is all 12. You and the technician agree on {p}%.
why.w: The chin muscles are still tense and the eyes can move. Eye movements also leak into the EEG and can look like slow waves, so the slow-wave figure alone can fool you.
why.a: The waves are small and jumbled, with no large slow ones, and the eyes are quiet. This stage is the hardest to call, and experts often disagree on it.
why.b: The background is flat, with an occasional big wave or a short fast burst, but slow waves fill less than 20%.
why.c: One large, slow wave follows another, and they fill more than 20%.
why.r: The eyes dart in bursts while the EEG stays small, and the chin muscles are almost silent.
:::

To work out the slow-wave figure, the page keeps only the ripples between 0.5 and 2 a second and throws the rest away. That is a [[frequency-response#step5|filter]].

If you and the technician disagreed, do not be discouraged. When more than 2,500 scorers judged the same 1,800 stretches, they matched the majority only 82.6% of the time on average. The "right answer" has blurred edges of its own.

::: diagram dg-agree keys=dg.agree
cap: Figure 4: How often professional scorers agree with the majority (Rosenberg and Van Hout 2013).
aria: Three horizontal bars: all stages 82.6%, deep sleep 67.4%, N1 63.0%.
all: All stages together
n3: Deep sleep (N3)
n1: Just asleep (N1)
:::

A watch does not even have an EEG. It **guesses** from movement and heartbeat at the wrist. In a 2024 study, 35 healthy people aged 20 to 50 slept one night in a laboratory wearing three devices as well as electrodes. All three recognised at least 95% of sleep, but only about half to two thirds of the time people were actually awake. For deep sleep, the Apple Watch read 43 minutes too low on average and the Fitbit 15 too low. The Oura ring had no clear bias on average. But when it came to each person's total for the night, all three agreed poorly with the EEG on deep sleep. Note that Oura paid for this study and its first author advises the company.

::: lab ch4-watch keys=ch4.x
model.title: One night: what would the watch say?
model.how: Choose a device, then drag the true amount of deep sleep. Pale bars are the true night, solid bars are what the device reports on average, and white lines show where 90% of wearers would land. I chose the default night to be close to the average night in the paper, so getting back the paper's biases only shows that the sums are right; it is not new evidence. The slider assumes that a device finds the same share of deep sleep however much there is.
ctl.dev: Device
ctl.oura: Oura ring
ctl.fitbit: Fitbit
ctl.apple: Apple Watch
ctl.d: True deep sleep
cv.aria: Four pairs of bars, for deep sleep, REM, light sleep and wake. The pale upper bar is the true number of minutes, the solid lower bar is the device's average report, and the white line is the range across wearers
cv.x: Minutes
cv.true: True
cv.watch: Device average
cv.range: 90% of wearers
st.c: Deep
st.r: REM
st.light: Light
st.w: Wake
read.a: Device reports on average
read.r: 90% of wearers see
read.f: True deep sleep it finds
read.p: Of what it calls deep, truly deep
say: True deep sleep is {d} minutes. This device reports {a} on average, and different people could see <em>{lo} to {hi} minutes</em>. Of the minutes it calls deep, {p}% really are.
:::

In the default night, true deep sleep is 95 minutes. The Apple Watch reports {=ch4.avg} on average, and one wearer could see {=ch4.lo} while another sees {=ch4.hi}. Yet {=ch4.prec}% of the minutes it calls deep really are: it misses a lot and invents little. "How much of the real thing does it find?" and "how much of what it reports is real?" are two different questions, just as they are for [[bayes-diagnostics#step3|medical tests]]. Sleep data are good for seeing your own trend over weeks, such as when you go to bed and how long you sleep. They are no reason to worry about one night's deep sleep.

In one experiment with 63 people who had insomnia, the feedback was assigned at random and had nothing to do with how they had slept. By evening, those told they had slept badly felt less alert and more tired than those told they had slept well. If a sleep score makes you tense, you lose nothing by not looking.

In the simulation, each wearer's errors are drawn independently from the averages and standard deviations in the paper, which is my simplification. The paper measured one night in healthy good sleepers, and errors are often larger in people who sleep badly. Algorithms are also updated, so these numbers describe the versions tested. For how accurate a watch is on heart rate, blood oxygen and calories, see [[what-a-smartwatch-can-measure#ch3|How Accurate Are Smartwatches?, chapter 3]]. {.take}

## Does Sleep Help You Remember? {#ch5}

::: strings
toc: Does sleep help memory?
:::

Many experiments show that sleep helps memory, but the average effect is modest and not every replication finds it. {.law}

Words learned in the evening are still there in the morning; more of the words learned in the morning are gone by night. Plenty of experiments have made that comparison. But the daytime group did not just miss sleep. They also saw and heard many other things that interfered. To separate the two, you have to keep one group up all night, or do something to people while they sleep.

The leading explanation is **systems consolidation**. A new experience is first drafted in the hippocampus, a structure deep in the brain ([[neuroscience-basics#step0|the brain and its cells]]). In deep sleep the hippocampus replays the day's activity, and the cortex, the brain's outer layer, gradually keeps a steadier copy. In 1994 researchers recorded from the hippocampus of three rats and found that cells which had been active together as the animals ran about tended to fire together again once they slept.

::: diagram dg-replay keys=dg.replay
cap: Figure 5: The replay idea, drawn as a schematic. Direct recordings of cells come mostly from rats; the human evidence is largely indirect.
aria: Schematic. On the left, daytime: the hippocampus drafts a new experience arriving from the cortex. On the right, deep sleep: the hippocampus replays it repeatedly and sends signals to the cortex, where the memory slowly becomes stable.
day: Daytime
night: Deep sleep
ctx: Cortex
hip: Hippocampus
dc: takes in news
nc: slowly keeps it
dh: writes a draft
nh: replays the draft
new: experience
again: sent again and again
:::

In people, researchers can play a sound or release a smell during learning, then repeat it quietly once people are asleep. A 2020 analysis pooled 91 experiments with about two thousand people. Memory did improve, with an effect size of about 0.29, and only when the cue came in non-REM sleep. An effect of 0.29 means that the two groups' scores mostly overlap and their averages differ by less than a third of a standard deviation. You could hardly spot it in one person.

::: diagram dg-forest keys=dg.forest
cap: Figure 6: Average effects (dots) and 95% intervals (lines) from pooled analyses. Rows 1 and 2: Newbury et al. 2021; row 3: Crowley et al. 2024; row 4: Hu et al. 2020. The first three are losses from missing sleep and the fourth is a gain from cues.
aria: Four effects with intervals: no sleep before learning 0.62, no sleep after learning 0.28, too little sleep 0.29, cues replayed during sleep 0.29.
pre: No sleep the night before learning
post: No sleep the night after learning
short: Too little sleep each night
cue: Learned cues replayed during sleep
x: Effect size (standard deviations)
:::

One thing in that figure is often overlooked: missing sleep **before** learning costs more. Put another way, one of the clearest things sleep does is leave you able to take in something new the next day.

Now the criticism. The 2021 analysis found signs of publication bias (studies with no effect are less likely to be published), and most of the studies were too small. Taking its figure of 0.277, an experiment with 20 people in each group has only a {=ch5.pow}% chance of detecting the difference; for an 80% chance you need about {=ch5.n80} per group ([[how-we-know-what-causes-what#ch6|why small studies mislead]]). A review from the same year listed several failed replications and judged the effect to be smaller, shorter-lived and less robust than once thought. In a nap experiment with 159 people, those who got more deep sleep did not remember more. There is good news as well: a preregistered online study in 2023 still found that people remembered more after sleeping.

The link between REM sleep and memory is less certain still; a 2001 review in *Science* set out the conflicting evidence. As for learning a language in your sleep, the experiments here only refresh what people had **already learned while awake**. If you want to remember for a long time, spreading your reviews over several days has much firmer support ([[why-we-forget#ch3|spaced review]]), and it goes perfectly well with sleep. For what is different about the hippocampus in early childhood, see [[why-we-cannot-remember-being-babies#ch5|Why Can’t We Remember Being Babies?, chapter 5]]. {.take}

## Does Your Brain Really Wash Itself While You Sleep? {#ch6}

::: strings
toc: Does the brain wash itself?
:::

The flow of fluid in the brain does change during sleep, but whether it clears away more waste has been openly disputed since 2024. {.law}

You have probably seen the headline: "Your brain takes a bath while you sleep." It goes back to an elegant experiment in 2013. Researchers injected tracers into the brains of **mice** and found that during sleep or anaesthesia the gaps between cells were about 60% larger and waste cleared faster. They proposed that the fluid around the brain enters alongside arteries, passes through the tissue and leaves alongside veins, carrying waste with it. They called this the **glymphatic system**.

::: diagram dg-flow keys=dg.flow
cap: Figure 7: The proposed route, as a schematic and not to scale. The dashed lines are what is disputed: does fluid pass through like this, and is it faster in sleep?
aria: Schematic. A channel beside an artery on the left, a channel beside a vein on the right and brain cells in between. Gold dashed arrows run left to right through the gaps between the cells, marking the disputed flow.
art: By artery
vein: By vein
tissue: Brain cells
q: Does fluid pass through like this?
q2: And is it faster in sleep, or slower?
:::

In 2024 another laboratory measured it a different way, also in mice, and got the opposite result: tracers cleared **more slowly** during sleep and anaesthesia. In 2025 the original team published a rebuttal, arguing that the others had injected too much fluid and timed the anaesthesia badly. The same team also reported a possible driving force: in non-REM sleep, blood vessels in mice widen and narrow in a rhythm that pushes fluid along like a pump. A review in October 2026 recalculated the figures from both sides. The rates they measured are similar, yet their conclusions about sleep are opposite, and there is no agreed way to measure clearance or to define the brain's states, so nobody can yet say who is right. (One of its authors holds a patent in the field.) When I checked, the dispute was still open.

::: html ch6-table keys=ch6.tb
h1: Study
h2: What it found
h3: What it leaves open
a1: 2013, mice
a2: Wider gaps and faster clearing in sleep
a3: Whether people are the same
b1: 2024, mice
b2: Slower clearing in sleep
b3: Whether the method disturbed the result; the two sides disagree
c1: 2025, mice
c2: Pulsing blood vessels may drive the fluid
c3: Comes from the team that proposed the idea
d1: 2019, people
d2: In non-REM sleep, fluid around the brain surges in step with slow waves
d3: Moving fluid is not the same as cleared waste
e1: 2018, 20 people; 2025, 12 people
e2: After a night without sleep, proteins linked to Alzheimer's disease tended to be higher (brain scans or spinal fluid)
e3: More being made, or less being cleared?
f1: 2026, 39 people, randomised crossover
f2: Overnight changes of these proteins in blood did not differ significantly between sleep and no sleep; using a model, the authors conclude that more was cleared from the brain in sleep
f3: Rests on the model; paid for by a company in the field, and several authors have stock options; needs independent replication
g1: 2021, people: 7 kept awake, 17 slept
g2: A tracer injected into the spinal fluid left the brain more slowly in those kept awake
g3: Very few people; a tracer is not the brain's own waste
:::

**In people**, what can be said is that one night without sleep shifts the amounts of certain proteins in the brain or its fluid for a short while. The tracer study also points to slower clearing without sleep, but in only a handful of people. It is a long way from there to "short sleep causes dementia". Long-term studies do find somewhat more dementia among people who slept little in midlife. But they are observational, and the early changes of dementia may themselves disturb sleep.

So "the brain washes itself in sleep" is currently a reasonable idea that has not been settled, not a fact. If a product claims to "boost brain cleaning", ask: was that measured in people, by someone with nothing to sell? {.take}

## What Happens If You Sleep Six Hours a Night for Two Weeks? {#ch7}

::: strings
toc: Six hours a night for two weeks
:::

After night upon night of short sleep, attention suffers and may keep getting worse while you hardly notice, so "I'm used to it" is not reliable evidence. {.law}

In a 2003 experiment, 48 healthy adults moved into a laboratory and were split into four groups. Three groups, of 9 to 13 people each, were allowed 8, 6 or 4 hours in bed a night for 14 days in a row; the fourth went three nights without any sleep, for comparison. Again and again they did the same simple task: press a button as soon as a signal appears. A very late response, or none at all, counted as a **lapse**.

::: lab ch7-model
model.title: How many more lapses over two weeks?
model.how: Drag the time in bed each night. The white line uses the authors' model, in which lapses rise in proportion to the total sleep missed; I fitted the slope. Coloured dots are the measured group averages. The paper gives them only as a graph, so these are approximate readings by eye, good to about 0.3 of a lapse.
ctl.b: Time in bed each night
ctl.o: Show measured points (approximate)
cv.aria: Line chart. The x-axis is the day, from 0 to 14, and the y-axis is the number of extra lapses per test compared with the start. The white line is the model; red, gold and green dots are the averages measured for 4, 6 and 8 hours in bed
cv.x: Day
cv.y: Extra lapses per test
cv.you: Model
cv.g4: 4 h in bed
cv.g6: 6 h in bed
cv.g8: 8 h in bed
read.s: Actually asleep
read.sh: Short of 8.2 h each night by
read.t: Sleep missed in two weeks
read.l7: Extra lapses, day 7
read.l14: Extra lapses, day 14
say: With {b} hours in bed you sleep about {s}, and over two weeks you miss {t} hours in total. The model gives about <em>{l}</em> extra lapses per test.
:::

People with 6 hours in bed slept only about {=ch7.s6} and missed {=ch7.t6} hours over two weeks; the model gives about {=ch7.l6} extra lapses per test. With 4 hours in bed it gives about {=ch7.l4}, and even with 8 about {=ch7.l8}, though the authors describe the change in that group as marginal. Set against people who did not sleep at all, two weeks with 6 hours in bed brought lapses to about the level seen after one night without sleep, and 4 hours to about the level after two. More striking is how people felt. Their ratings of sleepiness rose in the first few days and then crept up only slightly.

::: diagram dg-felt keys=dg.felt
cap: Figure 8: A sketch based on the paper's description, not data: measured lapses keep climbing, while felt sleepiness soon levels off.
aria: Schematic. A red line for measured lapses rises throughout the two weeks; a blue line for felt sleepiness rises in the first few days and then goes nearly flat.
real: Measured lapses
feel: How sleepy you feel
y: How much worse
x: Days
:::

But "worse and worse" is not the only result. In the same year another laboratory gave 66 people 3, 5, 7 or 9 hours in bed for 7 days. Those with 5 or 7 hours got worse at first and then settled at a lower level; only those with 3 hours kept declining. Both experiments show a cost. They disagree about whether it keeps piling up.

**Can you catch up at the weekend?** Partly, but usually not completely. In an experiment with 159 people, one 10-hour night did not fully restore those who had spent five nights with 4 hours in bed. Nor were the groups given 3, 5 or 7 hours in the experiment above quite back to normal after three 8-hour nights. In a 2019 experiment with 36 people, sleeping freely at the weekend did not prevent the metabolic changes caused by short nights. On the other hand, a Swedish study followed more than forty thousand people for 13 years. Among those under 65, people who slept little on weekdays but long at weekends died at the same rate as people who always slept 6 to 7 hours. That is an observation and does not prove that catching up protects you. Still, it gives you no reason to feel guilty about a long Saturday morning in bed.

People differ enormously. One line for everybody explains only 21.9% of the variation in these data; give each person their own sleep need and slope and it is 82.6%. The differences are fairly stable, but how you feel is a poor guide to which type you are. I fitted the slope of the white line to points read off a graph, so it is typically out by about one lapse. These are results from a few healthy young people in a laboratory, not a forecast for any one person. {.take}

## How Much Sleep Do You Need, and How Much Deep Sleep? {#ch8}

::: strings
toc: How much sleep, and deep sleep?
:::

Most adults are advised to get about 7 hours or more a night; for deep sleep there is a usual range, not a target you must hit. {.law}

"Everyone needs eight hours" sounds like a law of nature. The actual advice reads differently. In 2015 the American Academy of Sleep Medicine and the Sleep Research Society agreed that adults aged 18 to 60 should regularly sleep **7 or more hours** a night. That is a minimum, not a single number. China's national health campaign office, in guidance published in 2025, puts it at 7 to 8 hours for adults in general and 6 to 7 for older people, and adds that needs vary. The US Centers for Disease Control and Prevention (CDC) gives the following by age.

::: diagram dg-need keys=dg.need
cap: Figure 9: Daily sleep recommended by the CDC, by age. For ages 18 to 60 it gives only a minimum.
aria: Four horizontal bars. Teenagers 8 to 10 hours; ages 18 to 60, 7 hours or more; ages 61 to 64, 7 to 9 hours; age 65 and over, 7 to 8 hours.
teen: Ages 13 to 17
ad: Ages 18 to 60: 7 hours or more
mid: Ages 61 to 64
old: Age 65 and over
x: Hours of sleep a day
:::

The advice is for populations. It rests largely on observational studies and on experiments with short sleep, and it does not mean something goes wrong at 6 hours 50. Needs differ, and young adults, people short of sleep and people who are ill may need more. In three societies of foragers and farmers living without electric light, average sleep measured 5.7 to 7.1 hours, a reminder that "humans are built for eight hours" has no real basis. One more caution: people tend to overstate their sleep. In a Chicago study the average reported was 6.8 hours and the average measured was 6.

So **how much deep sleep do you need**? Advice such as the CDC's does not include it. In March 2026, at a press conference of China's National Health Commission, a sleep physician gave a normal range for adults: 13% to 23% of the night. With 6 to 7 hours of sleep, about 50 minutes is normal, and a decline with age is normal too and no cause for worry. That is a range for a population, not a nightly test. Real nights show why: {=ch8.out} of these {=ch1.n} fall outside 13% to 23%. In minutes, the median is {=ch8.med}, the lowest {=ch8.min} and the highest {=ch8.max}, with the middle 80% between {=ch8.p10} and {=ch8.p90}. And all of these sleepers were healthy young adults.

::: diagram dg-strip keys=dg.strip
cap: Figure 10: Real data: each dot is one night's deep sleep, 39 nights in all, from 20 healthy people aged 25 to 34. Source: Sleep-EDF, PhysioNet.
aria: Dot plot. The x-axis is minutes of deep sleep, from 0 to 180. Dots spread from 3 to 175 minutes, mostly between 25 and 110, with a median of about 65.
med: Median 65 min
x: Deep sleep in one night (minutes)
:::

Add the fact that a watch can be tens of minutes out, and "you missed your deep-sleep target last night" has neither an agreed line nor an accurate ruler behind it. A more useful question is this: when you give yourself enough time in bed, can you stay awake through something quiet the next day?

Percentages given by websites and watches also usually describe what is common in healthy adults, not a pass mark. A single night outside the range is common and does not mean something is wrong. These 39 nights were scored by the older rules, and today's would give somewhat different minutes. {.take}

## Does Too Little Sleep Make You Ill or Shorten Your Life? {#ch9}

::: strings
toc: Does short sleep make you ill?
:::

People who sleep very little and people who sleep very long both die at somewhat higher rates, but that U-shaped curve comes mostly from observation, and by itself it cannot tell whether sleep harmed health or poor health changed sleep. {.law}

An analysis of 16 studies with more than 1.3 million people found that, compared with those who slept a middling amount, short sleepers had a 12% higher risk of dying and long sleepers 30%. In another, the lowest point was around 7 hours, with 6% more risk for each hour less and 13% for each hour more. If all of that were cause and effect, would sleeping 9 hours be more dangerous than sleeping 5?

Before you reset the alarm, consider who is in those groups. People who are ill often sleep in fragments, or spend much of the day in bed. Long working hours, low income and depression affect both sleep and health. That is **confounding** ([[how-we-know-what-causes-what#ch1|correlation and cause]]). When the illness comes first and sleep changes afterwards, it is **reverse causation** ([[how-to-read-a-medical-study#ch2|why adjusting can still leave you wrong]]).

::: diagram dg-dag keys=dg.dag
cap: Figure 11: Several paths between sleep and disease. Gold is the one people want to know about; the grey dashed ones can produce the same correlation. Schematic.
aria: Causal diagram. Work, income and mood point both to sleep length and to disease. An arrow with a question mark runs from sleep length to disease, and another runs from disease back to sleep length.
bg: Work, income, mood
sl: Sleep length
dis: Disease, death
q: how much?
rev: illness changes sleep
:::

I made up the world below to show one thing. In it, sleep length has **no effect at all** on death (unless you add one). Some people simply have a hidden illness, and their sleep lengths are more spread out.

::: lab ch9-model
model.title: A U-shaped curve from sleep that does nothing
model.how: Gold is the risk researchers would see, the green dashes are what sleep really does, and the blue dots are from a real pooled analysis. Look at the default, then drag "Illness the study recorded" to 100%. Finally, add a little real effect. I chose the share of ill people and the spread of sleep in each group so that the gold line would run close to the blue dots. The model shows what hidden illness could do, not what produced the real curve.
ctl.q: People with a hidden illness
ctl.m: Illness multiplies risk by
ctl.b: Real effect per hour lost
ctl.s: Illness the study recorded
cv.aria: The x-axis is sleep length from 4 to 10 hours and the y-axis is the risk of death relative to 7 hours. The gold observed curve is high at both ends and low in the middle; the green dashes are the true effect that was set; the blue dots are from a real pooled analysis
cv.x: Hours of sleep a night
cv.y: Risk of death (7 h = 1)
cv.obs: What the study sees
cv.real: Real effect
cv.yin: Real pooled analysis
read.r5: Risk seen at 5 hours
read.r9: Risk seen at 9 hours
read.t5: Real effect at 5 hours
read.i7: Unrecorded illness at 7 hours
read.i9: Unrecorded illness at 9 hours
say.zero: Sleep does nothing here, yet researchers would see <em>{a} times</em> the risk at 5 hours and <em>{b} times</em> at 9.
say.some: Now short sleep really does harm: the true risk at 5 hours is {t} times, and researchers see <em>{a} times</em>. The {b} times at 9 hours is still entirely an illusion.
:::

By default the risk appears to be {=ch9.a5} times at 5 hours and {=ch9.a9} times at 9, close to the {=ch9.y5} and {=ch9.y9} in the real analysis, because I tuned it to them. In this made-up world the reason is that {=ch9.i9}% of the 9-hour sleepers are ill, against {=ch9.i7}% of the 7-hour sleepers. Now give short sleep a true effect of 5% per hour. The risk seen at 5 hours becomes {=ch9.b5} times, while the real one is only {=ch9.t5}. So the shape of the curve cannot tell us whether the answer is zero.

For that we need other evidence, and it does not all point the same way:

- **Genes.** One study that used genetic differences to infer cause supported "short sleep raises the risk of a heart attack". It could not test long sleep, because too few genetic markers were available. {#e1}
- **Randomised experiments.** When 38 women slept over an hour less each night for six weeks, their insulin worked less well. Among 80 overweight adults who usually slept under 6.5 hours, those coached to sleep longer gained about 1.2 hours a night and ate about 270 fewer kilocalories a day than the others. Both were small, and they measured markers rather than disease. {#e2}
- **Immunity.** When 164 people had a cold virus dripped into their noses, more of those measured as sleeping under 6 hours caught a cold. Their sleep had not been assigned at random, though, and the intervals are wide. Short sleep around a vaccination may mean somewhat fewer antibodies; that shows when sleep is measured by instruments but not clearly when people report it ([[how-vaccines-work#ch1|how vaccines work]]; [[how-the-immune-system-decides|how the immune system decides]]). As for inflammation, the evidence is mixed. In observational studies, people who sleep badly have slightly higher blood markers. In experiments, a 2016 analysis found no rise. A 2025 update found no clear effect of a single night, but a rise in two markers after several nights of little more than four hours; that rests on five or six small experiments, and the answer changes when single studies are left out. {#e3}
- **The brain.** A study that included 3,893 adults found no sign that short sleepers' brains shrink faster. {#e4}

A careful summary would be this. Sleeping far too little for a long time probably does some harm. Sleeping long is more often a sign of poor health than its cause. For any one person, these average risks are not large. Long-term stress and poor sleep also often go together, and the influence may run both ways ([[what-stress-does|what stress does to your body and brain]]).

The model shows that the curve alone is not enough. It does not show that short sleep is harmless. {.take}

## Why Do We Sleep? {#ch10}

::: strings
toc: Why do we sleep?
:::

We know quite well what happens without sleep, yet not what sleep is most basically for, and there may be more than one answer. {.law}

A sleeping animal cannot see danger or look for food. The price is high, and yet sleep is everywhere. In experiments summarised in 1989, rats kept awake for long periods ate more but grew thinner, lost control of their body temperature and finally died. The researchers themselves wrote that what this says about the function of sleep was not entirely clear. This was an extreme experiment on animals and has little in common with a bad night now and then.

::: html ch10-table keys=ch10.tb
h1: Proposed job
h2: Evidence now
h3: Main doubt
a1: Keeping us alert and attentive
a2: Very strong: seen again and again in people
a3: What exactly is restored inside cells
b1: Strengthening memories
b2: Supported, with a small average effect
b3: Many small studies; replication is uneven
c1: Adjusting connections between cells
c2: Mice: contact areas about 18% smaller after sleep
c3: Hard to see directly in people
d1: Clearing waste
d2: Mouse results conflict; human evidence is indirect
d3: Is it faster or slower in sleep?
e1: Growth and repair
e2: Much growth hormone is released in deep sleep
e3: Mostly correlation; unclear what is repaired
f1: REM sleep for emotions, and dreams
f2: Many ideas, mixed results
f3: No agreed way to test them
:::

The third row deserves a little more. Learning during the day strengthens many connections between nerve cells. Stronger connections use energy, and they cannot go on strengthening for ever. One idea is that sleep turns them all down slightly while keeping their relative strengths. In 2017 researchers measured 6,920 synapses (the places where two nerve cells meet) in mouse brains and found contact areas about 18% smaller after sleep. That supports the idea, but it comes from two areas of mouse cortex.

What else are people working on? First, can **part** of a brain sleep? In rats kept awake, some nerve cells briefly go "offline" while their neighbours stay on. Second, does **regularity** matter more than length? In an observational study of sixty thousand people, how regular their sleep was predicted death better than how long it was, but the confounding from the last chapter applies here too. Third, can sounds that strengthen slow waves improve memory? Ten studies with 177 people, pooled, lean towards yes but are not conclusive (p = 0.07).

"Very strong" and "small" in the table are my own summaries after reading these sources, not formal grades. The field moves quickly, and in popular articles written before 2024 the part about "brain cleaning" probably needs updating. {.take}

## What to Do If You Sleep Badly, and When to See a Doctor {#ch11}

::: strings
toc: When to see a doctor
:::

An occasional bad night is nothing to worry about; if poor sleep keeps affecting your days, or you notice one of the signs below, it is worth asking a doctor, because common sleep problems can be helped. {.law}

If you want to understand your own sleep, you could note three things for two weeks: roughly when you went to bed, when you got up and how you felt during the day. Look at the two weeks as a whole, not at any one night. If keeping notes makes you worry more, stop. A fixed bedtime routine may help too, for the same reason as any other habit ([[how-habits-form#ch8|how habits form]]).

Many lists offer "sleep hygiene": less coffee, no phone, a cool room. These do no harm. But for **chronic insomnia**, the American Academy of Sleep Medicine's guideline suggests not relying on them alone. The approach with the most evidence is **cognitive behavioural therapy for insomnia**, which both American and European guidelines put first. In 20 pooled trials, people fell asleep about 19 minutes sooner on average and spent about 26 minutes less awake in the night. Total sleep did not clearly increase, so the main gain is sleep that is less broken. Whether and how to use it is something to decide with a doctor or a trained professional.

**When to see a doctor.** The UK's National Health Service (NHS) says to see a GP if changing your sleeping habits has not helped, if you have had trouble sleeping for months, or if insomnia is affecting your daily life in a way that makes it hard to cope. The CDC also advises talking to a healthcare provider if you regularly have problems sleeping or notice signs of a common sleep disorder. China's national health campaign office also lists frequent trouble falling asleep, waking and being unable to get back to sleep, and often dozing off by day as reasons to seek professional help. {#p.doctor}

**Breathing during sleep.** Signs of sleep apnoea listed by the NHS include breathing that stops and starts; gasping, snorting or choking noises; waking up a lot; and loud snoring. By day they include feeling very tired, finding it hard to concentrate and waking with a headache. Often someone else notices first. If someone tells you this, see a doctor. It can be tested for and treated. {#p.apnoea}

**Movements during sleep.** If you often punch, kick or shout in your sleep, or get up and walk about, and especially if you or someone beside you has been hurt, see a doctor about that too. The Chinese guidance lists unusual movements in sleep as a reason to go. The American Academy of Sleep Medicine's guideline stresses making the place where you sleep safe, for example by moving things that could cause injury away from the bed. {#p.moves}

**Do not drive when you are sleepy.** In a US study, drivers who had slept less than 4 hours in the past 24 had about 15 times the odds of being responsible for the crash they were in, compared with those who had slept 7 to 9; with 4 hours it was about 3 times. Drivers reported their own sleep, and few had slept so little, so the 15 could really be anything from 4 to 54; the direction is clear even if the size is not. The US National Institute for Occupational Safety and Health lists these effects of fatigue: nodding off, reacting more slowly, drifting out of your lane and forgetting the last few miles. If you notice them, stop somewhere safe. The institute says coffee and a nap of 15 to 30 minutes help only for a while, and that the only cure is sleep. The NHS adds that people with confirmed sleep apnoea and excessive sleepiness must not drive until their symptoms are under control. {#p.drive}

If poor sleep comes with low mood that does not lift, or with thoughts of harming yourself, do not wait. **If your life is in danger, or you feel you may be about to act, call the emergency number (911 in the US, 999 in the UK, 112 in the EU, 120 in mainland China).** Otherwise, call a crisis line today (988 in the US, 116 123 or 111 in the UK, 12356 in mainland China, open at least 18 hours a day), or ask a doctor for an emergency appointment, and tell someone you trust. {#p.crisis}

The advice in this chapter is drawn from public pages of the NHS (insomnia, sleep apnoea, help for suicidal thoughts), the CDC and the US National Institute for Occupational Safety and Health, the abstract of the American Academy of Sleep Medicine's guideline, and press reprints of the Chinese guidance, read on 23 December 2026. It is general information and cannot judge your own case. Driving rules differ between countries. {.take}

To sum up: sleep is not a blank but several different states taking turns. Deep sleep comes mostly early in the night and REM mostly late, and you get both by sleeping long enough; no score can stand in for that. For most people the things worth protecting are enough time and a roughly regular pattern. As for how many minutes of deep sleep you had last night, you can safely leave that alone. {#sum .sum}

::: footer
**Data.** Hypnograms and brain waves come from the Sleep-EDF Database Expanded 1.0.0 (PhysioNet, <a href="https://physionet.org/content/sleep-edfx/1.0.0/">physionet.org/content/sleep-edfx</a>, Open Data Commons Attribution License 1.0), citing Kemp et al. 2000, IEEE Trans. Biomed. Eng. 47(9):1185–1194, and Goldberger et al. 2000, Circulation 101(23). All 39 nights from ages 25 to 34 are used. Stages 3 and 4 are merged into N3 and movement time is counted as wake; each night runs from the first sleep after lights-off to the last sleep before 60 minutes of unbroken wake.

**Sources (full text or official page read).** Robbins et al. 2024 (Sensors, three devices); Van Dongen, Rogers and Dinges 2003 (Sleep and Biological Rhythms, model and figure 1a); Van Dongen et al. 2003 (Sleep); Daghlas et al. 2019; Ballesio et al. 2025 (Journal of Sleep Research, sleep loss and inflammation); Miao et al. 2024 (Nature Neuroscience) and the 2025 comment on it; Dagum et al. 2026 (Nature Communications); Watson et al. 2015 (American Academy of Sleep Medicine and Sleep Research Society consensus); US National Heart, Lung, and Blood Institute, "Stages of Sleep"; CDC, "About Sleep"; US National Institute for Occupational Safety and Health, "Driver Fatigue"; NHS, "Insomnia", "Sleep apnoea" and "Help for suicidal thoughts"; StatPearls, "EEG Normal Sleep".

**Sources (official Chinese information, read in press reprints).** National health campaign office, core messages on sleep health (March 2025; Guangming Online and People's Daily app); National Health Commission press conference of 18 March 2026 (reported by Workers' Daily, <a href="https://m.gmw.cn/2026-03/23/content_38663420.htm">reprinted by Guangming Online</a>).

**Sources (abstract only).** Cajochen et al. 2024 (cycle length); Ohayon et al. 2004 and Boulos et al. 2019 (age); Van Cauter et al. 2000 (growth hormone); Aserinsky and Kleitman 1953 (2003 reprint); Nielsen 2000 (dreams outside REM); Boeve et al. 2013; Rosenberg and Van Hout 2013 (scorer agreement); Gavriloff et al. 2018 (sham feedback); Wilson and McNaughton 1994; Hu et al. 2020; Newbury et al. 2021; Crowley et al. 2024; Cordi and Rasch 2021; Cordi et al. 2021; Petzka et al. 2023; Siegel 2001; Xie et al. 2013; Fultz et al. 2019; Hauglund et al. 2025; Shokri-Kojori et al. 2018; Lyckenvik et al. 2025; Sabia et al. 2021 (dementia); Eide et al. 2021 (Brain); Cho et al. 2026 (J. Cereb. Blood Flow Metab.); Howell et al. 2023 (REM sleep behaviour disorder guideline); Van Dongen et al. 2004; Belenky et al. 2003; Banks et al. 2010; Depner et al. 2019; Åkerstedt et al. 2019; Yetish et al. 2015; Lauderdale et al. 2008; Cappuccio et al. 2010; Yin et al. 2017; Zuraikat et al. 2024; Tasali et al. 2022; Prather et al. 2015; Spiegel et al. 2023; Irwin et al. 2016; Fjell et al. 2023; Windred et al. 2024; Rechtschaffen et al. 1989; de Vivo et al. 2017; Vyazovskiy et al. 2011; Wunderlin et al. 2021; Trauer et al. 2015; Edinger et al. 2021; Riemann et al. 2023; Tefft 2018.

**Models.** Chapters 1, 2 and 8 count real recordings. Slow waves in Chapter 4: keep only 0.5 to 2 hertz and add up the time covered by waves of at least 75 microvolts from bottom to top; the watch simulation uses the means and standard deviations in the paper's Table 2. Chapter 7: lapses = slope × (8.2 hours × days − total sleep), with 8.2 hours and the sleep efficiencies from the original paper and the slope fitted by least squares to points read by eye. Chapter 9: two normal distributions whose parameters I chose, compared with Yin et al. 2017. Written by Claude Code (claude-opus-5-6). This essay explains mechanisms and evidence and is not medical advice.
:::
