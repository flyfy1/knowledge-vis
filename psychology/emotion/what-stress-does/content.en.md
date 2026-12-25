---
lang: en
title: What Stress Does to Your Body and Brain · A Hands-on Long Read
desc: What stress does to your body and brain: adrenaline in seconds, cortisol in half an hour, what chronic stress may change, and which famous claims failed.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.min: {v} min
u.day: {v} days
u.week: {v} weeks
u.x: {v}×
u.per: {v} a day
na: —
:::

# What Stress Does to Your Body and Brain {#hero}

::: strings
kicker: Psychology · Emotion & Well-being · A hands-on long read
:::

**An AI wrote this page, and no doctor has reviewed it.** Get medical help for symptoms, and do not change your medicines because of this page. {#nodoc .note}

Why does the same stress sometimes sharpen us<br>and sometimes wear us down? {.sub}

Within seconds, stress speeds up your heart, raises your blood pressure and narrows your attention. Over the next half hour or so it pushes cortisol to a peak, which keeps fuel available. **Switched on briefly, this response is useful. Trouble starts when it cannot switch off, never stays off for long, or comes with the sense that nothing you do matters.** Chronic stress is linked to more colds, slower wound healing, worse sleep, a somewhat higher risk of heart disease, and depression; some of those links have experimental support and others are only correlations so far. In the brain, acute stress weakens working memory for a while, and that usually recovers. The claim that stress "burns out" the human hippocampus is far from settled. Chapters 1 and 2 cover the body's two responses and how they shut down, Chapter 3 the famous inverted U, Chapters 4 and 5 chronic stress, Chapters 6 to 8 control, appraisal and rank, and Chapters 9 to 11 what helps, what did not hold up, and which stress is worth cutting. {.lead}

This essay was written by an AI from what it already knew. A second AI then reviewed it, checking the main studies and figures against published abstracts and, for some, the full papers; a few older experiments could only be checked against later accounts, and the source list says which. Every model is a small toy: code on this page computes the numbers, and most parameters were picked to make a mechanism visible. It covers mechanisms and evidence, not diagnosis or treatment; Chapter 11 says when to see a professional. It helps to know a little about negative feedback ([[inverted-pendulum#step2|the feedback control lesson]]) and set points ([[body-in-balance#ch1|Chapter 1 of *How the Body Keeps Things Steady*]]). {.note}

## What Happens in Your Body When You're Stressed? {#ch1}

::: strings
toc: What happens in your body
:::

There are two stress responses: one runs along nerves, arriving in seconds and fading in minutes; the other runs on hormones in the blood, peaking after about half an hour and fading over an hour or two. {.law}

You are crossing the road when a car shoots out. Before you have worked out what it is, you are back on the kerb with your heart pounding and your palms wet. The car is long gone, yet you stand there still shaky, and it takes a good while to settle. Those two stretches of feeling correspond roughly to two different systems.

The first is the **sympathetic nervous system**. The brain's alarm (the amygdala, hypothalamus and brainstem) is wired through the spinal cord straight to the heart, blood vessels and sweat glands. It also reaches the core of the adrenal glands, which releases **adrenaline** into the blood. The heart speeds up, blood shifts from gut to muscle, pupils widen, and the liver releases glucose. Adrenaline's half-life in blood is only a few minutes, so it goes as fast as it comes.

The second is the **hypothalamic–pituitary–adrenal axis**, or HPA axis. The hypothalamus releases CRH; the pituitary, just below it, answers with ACTH; ACTH travels in the blood to the outer layer of the adrenal glands, which makes **cortisol**. It is a three-stage relay and every stage takes time, and cortisol's half-life in blood is over an hour. So after a fright, cortisol peaks some twenty to forty minutes later, when the danger has usually passed.

::: diagram dg-arms keys=dg.arms
cap: Figure 1: Two routes. The left one runs along nerves and arrives in seconds; the right one is a three-stage hormone relay that peaks after tens of minutes. Schematic, not to scale.
aria: Schematic. The brain at the top splits into two routes. On the left, sympathetic nerves reach the adrenal medulla, which releases adrenaline within seconds. On the right, the hypothalamus signals the pituitary, then the adrenal cortex, which releases cortisol that peaks after about half an hour.
brain: Brain: threat spotted
nerve: Sympathetic nerves
medulla: Adrenal medulla
adr: Adrenaline
fast: Arrives in seconds
hypo: Hypothalamus: CRH
pit: Pituitary: ACTH
cortex: Adrenal cortex
cort: Cortisol
slow: Peaks in half an hour
:::

If cortisol arrives that late, what is it for? Mostly logistics. It keeps the liver supplying sugar, holds back things that can wait (growth, reproduction, some immune activity), turns down inflammation that has already flared, and helps the brain remember what just happened. Nor is it only there when you are afraid: it peaks around waking every morning and bottoms out around midnight, and nobody survives without it. Calling it a "stress toxin" is a misunderstanding.

What pushes cortisol up the most? A standard laboratory method is the Trier Social Stress Test: about ten minutes to prepare, then a speech to a panel of stony-faced judges, then subtraction out loud. In the original 1993 report, cortisol in saliva rose to between two and four times its starting level. In 2004 Sally Dickerson and Margaret Kemeny pooled more than two hundred experiments and found that the most powerful tasks shared two features: **you cannot control the outcome, and someone is judging you**. Tasks that are merely mentally hard do much less. Both features return in Chapters 6 and 7.

"Two systems" is a simplification. They influence each other, other hormones and transmitters take part, and people differ a great deal: give the same speech and a fair share of people show almost no cortisol change. A single cortisol reading cannot tell you how stressed someone is. For whether stress has anything to do with grey hair, and how the evidence from mice and from people differs, see [[why-hair-turns-grey#ch5|Why Does Hair Turn Grey?, chapter 5]]. {.take}

## How Does Your Body Turn Cortisol Off? {#ch2}

::: strings
toc: How cortisol switches itself off
:::

Rising cortisol tells the hypothalamus and pituitary to send fewer orders, and that loop, not just the end of the danger, is what ends the stress response. {.law}

Home heating stops by itself when the room reaches the set temperature. Cortisol's loop works the same way: the product is its own brake signal. The hypothalamus and the pituitary both carry cortisol receptors, so more cortisol means less CRH and ACTH, and then less new cortisol. This is **negative feedback** ([[inverted-pendulum#step2|feedback control]]). It differs from an engineer's controller in one respect: a [[pid-control#step1|PID controller]] chases a fixed target, whereas this loop's "target" shifts through the day and is raised temporarily under stress.

::: diagram dg-loop keys=dg.loop
cap: Figure 2: A loop that shuts itself off. Gold arrows are orders and red dashed lines are brakes: cortisol restrains both the hypothalamus and the pituitary. Schematic, not to scale.
aria: Schematic. Stress drives the hypothalamus, whose CRH drives the pituitary, whose ACTH drives the adrenal cortex, which releases cortisol. Two red dashed lines run from cortisol back to the hypothalamus and the pituitary, showing inhibition.
stress: Stress
hypo: Hypothalamus
pit: Pituitary
adr: Adrenal cortex
cort: Cortisol
crh: CRH
acth: ACTH
brake: brake
:::

The model below writes the loop as three equations and adds the adrenaline from Chapter 1. All hormones are set to 1 at rest, and a 15-minute stressor begins at minute 0.

::: lab ch2-model
model.title: One 15-minute stressor
model.how: Cyan is adrenaline and gold is cortisol, both 1 at rest (each has its own scale; adrenaline's is on the right). Look at the default first, then tick "Brake doesn't respond", then weaken the brake.
ctl.g: Brake strength
ctl.s: Size of stressor
ctl.open: Brake doesn't respond
cv.aria: Time curves. The x-axis is minutes since the stressor began. Cyan adrenaline rises and falls quickly; gold cortisol rises slowly, peaks after the stressor has ended, then drifts back
cv.x: Minutes since stressor began
cv.y: At rest = 1
cv.c: Cortisol (left scale)
cv.e: Adrenaline (right scale)
cv.ref: Default brake
read.c0: Cortisol at rest
read.peak: Cortisol peak ÷ rest
read.tp: Cortisol peaks at
read.back: 90% of the cortisol rise gone
read.eb: 90% of the adrenaline rise gone
say.on: The stressor ended at minute 15, but cortisol did not peak until <em>minute {tp}</em>, at {peak} times its resting level, and 90% of the rise was gone only by minute {back}.
say.open: With a brake that ignores cortisol, the peak reaches <em>{peak} times</em> rest, and it takes until minute {back} for 90% of the rise to go.
:::

With the default settings the stressor stops at minute 15, but cortisol peaks at minute {=ch2.tp}, at {=ch2.peak} times its resting level, and it takes until minute {=ch2.back} to lose 90% of the rise. Adrenaline has lost 90% by minute {=ch2.eback}. If the brake does not respond, the peak reaches {=ch2.openPeak} times rest and the return takes {=ch2.openBack} minutes. Halve the brake's strength and what changes most is the **resting level**, which now sits {=ch2.halfRest}% higher all the time. Remember that for Chapter 4.

Hospitals really do test this brake. The patient swallows a small dose of a synthetic glucocorticoid (dexamethasone) late in the evening, and cortisol is measured the next morning. In a working loop the body concludes there is plenty and makes much less of its own. If the level fails to drop, doctors look further for conditions such as Cushing's syndrome.

The real loop is more complicated: two kinds of receptor, separate feedbacks over minutes and over hours, and release in pulses roughly once an hour. The size of the stressor here has no units. "{=ch2.peak} times" comes from chosen parameters; it falls within the two- to fourfold rise reported in experiments but predicts nothing about any one person. {.take}

## Does a Little Stress Help You Perform Better? {#ch3}

::: strings
toc: Does a little stress help?
:::

A little pressure often helps with simple tasks and starts to hurt sooner with complicated ones, but the smooth inverted U you see everywhere rests on weaker evidence than it appears to. {.law}

Someone who feels no nerves at all before an exam may never have opened the book; someone whose hands are shaking reads the question three times and takes in nothing. The sweet spot in between appears in nearly every management book as an inverted U, labelled "the Yerkes–Dodson law, 1908".

The original experiment was something else. Robert Yerkes and John Dodson trained mice to tell a lighter box from a darker one, with an electric shock for a wrong choice. They varied the **strength of the shock** and watched how quickly the mice learned. When the boxes were easy to tell apart, stronger shocks meant faster learning; when it was hard, a fairly weak shock worked best and stronger ones slowed the mice down. There were forty mice in all, only two for each shock strength in the hardest version; nobody measured "arousal", and no human performance was tested. Swapping shock for "arousal" or "stress", and learning speed for "performance at work", was done by others decades later.

Still, there is a sensible mechanism by which difficulty could move the best point. In 1959 James Easterbrook proposed that the more aroused we are, the narrower our attention becomes. A little narrowing drops distractions first, which helps. Narrow it further and cues you need drop out too. The more cues you must hold at once, the sooner that happens.

::: diagram dg-cues keys=dg.cues
cap: Figure 3: The beam of attention. Green dots are cues the task needs and grey dots are distractions. At low arousal everything gets in; at moderate arousal only the useful cues remain; too high, and useful ones fall outside. Schematic, not to scale.
aria: Schematic. Three circles from large to small show the span of attention. The large one holds green and grey dots, the medium one only three green dots, and the small one a single green dot, with the other two green dots outside.
low: Low arousal
mid: Moderate
high: Too high
l2: noise gets in
m2: useful cues only
h2: useful cues lost
:::

::: lab ch3-model
model.title: Harder tasks peak earlier, and what small studies can "see"
model.how: Drag "Cues needed" first and watch which way the gold peak moves. The red dots are the three groups of an imaginary study (low, medium and high arousal); change the group size and watch the chance that the middle group comes out on top.
ctl.k: Cues needed at once
ctl.n: People per group
cv.aria: Performance against arousal. The x-axis runs from 0 to 10 and the y-axis is a score from 0 to 100. The gold curve rises then falls, the grey dashed curve is a one-cue task, and three red dots with error bars mark the study groups
cv.x: Arousal (arbitrary units)
cv.y: Performance (0–100)
cv.cur: This task
cv.easy: One-cue task
cv.grp: Study groups (±1 standard error)
read.pk: Best arousal
read.low: Low-arousal group
read.mid: Medium group
read.hi: High-arousal group
read.win: Chance the middle comes top
read.nul: Same, if arousal did nothing
say.mid: For this task the middle group really is the best of the three, and a study with {n} people per group has a <em>{win}%</em> chance of seeing it.
say.low: This task truly peaks at {pk}, so of the three groups <em>low arousal is best</em>. Yet a study with {n} people per group still has a {win}% chance of concluding that the middle is best.
:::

In this model a one-cue task is best done at an arousal of {=ch3.pk1}; with six cues the best point drops to {=ch3.pk6}. The same level of nerves improves the simple task and spoils the complicated one. That fits common experience: a well-drilled movement goes faster in competition, while a half-learned speech falls apart on stage.

The last two readouts make a different point. Suppose arousal had **no effect whatsoever**, and all differences between the groups were luck. The middle group would still come out on top {=ch3.nul}% of the time. With three cues, the truth is that low arousal is slightly better, yet a study with 20 people per group has a {=ch3.win3}% chance of finding "the middle is best". So an inverted U in one or two small three-group studies is no great surprise; [[how-we-know-what-causes-what#ch6|the chapter on statistical power]] explains why small samples mislead so easily. Later research is mixed: some studies find an inverted U, some a steady decline, some nothing.

A safer statement is that the effect of stress on performance depends on how hard the task is, how practised you are, and where the stress comes from: the task itself, or worry about failing. "Find your optimal stress level" sounds scientific, but nobody can tell you where that level is. {.take}

## What Does Chronic Stress Do to Your Body? {#ch4}

::: strings
toc: What chronic stress does
:::

The harm usually comes not from one oversized reaction but from switching on too often and off too slowly, so that systems meant to protect you are always running under load. {.law}

Sprint two minutes for the last bus and you are fine after catching your breath. If you had to sprint for a bus every two hours, weekends included, within a few weeks you would never feel recovered. The neuroendocrinologist Bruce McEwen called this accumulated wear **allostatic load**: the body stays stable by changing, and the changing has a cost.

::: diagram dg-load keys=dg.load
cap: Figure 4: One normal response and three of the four ways of wearing out in McEwen's 1998 scheme (not drawn: never getting used to a stress that keeps repeating). Time runs across and response strength runs up. Schematic, not to scale.
aria: Schematic with four small curves. The first rises and falls back, a normal response. The second shows many spikes in a row. The third rises and stays up. The fourth barely rises.
ok: Normal: up, then down
many: Too often
stuck: Won't switch off
flat: Fails to rise
:::

One possible mechanism lies in the brake from Chapter 2. When cells sit in raised cortisol for a long time, their receptors become fewer or less sensitive. The brake softens, and cortisol is harder to bring down. The model below runs Chapter 2's loop for weeks with one added variable: how much of the brake's sensitivity is left. High cortisol grinds it down; quiet lets it grow back slowly.

::: lab ch4-model
model.title: The same loop, run for weeks
model.how: Each stressor is the one from Chapter 2, starting at 8 a.m. and repeating every two hours. Gold is each day's average cortisol, green is the brake sensitivity left, and the shaded zone marks the stressful weeks. Change the number per day first, then keep some days free.
ctl.n: Stressors a day
ctl.off: Free days a week
ctl.w: How many weeks
cv.aria: Curves by day. Gold is daily average cortisol and green is brake sensitivity. During the stressful weeks sensitivity falls and cortisol climbs; both recover over the weeks after the stress stops
cv.x: Day
cv.y: At rest = 1
cv.c: Daily average cortisol
cv.r: Brake sensitivity
cv.zone: Stressful weeks
read.first: Average cortisol, day 1
read.last: Average cortisol, last week
read.r: Brake sensitivity left
read.back: Back to 95% after stopping
say.load: {pw} stressors a week for {w} weeks: only <em>{r}%</em> of the brake is left, and average cortisol climbs from {first} to {last}. Once everything stops, recovery to 95% takes {back} days.
say.slight: {pw} stressors a week for {w} weeks: <em>{r}%</em> of the brake is left. In this model such a load leaves almost no trace.
say.none: No stressors, so both lines stay at 1.
:::

The default is six stressors a day with no day off for six weeks. Brake sensitivity falls to {=ch4.r}%, and average cortisol climbs from {=ch4.first} on the first day to {=ch4.last}: the same stress costs the body more and more. After it all stops, sensitivity needs {=ch4.back} days to return to 95%. Keep two days a week free and {=ch4.rOff}% of the brake survives. But squeeze those two days' worth into the other five (eight a day, nearly the same weekly total) and only {=ch4.rCram}% is left: more than half the benefit is gone.

The evidence in people comes in layers of different strength. A fairly solid layer comes from **experimental infection**. In 1991 Sheldon Cohen and colleagues gave nearly four hundred healthy volunteers nasal drops containing a cold virus and kept them in quarantine. About a quarter of those with the lowest stress scores developed a cold, against nearly half of those with the highest, rising step by step. The researchers supplied the virus, which rules out "stressed people meet more viruses". But stress itself was not assigned at random, so this still does not prove cause. Wounds tell a similar story: in a very small 1995 study, people caring for relatives with dementia took about nine days longer, on average, to heal a small standard wound on the arm.

The next layer down is **correlation**. People under long-term stress sleep worse, are depressed more often, and have somewhat more heart disease. The arrows are hard to sort out here, because illness is itself stressful, and smoking, income and work are tied to both ends (Chapter 8 does that sum). Stress also takes detours: sleeping less, drinking more and moving less are all routes by which it harms the body (for how much harm short sleep does by itself, see [[what-sleep-does#ch9|Stages of Sleep, chapter 9]]).

The model shows only one way of wearing out. Chronic stress in real people **does not simply mean high cortisol**: a 2007 analysis of 107 studies found that, on average, morning cortisol was slightly lower and evening cortisol slightly higher, which makes the daily rhythm flatter, and that levels fell as more time passed since the stress began. The differences were small. So do not read a lab report against this curve. {.take}

## Does Stress Damage Your Brain? {#ch5}

::: strings
toc: Does stress damage the brain?
:::

Acute stress switches the brain from thinking slowly to reacting fast, usually reversibly; chronic stress visibly changes animal brains, while in people cause and effect have not been fully separated. {.law}

In an interview you are asked something you could normally answer in your sleep, and your mind goes blank. You walk out of the building and the answer turns up by itself. The memory was never lost; you just could not get it out at the time.

Three regions come up most often. The **prefrontal cortex** keeps several things in mind and holds impulses back, and it is the first to drop out under stress: too much noradrenaline and dopamine temporarily weakens the connections between its neurons. The **amygdala** flags what matters, and becomes more active. The **hippocampus** turns experience into memory and is unusually rich in cortisol receptors: under stress, the event at hand is often remembered better, while things learned earlier become harder to retrieve.

::: diagram dg-brain keys=dg.brain
cap: Figure 5: How three regions shift under acute stress. Arrows show a function strengthening or weakening, and summarise many studies. Schematic, not to scale, and not an anatomical map.
aria: Schematic with three rows. Prefrontal cortex, weaker, with worse working memory and self-control. Amygdala, stronger, more alert to threat. Hippocampus, two changes, the present event is remembered well and older memories are harder to recall.
pfc: Prefrontal
pfc2: Weaker focus, self-control
amy: Amygdala
amy2: More alert to threat
hip: Hippocampus
hip2: This event: stored well
hip3: Old facts: hard to recall
:::

And chronic stress? When rats are confined in a narrow tube for a few hours a day over several weeks, the branches of neurons in the hippocampus and prefrontal cortex shrink, while those in the amygdala grow. After three weeks without stress the prefrontal branches had grown back in young rats, but not in middle-aged or old ones. There is a small but interesting human parallel. A 2009 study scanned twenty people, medical students according to the university's press release, after a month of preparing for a major exam: they were worse at shifting attention and their prefrontal connections were weaker. After a month of lower stress, they no longer differed from the comparison group.

**"Stress shrinks the hippocampus"** is the most widely repeated claim. People with post-traumatic stress disorder do have a slightly smaller hippocampus on average. But that is a correlation, and it can run the other way. In 2002 Mark Gilbertson and colleagues found a clever test: they compared combat veterans with their identical twins who had never seen combat.

::: diagram dg-twins keys=dg.twins
cap: Figure 6: The twin design (Gilbertson et al., 2002). Square size stands for hippocampus size: veterans with more severe PTSD had a smaller one, and so did their twins who never saw combat. Sizes are schematic, not to scale.
aria: Schematic with two rows and two columns. For veterans with PTSD and their unexposed twins, both hippocampus squares are smaller. For veterans without PTSD and their twins, both squares are larger.
vet: Saw combat
twin: Twin at home
ptsd: Vet has PTSD
no: Vet doesn't
small: smaller
big: larger
:::

If combat stress had shrunk the hippocampus, the twin who stayed home should have a normal one. The twin's was small too. So at least part of the difference **was there beforehand**: a smaller hippocampus may be a cause or marker of vulnerability rather than a scar left by stress. The study had only about forty pairs of twins, and the difference showed only in the more severe cases; some later work supports further change after stress as well. A fair summary is that both play a part.

Animal experiments can assign stress at random, so cause is clear, but the doses and settings are a long way from human life. Human brain-imaging studies are mostly small, cannot assign stress, and often contradict each other. When a headline says "stress changes the brain", ask first: the same people before and after, or two different groups? For how tiredness and outside stress get into arguments at home, see [[what-couples-arguments-predict#ch8|Can Arguments Predict Divorce?, chapter 8]]. {.take}

## Why Is Stress Easier to Bear When You Have Control? {#ch6}

::: strings
toc: Why control matters
:::

Take the same number of blows, equally hard, and whoever can stop them is hurt less, because they have learned that what they do works. {.law}

In the early 1970s David Glass and Jerome Singer had people work through tasks in very loud noise. Half had a button in front of them that would stop it, though the researchers asked them to avoid pressing it if they could. Most never did. Both groups heard exactly the same noise, yet afterwards those with the button kept going longer on difficult puzzles and made fewer proofreading errors.

With animals the question can be asked more cleanly. Jay Weiss wired the tails of two rats into one circuit. When the first turned a wheel, the shock stopped for both; the second rat's wheel did nothing. The shocks they received were **identical**, down to the instant, yet the second rat developed far more stomach ulceration. A warning tone before each shock also reduced the harm, because silence then meant it was safe to relax. Control and predictability each help.

::: diagram dg-triad keys=dg.triad
cap: Figure 7: The yoked design. A's action stops the shock; B gets exactly what A gets, but B's action does nothing; C gets no shock. Any difference between A and B can only come from control. Schematic, not to scale.
aria: Schematic with three cages. A's wheel can cut the current. B is wired in series with A, but its wheel is not connected. C has no circuit.
a: A
b: B
c: C
a2: can stop it
b2: cannot
c2: no shock
same: A and B get identical shocks
:::

This design also corrected a famous mistake. In the "executive monkey" experiment of 1958, the monkeys in charge of the lever got ulcers and their passive partners did not, which became "the people in charge suffer most stress". It later emerged that the lever monkeys had not been chosen at random: in each pair the lever went to the one that learned to press it first, and those animals may have been more ulcer-prone to begin with. Weiss assigned animals at random and got the opposite result.

Then came **learned helplessness**. In 1967 Steven Maier, Martin Seligman and Bruce Overmier found that when dogs that had received inescapable shocks were moved to a box where jumping a low barrier meant escape, about two thirds did not escape. The explanation seemed obvious: they had **learned** that nothing they did mattered. Half a century later Maier and Seligman rewrote their own conclusion. With tools that can record and silence particular neurons, the order turned out to be reversed. Prolonged adversity produces passivity automatically: **passivity is the default and needs no learning**. What has to be learned is "I have control". The prefrontal cortex detects that control, and restrains the brainstem nucleus that keeps the animal still.

How do you decide between two explanations? Find an experiment on which they disagree: silence the prefrontal cortex during the first day's shocks.

::: lab ch6-model
model.title: Two theories, and the experiment that separates them
model.how: On the left is the chance that an animal still acts at each shock on day 1; on the right is the share that fail to escape on day 2, when escape is possible. Switch between "Old" and "New" first, and the right-hand bars look much alike. Then silence the prefrontal cortex and see what differs.
ctl.th: Theory
ctl.old: Old: helplessness is learned
ctl.new: New: control is learned
ctl.pfc: Prefrontal cortex
ctl.on: Working
ctl.off: Silenced
cv.aria: Left, the chance of acting against shock number on day 1 for three groups. Right, bars for the share of each group that fails to escape on day 2
cv.d1: Day 1: chance of acting
cv.d2: Day 2: no escape
cv.x: Shock number
cv.a: A: can stop it
cv.b: B: cannot
cv.c: C: no shock
read.a: A fails to escape
read.b: B fails to escape
read.c: C fails to escape
say.old_on: Old theory: B learns "nothing works", and <em>{b}%</em> fail to escape. A never learns that, and escapes as usual.
say.old_off: Old theory (assuming that learning "nothing works" needs the prefrontal cortex): with it silenced, B should escape too, and only <em>{b}%</em> fail. Real animals do not behave this way.
say.new_on: New theory: passivity builds up by itself. A learns control and holds it down; B has no control to learn, and <em>{b}%</em> fail to escape. The result is almost the same as the old theory's.
say.new_off: New theory: without the prefrontal cortex A cannot learn control. A really can stop the shock, yet <em>{a}%</em> fail to escape. This is what the experiments found.
:::

With the prefrontal cortex working, both theories predict that about two thirds of B will fail to escape (old {=ch6.oldB}%, new {=ch6.newB}%) and nearly all of A will succeed, so the original experiment cannot tell them apart. Silence the cortex and the old theory gives no reason for A to become helpless; if learning "nothing works" also needs that cortex, it even predicts that B will be spared (only {=ch6.oldOffB}% fail). The new theory predicts that **even A becomes helpless** ({=ch6.newOffA}%). Around 2005 Maier's laboratory ran experiments of this kind in rats, and A did end up like B.

What might the rewrite mean for people? It moves the emphasis from "avoid learning the wrong lesson" to "learn that you have some control": one action that really works may count for more than one piece of reassurance. That step is an inference, though, not an experimental result.

The model's percentages were tuned to resemble the classic results. That learning in the old theory needs the prefrontal cortex is my assumption, added to allow a comparison; the original theory named no brain region. Animals of different sexes and strains respond differently. It is a long way from shocked rats to human depression, experiments on people used loud noise or unsolvable puzzles, which are far milder, and Maier and Seligman themselves limit "passivity is the default" to severe, unpleasant events. For how having a say at work relates to motivation, see [[what-keeps-us-going#ch5|Intrinsic vs Extrinsic Motivation, chapter 5]]. {.take}

## Why Do Some People See a Challenge and Others a Threat? {#ch7}

::: strings
toc: Challenge or threat?
:::

People often react not to the event itself but to the gap between what it demands and what they feel able to handle. {.law}

Two colleagues are given the same task, due in three days. One thinks: I have done something like this, I can ask a friend, it will be fine. The other already has four things on the go and slept badly. Same task, and their bodies may respond quite differently. The psychologist Richard Lazarus called this step **appraisal**: first you judge whether something matters, then whether you can do anything about it. If you can cope, it is a **challenge**; if not, a **threat**. Some studies report that the heart works harder in both states, but blood vessels relax in a challenge and tighten in a threat; a 2018 meta-analysis found that this pattern predicts performance only weakly, and saw signs that negative results had gone unpublished.

It is easy to overlook the loop in this. Worry uses mental capacity: Chapter 5 said working memory suffers under stress. So feeling unable to cope makes you genuinely less able to cope, which makes you worry more. Chapter 2's loop shuts itself off. This one does the opposite and pushes itself along, which is called **positive feedback**. The model below is my own way of writing that loop as an equation, not an established theory; it shows what would follow if the loop worked like this.

::: lab ch7-model
model.title: A toy model: if worry eats your resources, the scale can tip suddenly
model.how: Demand rises slowly from left to right (red), then falls slowly from right to left (cyan). In the gap between the lines, one level of demand allows two different states. Drag "Used up by worry" to 0 and watch the gap vanish.
ctl.R: Resources you have
ctl.r: Used up by worry
ctl.D: Demand right now
cv.aria: Sense of threat against demand. The x-axis is demand from 0 to 100 and the y-axis is threat from 0% to 100%. The red line is for rising demand and the cyan line for falling demand; the two separate over a middle stretch
cv.x: Demand
cv.y: Sense of threat
cv.up: Demand slowly rising
cv.down: Demand slowly falling
cv.now: Demand right now
read.tip: Tips over at
read.free: Tips back at
read.a: Here, coming from calm
read.b: Here, coming from overload
say.two: Demand is {d} either way. Someone who came here from calm feels <em>{a}%</em> threatened; someone just down from overload still feels <em>{b}%</em>.
say.one: At a demand of {d}, the sense of threat is {a}% whichever side you come from.
:::

By default you have resources of 60, and worry can use up at most 35 of them. As demand creeps up, threat in the model jumps at {=ch7.tip}, well short of 60. Bringing demand back to {=ch7.tip} does not undo it; it has to fall all the way to {=ch7.free}. If worry used up nothing, both tips would happen at {=ch7.flat}, with no gap. Your workload really has gone back to last month's level and you still cannot breathe: this model offers one possible reason.

So does thinking about it differently help? Jeremy Jamieson and colleagues have run experiments in which students are told before a test that "a racing heart is your body supplying energy", and some found better scores and healthier cardiovascular responses. A 2024 meta-analysis of randomised trials put the average gain in performance at about 0.2 standard deviations, which is small. In the model this means trimming what worry uses up, not making the demand disappear. When demand far exceeds resources, a change of mindset will not do much, and nobody should be told to fix it that way.

Another much-quoted study reported that people who had a lot of stress **and said it had affected their health a lot** had a 43% higher risk of dying early, which some turned into "it's believing stress is harmful that kills you". But the survey asked how much stress had affected your own health in the past year, not whether you believe stress is harmful, and the study was observational. People who feel that stress is hurting them may well be in poorer health to begin with, and know it.

I wrote this model by turning one experimentally supported idea, that worry takes up mental capacity, into an equation. The sudden tipping and the delay are consequences of that equation. They have not been tested in people in this form, and the numbers have no units. {.take}

## Do People in Lower-Ranked Jobs Have More Stress and Worse Health? {#ch8}

::: strings
toc: Rank, stress and health
:::

Within a single office hierarchy, each step down in rank brings a higher death rate from heart disease, but how much of that solid gradient is caused by stress is a far harder question. {.law}

People often assume the boss has the most stress. The **Whitehall study**, begun in 1967, followed more than seventeen thousand male civil servants in London. They all had steady jobs, none was destitute, and all could see a doctor. Over ten years, Michael Marmot and colleagues reported, men in the lowest grade nevertheless died of coronary heart disease at about three times the rate of those in the highest, with the grades between lined up in order. Known factors such as smoking, blood pressure and cholesterol explained only part of it.

What is the rest? One influential answer is **control**, which picks up from Chapter 6. In 1979 Robert Karasek proposed that the most harmful jobs are not the demanding ones but those that are **demanding and leave you almost no say**. The later Whitehall II study also found more heart disease among people with little control over their work, though in that study high demands made no difference.

But civil servants were not assigned their grades at random. Childhood circumstances, education and underlying health affect both how high a person rises and their heart. That is **confounding** ([[how-we-know-what-causes-what#ch1|Chapter 1 of *How Do We Know What Causes What?*]]). When illness keeps someone from being promoted, that is **reverse causation**.

::: diagram dg-dag keys=dg.dag
cap: Figure 8: Several paths between rank and heart disease. Gold is the one people want to know about; the grey dashed ones can pass for it. Schematic.
aria: Causal diagram. Low rank leads through lack of control to heart disease. Childhood circumstances and education point to both low rank and heart disease. A further arrow runs back from heart disease to low rank.
bg: Childhood, education
job: Low rank
str: Little control
chd: Heart disease
rev: illness blocks promotion
:::

In 2012 Mika Kivimäki and colleagues combined the raw data from 13 European cohorts, close to two hundred thousand people. Allowing for age and sex, those with demanding, low-control jobs had about 1.23 times the risk of coronary heart disease (95% interval 1.10 to 1.37). How should we read that? Try asking it backwards: **how strong would an unmeasured cause have to be to produce 1.23 out of nothing?**

::: lab ch8-model
model.title: How strong must a hidden cause be to produce the link?
model.how: The gold curve is the dividing line: a hidden cause on it, or above and to the right, could produce the observed ratio by itself. Drag the two strengths and see when the red dot crosses. Then set the observed ratio to 3 (Whitehall's lowest grade against its highest).
ctl.rr: Observed risk ratio
ctl.a: Its link with stress (×)
ctl.b: Its effect on disease (×)
ctl.p: Share with such jobs
cv.aria: The x-axis is how strongly a hidden cause is linked with stress and the y-axis how much it raises disease. The gold curve marks where it would exactly explain the observed ratio, and the red dot is the current setting
cv.x: Its link with stress (×)
cv.y: Its effect on disease (×)
cv.line: Exactly explains it
cv.pt: This hidden cause
cv.zone: Enough by itself
read.B: Most it could produce
read.left: Least that remains
read.e: Needed on both sides (E-value)
read.paf: Share of cases, if all causal
say.left: This hidden cause could produce a ratio of at most {B}, leaving at least <em>{left}</em>. To explain everything away it would need {e} on both sides.
say.gone: This hidden cause is strong enough to <em>produce the observed {rr} by itself</em>, so the true effect could be nothing.
:::

The answer: it would have to be linked to both job stress and heart disease by a factor of {=ch8.e} (epidemiologists call this the **E-value**). That is not very high. The authors tested one suspect themselves: once socioeconomic status is allowed for, {=ch8.rr} shrinks to {=ch8.adj}, and what is still unmeasured would need only {=ch8.eadj}. One factor alone may not reach that, but several together, such as childhood circumstances and other features of the job, might. So a ratio of {=ch8.rr} is a reason to take the matter seriously, not enough to declare that stress causes heart disease. Whitehall's threefold gap would take a hidden cause of {=ch8.e3}. A single factor could hardly manage that, so this gradient is harder to wipe out entirely, though it does not belong to stress alone.

There is one more sum. Even if all of the {=ch8.rr} were causal and about {=ch8.p}% of people had such jobs, only about {=ch8.paf}% of all coronary heart disease could be put down to them (the paper's own figure is 3.4%), far less than smoking accounts for. That does not make it unimportant: what is small for one person is not small across hundreds of millions. But "stress is the leading cause of heart disease" does not stand up.

An E-value tells you how strong a hidden cause would have to be, not whether one exists, and it says nothing about measurement error, reverse causation or skewed samples. Whitehall's data come from British civil servants and cannot simply be carried over to freelancers or to factories in another country. {.take}

## What Actually Reduces Stress? Exercise, Meditation and Friends Compared {#ch9}

::: strings
toc: What actually reduces stress?
:::

Most of the familiar remedies help a bit, often less than advertised, and the weakest point in the evidence is nearly always “compared with what?” {.law}

A friend recommends a meditation app: eight weeks on it and they feel far less stressed. That may be true. It may also be that a project happened to end in those eight weeks, or that they finally had twenty undisturbed minutes a day and music would have done as well. Telling these apart takes a control group, and the control group has to do something worthwhile too.

**Exercise.** Many randomised trials find that regular exercise eases symptoms of anxiety and depression, with average effects from small to moderate, and people often feel calmer for a few hours after a session. It is often said that getting used to the stress of exercise also dampens your response to other stress; the evidence on that is uneven. The benefits for the heart and for lifespan are far better established ([[what-exercise-changes#ch8|Chapter 8 of *What Exercise Changes in the Body*]]). {#m.ex}

**Meditation and mindfulness.** A 2014 analysis of 47 randomised trials of meditation found that mindfulness courses of around eight weeks brought small to moderate improvements in anxiety and depression; the evidence for stress itself was weaker. Against **controls with real content**, such as exercise or relaxation training, they did not look better. It is one option, not a miracle cure, and some people feel more anxious or relive a trauma while practising; in a US survey, people who had a hard childhood reported such effects more often. {#m.med}

**Friends and family.** In 2010 Julianne Holt-Lunstad and colleagues pooled well over a hundred studies covering more than three hundred thousand people. Those with stronger social ties had about 50% higher odds of being alive at the end of follow-up. The correlation is robust, but nearly all of it is observational, and people in poor health find it harder to keep up friendships in the first place. In short experiments, having someone close nearby often softens the stress response. We start using this method early: a child's emotions are first steadied by an adult ([[why-children-melt-down#ch4|co-regulation]]). {#m.soc}

**Changing the source.** Chapters 6, 7 and 8 all point the same way: lower demands, more say, more predictability. Yet this has the fewest randomised trials, because it is hard to pick at random whose workload gets halved. Company programmes that work on the individual and leave the job alone have a weak record. In a US trial that chose worksites at random (about 33,000 employees), a wellness programme that included stress reduction changed some habits but not clinical measures of health, either after 18 months or after three years. In a 2024 study of 46,336 British workers (we read only its abstract), those who had used resilience training, mindfulness or wellbeing apps were no better off than those who had not, though a one-off survey cannot settle cause. On the other side, a 2023 Cochrane review found that such training may ease stress in healthcare workers for up to a year, with low certainty. Little evidence is not the same as no effect; this is the gap most worth filling. {#m.src}

::: html ch9-table keys=ch9.tb
h1: Method
h2: Main evidence
h3: Rough effect
h4: Biggest doubt
a1: Regular exercise
a2: Many randomised trials
a3: Small to moderate
a4: People know they are exercising
b1: Mindfulness course
b2: Many randomised trials
b3: Small to moderate
b4: No better than other real activities
c1: Social support
c2: Many observational studies
c3: Clear correlation
c4: Healthy people make friends more easily
d1: Changing the work
d2: A few trials
d3: Uncertain
d4: Hard to randomise
:::

"Small to moderate" in the table is an average difference between groups, not how much you would improve. These trials also share an unavoidable weakness: participants know what they did, and they score their own results. For how a pile of trials is read together, see [[how-to-read-a-medical-study#ch7|the chapter on meta-analysis]].

This chapter reports how strong the evidence is; it does not recommend any of these to you. Depression, anxiety disorders and post-traumatic stress disorder have treatments that have been tested more rigorously, and these methods should not replace them. {.take}

## Which Famous Claims About Stress Turned Out to Be Wrong? {#ch10}

::: strings
toc: What held up, what didn't
:::

The steadiest findings about stress are not very surprising, and several of the most surprising ones fell when others tried to repeat them. {.law}

They fall into three groups below. For the wider replication record of famous psychology findings, see [[why-we-choose-badly#ch7|Chapter 7 of *Why We Choose Badly, Predictably*]].

### Holding up fairly well {#h.held .sub3}

- **Two responses on two clocks.** Fast adrenaline, slow cortisol, and cortisol restraining itself are textbook physiology. {#a1}
- **Being judged without control raises cortisol most.** More than two hundred experiments, pooled, point consistently this way. {#a2}
- **Controllable blows do less damage.** Yoked experiments in animals have repeated this many times, with exceptions that depend on sex and setting. {#a3}
- **Stressed people catch colds more easily once exposed.** Cohen's team saw it in several separate groups of volunteers. {#a4}
- **The gradient between rank and health.** It appears in many countries. The argument is about why. {#a5}

### Fallen, or in need of major revision {#h.fell .sub3}

- **"The Yerkes–Dodson law" proves stress and performance form an inverted U.** The original was about mice, shocks and learning speed (Chapter 3). {#b1}
- **Stomach ulcers are caused by stress.** In the 1980s Barry Marshall and Robin Warren identified *Helicobacter pylori*; most ulcers come from it or from painkillers. Stress may give a push (a Danish study that followed people for over ten years found somewhat more ulcers among the most stressed), but it is not the main cause. {#b2}
- **Impatient, driven "Type A" people get heart disease.** The early studies made headlines, but a 2001 analysis pooling prospective studies of about 74,000 people found essentially no link. Internal documents later showed that the tobacco industry had been a major funder of Type A research and used selected results to cast doubt on the harm from smoking. What is left is anger and hostility, with a small association. {#b3}
- **Two minutes of "power posing" lowers cortisol.** A 2010 study of 42 people reported hormone changes; a 2015 replication with two hundred did not find them, and a 2024 one with 92 found only partial signs for cortisol. {#b4}
- **"Adrenal fatigue".** The supplement trade uses this term freely, but it is not a recognised diagnosis, and a systematic review found no evidence for it. True adrenal insufficiency is a different condition that needs treatment. {#b5}
- **Eight weeks of mindfulness grows grey matter.** Small early studies said so (one from 2011 scanned 16 people who took the course); in 2022 a larger, better-controlled study of 218 did not reproduce it. {#b6}

### Still open (2026) {#h.open .sub3}

- **Why do some people hold up?** After the same disaster, most people do not develop post-traumatic stress disorder. How much is genes, early life or support afterwards is still debated. {#c1}
- **Can hair or a watch measure chronic stress?** Cortisol in hair reflects an average over months, and one pooled analysis found it about 22% higher in groups under stress, but with no consistent link to how stressed people say they are. The heart-rate variability a watch measures also depends on sleep, alcohol, exercise and age, and a "stress score" is the maker's algorithm, not a diagnosis. For why a hair can be read as a timeline, and where that goes wrong, see [[why-hair-turns-grey#ch1|Why Does Hair Turn Grey?, chapter 1]]. {#c2}
- **Is inflammation the link in the middle?** Chronic stress, low-grade inflammation and depression often occur together. Anti-inflammatory drugs may help some people with depression, but it is not clear which ones. {#c3}
- **Does early stress leave lasting molecular marks?** The work on rat pups is elegant; the human results are mostly correlations in small samples. {#c4}

The third group changes quickly, and this is the general picture as the author knows it, not a literature review. "Fallen" refers to that specific claim, not to everything around it. For what a watch’s “stress score” is worked out from, see [[what-a-smartwatch-can-measure#ch7|How Accurate Are Smartwatches?, chapter 7]]. {.take}

## Which Stress Should You Cut, and Which Can You Keep? {#ch11}

::: strings
toc: Which stress to cut or keep
:::

Rather than "how much stress is this?", ask four things: does it end, can I influence it, do I get time to recover, and is it about something I care about? {.law}

Training for a race you chose to enter and caring for a relative whose illness comes and goes with no end in sight can both be called "a lot of stress". The first has a finish line, visible progress and a way out; the second has none of the three. The mechanisms in the last ten chapters all turn on those differences.

{.qs}
- **Does it end?** The loop in Chapter 2 is built for stress that comes in bursts. If there is a clear finish, it can probably stay. If there isn't, start by finding ways to break it into stretches. {#q1}
- **Does anything I do make a difference?** In Chapter 6 what mattered was not how many shocks there were but whether acting worked. Finding one small part of a big problem where you truly have the say is closer to the evidence than a general "try to look on the bright side". {#q2}
- **Are there real gaps?** In Chapter 4's model two free days a week helped, and squeezing their load into the other five lost more than half the benefit. If a holiday means a week of overtime on either side, it is worth asking whether it was rest. {#q3}
- **Is the demand too high, or are the resources too low?** The scale in Chapter 7 has two sides. Asking for less, sharing the load and sleeping first all move it. In that toy model, once the scale has tipped, demand must fall further than where it started before it tips back; if real life works at all like that, moving early takes less effort. {#q4}

These four questions are for thinking clearly; they are not a treatment. Much stress comes from money, illness, discrimination or unsafe circumstances, and no change of attitude will fix those. "You need to be more resilient" often hands the person under pressure a job that somebody else should be doing.

**Get emergency help now** (call 911 in the US, 999 in the UK, 112 in the EU, 120 in mainland China) for any one of these: chest pain or discomfort that lasts more than a few minutes, that goes away and comes back, that spreads to an arm, the neck, jaw or back, or that comes with sweating, nausea, light-headedness or shortness of breath; severe or sudden trouble breathing (gasping, or unable to finish a sentence), especially if your chest feels tight or heavy; sudden weakness or numbness in the face, an arm or a leg, sudden confusion, sudden trouble speaking, understanding or seeing, sudden loss of balance or trouble walking, or a sudden severe headache, even if it passes; or you have seriously harmed yourself or feel you may be about to. Do not put these down to stress, and do not drive yourself. **This list is not complete:** if something feels seriously wrong, get help even if it is not mentioned here. {#p.emerg}

**If you are having thoughts of suicide or of hurting yourself, get help today**, even if you are not sure you would act on them: call or text 988 in the US, call 116 123 (Samaritans) or 111 in the UK, or call 12356 in mainland China (the national helpline, open at least 18 hours a day); elsewhere, contact a local crisis line or a doctor. Tell someone you trust. If you feel you may be about to act, or cannot get through and are not safe, call the emergency number above or go to an emergency department. You do not have to carry it alone. {#p.crisis}

**When to see a doctor or a qualified mental-health professional.** You do not have to reach any threshold: finding it hard to cope, or finding that what you have tried is not helping, is reason enough. In particular, do not put it off if low mood, worry, poor sleep or loss of interest has lasted two weeks or more, or is getting in the way of work, study or looking after yourself; if panic attacks keep coming back; if flashbacks, nightmares or avoidance last more than a month after a trauma, or sooner if they are very distressing (they can also begin months or years later); or if you often feel you need alcohol or drugs to get through. If you drink heavily, get advice before you stop, because stopping suddenly can be dangerous. These problems can be treated. {#p.doctor}

This guidance follows public advice from the UK's NHS (stress, chest pain, shortness of breath, suicidal thoughts, panic disorder, PTSD, alcohol), the US National Institute of Mental Health (the two-week mark), the US Department of Veterans Affairs' National Center for PTSD (the one-month mark) and the US CDC (heart attack and stroke signs), read on 23 December 2026. It is general information and cannot judge your own case. {#p.guide}

In a sentence: the stress response is a way of borrowing. Borrow briefly and pay it back, and it carries you through; keep borrowing, with the sense that nothing you do matters, and it does harm. So before asking how to have no stress, ask when this one gets to stop, and which part of it is yours to decide. {#sum .sum}

::: footer
**Sources.** *Checked in review against the abstract, a free full text or both:* Yerkes and Dodson 1908 (full text; mouse learning and shock strength); Kirschbaum et al. 1993 (Trier Social Stress Test); Dickerson and Kemeny 2004 (Psychological Bulletin); Cohen, Tyrrell and Smith 1991 (NEJM, stress and colds) and Cohen et al. 1998 (Health Psychology); Kiecolt-Glaser et al. 1995 (Lancet, wound healing); McEwen 1998 (NEJM, allostatic load); Miller, Chen and Zhou 2007 (full text; Psychological Bulletin); Vyas et al. 2002, Radley et al. 2005 and Bloss et al. 2010 (stress and dendrites in rats); Liston et al. 2009 (PNAS, attention under stress); Gilbertson et al. 2002 (Nature Neuroscience, twins); Amat et al. 2005 (Nature Neuroscience, prefrontal cortex and controllability); Maier and Seligman 2016 (full text; Psychological Review, the rewrite fifty years on); Behnke and Kaczmarek 2018 (challenge and threat); Jamieson et al. 2010 and Bosshard and Gomez 2024 (reappraising stress); Keller et al. 2012 (full text; stress, perceived effect on health and mortality); Marmot et al. 1978, Marmot, Shipley and Rose 1984 and Marmot et al. 1991 (Whitehall studies); Bosma et al. 1997 (BMJ, job control); Kivimäki et al. 2012 (full text; Lancet, job strain and coronary heart disease); VanderWeele and Ding 2017 (E-values); Singh et al. 2023 (British Journal of Sports Medicine, exercise); Goyal et al. 2014 (JAMA Internal Medicine, meditation); Farias et al. 2020 and Goldberg et al. 2022 (adverse effects of meditation); Holt-Lunstad et al. 2010 (PLoS Medicine); Song and Baicker 2019 (JAMA) and 2021 (Health Affairs), Fleming 2024 (Industrial Relations Journal) and Tamminga et al. 2023 (Cochrane), on workplace programmes; Levenstein et al. 2015 (stress and ulcers); Myrtek 2001, Chida and Steptoe 2009 and Petticrew et al. 2012 (Type A, hostility and tobacco funding); Carney et al. 2010, Ranehill et al. 2015 and Barel et al. 2024 (posing and its replications); Cadegiani and Kater 2016 (adrenal fatigue); Hölzel et al. 2011 and Kral et al. 2022 (mindfulness and brain structure); Stalder et al. 2017 (hair cortisol); Raison et al. 2013 (an anti-inflammatory drug in depression); Galatzer-Levy et al. 2018 (resilience after trauma). *Weaker sourcing:* for Fleming 2024 only the abstract was read; that Liston's participants were medical students preparing for an exam comes from a Rockefeller University press release, not the abstract; the 42 and 200 people in the posing studies are both as given in Ranehill's paper. *Physiology in Chapters 1 and 2* was spot-checked against OpenStax *Anatomy and Physiology* 2e (section 17.6, the two routes and their effects), Dickerson and Kemeny 2004 (cortisol peaks 21–40 minutes after the stress begins), Miller 2007 (cortisol's brake and daily rhythm), Linquette et al. 1975 (cortisol half-life, about 68 minutes in healthy people) and the Endocrine Society's 2008 guideline (the dexamethasone test); the adrenaline half-life in the model is a chosen approximate value. *Confirmed to exist, but the details here rest on later accounts:* Easterbrook 1959 (arousal and cue use); Overmier and Seligman 1967, Seligman and Maier 1967 (learned helplessness); Weiss 1968, 1970 and 1971 (yoked rats and ulceration); Brady 1958 (executive monkeys); Glass and Singer 1972, *Urban Stress*. *Not opened:* Karasek 1979 (demand–control model); Lazarus and Folkman 1984, *Stress, Appraisal, and Coping*.

**Models.** Chapter 2: three first-order equations for CRH, ACTH and cortisol, with cortisol braking at two places by 1/(1+g·C²); half-lives of about 66 minutes for cortisol and 2.5 for adrenaline (chosen). Chapter 3: performance = (1−e^(−a/2))·q(a)^k, with the three-group study's odds found by integrating normal distributions. Chapter 4: the same loop plus a slowly changing receptor sensitivity. Chapter 6: expected values under two learning rules. Chapter 7: stable solutions of threat T = Φ((D−R+r·T)/s). Chapter 8: Ding and VanderWeele's bounding formula. Apart from the half-lives, most parameters were chosen to show a mechanism; BRIEF.md lists them. Written by Claude Code (claude-opus-5-6) and reviewed by a second, independent Claude Code agent (claude-opus-5-6) on 2026-12-23. It explains mechanisms and evidence and is not medical advice.
:::
