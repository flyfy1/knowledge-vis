---
lang: en
title: Habit Formation: How Habits Form, and How Long It Takes
desc: Habit formation means repeating an action in one setting until the setting triggers it. How many days it takes, what the brain does, and how to break a habit.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pp: {v} points
u.d: day {v}
u.n: {v} presses
u.x: {v} times
na: —
:::

# Habit Formation: How Habits Form, and How Long It Takes {#hero}

::: strings
kicker: Psychology & Cognition · Behaviour · A long essay you can play with
:::

You meant to change it, so why did your hand move first?<br>How does a habit grow, and how do you take one apart? {.sub}

**Habit formation** is what happens when you repeat an action in the same setting until the setting itself sets the action off. There is no fixed number of days. In the best-known study the median was 66 days, and people ranged from 18 to an estimated 254. Changing a habit works the same way in reverse: remove or change the cue, make the action harder, or tie a new action to the same cue. {#hero.def .lead}

You come home from work and, before your shoes are off, your hand is already in your pocket for the phone. You sit on the sofa and your hand finds the snacks on the coffee table. The New Year's plan is, within a few weeks, mostly back where it started. **If behaviour were simply "doing what you want", then when your mind changed, your behaviour would change with it. Very often the mind changes and the behaviour does not. And on the other side, some things you have done for a few months you now do without thinking. What happens in between?** Chapter 1 explains what psychologists mean by a habit, and how it differs from acting for a goal. Chapter 2 looks at the brain's side of it: the striatum and dopamine, and the things they are often said to do but do not. Chapter 3 works out how many days a habit takes. Chapter 4 explains why unpredictable rewards stick hardest. Chapter 5 is about context: why a change of setting is when a habit loosens most. Chapter 6 is about change: friction, substitution and if-then plans. Chapter 7 asks which popular claims hold up. Chapter 8 covers exercise, eating, sleep and children's routines. Chapter 9 is the frontier, and Chapter 10 wraps up. {.lead}

This essay was written by AI, from its own knowledge, under an "output first" brief. On 23 December 2026 the main study figures were checked against the papers, and the sources at the end say which; the rest were not re-opened. Each model is a scaled-down toy: the numbers come from code on the page, and each chapter's last paragraph says what the model leaves out. It helps to know a little probability. How neurons fire is in [[neuroscience-basics]]; the basic idea of reinforcement learning is in [[bandit-arms#step0|the bandit lesson]]; defaults, present bias and the failed replications of "ego depletion" are covered in [[why-we-choose-badly]] and are only linked here, not re-taught. This is not medical advice. {.note}

## What is a habit? Not "wanting to", but "being triggered" {#ch1}

::: strings
toc: What a habit is
:::

In psychology a habit is what you get when you do the same thing in the same setting again and again, until the setting itself sets the action off, without first asking "what do I want?". It is a different way of controlling behaviour from acting for a goal: when the goal changes, goal-directed behaviour changes at once, and habits change much more slowly. {.law}

In everyday speech "habit" is a broad word: getting up early is a habit, being thrifty is a habit, liking history books is a habit. Psychology uses the word far more narrowly. In 2007, Wendy Wood and David Neal gave a widely cited definition in Psychological Review: a habit is a learned disposition to repeat a past response when a cue in the context appears. All three parts are needed. There is a **context** (a place, a time of day, the action just before, the people around you, the thing in your hand), a **response** (a specific action, not a goal) and the **repetition** that joins them. Once they are joined, the cue appears and the action starts; whether the goal is still there is a secondary question.

The distinction sounds academic, but it explains a common puzzle: why "seeing the point" so often changes nothing. Someone who sincerely believes that scrolling at night hurts their sleep holds a belief on the goal side. What picks up the phone is "lying down, light off, phone within reach", and that sits on the habit side. The belief changed the goal. The setting did not move.

The idea is not new. In 1890 the American psychologist William James gave habit a chapter of its own in The Principles of Psychology. Habit, he wrote, makes our movements simpler, more accurate and less tiring, and lowers the amount of conscious attention they need; he also called it "the enormous fly-wheel of society", which keeps each of us running along the grooves we have already worn. A century of research has filled in the details of that image: what sets the flywheel turning, and what brakes it.

How common are habits? In 2002 Wood and colleagues ran a diary study in which students wrote down, every hour for a day or two, what they were doing, where, and what they were thinking about. By their count between a third and a half of everyday behaviour (35% in one study, 43% in the other) was the kind "done almost every day in the same place", and while doing it people were often thinking about something else. This is self-report from a group of American students, and the exact number should not be taken too seriously; but the broader conclusion, that a large share of daily behaviour runs on autopilot, has turned up again with other people and other methods.

::: diagram dg-loop keys=dg.loop
cap: Figure 1. Two routes to the same action. Above, goal-directed control: first "what do I want", then "what will get it"; change the value of the outcome and the action changes at once. Below, habit: the cue sets the action off directly, without checking what the outcome is worth. Schematic, not to scale.
aria: Schematic: the context cue on the left, the action on the right; an upper route passes through "the outcome I want" and "will this action get it?", a lower route goes straight from cue to action, labelled "formed by repetition"
cue: Cue
resp: Action
goal: Outcome I want
plan: Will this get it?
top: Goal-directed: checks the outcome
bot: Habit: cue sets off the action
rep: formed by repetition
f: The routes agree until the outcome is unwanted
:::

Most of the time the two routes point to the same action, which is why they are hard to tell apart. Someone who drinks coffee every morning may do it because they want to be alert (a goal) or because walking into the kitchen sends their hand to the mug (a habit). To separate them you have to create a moment when the two disagree: make the outcome suddenly unwanted, and see whether the action stops.

Animal learning research has a classic way of doing this, called **outcome devaluation**. In the early 1980s, Christopher Adams and Anthony Dickinson in Cambridge trained rats to press a lever for sugar pellets. After training, they paired the pellets, separately from any lever pressing, with mild stomach upset (an injection of lithium chloride), and the rats stopped liking them. Then the rats went back into the box, and this time pressing the lever delivered nothing (testing "in extinction", so the rats could not relearn from a fresh taste), and the experimenters counted the presses. In 1982 Adams went on to compare amounts of training, and the result depended on how long the rats had been trained. Rats trained for around a hundred presses pressed much less: they "knew" the lever led to something they no longer wanted. Rats trained for around five hundred pressed nearly as much as rats whose pellets had not been devalued. The same action was goal-directed after a little practice and a habit after a lot.

::: diagram dg-devalue keys=dg.devalue
cap: Figure 2. The three steps of an outcome-devaluation experiment. The key is step three: no pellet is given at test, so the rat can only decide on the value it remembers. Schematic, not to scale.
aria: Schematic in three panels: first, pressing the lever earns a sugar pellet, many times; second, away from the lever, the pellet is paired with feeling ill and is no longer wanted; third, back in the box, pressing earns nothing and the presses are counted
s1: ① Training
s1b: lever press → sugar pellet
s2: ② Devaluation
s2b: sugar pellet + feeling ill
s3: ③ Test
s3b: lever press → nothing
q1: Little training: fewer presses
q2: Long training: presses go on
f: Goal or habit: does the action follow the outcome?
:::

A well-known human version comes from a cinema. In 2011, Neal, Wood and colleagues invited people on a university campus to watch film trailers and handed each a bucket of popcorn, either fresh or a week old and soft. People who rarely ate popcorn at the cinema ate less of the stale kind. People who **often** ate popcorn at the cinema ate about as much stale popcorn as fresh, in the cinema, even though they said afterwards that the stale popcorn tasted bad. Run the same thing in a meeting room with music videos, and the "eat it anyway" effect disappeared. When some people were asked to eat with their non-dominant hand, the habitual eating weakened too. The outcome no longer wanted, the action still there, and only in the original setting: those are the two marks of a habit.

The model below turns the rat experiment into a toy you can adjust. It has two "controllers". One is a **cached value**, nudged up a little with every reward during training and afterwards used as it is, without checking what the outcome is worth now. The other is a **looked-up value**, which asks every time: "do I still want what this action brings?" Which one is in charge depends on how reliable each is: the more training, the more stable the cached value, and the more weight it gets. This idea of handing control to whichever system is more reliable comes from a 2005 theoretical paper by Nathaniel Daw, Yael Niv and Peter Dayan.

::: lab ch1-model
model.title: After how much practice does a rat press for a pellet it no longer wants?
model.how: Drag "training presses" (log scale). The top chart shows how the weight of the habit route grows with training; the bottom chart is the test after devaluation: the grey bar is the control group, the gold bar the devalued group, and the height is the relative press rate. Watch when the gold bar catches up with the grey one.
ctl.n: Training presses
cv.aria: Top: training presses on a log scale against the weight of the habit route, a rising curve with a dot at the current position; bottom: two bars, the press rates of the control and devalued groups
cv.x: training presses
cv.w: habit weight
cv.ctrl: control
cv.dev: devalued
read.w: Weight of the habit route
read.ctrl: Control group press rate
read.dev: Devalued group press rate
read.ratio: Devalued as a share of control
say.goal: After {n} presses the habit route weighs only {w}; the action almost entirely follows "what the outcome is worth now". With the pellet unwanted, pressing falls to <em>{r}</em> of the control rate.
say.mix: After {n} presses the two routes are evenly matched (habit weight {w}). The devalued group still presses at <em>{r}</em> of the control rate: half checking the outcome, half carrying on.
say.habit: After {n} presses the habit route weighs {w}. The pellet is plainly unwanted, yet the devalued group presses at <em>{r}</em> of the control rate: action and outcome have come apart.
:::

The default is 30 training presses. The habit route weighs only {=ch1.wS}, and the devalued group presses at {=ch1.rS}% of the control rate: once the outcome is unwanted, the action stops. Drag to 500 presses and the weight rises to {=ch1.wL}, while the devalued group still presses at {=ch1.rL}% of control. With these parameters the devalued group presses at exactly half the control rate after about {=ch1.half} presses. That halfway point means nothing in itself, since the parameters were chosen to make the model look like the experiment. What matters is the shape: **the same action shifts, gradually, from "checking the outcome" to "not checking"**, with a stretch in the middle where both routes are at work.

Two names are worth keeping. One is **goal-directed behaviour**: the action is jointly decided by "the outcome I want" and "the action gets it", so when the outcome's value changes, the action changes at once. The other is **habit**: the action is set off directly by the context, and is insensitive to changes in the outcome's value. Animal learning research uses "insensitive to devaluation" as its working definition of habit, which is far stricter than everyday speech. Something you do every day is not necessarily a habit; it shows itself as one only when you go on doing it after you stop wanting what it brings.

This also explains why habits are mostly a good thing. A practised driver does not have to ask "will pressing the brake stop the car?" each time; someone brushing their teeth in the morning does not re-argue the case for dental hygiene. Handing repeated actions in a stable world to cached values frees attention, which ([[memory-attention#step0|the working memory and attention lesson]] shows how limited it is) can then go to new things. The price is that when the world or the goal changes, the cached value does not update by itself.

The model's "training presses", "weight" and "press rate" are toy units, and its parameters were chosen, not fitted to any experiment. It has one action and one reward, and no reward at all during the test. When real animals choose between several actions and several rewards, habits form more slowly, and sometimes not at all; and in people, "overtraining makes a habit" has proved hard to reproduce in the lab (Chapter 7). {.take}

## What happens in the brain when a habit forms? {#ch2}

::: strings
toc: What happens in the brain
:::

In the mammalian brain, goal-directed control and habit roughly map onto two different parts of the striatum, in the basal ganglia; what links them, and what "stamps in" repetition, is a learning signal called the reward prediction error, which the firing of dopamine neurons closely resembles. But "dopamine equals pleasure" and "habits live in one brain area" both go too far. {.law}

Deep in the brain is a group of nuclei called the **basal ganglia**, and the largest part of it is the **striatum**. It receives signals from almost the whole cerebral cortex and sends them back through a chain of loops, and it takes part in choosing "which action now". In the 2000s, Henry Yin, Barbara Knowlton, Bernard Balleine and others ran a series of lesion experiments in rats. Damage to the inner part of the striatum (the dorsomedial striatum) made rats "habitual too early": insensitive to devaluation even after little training. Damage to the outer part (the dorsolateral striatum) made rats "goal-directed for good": they stopped pressing after devaluation even after long training. A reasonable reading is that each part supports one mode of control, and that training gradually shifts control from the inner part to the outer.

Ann Graybiel's laboratory at MIT saw another side of this. They recorded striatal neurons continuously while rats learned a maze. Early in learning the neurons were active along the whole run; once the rats knew the maze, activity concentrated at the **start and end** of the sequence and the middle went quiet. They called this "chunking" an action sequence: a whole string of actions treated as one unit, so that once the start is triggered the rest runs by itself. It matches everyday experience: tying a shoelace, typing a familiar password, walking home from the station, all hard to stop halfway once begun.

::: diagram dg-striatum keys=dg.striatum
cap: Figure 3. Two parts of the striatum and two modes of control (a summary of rat studies). The more training, the more control moves to the dorsolateral part; dopamine neurons send the striatum a "better or worse than expected" signal. Schematic, not to scale, and not an anatomical drawing of the human brain.
aria: Schematic: an arc stands for the striatum, a block on the left labelled "dorsomedial: goal-directed", a block on the right labelled "dorsolateral: habit", an arrow from left to right reads "more training"; below, a small circle for dopamine neurons sends an arrow up, labelled "prediction error signal"
dms: Dorsomedial
dmsb: goal-directed
dls: Dorsolateral
dlsb: habit
arrow: more training →
da: dopamine neurons
dab: prediction error
ctx: context and action signals from the cortex
f: Inner lesion: habit too early; outer: never habitual
:::

Why does repetition "stamp in" an action? In the 1990s, Wolfram Schultz, then in Fribourg and later at Cambridge, recorded dopamine neurons in the midbrains of monkeys. Before a monkey had learned anything, an unexpected drop of juice made these neurons fire hard. Once it had learned that "a light means juice is coming", the burst moved to the moment the light came on, and the juice itself produced no response. If the light came on and the juice did not follow, firing dropped below its usual level at the moment the juice should have arrived. In 1997 Schultz, Peter Dayan and Read Montague pointed out in Science that these three facts are exactly what the "prediction error" of **temporal-difference learning**, from machine learning, would do:

prediction error = what you just got + your new expectation of what is to come − your old expectation.

Better than expected, the error is positive; as expected, zero; worse than expected, negative. The learning rule is a single sentence: use the error to correct the old expectation. The "cached value" of Chapter 1 is built up in just this way, step by step. In reinforcement learning this is called "model-free" learning: it needs no knowledge of how the world works, only a memory of "doing this here was worth about this much afterwards" ([[bandit-arms#step0|the bandit lesson]] shows the same kind of learner spreading its tries across several options).

::: lab ch2-model
model.title: The prediction error moves from the juice to the light
model.how: Each trial: the light comes on (slot 0), each slot after it is a short stretch of time, and a drop of juice arrives after slot 6. Drag "trial number" to see the prediction error in each slot of that trial (up is positive, down negative). Tick "no juice on this trial" and watch the last slot. "Learning rate" is how much of each error is used to correct the expectation.
ctl.n: Trial number
ctl.a: Learning rate
ctl.omit: No juice on this trial
cv.aria: Bar chart: the time slots of one trial, from light to juice, on the horizontal axis; one bar per slot shows the prediction error, positive upwards and negative downwards; the light and the juice are marked
cv.x: time within a trial
cv.cue: light
cv.rew: juice
read.cue: Error when the light comes on
read.rew: Error when the juice comes
read.cross: Trial where the light beats the juice
say.early: Trial {n}: nothing learned yet. The juice is a surprise, so the error, <em>{r}</em>, sits at the moment of the juice; the light gets almost nothing ({c}).
say.mid: Trial {n}: the expectation is moving forward one slot at a time, and the error sits in the middle slots (light {c}, juice {r}).
say.late: Trial {n}: learned. When the light comes on the error jumps to <em>{c}</em>; the juice is now expected, and its error is only {r}.
say.omit: Trial {n}, no juice: the error at the light is {c}, and at the moment the juice should have come it drops to <em>{r}</em>. This is the "dip below baseline" Schultz saw.
:::

At the default learning rate, on the first trial all the error is at the juice. On trial {=ch2.cross} the error at the light first exceeds the error at the juice; by trial 60 the error at the light is close to 1 and at the juice close to 0. Tick "no juice" on trial 60 and the error in the last slot is {=ch2.omit}. The model does only one thing: correct its expectation by the error, every time. "The error moves from the outcome to the cue" is something the rule grows on its own, and it is why a cue becomes "attractive": it now carries a predicted value of its own.

What does this mean for habits? Once a cue (a buzz from the phone, walking through your front door after work) reliably predicts a reward, it sets off a little burst of "expectation" by itself, pulling attention and action towards it. But there are still several steps from here to a "habit". The prediction error teaches "what it is worth"; the model in Chapter 1 shows that the action becomes insensitive to the outcome only when this cached value replaces a live check on the outcome. Neuroscientists generally believe that the dorsolateral striatum relies on dopamine signals to consolidate "context–action" links, but the details, especially in people, are still much disputed.

Several popular claims need unpacking. **"Dopamine is the pleasure chemical."** Experiments by Kent Berridge and colleagues at Michigan showed that rats almost entirely depleted of dopamine still make the facial "liking" reactions to sweet tastes; they just no longer work to get them. Dopamine is closer to "wanting" and "learning" than to "liking". **"Phones overload your dopamine, so you need a dopamine detox."** There is no evidence that everyday phone use "overloads" or "drains" dopamine in people, and the person who first promoted "dopamine fasting" was in fact talking about reducing the cues that trigger a behaviour, which has nothing to do with dopamine itself (Chapter 9). **"Habits are stored in one brain area."** Lesion studies show a part is necessary, not that habits are "kept" there; brain-imaging studies in people are mostly correlational and small ([[how-we-know-what-causes-what#ch6|Chapter 6 of How Do We Know What Causes What?]] explains why small samples tend to exaggerate).

The model is the textbook "tapped delay line" version of temporal-difference learning: each slot of time after the light is a separate state, and timing is exact. That makes the error creep forward through the middle slots, one at a time, while real dopamine recordings generally do not show such a creeping bump; this is a known flaw of this version, which more elaborate versions (with fuzzy time representations) remove. The model has no distinction between "wanting" and "liking", and no choice of action: it learns only "what this moment is worth". For where the striatum sits in the brain, see [[how-the-brain-divides-its-work#ch1|Parts of the Brain and What They Do, chapter 1]]. {.take}

## How long does it take to form a habit? {#ch3}

::: strings
toc: How many days
:::

A new action does not become automatic on a particular day. It approaches a ceiling along a curve, quickly at first and then slowly, and how long it takes to get close varies hugely between people and between actions, from two or three weeks to most of a year. There is no research behind "21 days to form a habit". {.law}

"21 days" is everywhere, and its origin is clear. In 1960 the American plastic surgeon Maxwell Maltz published a self-help book, Psycho-Cybernetics. In it he wrote that he had seen patients take "a minimum of about 21 days" to get used to a new face after surgery or to the loss of a limb, and, generalising, that it seemed to take at least about 21 days for an old mental image to dissolve and a new one to form. This was a doctor's observation of patients adjusting, not a study of habits and not an average, and it said "a minimum". Over decades of retelling, "a minimum of about 21 days" became "21 days to form a habit".

The best-known attempt to measure it is the study by Phillippa Lally and colleagues at University College London, published in the European Journal of Social Psychology in 2010. Ninety-odd volunteers each chose a new behaviour to build, tied to something that happened every day, such as "drink a bottle of water with lunch", "eat a piece of fruit with lunch" or "run for 15 minutes before dinner". Every day they reported online whether they had done it and how "automatic" it felt, using a standard self-report scale with statements such as "I do it without thinking" and "I do it without having to consciously remember". The study ran for 12 weeks.

Lally's team did not set a score for "formed". Instead they fitted each person's scores with a curve that rises fast at first, then more slowly, levelling towards a plateau, and took "reaching 95% of the plateau" as the moment the habit formed. Of the 82 people with enough data, the curve could be fitted for 62 and fitted well for 39. Among those 39, the median was 66 days, the shortest 18 days and the longest an estimated 254 days; values beyond 84 days were extrapolated from the curve, since the study did not run that long. Two details are often missed. Missing the odd day made almost no difference to the curve. And exercise took longer than drinking (a median of 91 days against 59), though with so few people that difference was not statistically significant.

::: diagram dg-myth keys=dg.myth
cap: Figure 4. "21 days" and the measured days on one time axis with a log scale. Maltz in 1960 wrote that patients took "a minimum of about 21 days" to get used to a new face; Lally and colleagues in 2010 measured the time from the start to "95% of the plateau": a median of 66 days, a range of 18 to 254 (values over 84 days extrapolated). Drawn to scale.
aria: A time axis on a log scale from 10 to 300 days; a red dashed line at 21 days labelled "popular claim"; a cyan bar from 18 to 254 days with a gold dot at 66 labelled "median"
ax: days (log scale)
myth: popular claim: 21 days
range: measured range: 18–254 days
med: median 66 days
f: The median is no one's number; the range is the point
:::

The model below draws this as a crowd. Everyone's automaticity grows along the kind of curve Lally used, only at different speeds: the number of days to "95%" is log-normally distributed across people, with a median of 66 days. How wide the distribution is the paper does not state directly, so this page makes an assumption: that 18 and 254 days sit at the 2.5th and 97.5th percentiles, that is, "about 95 people in 100 fall within this range". The spread that follows (the standard deviation on a log scale) is {=ch3.sigma}.

::: lab ch3-model
model.title: Forty people, forty habit curves
model.how: Each grey line is one person's automaticity (0 to 1) and the gold line is the median person; the small dots mark the day each person reaches 95%. Drag the median and "how much people differ", switch the 21-day line on or off, and see how many people have "formed the habit" by day 21.
ctl.med: Median (days)
ctl.sig: How much people differ
ctl.myth: Show 21 days
cv.aria: Line chart: days from 0 to 300 on the horizontal axis, automaticity from 0 to 1 on the vertical; forty grey curves and one gold curve rising towards 1; a red dashed line at day 21
cv.x: days
cv.y: automaticity
cv.myth: 21 days
cv.med: median person
read.by21: Formed by day 21
read.s21: Median person on day 21
read.d90: Nine in ten formed by
read.by100: Formed by day 100
say: With a median of {m} days and a spread of {s}, only <em>{a}</em> of people have reached 95% by day 21; the median person's automaticity then is {b}. Nine people in ten get there only by day {d}.
:::

With the default settings only {=ch3.by21}% of people have reached 95% by day 21, four or five in a hundred; the median person's automaticity on day 21 is {=ch3.s21}%, well over halfway but far from "without thinking". Only by day {=ch3.d90} have nine people in ten reached 95%, and by day 100 the share is only {=ch3.by100}%. Shrink "how much people differ" and the curves squeeze into a bundle, so that "how many days" starts to look like one meaningful number; put it back to the default and you can see why any fixed number of days will make many people feel they have "failed". Feeling nothing on day 21 is not a sign of doing it wrong; most people simply are not there yet.

There is one more thing in the chart that is easy to miss: the curve is steepest at the start. The first and second weeks bring the biggest gains, and each later day adds less. So "a month in and it's still not automatic" and "huge progress in the first two weeks" can both be true. A curve that rises fast, then slowly, towards a ceiling is called an **asymptotic curve**; learning, forgetting (the forgetting curve in [[why-we-forget]] is its mirror image) and many kinds of skill practice look like this.

Another common question: if I miss a day, do I start again? In Lally's data, missing the odd day made almost no difference to the curve. The model says the same: a missed day pushes the curve back by roughly a day, and what has been built is not wiped out. As for why "keeping the streak" matters so much to people, that is a different piece of psychology, which Chapter 7 takes up.

The model has one parameter for each person's speed and assumes everyone reaches the same ceiling; in the real data some people's scores never formed a smooth curve, and some had a low ceiling. "95% of the plateau" was the researchers' choice; at 90% or 99% the number of days would be very different. The size of the spread between people is this page's assumption, based on the shortest and longest values, not an estimate from the paper. Self-rated "automaticity" is just one measure, and people are not always good judges of how automatic they are. {.take}

## Why unpredictable rewards stick hardest {#ch4}

::: strings
toc: Unpredictable rewards
:::

The more regularly a reward comes, the sooner you notice when it stops, and the sooner the behaviour stops; the less regular the reward, the less "not this time" looks like "never again", and the longer the behaviour persists. Slot machines, loot boxes and feeds all make use of this. {.law}

In the mid-twentieth century, B. F. Skinner and his colleague Charles Ferster at Harvard compared different **schedules of reinforcement** in pigeons and rats: rules for how many responses, or how much time, must pass before a reward. In 1957 they wrote up years of data in a book of more than seven hundred pages. Four schedules are the most often mentioned: **fixed ratio** (a reward for every n responses, like piece-work pay), **variable ratio** (on average one reward per n responses, but which one is unknown, like a slot machine), **fixed interval** (the first response after a set time is rewarded, like a monthly salary) and **variable interval** (the first response after an unpredictable time is rewarded, like checking for new email).

::: diagram dg-schedules keys=dg.schedules
cap: Figure 5. The four basic schedules of reinforcement. Across: by count or by time; down: fixed or variable. The everyday examples in brackets are the usual analogies, only there as memory aids. Schematic.
aria: A two-by-two table. By count, fixed: fixed ratio, piece-work; by count, variable: variable ratio, slot machine; by time, fixed: fixed interval, monthly pay; by time, variable: variable interval, checking messages
h1: by count
h2: by time
v1: fixed
v2: variable
a: Fixed ratio
ab: (piece-work)
b: Variable ratio
bb: (slot machine)
c: Fixed interval
cb: (monthly pay)
d: Variable interval
db: (new messages)
f: Variable ratio: fastest, steadiest, slowest to stop
:::

Animals behave very differently under different schedules. On a fixed ratio, pigeons often pause after a reward and then peck straight through the next run; on a fixed interval they barely move just after a reward and speed up as the time comes round; on a variable ratio they peck at a high, steady rate with no obvious pauses, because the next reward could come at any moment.

What matters more is what happens after the rewards stop. As early as 1939, Lloyd Humphreys found in people that a response reinforced only part of the time dies out more slowly than one reinforced every time. This is the **partial reinforcement extinction effect**, since repeated in many species and tasks, and one of the most robust findings in the psychology of learning ([[discipline-that-works#ch4|the essay on discipline, chapter 4]], shows how it looks in a child's crying). An intuitive explanation: if a reward used to come every time, a few misses in a row are a clear signal that "the rule has changed"; if misses were common all along, a few in a row are nothing strange, and it takes many to tell the difference.

The model below is an exact version of that intuition. After the rewards stop, the learner keeps pressing while asking: "under the rule I was trained on, how likely is a run of misses this long?" When that probability falls below a threshold, it decides the rule has changed and stops. On a variable ratio (each press pays with probability 1/n), the chance of k misses in a row is (1 − 1/n) to the power k, so long runs of misses are not rare. On a fixed ratio, every reward comes after exactly n − 1 misses, and the learner remembers this number with a little error (an error that grows in proportion to the number, a common pattern in animal timing and counting); a run only slightly longer is already suspicious.

::: lab ch4-model
model.title: After the rewards stop, how many more presses?
model.how: Drag "one reward per n presses" and "how unlikely before giving up" (the threshold). The two curves show how likely, under the training rule, a run of at least this many misses is: cyan for fixed ratio, gold for variable ratio. The point where a curve drops below the threshold is where the learner gives up.
ctl.n: One reward per n presses
ctl.a: How unlikely before giving up
cv.aria: Line chart: misses in a row after rewards stop on the horizontal axis, and on the vertical (log scale) how likely such a run is under the training rule; the cyan curve drops steeply near n, the gold curve falls slowly; a horizontal dashed line is the give-up threshold
cv.x: misses in a row after rewards stop
cv.y: chance of such a run in training
cv.fr: fixed ratio
cv.vr: variable ratio
cv.th: give-up threshold
read.fr: Fixed ratio: gives up after
read.vr: Variable ratio: gives up after
read.ratio: Variable ratio lasts
say.crf: n = 1 means a reward every time: a single miss is enough to show the rule has changed, the two schedules do not differ, and the learner stops after <em>{f}</em> press.
say.gap: With n = {n} and a threshold of {a}, the fixed-ratio learner gives up after <em>{f}</em> presses and the variable-ratio learner only after <em>{v}</em>, {x} as many.
:::

The default is one reward per ten presses and a 5% threshold. The fixed-ratio learner gives up at press {=ch4.fr}: it is used to a reward every ten presses without fail, so a run of twelve or thirteen misses is already odd enough. The variable-ratio learner gives up only at press {=ch4.vr}, {=ch4.ratio} times as many. Drag n to 1 (a reward every time) and there is no difference, both stop after a single miss; drag n to 2 and they separate ({=ch4.fr2} presses against {=ch4.vr2}). Lower the threshold (more "stubborn") and the variable-ratio learner's persistence grows much faster than the fixed-ratio learner's. Note that there is nothing about "pleasure" or "addiction" in the model; persistence comes only from the fact that after irregular rewards, "no" is hard to tell apart from "not yet".

This principle is used to the full in man-made environments. A slot machine is essentially a variable ratio: each pull has a fixed, low chance of paying, which pull pays is entirely random, and casinos add "near miss" displays. Researchers have found that a near miss feels to players more like "almost won" than "lost", and makes them keener to go on, although on a random machine a near miss and a wide miss are no different at all. In 2013 the fifth edition of the American Psychiatric Association's diagnostic manual placed gambling disorder among the "substance-related and addictive disorders". Gacha draws and loot boxes in mobile games are the same kind of design, and a number of countries and regions now require the odds to be published.

Phones and feeds are often called "slot machines in your pocket": pull to refresh, check for new messages, see whether anyone liked your post, and each time the result is uncertain. The analogy has been openly discussed inside the tech industry, and there are design books that present "variable rewards" as a way to make users come back. As a scientific conclusion, though, it belongs under **claimed by one side**: feed rewards really are irregular, but people use phones for many more reasons than that; "smartphone addiction" is still not a formal diagnosis; and most associations in research between "phone use" and mental health are small and mostly correlational. The World Health Organization's ICD-11 does include "gaming disorder" (adopted in 2019, in effect from 2022), but it requires a long-lasting loss of control that seriously damages a person's life, not simply "playing a lot".

One more point: the stickiness of irregular rewards does not mean people or animals are stupid. In a real world where rewards come and go, giving up after one or two misses often means missing good things; [[bandit-arms#step0|the bandit lesson]] is about exactly this, when to keep trying an uncertain option and when to switch. Persistence is reasonable in itself; the trouble starts when someone deliberately designs an environment where "one more try" is always worth it.

The model covers ratio schedules only, using a "random ratio" where each press pays with probability 1/n; real experiments often use a pre-set list of counts for a variable ratio. The fixed-ratio memory error of 25% was chosen. The model explains "how long", not "how fast". In real experiments the difference between fixed and variable ratios in extinction is less clean than "partial against continuous reinforcement", and depends on the length of training, the size of the reward and more. {.take}

## Change the setting and the habit loosens {#ch5}

::: strings
toc: Change the setting
:::

Habits are tied to settings. Change the setting, take away the cues, and the habit loses its switch; behaviour goes back, for a while, to "doing what you intend". But whatever you repeat in the new setting will grow into a new habit. Moving house, changing jobs, starting a new school year are the best windows for changing a habit, and the windows close. {.law}

In 2005, Wendy Wood, Leona Tam and Melissa Guerrero Witt followed a group of American students transferring to a new university, asking them before and after the move about exercising, reading the newspaper and watching TV, and whether they intended to carry on. For those whose relevant settings at the new university were much like the old ones (exercising in a similar place, at a similar time), old behaviour largely carried on, whatever they intended. For those whose settings had changed, behaviour followed their intentions: those who meant to continue did, and those who did not stopped. The same person's "intention" could not control the behaviour in the old setting, and could in the new one.

The pattern later got a name, the **habit discontinuity hypothesis**: big changes in life interrupt the cues of old habits, and for a while people are unusually open to new information and new plans. Bas Verplanken and Deborah Roy at the University of Bath tested it in the field in 2016. They recruited 800 people, some of whom had moved house in the previous six months, and gave some of them help and information on saving energy and water and driving less. That help changed behaviour more among people who had moved within about three months than among the others. It is one field study, but it points the same way as the transfer study.

::: diagram dg-transfer keys=dg.transfer
cap: Figure 6. The logic of the transfer study. In the old setting the cues are still there and behaviour follows habit; in the new setting the cues are gone and behaviour follows intention. Schematic, not to scale.
aria: Schematic: on the left, "similar setting", a thick arrow from "habit" to "behaviour" and a thin one from "intention"; on the right, "changed setting", a thick arrow from "intention" to "behaviour" and a broken arrow from "habit"
l: Similar setting
r: Changed setting
h: habit
i: intention
b: behaviour
lx: carries on
rx: follows intention
f: Cues present, habit rules; cues gone, intention rules
:::

Animal experiments show the setting's grip on habits even more clearly. Mark Bouton at the University of Vermont has spent decades on a phenomenon called **renewal**: a rat learns a response in box A, stops responding after extinction in box B, and when put back in box A, the response returns. Extinction did not erase the original learning; it added a new rule, "this doesn't work here", tied to setting B. The human counterpart is common: snacking or staying up late, given up while away from home, back within days of going home for the holidays.

The popcorn experiment of Chapter 1 can be seen from this angle too. Habitual cinema popcorn eaters "ate it even stale" only in the cinema; in a meeting room they stopped. Cues present, habit rules; cues gone, taste rules.

The model below puts these together. Whether someone does a thing on a given day is decided by two routes. The habit route has strength h, multiplied by "how much today's setting resembles the original" (m, which is 1 in the original place). The goal route is g: "the chance of doing it today on intention alone". If either route succeeds, the thing gets done. Just after a move m is low; after that, each time you do the thing in the new place, the new place becomes a little more "like" a cue, at the speed of the median person in Chapter 3. So if you do it every day, the new place's cue grows back along the Chapter 3 curve; if you seldom do it, it grows slowly.

::: lab ch5-model
model.title: After a move, how much of an old habit is left?
model.how: Drag the habit strength h, the chance of doing it on intention alone g, how much the new place resembles the old at first, and the days since the move. The curve is the daily chance of doing the thing after the move; the dashed line is the level had you stayed put. The readout "share intention controls" is how much behaviour moves when g changes a little today.
ctl.h: Habit strength h
ctl.g: Chance on intention alone g
ctl.m0: New place's likeness at first
ctl.d: Days since the move
cv.aria: Line chart: days after the move, 0 to 180, on the horizontal axis and the daily chance of doing the thing on the vertical; a solid line rises from a low start, a horizontal dashed line shows the level had you stayed, and the current day is marked with a vertical line and a dot
cv.x: days after the move
cv.y: daily chance of doing it
cv.old: stayed put
cv.new: after the move
read.old: Stayed put: daily chance
read.now: On this day after the move
read.m: Cue strength of the new place
read.share: Share intention controls
say: Had you stayed, you would do it on {o} of days, with intention controlling only {so}; on day {d} after the move the chance is <em>{n}</em>, and intention controls <em>{sn}</em>.
:::

The default is a habit you want to drop: strength h = 0.8, and on intention alone g = 0.1 (you don't want to, but sometimes do anyway). Had you stayed put, you would do it on {=ch5.old}% of days, and intention would control only {=ch5.sOld}% of that: the habit route decides almost everything. On the first day after the move, when the new place is only one-fifth like the old, the chance falls to {=ch5.new}% and the share intention controls rises to {=ch5.sNew}%. This is the window. But the person in the model still does the thing now and then in the new place, and each time the new place becomes a little more like a cue: by day 30 the chance is back to {=ch5.d30}%, and by day 90 to {=ch5.d90}%, close to the {=ch5.old}% before the move. The new place's cue strength got back to halfway after {=ch5.half1} days; for someone who very much wanted to do the thing (g = 0.9), it took only {=ch5.half9} days. The window is real, but it does not change the habit by itself: what you do while it is open decides which habit grows in the new place.

One practical meaning for changing habits, then: the first few weeks after a big change are a good time to rearrange things. In a new home, put the running shoes by the door and the snacks in an awkward cupboard; in a new job, choose your lunch and your route home from the first day. What takes great effort to fight in the old setting may, in a new one, just be "how things were set up from the start".

The model squeezes "setting" into a single number m and treats habit and intention as two routes that do not affect each other; real settings have many parts (place, time, people, mood), and changing some of them may loosen a habit only partly. In the model the new place gains cue strength only by "doing it there", the old link does not fade, and the habit strength h stays the same before and after the move. The parameters were chosen, and the curve's speed is borrowed from the median in Chapter 3. {.take}

## How do you break a habit? Friction, substitution and if-then plans {#ch6}

::: strings
toc: Friction, substitution, if-then
:::

To change a habit, rather than fight the urge once it has fired, act before it fires: make the old action a little more trouble and the new one a little less, give the same cue a new response, and write down "when, where, what" in advance. Each of these has evidence behind it, and none works miracles. {.law}

**Friction** is the plainest. Chapter 3 of [[why-we-choose-badly]] covers defaults: when changing something takes even a little effort, many people stay where they are ([[why-we-choose-badly#ch3|not choosing is a choice]]). Friction is the same thing from the other side: rather than change the default, add a small cost to an action. In 2011, Paul Rozin and colleagues at the University of Pennsylvania ran a small experiment at a cafeteria salad bar: move a food about 25 centimetres further back, or swap the serving spoon for tongs, and people took about 8% to 16% less of it. The cost was laughably small, a few seconds.

Why does such a small cost work? One explanation is that a habit is an action set off directly by a cue, with no "is it worth it" calculation; a little trouble interrupts the automatic run and gives the goal route a chance to step in. Another, plainer one is a property of choice itself: if someone is close to indifferent between two things, a small cost is enough to tip the balance.

Below, one of the most widely used choice models in psychology and economics, the **logit choice model**, shows how this works. The probability of choosing the old action is set by how much more "pull" it has than the alternative; the bigger the gap, the closer to "almost certainly"; and trouble is subtracted from pull.

::: lab ch6-model
model.title: How far can a little trouble push a choice?
model.how: Drag "pull of the habit" (how much more the old action attracts than the alternative), "trouble added to the old action" and "trouble taken off the new one". The S-shaped curve is the probability of choosing the old action; the grey dot is with nothing changed, the gold dot after the change. See how much the same amount of trouble moves the choice at different points on the curve.
ctl.h: Pull of the habit
ctl.fa: Trouble added to the old action
ctl.fb: Trouble taken off the new one
cv.aria: S-shaped curve: the net pull of the old action over the new on the horizontal axis, the probability of choosing the old action on the vertical; a grey dot shows the position with no added trouble, a gold dot the position after it, joined by an arrow
cv.x: net pull of the old action
cv.y: chance of choosing the old action
cv.before: unchanged
cv.after: after the change
read.before: Old action, unchanged
read.after: Old action, after the change
read.drop: Down by
read.slope: A little more trouble takes off
say: Pull {h}: unchanged, the old action is chosen {b} of the time; with this much trouble it is <em>{a}</em>, down {d}. At this point, each extra unit of trouble takes off about another {s}.
:::

The default pull of the habit is 1: unchanged, the old action is chosen {=ch6.before}% of the time; add 0.5 units of trouble and it falls to {=ch6.after}%, down {=ch6.drop} points. Turn the pull up to 3 (a very strong habit): unchanged it is {=ch6.before3}%, and the same 0.5 units of trouble bring it down only to {=ch6.after3}%, a fall of {=ch6.drop3} points; to push it back to {=ch6.back}% the trouble has to go up to 2 units. The S-curve is steepest in the middle and flattest at the ends: **the same small hassle works best on "half-automatic" habits and barely touches deeply rooted ones**. For those, either raise the cost a lot or remove the cue altogether (Chapter 5). In this model "taking trouble off the new action" is equivalent to "adding trouble to the old one", and you can swap the two sliders to check; in real life the two can often be done together.

The second approach is **substitution**: the cue stays, but it gets a new response. A clinical method with fairly good evidence, "habit reversal training", was first proposed by Nathan Azrin and Gregory Nunn in 1973 for tics, hair-pulling, nail-biting and the like: first learn to notice the moment the urge appears, then practise a "competing response" that cannot be done at the same time as the old action (making a fist, for example). A comprehensive behavioural intervention for tic disorders built on it is supported by randomised controlled trials. This is clinical treatment, delivered by professionals; it is mentioned here only to show that the idea of "substitution" holds up under strict testing.

The third is **implementation intentions**, also called if-then plans, proposed by Peter Gollwitzer at New York University in the 1990s. Not "I will exercise more" but "if it's Monday, Wednesday or Friday and I come out of the station after work, then I go straight to the gym downstairs". The plan spells out the cue and the action, building the start of a habit by hand. In 2006 Gollwitzer and Paschal Sheeran pooled about 94 independent tests and found an average effect of about 0.65 standard deviations, medium to large. Later large field studies give much smaller numbers. For example, when a US company sent employees a flu-vaccination notice with a card asking them to write down the day and time they would go, vaccination was about four percentage points higher than with a notice giving only the time and place. The effect is real, but not large.

::: diagram dg-ifthen keys=dg.ifthen
cap: Figure 7. Where each method acts. Friction is added to the action, substitution swaps the response that follows a cue, and an if-then plan builds a cue for a new action. Schematic.
aria: Schematic: a row "cue → response → outcome"; friction drawn as a small fence before the response; substitution as a branch leading the cue to a different response; an if-then plan as a dashed box joining a new cue to a new response
cue: Cue
resp: Old response
new: New response
out: Outcome
fr: Friction: make the old response harder
sub: Substitution: same cue, new response
ii: If-then: write cue and response first
f: All act before or as the urge appears
:::

One more approach sounds the least technical but has experimental support: keep watch on it. In 2010, Jeffrey Quinn, Wood and colleagues had people record how they dealt with habits they wanted to change in daily life, and found that for strong habits, "reminding yourself not to do it" (which the researchers called vigilant monitoring) worked better than avoiding the cue. Distracting yourself fell in between, and could not be told apart from either. This is not brute willpower; it calls the goal route back at the moment the cue appears.

What these methods share is that none asks you to win a contest of will at the moment the urge is strongest. They spend the effort before the urge arrives, on the setting and on the plan.

The model's "pull" and "trouble" have no units: whether one unit of trouble is a few seconds or a few yuan depends on the person and the thing. It also treats everyone alike, while in reality the same hassle means something quite different to someone acting out of mere convenience and to someone who badly wants the thing. The average effect of implementation intentions comes from an older meta-analysis, when studies were generally small; recent large studies find smaller effects. For where the drive comes from before a habit exists, and why starting is hard, see [[what-keeps-us-going#ch3|Intrinsic vs Extrinsic Motivation, chapter 3]]. For whether turning off notifications helps, see [[what-switching-tasks-costs#ch9|Is Multitasking a Myth?, chapter 9]]. {.take}

## Which claims hold up {#ch7}

::: strings
toc: Which claims hold up
:::

The most widely repeated sayings about habits have the weakest evidence: "21 days" has no basis, "willpower is a muscle that runs out" all but vanished in large replications, and "never break the streak" gets the point backwards. What holds up is plainer: repetition, setting, time, and large differences between people. {.law}

Start with **willpower**. "Self-control is like a muscle that tires with use" was once one of psychology's most famous claims; in preregistered multi-lab replications its effect was close to zero, as [[why-we-choose-badly#ch7|Chapter 7 of Why We Choose Badly, Predictably]] explains. "A glass of sugar water restores willpower", from the same line of work, did not hold up either. For changing habits, another set of findings is more interesting: in some experience-sampling studies of daily life, people who rated their own self-control as high reported fewer temptations in the first place, not more resisting; and a good part of their good outcomes could be explained by "having more good habits". These are correlational studies and cannot show cause, but they suggest that people with strong self-control may mostly be people who are better at arranging their surroundings and at turning good things into habits early.

Then **motivation**. "If you really want to change, you can" is half true. In 2006 Thomas Webb and Paschal Sheeran pooled a set of experiments that first changed people's intentions by some means and then measured how much their behaviour changed. Intentions changed by about 0.66 standard deviations on average, behaviour by only about 0.36: roughly half as much. And for behaviours with strong habits, intentions predicted behaviour even less well. This is the same thing the Chapter 5 model says: in the old setting, intention controls only a small share.

::: diagram dg-gap keys=dg.gap
cap: Figure 8. The gap between intention and behaviour. Webb and Sheeran's 2006 meta-analysis: experiments moved intentions by about 0.66 standard deviations on average, and behaviour followed by only about 0.36. Figures as in the abstract of the paper; bars drawn to scale.
aria: Two horizontal bars: change in intention, 0.66 standard deviations; change in behaviour, 0.36 standard deviations
a: Change in intention
b: Change in behaviour
va: ≈ 0.66
vb: ≈ 0.36
f: Intention moves one step, behaviour about half
:::

Then **streaks**. Many apps encourage people with "day 37 in a row", and the count resets after a missed day. In Lally's data, missing the odd day made almost no difference to the habit curve (Chapter 3). What does make a difference is how people react to "breaking" it: research on dieting long ago described the "I've blown it anyway, might as well go all out" reaction, which researchers jokingly called the "what-the-hell effect". The trouble with a streak count is not that it breaks; it is that it turns "missed a day" into "failed", which makes people give up the next day.

The ledger below sorts the claims this essay has touched on by their evidence. The sorting is this essay's summary:

::: diagram dg-ledger keys=dg.ledger place=wide
cap: Figure 9. Claims about habits, sorted by their evidence (as of 2026; this essay's summary, with the evidence in the text).
aria: Three lists. Held up: context cues trigger habits, insensitivity to devaluation after overtraining (rats), dopamine prediction-error signals, slower extinction after partial reinforcement, large individual differences in formation time. Smaller or conditional: lab-trained habits in people, the size of implementation-intention effects, friction and nudges at scale, intentions driving behaviour. No basis or not replicated: 21 days, willpower as a muscle that runs out, sugar restores willpower, dopamine fasting, never break the streak
h1: Held up
h2: Smaller, or conditional
h3: No basis, or not replicated
a1: Context cues trigger habits
a2: Overtrained rats ignore devaluation
a3: Dopamine signals prediction error
a4: Partial reward slows extinction
a5: Formation time varies widely
b1: Lab-made habits in people
b2: Size of if-then plan effects
b3: Friction and nudges at scale
b4: Intentions driving behaviour
c1: 21 days to form a habit
c2: Willpower as a muscle that runs out
c3: Sugar restores willpower
c4: Dopamine fasting
c5: Never break the streak
f: The catchier the claim, the more to ask its source
:::

**Held up.** That context cues trigger habits is the consistent result of different methods: diary studies, the transfer study, the popcorn experiment. That rats become insensitive to devaluation after long training, and the division of labour between the inner and outer striatum, have been repeated in animal experiments by several laboratories. That dopamine neurons fire like a prediction error has been recorded again and again in monkeys and rodents, and in the 2010s there were experiments that manipulated these neurons directly with optogenetics and changed learning. That partial reinforcement slows extinction is a long-established finding in the psychology of learning. That formation time varies widely between people has been seen since in studies using other data (Chapter 9).

**Smaller or conditional.** "Overtraining makes a habit" in people: a 2009 brain-imaging study reported that after three days of practice at pressing keys for snacks, people were no longer sensitive to devaluation by "eating their fill"; but in 2018 Sanne de Wit and colleagues tried, in five experiments, to reproduce such results and found no reliable evidence. Researchers now argue over whether a few days of practice in a lab can create habits like those in animals at all, or whether people can always call the goal route back quickly. Implementation intentions work, but the effects in large field studies are smaller than in the early meta-analysis. Friction and nudges shrink when scaled up; see [[why-we-choose-badly#ch8|Chapter 8 of Why We Choose Badly, Predictably]].

**No basis, or not replicated.** "21 days" comes from an observation of cosmetic surgery patients (Chapter 3). "Willpower is a muscle" and "sugar restores willpower" did not hold up in replications. "Dopamine fasting" is in Chapter 9. "Never break the streak" has no evidence behind it; the odd missed day matters little.

This chapter's sorting is a summary, not a measurement. "Held up" refers to the direction and the broad conditions, not to every number; "not replicated" means the effect was close to zero in large, preregistered tests, not that it is absolutely absent in everyone. For children, and why putting the treat out of sight helps them wait, see [[can-children-wait#ch1|The Marshmallow Test and Self-Control, chapter 1]]. {.take}

## Exercise, eating, sleep and children's routines {#ch8}

::: strings
toc: Exercise, eating, sleep, children
:::

In health behaviour, what can become a habit is often the "starting", not the whole thing; short actions fixed to an everyday cue become automatic fastest. Children's routines are the earliest and largest habit training most people get, and their effect comes mainly from regularity itself. {.law}

**Exercise.** Working out is a complex behaviour: get changed, go out, keep going for forty minutes. Benjamin Gardner and colleagues in the UK distinguish two kinds of habit: an "instigation habit" (automatically starting when a certain moment comes) and an "execution habit" (the doing itself becoming automatic). Several studies have found that what predicts how often someone exercises is mainly the instigation habit; the exercise itself can stay effortful and deliberate. This fits Chapter 3: in Lally's study, exercise tended to take longer to become automatic than drinking water, although the difference could have been chance. One likely reason would be that the first is short from start to finish, while in the second only the start can really become automatic. A Canadian study that followed new gym members found that forming a gym habit took going several times a week for the first few weeks; in its data, at least four visits a week for six weeks was the minimum.

**Eating.** Much eating is set off by the setting: the cinema and popcorn (Chapter 1), the television and snacks, the sweet jar on the office desk. What they share is that how much is eaten has little to do with hunger and a great deal to do with whether the cues are there. This is why the friction of Chapter 6 has been studied most with food: putting snacks a little further away, or using smaller dishes, has small effects, but consistently in one direction, and needs no fresh resolve each time. This section is about the mechanism of behaviour, not dietary advice; what to eat depends on the person, and health questions are for a doctor or dietitian.

**Sleep.** A fixed bedtime routine (wash, change, lights off) is itself a chain of context cues, tying the state "time to sleep" to a sequence of actions. Among adults, scrolling in bed is a hard habit to break for the reason Chapter 5 gives: bed, lights off, phone within reach is an extremely stable setting. Charging the phone out of arm's reach adds friction to the old action (Chapter 6). If you have slept badly for a long time, see [[what-sleep-does#ch11|Stages of Sleep, chapter 11]], for what guidelines suggest first and when to see a doctor.

**Children.** For small children, nearly every daily behaviour is practised over and over in settings that adults arrange: when meals happen, washing hands before eating, brushing teeth and a story before bed. Jodi Mindell and colleagues in the US ran a randomised controlled trial in which families with infants and toddlers carried out a simple three-step bedtime routine every night; within two to three weeks the children fell asleep faster and woke less at night, and the mothers' mood improved too. In later surveys across more than a dozen countries and regions they also found that the more consistent the bedtime routine, the better the reported sleep, although that part is correlational. Part of why routines work may be the very mechanism of this essay: a fixed sequence becomes a cue, the cue carries the child towards "time to sleep", and the adult does not have to make the case afresh every night.

Put Chapters 3 and 5 side by side and routines have two easily overlooked features. First, they do not need to be "automatic" from the start: in the first weeks adults still have to prompt, which is just what the curve predicts, since even the median person in the Chapter 3 model is only at {=ch3.s21}% on day 21. Second, the strength of a routine lies mainly in its **stability**, not in any particular order being "most scientific": whether teeth come before the story or after makes little difference; doing roughly the same every day makes a lot. Weekends, holidays, moving house and a change of carer all interrupt the cues, and a routine loosening at such times is normal; the Chapter 5 model says that what is repeated during the window grows back.

The series on child development takes this further: [[why-children-melt-down#ch7|what an adult can do when a child melts down]], [[discipline-that-works|how rewards and punishments change a child's behaviour]], and [[discipline-that-works#ch4|why giving in now and then makes crying hardest to extinguish]] (the partial reinforcement of Chapter 4). For how much sleep a child needs and when to see a doctor, ask a paediatrician; this chapter covers only the habit side of routines.

Most of the research in this chapter comes from European and North American samples. In many Chinese families, grandparents sharing the care, two generations keeping different hours and tight study schedules change "who sets the setting, and how stable it is", and there is little direct research on this. {.take}

## Where the frontier is {#ch9}

::: strings
toc: Where the frontier is
:::

The frontier of habit research is, first, measurement: moving from self-report questionnaires to real behaviour recorded by phones, door swipes and sensors, and seeing directly from the data "which cue is doing the work"; second, a debate: how far human habits really "ignore goals"; and third, how much of the lab's findings survives when scaled up to tens of thousands of people. {.law}

Each item below gives its date and source, and is sorted into three groups: established findings, demonstrated methods or results, and the claims of one side or open disputes. The papers behind the main figures were checked on 23 December 2026 (see the sources at the end); the other items were written from existing knowledge.

### Established {#h.est .sub3}

- A habit is a link between a context and a response, formed by repetition, which can keep running after the goal changes. This framework is summarised in Wood and Dennis Rünger's 2016 review in the Annual Review of Psychology, and is the mainstream view in social and health psychology. {#e1}
- Dopamine neurons fire like a reward prediction error (Schultz, Dayan and Montague, 1997, Science). Around 2013, studies used optogenetics in rats to activate these neurons directly, creating an artificial "error" at a moment when there should have been none, and the animals learned anyway, which moved "resembles" to "plays a causal role" (Steinberg and colleagues, 2013, Nature Neuroscience). {#e2}
- The World Health Organization's ICD-11 includes "gaming disorder", adopted by the World Health Assembly in May 2019 and in effect from 1 January 2022; the American Psychiatric Association's DSM-5 of 2013 placed gambling disorder among the addictions and listed "internet gaming disorder" only as a condition for further study. {#e3}

### Demonstrated {#h.demo .sub3}

- **Finding habits in real records with machine learning.** In 2023, Anastasia Buyalskaya, Colin Camerer, Angela Duckworth, Katherine Milkman and colleagues analysed two large data sets in PNAS: the check-ins of tens of thousands of gym members, and the hand-washing records of thousands of hospital staff (logged by sensors). Their conclusion: going to the gym typically took several months to become predictable, while hand-washing in the hospital took a few weeks; and the cues that predicted whether a person would go differed from person to person (for some the day of the week, for others the time since the last visit). This matches the "wide differences" of Chapter 3, but from records of behaviour rather than self-report. {#d1}
- **Megastudies.** In 2021, Milkman and colleagues tested more than fifty ways of encouraging exercise side by side among more than sixty thousand members of a gym chain; nearly half clearly worked while they ran, and only 8% still had a measurable effect afterwards (see [[why-we-choose-badly#ch8|Chapter 8 of Why We Choose Badly, Predictably]]). For habit research this is a warning: a few weeks of rewards and reminders are often not enough for a behaviour to continue after they are taken away. {#d2}
- **The "habit part" of social media.** In an experiment published in the American Economic Review in 2022, Hunt Allcott, Matthew Gentzkow and Lena Song used paid breaks from use and time-limit tools to estimate that a sizeable part of social media use (about a third, in their model) comes from self-control problems and the build-up of habit. This is an estimate that depends on the model's assumptions, and the sample was American adult users. {#d3}

### Claimed by one side, or disputed {#h.claim .sub3}

- **"Dopamine fasting".** It caught on in US tech circles around 2019. One of its originators, the psychologist Cameron Sepah, later explained that he meant reducing the cues that set off impulsive behaviour, a popular label for a behavioural therapy technique, with nothing to do with lowering dopamine; the popular version, "staying away from a stimulus lets your dopamine recover", has no evidence in people. {#c1}
- **Whether human habits really "ignore goals".** After de Wit and colleagues' failed replications in 2018, some researchers argue that many everyday "habits" are still shaped by goals that people are rarely aware of (for example Arie Kruglanski and Ewa Szumowska's 2020 paper "Habitual behavior is goal-driven"); others think the problem is that lab training is too short and the measures are wrong. The debate is unresolved. {#c2}
- **"21 days" and "66 days".** Many apps and courses still sell a fixed number of days. "66 days", Lally's median, is now spread as a new fixed number, ignoring the range just as much. {#c3}
- **"Smartphone addiction".** It is not currently a formal diagnosis. Supporters argue it shares mechanisms with behavioural addictions; critics argue that most questionnaires used in research count "using a lot" as "addicted". {#c4}

## Wrapping up: what this means day to day {#ch10}

::: strings
toc: Wrapping up: day to day
:::

{.qs}
- **What is its cue?** To change a habit, first find where it starts: the place, the time, the action just before, what is within reach. Often it is easier to change the cue than the action (Chapters 1 and 5). {#q1}
- **Can I act before the urge?** A little hassle works best on "half-automatic" habits; for very strong ones, either raise the cost or make the cue disappear. For a new good behaviour, do the opposite: put it within easy reach (Chapter 6). {#q2}
- **Is there a ready-made window?** Moving house, a new job, a new school year, a child starting nursery: the old cues have just been cut and new ones have not grown. What you repeat in the window grows into the new habit (Chapter 5). {#q3}
- **Am I measuring myself in days?** Feeling nothing for a few weeks is normal, and a missed day does not mean starting over. What matters is whether the curve is rising, not which day you are on (Chapter 3). {#q4}

These questions have no standard answers. Whether a habit is worth changing, and into what, depends on what you care about; what research can say is only which methods take less effort on average, and that the average hides large differences between people. {#p1}

In one sentence: a habit is the trace repetition leaves in a setting; it saves attention, and for that very reason stops listening to your goals. The least effortful way to change one is not to hold out when the urge is strongest, but to change where the urge appears. {#sum .sum}

::: footer
**Sources.** Figures checked against the full text on 23 December 2026: Lally 2010; Wood, Quinn and Kashy 2002; Wood, Tam and Witt 2005; Neal 2011; Rozin 2011; Quinn 2010; Verplanken and Roy 2016; Kaushal and Rhodes 2015; de Wit 2018; Mindell 2015; Buyalskaya 2023; Milkman 2021; Allcott 2022; Steinberg 2013; the passage in Maltz 1960; and the opening pages of Gollwitzer and Sheeran 2006. Checked against the abstract only: Webb and Sheeran 2006, Milkman 2011, Mindell 2009, Tricomi 2009. The training counts of Adams 1982 were checked in a later paper that reports them. The others were not re-opened. W. Wood, D. Neal, A New Look at Habits and the Habit–Goal Interface, Psychological Review 114(4), 2007. W. Wood, J. Quinn, D. Kashy, Habits in Everyday Life, JPSP 83(6), 2002. W. Wood, D. Rünger, Psychology of Habit, Annual Review of Psychology 67, 2016. C. Adams, A. Dickinson, 1981; C. Adams, Variations in the Sensitivity of Instrumental Responding to Reinforcer Devaluation, QJEP 34B, 1982. D. Neal, W. Wood, M. Wu, D. Kurlander, The Pull of the Past, PSPB 37(11), 2011. N. Daw, Y. Niv, P. Dayan, Nature Neuroscience 8(12), 2005. H. Yin, B. Knowlton, The Role of the Basal Ganglia in Habit Formation, Nature Reviews Neuroscience 7, 2006. A. Graybiel, Habits, Rituals, and the Evaluative Brain, Annual Review of Neuroscience 31, 2008. W. Schultz, P. Dayan, P. R. Montague, A Neural Substrate of Prediction and Reward, Science 275, 1997. K. Berridge, T. Robinson, work on "wanting" and "liking". E. Steinberg et al., Nature Neuroscience 16, 2013.

M. Maltz, Psycho-Cybernetics, 1960. P. Lally, C. van Jaarsveld, H. Potts, J. Wardle, How Are Habits Formed, European Journal of Social Psychology 40(6), 2010. C. Ferster, B. F. Skinner, Schedules of Reinforcement, 1957. L. Humphreys, 1939. W. Wood, L. Tam, M. Witt, Changing Circumstances, Disrupting Habits, JPSP 88(6), 2005. B. Verplanken, D. Roy, Journal of Environmental Psychology 45, 2016. M. Bouton, work on context and extinction. P. Rozin et al., Nudge to Nobesity I, Judgment and Decision Making 6(4), 2011. N. Azrin, R. Nunn, 1973. P. Gollwitzer, P. Sheeran, Advances in Experimental Social Psychology 38, 2006. K. Milkman et al., PNAS 108(26), 2011. J. Quinn et al., PSPB 36(4), 2010. T. Webb, P. Sheeran, Psychological Bulletin 132(2), 2006. S. de Wit et al., Journal of Experimental Psychology: General 147(7), 2018. E. Tricomi, B. Balleine, J. O'Doherty, European Journal of Neuroscience 29, 2009. B. Gardner et al., work on instigation and execution habits. N. Kaushal, R. Rhodes, Journal of Behavioral Medicine 38, 2015. J. Mindell et al., Sleep 32(5), 2009; Sleep 38(5), 2015. A. Buyalskaya et al., PNAS 120(17), 2023. K. Milkman et al., Nature 600, 2021. H. Allcott, M. Gentzkow, L. Song, Digital Addiction, American Economic Review 112(7), 2022. A. Kruglanski, E. Szumowska, Perspectives on Psychological Science 15(5), 2020. World Health Organization, ICD-11; American Psychiatric Association, DSM-5.

**Models.** Chapter 1: cached value Q = 1 − (1 − α)^N, looked-up value = the outcome's current value; weighted by reliability, habit weight = σ²_MB / (σ²_MB + σ²_MF), σ²_MF = s0 / (1 + κN); no reward at test, press rate = logistic((V − θ)/τ), parameters chosen. Chapter 2: tapped-delay-line temporal-difference learning, γ = 1, reward 1 after slot 6. Chapter 3: each person's automaticity 1 − e^(−ct), days to 95% = ln 20 / c, log-normal, median 66 days (Lally et al. 2010), spread set so that 18 and 254 days sit at the 2.5th and 97.5th percentiles (this page's assumption). Chapter 4: give up once a run of k misses is less likely than the threshold; random ratio (1 − 1/n)^k, fixed ratio n − 1 remembered with a 25% proportional error. Chapter 5: chance of acting = 1 − (1 − h·m)(1 − g), the new place's cue strength growing with each act at the Chapter 3 median rate. Chapter 6: logit choice, chance of the old action = 1 / (1 + e^(−(H − added trouble + removed trouble))). Random numbers use fixed seeds. This essay was written by Claude (Anthropic's AI) and has not yet been reviewed by a person.
:::
