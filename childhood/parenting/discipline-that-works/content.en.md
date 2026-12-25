---
lang: en
title: Discipline: What Actually Works · A Hands-on Essay
desc: When a small child hits or won't listen, which works: punishment, reasoning, rewards or ignoring, and how strong is the evidence? This essay starts from regression to the mean, the matching law, the coercion cycle and extinction, builds a ruler for reading effect sizes, uses it to weigh the evidence on spanking and on authoritative parenting, asks which parts of parenting programmes do the work, and ends at the frontier: what happened after countries banned corporal punishment.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.x: {v}×
u.n: {v} tries
u.sd: {v} SD
na: —
:::

# Discipline: What Actually Works {#hero}

::: strings
kicker: Childhood & Parenting · Raising and Teaching · A long essay you can play with
:::

To get a child to stop hitting and start listening, punishment, reasoning, rewards or ignoring:<br>which one has evidence behind it, and how strong is that evidence? {.sub}

For the third time your son throws a block at his sister; you shout, and he stops. In the supermarket he lies on the floor and wails; you buy the sweets, and he stops too. You explain for ten minutes, and nothing changes. Every parent runs an experiment with no control group and draws conclusions from it every day. **The question is how much of what looks like "it worked" or "it didn't" at home is real. Researchers have spent half a century on that question, with observation, long follow-ups, twins and randomised trials, and the answer is finer-grained than any slogan.** Chapter 1 shows why punishment always seems to work and praise always seems to backfire. Chapters 2 to 4 are about how behaviour follows its consequences: the matching law, how a parent and a child train each other into a trap, and why "giving in now and then" is the hardest habit to break. Chapter 5 builds a ruler for the effect sizes that research papers report. Chapter 6 uses that ruler on the evidence about spanking, Chapter 7 on warm-but-firm "authoritative" parenting, including what it looks like in Chinese families, and Chapter 8 on which parts of tested parenting programmes do the work. Chapter 9 sorts the claims that held up from those that did not, Chapter 10 is the frontier, and Chapter 11 comes back home. {.lead}

This essay was written by an AI. Each model is a scaled-down toy: the numbers come from code on the page, some models take their parameters from published figures, others only put published rules together and run them, and the last paragraph of each chapter says what the model leaves out. Every research finding is tagged with the kind of study and the size of the effect, and graded on three levels: established, demonstrated, and claimed. It helps to know regression to the mean ([[numbers-lie#c1|Chapter 1 of "Every Number Was True, and the Conclusion Was Still Wrong"]]) and why correlation is not causation ([[how-we-know-what-causes-what#ch1|Chapter 1 of "How Do We Know What Causes What?"]]). Why small children melt down, and how an adult helps a child calm down, belong to another essay in this series, [[why-children-melt-down|"Why Small Children Melt Down, and What an Adult Can Do"]]; the details of praise and rewards are left to the series' essay on praise and rewards, and here praise appears only as one kind of reinforcement. **This is not medical advice**: if a child's aggression or defiance worries you, talk to a paediatrician or a child mental-health professional. {.note}

## Why Punishment Seems to Work and Praise Seems to Backfire {#ch1}

::: strings
toc: Punishment seems to work, praise seems to backfire
:::

Adults step in on the days a child is at their worst, and the day after a worst day is usually better, whatever the adult did. So punishment always seems to "work", and praise always seems to "backfire". {.law}

Picture a discipline diary. On Tuesday evening your child lay on the supermarket floor screaming, pushed his little brother, and at bedtime dropped his toothbrush in the toilet. You lost your temper, shouted, and cancelled the next day's cartoons. On Wednesday he was noticeably better. You write in the diary: "Firmness works." A few days later, on Saturday, he was lovely all day and tidied his toys without being asked, and you praised him again and again; on Sunday he was back to his tricks. You write: "Praise goes to his head."

Both entries are true, and both conclusions may be wrong. The effect has a name, **regression to the mean**, and another essay on this site gives it a whole chapter ([[numbers-lie#c1|Chapter 1 of "Every Number Was True, and the Conclusion Was Still Wrong"]]). The story there is the Israeli air force flight instructor: cadets who were shouted at after a bad manoeuvre flew better next time, cadets who were praised after a good one flew worse, and the instructor concluded that shouting beats praise. The principle fits in one sentence: each day's behaviour is "how this child usually is" plus "the luck of the day" (how they slept, whether they were hungry, what happened at nursery); if you act on the days with the worst luck, the next day's luck is usually not as bad, and behaviour drifts back towards normal. I will not re-teach the principle here, only move it into a family and work out how big an "effect" it can manufacture.

::: diagram dg-regress keys=dg.regress
cap: Figure 1. How difficult a child is, day by day. After the worst day (red dot) the next day is often better; after the best day (green dot) the next day is often worse. Both changes happen even if the adult does nothing. Schematic, not to scale.
aria: Schematic: a jagged line shows how difficult the child is each day, with a dashed line for a typical day; a peak is labelled "shouted at him" and the next day falls back; a trough is labelled "praised him" and the next day rises
avg: typical day
worse: harder
better: easier
yell: shouted at him
after1: better next day
praise: praised him
after2: then worse
:::

To do the arithmetic we need a ruler. Give each day a score for how hard the child was: 0 is an ordinary day for this child; 1 is roughly the worst day of a week (only about one day in six or seven is worse); 2 is a bad day you see perhaps once a month. In statistics the unit of this score is the **standard deviation**, and Chapter 5 will use it again. Assume one more thing: neighbouring days are partly linked (tired today, probably tired tomorrow), and call the strength of that link ρ, where 0 means two days have nothing to do with each other and 1 means they are identical.

In the model below, the adult's discipline **has no effect on the child at all**: tomorrow's score is only "the part linked to today" plus fresh luck. The adult simply steps in on days when the score crosses a line.

::: lab ch1-model
model.title: A diary in which discipline does nothing
model.how: The grey line is how hard the child was on each of 60 days, higher meaning harder; the red dashed line is "this bad and I step in". Red dots are the days the adult stepped in, and the following day gets a ring: gold if it really was better than the day of the telling-off, cyan if it was not. Drag the two sliders and watch how many rings are gold; press "Another stretch of days" for a different random run.
ctl.rho: How alike neighbouring days are, ρ
ctl.c: How bad before stepping in
btn.run: Another stretch of days
cv.aria: Line chart: day number across, difficulty up; a red dashed line marks the stepping-in threshold, days above it carry red dots and the next day a ring, gold where it got better
cv.x: day
cv.y: difficulty (higher is harder)
cv.c: step-in line
read.share: Days that need stepping in
read.today: Average score on those days
read.next: Average score the next day
read.better: Next day better than the bad day
say: The adult steps in on {s} of days, and those days average {t}. The discipline here does nothing, yet the next day averages only {n}; <em>{b}</em> of the bad days are followed by a better one. The diary will record this as "discipline worked".
:::

The default settings are: neighbouring days alike to ρ = 0.5, and the adult steps in whenever the child is more than 1 standard deviation worse than usual. Such days are {=ch1.share}% of all days, {=ch1.week} days a week on average, which matches many families' sense of "one big blow-up a week". On those days the average score is {=ch1.today}; the next day's expected score is half of that, {=ch1.next}. Read as a diary, discipline made the child "half better"; in the model, discipline did nothing at all. Day by day, {=ch1.better}% of the bad days are followed by a better day.

Turn ρ down (a child whose days are less linked, say 0.3) and the share of "successes" actually rises, to {=ch1.better3}%; turn ρ up to 0.8 (bad spells last several days) and it falls to {=ch1.better8}%, still more than half. Raise the step-in line so the adult acts only on the very worst days, and the fall-back gets bigger and the "effect" more impressive. These three are exactly the rules of regression to the mean: the more extreme the selection and the weaker the link between two measurements, the bigger the fall-back.

Run the same model the other way round and you get the praise story: the adult praises the child on the best days, and the next day is usually not as good. Praise did no harm at all, yet the diary records "praise made him worse".

What does this mean for a parent? Not that discipline is useless, but that **a diary cannot prove that any method works**. To know whether something helps, you have to compare it with equally bad days on which you did not do it, and ideally decide in advance, at random, when to use it ([[how-we-know-what-causes-what#ch2|why random assignment works]]). The studies in the rest of this essay are all attempts to make that comparison.

The model treats every day as random variation around one unchanging child, with no illness, no house move, nothing that truly changes, and it assumes discipline has no effect at all. It shows only one thing: even if discipline does work, the "effect" a diary shows has a large slice of fall-back mixed in. Real values of ρ and of the step-in line vary between children and families; the numbers here are examples. {.take}

## Behaviour Follows Its Consequences: the Matching Law {#ch2}

::: strings
toc: Behaviour follows its consequences
:::

A child has several ways of getting something: asking nicely, whining, screaming, hitting. They put their effort into the ones that have paid off lately, and the split follows, roughly, the split of the payoffs each way has brought in. {.law}

First, the word "consequences", because everyday language is muddled here. What happens after a behaviour can push it in only two directions: it makes the behaviour **more** likely in future, or **less**. Making it more likely is called **reinforcement**; making it less likely is called **punishment**. Each comes in two forms: adding something or taking something away. That gives four boxes:

::: diagram dg-quad keys=dg.quad
cap: Figure 2. Four kinds of consequence. "Positive" and "negative" mean adding or removing, not good or bad; "reinforcement" and "punishment" mean the behaviour becomes more or less frequent afterwards. Schematic.
aria: Two-by-two grid: the columns are adding and removing, the rows are something the child likes and something the child dislikes. Adding something liked is positive reinforcement, behaviour increases; removing something liked is negative punishment, behaviour decreases; adding something disliked is positive punishment, behaviour decreases; removing something disliked is negative reinforcement, behaviour increases
top: After the behaviour, the adult…
add: adds
take: removes
like: something the child likes
dis: something the child dislikes
pr: positive reinforcement
pr1: tidies up,
pr2: gets a story
up: happens more
np: negative punishment
np1: throws blocks,
np2: blocks put away
down: happens less
pp: positive punishment
pp1: hits,
pp2: gets smacked
nr: negative reinforcement
nr1: screams, and
nr2: escapes the coat
f: Negative reinforcement: behaviour goes UP
:::

The term people get wrong most often is **negative reinforcement**. It is not "punishment of a negative kind"; it means removing something unpleasant, so that the behaviour becomes more frequent. A child screams, the adult stops insisting on the coat, and the screaming has been negatively reinforced. Chapter 3 will show that negative reinforcement trains adults too. The **natural consequences** and **logical consequences** that parenting books talk about also fit the grid: going out without a coat means feeling cold, a natural consequence, where the world does the teaching; throwing blocks means the blocks are put away for a while, a consequence the adult arranges with a logical link to the behaviour, a form of negative punishment.

The grid describes what follows one act. What if a child has several options at once, each paying off at a different rate? In 1961 the Harvard psychologist Richard Herrnstein gave pigeons two keys, each of which occasionally delivered food on its own schedule. He summed up the result in a simple rule: the share of pecks going to each key roughly equalled the share of food that key delivered. This is the **matching law**. It has been reproduced many times in animal experiments: in 1979 William Baum pooled 103 data sets from 23 studies and found that almost every one fitted the general form of the law closely; the usual deviation was "undermatching", where behaviour is split a little more evenly than the payoffs (established, animal experiments).

Does the matching law hold at home? In 1995 James Snyder and Gerald Patterson of the Oregon Social Learning Center ran a small, detailed study: ten aggressive and ten non-aggressive boys, each observed at home with his mother for ten hours. The researchers recorded what each son did in every conflict and how the conflict ended. If the mother backed off, the son's tactic had got him out of something he did not want to do, which is negative reinforcement. The tactics that "won" more often were the ones the boys used more afterwards, as the matching law predicts, and the mothers showed the same pattern. What separated the two groups of boys was how often mother and son negatively reinforced each other's aggressive tactics (demonstrated: one observational study, 20 families, no random assignment).

The model below applies the matching law round after round. Suppose a child has just two ways of handling a conflict: whining, or asking nicely. Out of every 10 whines, the adult gives in some number of times; out of every 10 polite requests, the adult says yes some number of times. In each round the payoff a tactic brings is how often it is used times how often it works; in the next round the child re-divides by the matching law: the share of whining equals the share of last round's payoffs that whining earned.

::: lab ch2-model
model.title: The matching law, round after round
model.how: Red is the share of conflicts in which the child whines, cyan the share in which they ask nicely; each bar is one round. Use the first two sliders to set how many of every 10 whines the adult gives in to, and how many of every 10 polite requests the adult grants; the third slider is how much whining there is at the start. Watch how fast red passes half. The matching law here is the strict one; using it round by round is this page's construction.
ctl.pw: Of 10 whines, gives in to
ctl.pa: Of 10 polite asks, grants
ctl.s0: Whining at the start
cv.aria: Bar chart: round number across; the red lower part of each bar is the share of whining, the cyan upper part the share of asking nicely
cv.x: round
cv.y: share of whining
cv.w: whining
cv.a: asking nicely
read.half: Rounds until whining passes half
read.r90: Rounds until it reaches 90%
read.s10: Whining by round 10
read.ratio: Whining pays, relative to asking
of10: {v}
rounds: {v} rounds
never: never
already: already at the start
say.up: Whining earns {w} give-ins per 10 tries, asking nicely earns {a} yeses per 10. The gap looks small, but every round whining's odds are multiplied by the same factor: within {h} whining has become the main tactic, and by round 10 it is <em>{s}</em> of conflicts.
say.down: Asking nicely pays more often than whining ({a} against {w} out of 10), so whining shrinks round by round; by round 10 it is down to <em>{s}</em>.
say.flat: Both tactics pay equally often ({w} out of 10 each), so by the matching law the child keeps the split they started with: <em>{s}</em> in round 10.
:::

By default, 3 out of 10 whines win a give-in, 2 out of 10 polite requests are granted, and at the start the child whines in only 10% of conflicts. Whining pays only half again as well as asking, yet under the matching law the ratio of whining to asking is multiplied by 1.5 every round: after {=ch2.r50} rounds whining is used more than half the time, after {=ch2.r90} rounds nine times in ten, and in round 10 it is {=ch2.s10}% of conflicts. Set "gives in to" to 5 out of 10 and passing half takes only {=ch2.r50w5} rounds.

The model has two handles. One is to give in to whining less often; the other is to grant polite requests more often. Their effects are symmetrical: as long as asking pays more often than whining, the split moves towards asking. This comes back later: in Chapter 8, one of the ingredients linked with bigger effects is exactly this, making good behaviour pay off more often.

Strict matching is an idealisation: real pigeons and real children often undermatch, splitting behaviour more evenly than the payoffs, so they do not swing to one side as completely as the model does. A "round" is an abstract unit, too, and real payoffs are not only give-ins; adult attention itself, even a telling-off, can be a payoff, and the model does not separate these. Snyder and Patterson's study had only 20 families and gives no numbers that could be plugged into the model, so 3 and 2 are examples. {.take}

## The Coercion Cycle: Two People Training Each Other {#ch3}

::: strings
toc: The coercion cycle
:::

The child escalates and the adult gives in, so the child learns that escalating works; the adult gives in and the noise stops, so the adult learns that giving in works. Each is being reinforced by the other, and together they slide into a corner neither of them wants. {.law}

Gerald Patterson and his colleagues in Oregon spent years observing, in their own homes, families with aggressive boys. In 1982 Patterson set out what they saw in the book *Coercive Family Process*, and gave a name to the **coercion cycle**. Its core is the easily confused term from Chapter 2: negative reinforcement. A typical exchange goes like this:

::: diagram dg-coercion keys=dg.coercion
cap: Figure 3. One round of the coercion cycle. The child's tantrum is negatively reinforced (the unwanted task went away; had the fuss won a bag of sweets, that would be positive reinforcement); the adult's giving in is negatively reinforced too (the noise stopped). It also runs the other way: the adult yells, the child stops, the adult's yelling is negatively reinforced, and the child learns to make a bigger fuss next time. Schematic.
aria: Schematic: between two vertical lines for the child and the adult, four arrows: the adult makes a request, the child escalates, the adult gives in, the child goes quiet; two boxes below say the child learns that a fuss works and the adult learns that giving in brings peace
kid: Child
adult: Adult
s1: ① Time to tidy up
s2: ② Screams, throws things
s3: ③ OK, ten more minutes
s4: ④ Goes quiet
kl1: The child learns
kl2: a fuss means no tidying
kl3: (negative reinforcement)
al1: The adult learns
al2: giving in buys peace
al3: (negative reinforcement)
alt1: Or: the adult yells, the child stops;
alt2: adult learns anger works, child learns to escalate
f: Every round, each side trains the other a little
:::

What makes the cycle so stubborn is that every step makes sense to the person taking it. At the moment of giving in, the adult gets instant peace; at the moment the child is yelled into silence, the adult gets instant compliance. The costs come later: what the child learned shows up earlier in the next conflict, and escalates faster. In Snyder and Patterson's study, both how dense the conflict at home was and how well aggressive tactics worked at ending conflicts predicted the boys' later aggression (demonstrated: small observational study).

To see two people sliding in together, both have to be learning. The model below puts two learners of the Chapter 2 kind side by side: in a conflict the child chooses to escalate or to ask nicely, and when the child escalates the adult chooses to give in or to hold firm. Each side adjusts by the same classic learning rule: whatever just paid off becomes more likely next time (this is Bush–Mosteller reinforcement learning; in 1997 Tilman Börgers and Rajiv Sarin proved that its average behaviour in continuous time is the "replicator dynamics" of evolutionary game theory). The child's payoff for escalating is the chance that the adult gives in; the payoff for asking nicely is the chance r that the request is granted. The adult's payoff for giving in is instant peace minus the point they were trying to hold, written g; the payoff for holding firm is the chance that the child then stops.

::: lab ch3-model
model.title: Two learners (a toy this page built from published rules; the parameters are only examples)
model.how: Across is how often the child escalates in a conflict; up is how often the adult gives in when the child escalates. The gold path starts from the white dot and shows how this parent and child change over time. Any start in the red region slides to the top-right corner (the child always fusses, the adult always gives in); any start in the green region returns to the bottom left. Tap the chart to choose a new start; drag the three sliders to watch the regions change. "Holds firm regardless" is a rule the adult sets in advance.
ctl.p: Holds firm regardless
ctl.r: Polite asks granted, r
ctl.g: Value of peace from giving in, g
btn.run: Random starting point
cv.aria: Square phase plot: across is how often the child escalates, up is how often the adult gives in; the red region leads to the coercive corner at top right, the green region to the bottom left; a gold path runs from the starting point; a cyan ring marks the dividing point between regions
cv.x: child escalates
cv.y: adult gives in
cv.co: coercive corner
cv.calm: calm corner
cv.saddle: dividing point
read.basin: Starts that slide into the coercive corner
read.end: Where this start ends up
read.thr: Hold firm more than this and it cannot happen
read.saddle: Dividing point (child, adult)
end.co: coercive corner
end.calm: calm corner
thr: {v}
sad: {x}, {y}
say.co: Starting from a child who escalates {x} of the time and an adult who gives in {y} of the time, this pair slides into the top-right corner: the child always fusses, the adult always gives in. <em>{b}</em> of all starting points in the square end up here.
say.calm: Starting from a child who escalates {x} of the time and an adult who gives in {y} of the time, this pair returns to the bottom left: the child mostly asks nicely, the adult mostly holds firm. Still, <em>{b}</em> of all starting points in the square slide into the coercive corner.
say.hold: The adult holds firm regardless {p} of the time, more than {t}: escalating can never pay as well as asking nicely, so from any start the child's escalation dies out and <em>the coercive corner no longer exists</em>.
:::

With the default settings, polite requests are granted with probability 0.4 and the peace bought by giving in is worth 0.7. Starting from "the child escalates in a quarter of conflicts, the adult gives in half the time", the pair slides into the top-right corner. About {=ch3.basin}% of all starting points in the square end up there: once the adult gives in a little too often, escalating starts to pay, and the more the child escalates, the more the peace bought by giving in seems worth it. Both are doing what makes sense to them, and the result is a stable state neither wanted.

The model has two **stable points**, the coercive corner at top right and the calm corner at bottom left, with a dividing point between them (the child escalating {=ch3.sx}% of the time, the adult giving in {=ch3.sy}%); start near it and a small difference decides which way the pair goes. Game theory calls a situation with two stable outcomes, where the start decides which one you reach, a coordination problem ([[game-theory]]). It differs from the prisoner's dilemma ([[prisoners-dilemma#step3|the prisoner's dilemma]]): in the coercive corner the child gets what they want for now, and the cost comes later.

Now try the handles. Set "holds firm regardless" to 0.3 and the share of starts that slide into the coercive corner falls to {=ch3.basinP3}%, and the default start returns to the calm corner. Set "polite asks granted" to 0.6 and it falls to {=ch3.basinR6}%. Push "holds firm" past {=ch3.thr}% and the coercive corner disappears altogether: the threshold is exactly 1 − r. In words, **once escalating is rewarded less often than asking nicely, escalating cannot be learned**. The two handles complement each other: holding firm makes escalation unprofitable, and granting polite requests lowers the threshold.

To be clear: this model is this page's own construction. The learning rule (Bush–Mosteller) and its average behaviour (replicator dynamics) are published mathematics, and the structure of the coercion cycle comes from Patterson's observations, but putting them together this way, and the values of g and r, were not fitted to any data. The model shows only that two people who are both learning can slide together into a stable bad state, and that the way out has a threshold; it cannot tell you where the threshold lies in a real family. Real conflicts also involve siblings, a second adult, the child's temperament and the adult's exhaustion, and the model has none of them. {.take}

## Giving In Now and Then Is the Hardest Habit to Break {#ch4}

::: strings
toc: Giving in now and then
:::

A behaviour that works only now and then persists longer once the payoffs stop; and in the first days after the payoffs stop, it often gets worse before it gets better. {.law}

Every night the child asks for a third bedtime story. Most nights you refuse, but every few days you relent. One day you decide: no more third stories, ever. For the next few days the demands do not shrink; they get louder. Many parents give up at this point and conclude that "the firmer I am, the worse he gets". In fact two well-known effects are stacked on top of each other.

The first is the **partial reinforcement extinction effect**: a behaviour that was rewarded only occasionally takes longer to die out once the rewards stop. Animal experiments measured this long ago and many times since. In 2000 Randy Gallistel and John Gibbon offered a computational explanation: the learner keeps an estimate of how often rewards arrive, and gives up only after waiting much longer than usual, long enough that it no longer looks like bad luck. If one try in four used to pay off, four failures in a row say nothing; if every try used to pay off, four failures say a lot. The pigeon and rat data they assembled show that occasional reward stretches extinction in proportion to how sparse the rewards were, while the number of "missed" rewards before giving up stays roughly constant (established in animals; the equivalent numbers have not been measured this way in children).

::: lab ch4-model
model.title: A learner asking "is this just bad luck?"
model.how: The gold squares are the 30 whines before the adult stops giving in: filled means the adult gave in that time, hollow means not. After that the adult never gives in; the cyan squares are the tries the child keeps making, all unsuccessful, until they give up. Drag "how often the adult used to give in" and watch the length of the cyan run; the second slider is how many "due but missing" rewards the child waits for before quitting. Press "Run again" for a different random history.
ctl.p: How often the adult used to give in
ctl.k: Missed rewards before quitting
btn.run: Run again
cv.aria: Two runs of squares: the first, gold, is the 30 earlier tries, filled where the adult gave in; the second, cyan, is the tries the child keeps making after the adult stops giving in
cv.a: before: sometimes gives in
cv.b: after: never gives in
cv.quit: gives up after {v} failed tries
read.exp: Average tries before giving up
read.run: This run
read.all: If the adult had always given in
read.omit: Missed rewards before quitting
say: Before, each whine had a {p} chance of working, so the child's experience is "one success every {x} tries". Once the adult stops giving in, the child keeps trying for <em>{e} tries</em> on average before quitting; if every try had worked before, it would take only {a}.
:::

By default the adult used to give in one time in four, and the child waits for 3 "due but missing" rewards before quitting. On average they try {=ch4.e} more times; if the adult had always given in, it would take only {=ch4.e1}; if the adult had given in one time in ten, it would take {=ch4.e10}. Each occasional softening buys a longer extinction period. That is why giving in now and then is the hardest habit to break: it teaches the child precisely that persistence pays in the end.

The second effect is the **extinction burst**: after the payoffs stop, the behaviour first becomes more frequent and more intense, and only then declines. It is not in the model above, but clinical records show it often. In 1995 Dorothea Lerman and Brian Iwata pooled 113 sets of extinction data from applied behaviour analysis (mostly clinical treatment of children and adults with developmental disabilities): 24% showed a burst; it was 36% when stopping the payoffs was the only treatment, and only 12% when extinction was combined with other procedures, such as reinforcing an alternative behaviour at the same time (demonstrated: a pooling of published treatment records). A 1999 analysis of 41 data sets from treating self-injury found bursts or increased aggression in nearly half, again far fewer when extinction was combined with other procedures.

::: diagram dg-burst keys=dg.burst
cap: Figure 4. Top: after the payoffs stop, behaviour often rises before it falls (schematic, not to scale). Bottom: in the 113 extinction data sets pooled by Lerman and Iwata in 1995, the share showing a burst; bars to scale.
aria: Top half is a schematic curve: steady behaviour while the adult sometimes gives in, then after stopping a spike, then a slow decline to a low level. Bottom half has three bars: all data 24%, extinction alone 36%, combined with other procedures 12%
y: how often the child whines
x: time
before: gives in sometimes
stop: never gives in
peak: spikes first
fade: then slowly fades
h: Share of cases with an extinction burst
all: all 113 sets: 24%
alone: extinction alone: 36%
combo: with other procedures: 12%
f: Bursts are rarer with other procedures
:::

Put the two effects together and the conclusion is clear, if not comfortable: when you decide to stop giving in to a behaviour, the hardest part is the first few days, and giving in once during them renews the old partial reinforcement. The other half matters just as much: bursts are much rarer when extinction is combined with other procedures, and one such procedure is reinforcing an alternative at the same time, which is the other handle of Chapter 2's matching law, making asking nicely work better.

**Ignoring and time-out.** The opening question included "ignoring", and in everyday use the word covers at least three different things. The first is not responding to the whining itself: no giving in, no arguing, and a response once the child tries another way. That is the extinction this chapter is about, and the rules above all describe it: earlier occasional give-ins stretch it out, the first days may get worse, and bursts are rarer when it is combined with other procedures. The second is **time-out**, whose full name is "time out from positive reinforcement": after hitting, the child briefly leaves the place where there is adult attention and toys to play with, which is negative punishment in Chapter 2's grid; the time-out tested in research is short, follows rules agreed in advance, is carried out calmly, and ends with a return to the activity. The third is the silent treatment: ignoring the child, or refusing to speak to them, for a long time. It is a different thing from the first two. Those are aimed at one specific behaviour, are short, and have rules stated in advance; the silent treatment is aimed at the child as a person. I found no trial that tested it, and controlling a child by withdrawing love counts as psychological control in the summaries of Chapter 7. From here on, this essay says which of the three it means. How time-out fares in randomised trials comes in Chapter 8.

The learner in the model is a pure "probability-counting animal", whereas a real child talks, understands rules, and can be told in advance that there will be no more third stories, all of which may shorten extinction; the value of k is only an example. Gallistel and Gibbon's proportionality comes from pigeons and rats, and applying it to children is an analogy. The burst figures come from clinical treatment records, mostly of children and adults with developmental disabilities, not from a random sample of ordinary families, so they cannot say how common bursts are in typical children. For whether rewarding children spoils their interest, and how strong the evidence is, see [[what-keeps-us-going#ch6|Intrinsic vs Extrinsic Motivation, chapter 6]]. {.take}

## How Big Is an Effect? Reading d = 0.33 {#ch5}

::: strings
toc: How big is an effect?
:::

"Spanking is significantly associated with children's problem behaviour, with an effect size of d = 0.33" means that the averages of two groups of children differ by a third of a standard deviation. The two distributions still mostly overlap: most children in one group are indistinguishable from most children in the other. {.law}

Nearly every study in the coming chapters reports its result as a single number: d = 0.33, r = 0.07, d = −0.69. "Significant" means only that the difference is probably not a fluke; it says nothing about how large it is. An **effect size** is how researchers say how large. The most common one is **Cohen's d**: the difference between two group averages divided by the standard deviation within the groups. Chapter 1 already used the standard deviation as a ruler: one standard deviation is roughly the distance between an ordinary day and the worst day of the week.

Drawn out, d = 0.33 means two bell curves whose centres are a third of a standard deviation apart:

::: diagram dg-overlap keys=dg.overlap
cap: Figure 5. Two distributions at d = 0.33, drawn to scale. This is the average effect size between spanking and children's adverse outcomes in Gershoff and Grogan-Kaylor's 2016 meta-analysis. The violet area is where the two curves overlap: {=dg.overlap.ovl}%.
aria: Two bell curves almost on top of each other, the cyan one centred on the left, the gold one slightly to the right, the violet overlap covering most of the area
a: spanked less
b: spanked more
ovl: overlap {=dg.overlap.ovl}%
x: problem behaviour (more to the right)
f: centres only a third of an SD apart
:::

A d can be translated into three more intuitive statements, and the model below gives all three. First, **the share above the other group's median**: if one group's average is d higher, what share of it lies above the middle child of the other group; with no difference it is 50%. Second, the **probability of superiority**: pick one child at random from each group, and the chance that the first one scores higher; with no difference, 50%. Third, the **overlap**: the area the two curves share.

::: lab ch5-model
model.title: Two curves, one d
model.how: Cyan and gold are the distributions of two groups of children; violet is the overlap. Choose a preset or drag d directly and watch the four readouts. Every preset comes from a study discussed later in this essay.
ctl.pre: Presets
pre.sp: Spanking 0.33
pre.adj: After earlier behaviour 0.14
pre.uni: Programmes (universal) 0.21
pre.cli: Programmes (treatment) 0.69
pre.big: Cohen's "large" 0.8
ctl.d: Effect size d
cv.aria: Two bell curves whose centres are d standard deviations apart, the overlap shaded violet
cv.x: outcome (standard deviations)
cv.a: one group
cv.b: other group
read.u3: Share above the other group's median
read.ps: Chance a random pick from this group is higher
read.ovl: Overlap of the two curves
read.per: Extra children per 100
per: {v} children
say: At d = {d}, {u} of this group lie above the other group's median (50% if there were no difference); pick one child from each and this group's child is higher with probability {p}; the curves overlap by {o}. In head-counts: out of every 100 children, about <em>{n} more</em> cross the other group's midline.
:::

At d = 0.33, {=ch5.u3}% of the "spanked more" group have more problem behaviour than the median child of the "spanked less" group; pick one child from each, and the first has more problems with probability {=ch5.ps}%; the curves overlap by {=ch5.ovl}%. In head-counts, about {=ch5.per} more children per 100 cross the other group's midline. That is neither "spanking turns children bad" nor "it makes no difference".

Some studies report a correlation r instead of d, and the two convert: d = 2r/√(1 − r²). Chapter 6 meets r = 0.14 and r = 0.07, which correspond to d ≈ {=ch5.d14} and {=ch5.d07}.

Keep three things in mind when reading these numbers. First, d describes **the average of two groups**, not any one child: with {=ch5.ovl}% overlap, plenty of children who were spanked more behave better than plenty who were spanked less. Second, d by itself says nothing about cause: if the two groups were different to begin with (for example, if harder children get spanked more), d measures that pre-existing difference as well, which is the subject of Chapter 6. Third, the statistician Jacob Cohen offered rough benchmarks, 0.2 "small", 0.5 "medium", 0.8 "large", but these are conventions for when there is nothing better to compare with; a small effect spread over millions of families can add up to a lot, and a large effect seen only in small, selected samples may not survive a repeat ([[how-we-know-what-causes-what#ch6|how big a study needs to be, and whether results replicate]]). As with [[numbers-lie#c7|relative and absolute risk]], the same number told a different way can sound very different.

The model assumes both groups are normally distributed with the same spread. Real behaviour ratings are often skewed (most children have few problems, a few have many), and the two groups' spreads need not match, so all three translations are approximations then. Nor can d values from different studies or different outcomes be compared directly: when the measure changes, so does what "one standard deviation" means. For how to read the effects of “focus training”, see [[can-children-wait#ch8|The Marshmallow Test and Self-Control, chapter 8]]. The gap between first and second children on tests can be read as an overlap too; see [[does-birth-order-shape-personality#ch6|Does Birth Order Affect Personality?, chapter 6]]. For whether 0.1 of a standard deviation is big or small, and whether one school could notice it, see [[does-praise-help-children#ch5|Does Praise Help Children?, chapter 5]]. {.take}

## The Evidence on Spanking {#ch6}

::: strings
toc: The evidence on spanking
:::

Spanking is linked with more problem behaviour later on, by a small and fairly consistent positive association. How much of that is caused by the spanking depends on how many other explanations a study design can rule out; no design has reliably shown that spanking brings long-term benefits. {.law}

"Spare the rod and spoil the child" has its equivalents in many languages, including the Chinese proverbs about sticks making dutiful children. On the other side, more and more countries have banned hitting children by law (Chapter 10). Both sides say the evidence is with them. This chapter lays the evidence out, design by design.

**The biggest summary.** In 2016 Elizabeth Gershoff and Andrew Grogan-Kaylor published a meta-analysis restricted to spanking, which they defined as hitting a child on the buttocks or extremities with an open hand, excluding implements and harsher punishment. From 1,574 articles they kept 75 studies, covering 160,927 children and 111 effect sizes. Of the 111 effect sizes, 102 pointed towards worse outcomes (78 of them significant) and 9 towards better ones (1 significant). The average effect size was d = 0.33 (95% confidence interval 0.29 to 0.38); 13 of 17 outcomes were significant, all in the harmful direction: more aggression and antisocial behaviour, more mental-health problems, poorer relationships with parents, lower cognitive ability and others (established, but as an association: almost all the included studies were observational).

**Is spanking the same as abuse?** In the 7 studies that measured both, the effect size was 0.25 for spanking and 0.38 for physical abuse; both pointed the same way, spanking at about two-thirds of abuse. The authors concluded that the two "did not substantially differ". That reading is disputed: on Chapter 5's ruler, the gap between 0.25 and 0.38 is not small.

**Does a smack make a child obey on the spot?** This is many parents' direct experience. In Gershoff's earlier meta-analysis of 2002 (88 studies), corporal punishment had a positive association with "immediate compliance", and according to the 2016 paper's review of it, the d was 1.13, the one "good" outcome among all of them. But the 2016 analysis recoded several experimental studies, and "immediate defiance" was no longer significant; the authors summed it up as children being about as likely to defy their parents when spanked as to comply. Compliance now and behaviour later are two different things, and Chapter 1 has already shown that "he went quiet right after the smack" proves nothing.

::: diagram dg-sizes keys=dg.sizes
cap: Figure 6. Spanking effect sizes from several studies, bars to scale. The first three rows are from Gershoff and Grogan-Kaylor 2016; the last two from Ferguson's 2013 pooling of longitudinal studies (correlations r converted to d by d = 2r/√(1 − r²)).
aria: Five bars: average 0.33; spanking only 0.25; physical abuse in the same studies 0.38; longitudinal, not controlling earlier behaviour, about 0.28; after controlling earlier behaviour, about 0.14
h: Effect size d (longer = stronger link)
l1: Average, 75 studies
v1: 0.33
l2: Spanking only
v2: 0.25
l3: Abuse, same studies
v3: 0.38
l4: Longitudinal, raw
v4: 0.28
l5: After earlier behav.
v5: 0.14
f: Control earlier behaviour: about half is gone
:::

**What the critics say.** The main criticism is that most studies can only show that children who are hit more have more problems, not who caused what. Children who were harder to handle and more aggressive to begin with are more likely to be hit; this is a **child-driven effect**. Families who hit may also differ in other ways (stress, poverty, the parents' own mental health), which is **confounding** ([[how-we-know-what-causes-what#ch1|where correlations come from]]). In 2013 Christopher Ferguson pooled only longitudinal studies and compared results with and without controlling for the child's earlier problem behaviour: the correlation between spanking and later externalising problems (aggression, rule-breaking and other outward-directed problems) fell from r = 0.14 to 0.07, and for corporal punishment more broadly from 0.18 to 0.08. He called the long-term effects "minimal". In 2005 Robert Larzelere and Brett Kuhn pooled 26 studies that compared disciplinary tactics and found that "conditional" spanking (used as a back-up when other tactics fail, and not overused) beat 10 of 13 alternative tactics at reducing noncompliance and antisocial behaviour; customary spanking (the ordinary kind, neither a back-up nor severe) was about equal to the alternatives; only overly severe or predominant use came out clearly worse. This is the most important dissent from the mainstream conclusion.

**Better designs.** One approach is to match each spanked child with a child who is similar in every other measured way but was not spanked; this is propensity-score matching. In 2018 Gershoff, Kierra Sattler and Arya Ansari did this with 12,112 children in a US national cohort: children spanked before age 5 had slightly more teacher-rated externalising problems at ages 6 and 8 (standardised coefficients of about 0.06 and 0.07; demonstrated). In 2021 Anja Heilmann and colleagues reviewed 69 prospective longitudinal studies in *The Lancet*: physical punishment consistently predicted behaviour problems increasing over time; physical punishment was not associated with outcomes improving over time; evidence that children elicit physical punishment appeared only for externalising problems; and there was some evidence of a dose–response relationship (established, as a prospective association).

::: diagram dg-designs keys=dg.designs
cap: Figure 7. Study designs and the explanations they can rule out. The further down, the more they rule out and the harder they are to run. For spanking, a true randomised trial is impossible (no one can randomly assign parents to hit their children); the nearest thing is a trial of parenting programmes that get parents to hit less (Chapter 8). Schematic.
aria: Five stacked boxes, top to bottom: one-time questionnaires, which rule out nothing; follow-ups controlling earlier behaviour, which rule out some reverse causation; matching or sibling comparisons, which rule out stable family differences; twin and adoption designs, which rule out shared genes; randomised trials, which rule out nearly everything but can only test programmes that reduce spanking
top: Study design
arrow: lower = more credible
a: ① One-time questionnaire
a1: cause, confounding, genes all tangled
b: ② Follow-up + control earlier behaviour
b1: removes some "hard children get hit"
c: ③ Matching, sibling comparison
c1: removes stable family differences
d: ④ Twin and adoption designs
d1: removes genes shared with parents
e: ⑤ Randomised trial
e1: only of programmes that cut spanking
:::

The model below takes the child-driven part apart. It uses only Ferguson's two pooled numbers: r = 0.14 without controls, and r = 0.07 after controlling for the child's earlier problems. One more number is left for the reader to assume: how stable a child's problem behaviour is over time (the correlation between earlier and later problems). With these three numbers we can work back to "how much more the harder children were spanked" and draw a population of children.

::: lab ch6-model
model.title: Who moved first? Child-driven effects
model.how: Each dot is a simulated child: across is how much they were spanked, up is their later problem behaviour; red dots were already harder to handle earlier, green dots were easier. The red line is the link without controls; the gold dashed line is the link after controlling for earlier problems. Drag "how stable" and then "how accurately", and watch the gold line.
ctl.s: How stable problems are over time
ctl.rel: How accurately earlier problems were measured
cv.aria: Scatter plot: across is how much a child was spanked, up is later problem behaviour; the red line is the overall link, the gold dashed line the link after controlling for earlier problems
cv.x: spanking (standardised)
cv.y: later problems (standardised)
cv.raw: no controls
cv.adj: earlier problems controlled
cv.hi: harder earlier
cv.lo: easier earlier
read.raw: Correlation r, no controls
read.adj: r after controlling earlier problems
read.lam: Harder children spanked more (correlation)
read.d: After controls, as d
say: Without controls, spanking and later problems correlate at {r}; controlling for the child's earlier problems leaves <em>{a}</em>, {k} less. The implied correlation between being harder earlier and being spanked is {l}.
say.rel: If earlier problems were measured only {q} accurately, the "control" was incomplete: in terms of the true earlier problems, the remaining correlation is only <em>{a}</em>, {k} less than without controls.
say.bad: These assumptions do not fit the two published numbers (a correlation goes out of its possible range); try another stability.
:::

The default stability is 0.6, with perfectly accurate measurement. Working back, the correlation between being harder earlier and being spanked more is about {=ch6.lam}, and controlling for it leaves half the link, 0.07, which as d is about {=ch5.d07}: on Chapter 5's ruler, the two curves overlap by more than nine-tenths. Now set "how accurately" to 0.8. Real psychological measurement is rarely perfect, and the unmeasured part of "earlier problems" leaks into the apparent effect of spanking. In terms of the true earlier problems, the remaining correlation is then only {=ch6.adj8}; at 0.7, only {=ch6.adj7}. In other words, even 0.07 may be too high. The reverse also holds: controlling for earlier behaviour can over-control (if the earlier problems were partly caused by earlier spanking, part of the true effect is subtracted too). Much of the dispute is about methodological choices of exactly this kind; a 2018 methods paper by Larzelere, Marjorie Gunnoe and Ferguson found that, depending on the adjustment, the conclusion can move from "a small risk" to "a small benefit".

**Genes.** Only special designs can separate this layer. Parents share half their genes with their biological children ([[genetics-probability#step1|the probability of Mendelian inheritance]]). An impulsive parent may hit more often and may also pass impulsiveness on to the child; then part of the correlation between "hitting" and "the child's problems" comes from genes, not from the hitting. Children's genes also draw out their parents' behaviour: in 2014 Alexandra Klahr and Alexandra Burt pooled 56 twin and adoption studies and found that 23% to 40% of the variation in the parenting children receive can be traced to the children's own genes (warmth 26%, control 23%, negativity 40%); the same year Reut Avinun and Ariel Knafo pooled 32 twin studies and arrived at 23% (established). This does not mean parenting does not matter. It means that in biological families, part of the correlation between how parents treat children and how children turn out is children shaping their parents.

**Data from China and East Asia.** In 2005 Jennifer Lansford and colleagues surveyed 336 mother–child pairs in six countries (China, with a Beijing sample, plus India, Italy, Kenya, the Philippines and Thailand). Where physical discipline was more common and seen as more normal, its link with children's aggression and anxiety was weaker, but in every country it pointed the same way: more physical discipline went with more aggression and anxiety (demonstrated: cross-sectional, 50 Beijing pairs). "Everyone does it" weakened the link; it did not make it a good one. A three-wave follow-up of 342 Chinese middle-school students (Zhu and colleagues, 2017) found that physical punishment predicted later physical aggression while the reverse path (aggression predicting later punishment) was not significant, partly through involvement with deviant peers (demonstrated). A 2006 survey of 1,662 Hong Kong parents found that 57.5% had used corporal punishment in the past year (Tang, 2006). A large mainland survey covers 2,518 father–mother pairs with children aged 3 to 15 (Wang and Liu, 2014); I could not open the original to check its percentages, so I do not quote them.

The model treats Ferguson's two pooled average correlations as if they came from a single study, whereas a meta-analytic average mixes studies of different ages, measures and countries. "Controlling for earlier behaviour" and "how accurately it was measured" are only two of many methodological questions. What this chapter can establish is this: the link is small, consistent and positive; there is no reliable evidence that spanking has long-term benefits; and that spanking is the main cause has not been proven beyond dispute. The most direct evidence can only come from randomised trials of ways to reduce it. {.take}

## Warm and Firm: Authoritative Parenting, and Guan {#ch7}

::: strings
toc: Authoritative parenting, and guan
:::

Parents who are both warm and clear about rules have children with slightly fewer behaviour problems on average. The warmth half holds up in almost every culture; the firmness half changes meaning and effect between cultures, and what Chinese parents call guan cannot simply be filed under the Western category "authoritarian". {.law}

In the 1960s Diana Baumrind, a psychologist at the University of California, Berkeley, observed preschool children and their parents and sorted parents' approaches into three kinds: **authoritative** (high demands, but willing to explain and to respond to the child), **authoritarian** (high demands, an emphasis on obedience, little explanation) and **permissive** (warm but undemanding). In 1983 Eleanor Maccoby and John Martin reorganised this into two axes, **responsiveness** (warmth, acceptance) and **demandingness** (rules, supervision), adding a fourth type low on both, **neglectful**. This classification of **parenting styles** became the field's standard language.

::: diagram dg-styles keys=dg.styles
cap: Figure 8. Maccoby and Martin's two axes and four types. The gold dashed outline is Ruth Chao's 1994 concept of guan: high demands that come with care and involvement, which on this chart straddles the authoritarian and authoritative boxes. Schematic.
aria: Two-by-two grid: across is warmth and responsiveness, up is demands and rules. Top left authoritarian, top right authoritative, bottom left neglectful, bottom right permissive; a gold dashed ellipse labelled guan straddles the top two boxes
x: warmth, responsiveness →
y: ↑ demands, rules
ar: authoritarian
ar1: obey, no reasons
av: authoritative
av1: rules, with reasons
ne: neglectful
ne1: barely involved
pe: permissive
pe1: indulgent, few rules
guan: guan (Chao 1994: "training")
:::

**The large summaries.** In 2017 Martin Pinquart pooled 1,435 studies: parental warmth, behavioural control (monitoring), granting autonomy and authoritative parenting were all associated with fewer externalising problems, by "very small to small" amounts; harsh control, psychological control (controlling through guilt or withdrawal of love), and authoritarian, permissive and neglectful parenting were associated with more, with harsh control and psychological control showing the strongest links. Importantly, in longitudinal data several of these links ran **both ways**: parents' behaviour predicted children's later problems, and children's problems predicted parents' later behaviour (established, as associations).

**The "Asian paradox".** In 1987 Sanford Dornbusch and colleagues surveyed 7,836 high-school students in the San Francisco Bay Area: authoritative parenting went with better grades, authoritarian and permissive parenting with worse ones. Yet Asian students described their parents as more authoritarian and less authoritative, and had the best grades. The authors wrote that the parenting styles they had studied could not adequately explain the Asian children's results. In 1994 Ruth Chao compared 50 mothers who had emigrated from Taiwan (mostly from Taipei) with 50 European-American mothers in Los Angeles, all with children aged 2 to 5. The Chinese mothers scored higher on the standard measures of "control" and "authoritarian" parenting, and no higher on "authoritative"; but they also scored clearly higher on her new "training" items, even after controlling for education and for the standard scales (demonstrated: small sample). Chao's argument: in Chinese, guan literally means "to govern", but it also means to care for, even to love, and parents' care and involvement are expressed as firm governance and teaching; the Western "authoritarian" scale assumes coldness and hostility, and so puts this kind of parenting in the wrong box.

**What does culture actually change?** In 2018 Pinquart and Rubina Kauser pooled 428 studies to answer exactly this. Their conclusion: more similarities than differences. In every region of the world, authoritative parenting was linked with at least one good outcome and authoritarian parenting with at least one bad one. The differences lay in the details: in Western countries, the link between authoritative parenting and school achievement was stronger in non-Hispanic white families than in Asian minority families; and in more individualistic countries, authoritarian parenting's links with children's outcomes were weaker (established, as associations). Read literally, that means the links of authoritarian parenting were, if anything, stronger in more collectivist countries, the opposite of the intuition that "what is normal is harmless" and of the direction Lansford found for physical discipline in Chapter 6; this reading is my inference, and the abstract gives no figures for it.

**Studies of Chinese children.** In 1997 Xinyin Chen, Qi Dong and Hong Zhou surveyed second-graders (age 8) and their parents in Beijing: authoritarian parenting went with more aggression, poorer acceptance by peers and lower school achievement; authoritative parenting with better social and school adjustment. The authors said explicitly that this was inconsistent with the argument that authoritative parenting does not apply to Chinese children (demonstrated: cross-sectional). In 2013 Su Yeong Kim and colleagues followed 444 Chinese American families, surveyed every four years (the children were 12 to 15 at the first survey). By the children's reports of their mothers, the most common profile was "supportive" (45.0%), while "tiger" parenting (high on positive dimensions such as warmth and reasoning and also high on negative ones such as hostility, psychological control, punishment and shaming) made up 27.8%; compared with supportive parenting, tiger parenting went with lower grades, more depressive symptoms and more alienation from parents (demonstrated: longitudinal). A 2024 study following 206 Chinese families from the end of kindergarten to second grade found that parents used authoritative practices more than authoritarian ones, and that authoritarian practices did not predict children's academic outcomes.

**What the law and official guidance say.** China's Family Education Promotion Law, passed in 2021 and in force from 1 January 2022, lists in Article 17 the methods of family education, among them "combining strictness with kindness, giving equal weight to care and to strict requirements" and "communicating as equals, with respect, understanding and encouragement"; Article 23 says parents "shall not commit domestic violence". The Ministry of Education's 2012 Early Learning and Development Guidelines for Children Aged 3 to 6 say that when a young child does something wrong, adults should "deal with it calmly, not scold harshly, still less hit or verbally abuse", and recommend "promptly affirming rule-following behaviour and correcting rule-breaking". These statements point the same way as the research on warmth plus rules.

**And reasoning?** It was in the opening question. In the research in this chapter, explaining rules and reasons to a child is part of the whole "authoritative" or "supportive" package (in Kim's study it is called inductive reasoning), and it goes with better outcomes; but it is always measured together with warmth and supervision and cannot be separated out. I found no randomised trial that tested whether reasoning on its own changes the behaviour of two- and three-year-olds. A reasonable reading: reasoning is part of the rules, telling the child what the rule is and why; whether the rule sticks still depends on the consequences described in Chapters 2 to 4.

Nearly all the evidence in this chapter is correlational, and the two points made in Chapter 6 apply here too: children shape their parents' behaviour (the two-way links Pinquart found, Klahr and Burt's genetic figures), and parents and children share genes. Part of "authoritative parents have better children" may be "easy children make it easier to be an authoritative parent". The classification is itself a simplification: real parents fall into different boxes on different issues and in different moods. {.take}

## Which Parts of Parenting Programmes Do the Work {#ch8}

::: strings
toc: What works in parenting programmes
:::

Parenting programmes tested in randomised trials reduce children's behaviour problems on average, and the worse the problems were, the more they shrink. Comparing between trials, the ingredients linked with bigger effects are positive reinforcement of good behaviour (praise in particular) and natural and logical consequences; no single technique has been found to go with better long-term effects. {.law}

Most of the evidence so far has been observational. The most direct way to learn whether a different approach helps is a randomised trial: toss a coin to split families into two groups, one that takes a parenting course and one that does not, or takes it later ([[how-we-know-what-causes-what#ch2|why random assignment works]]). Randomisation also deals with the problem from Chapter 1: families often sign up for a parenting course at their child's worst moment, and a few months later most would be somewhat better whether or not they took it; only a comparison with families randomly assigned to "no course" removes that regression to the mean. In terms of Chapter 1's model, if parents sign up when things are more than 1 standard deviation worse than usual, and the two measurements correlate at 0.5 (an example value), the next measurement will on average fall back by half with no intervention at all.

**More than 150 trials, taken apart.** In 2019 Patty Leijten and colleagues pooled 154 randomised trials of parenting programmes (398 effect sizes) and first split them by who the programme served: universal prevention for all families, d = 0.21; selective prevention for high-risk families, 0.27; indicated prevention for children who already had some problems, 0.55; treatment for children whose problems had reached clinical levels, 0.69 (established). They then broke the programmes down into 26 techniques and asked which ones went with bigger effects. Only three did: **positive reinforcement**, **praise in particular**, and **natural and logical consequences**. Components that build the parent–child relationship or help parents manage their own emotions went with bigger effects in treatment, but with smaller effects in prevention. A second analysis (42 trials) looked at effects well after the programme ended and found no technique associated with better long-term effects.

::: diagram dg-levels keys=dg.levels
cap: Figure 9. Effect sizes of parenting programmes on children's behaviour problems in Leijten and colleagues' 2019 meta-analysis, by who the programme served; bars to scale (negative in the original, meaning fewer problems). Below, the 3 of 26 techniques associated with bigger effects.
aria: Four bars: universal prevention 0.21, selective prevention 0.27, some problems already 0.55, treatment 0.69; a box below lists the components associated with bigger effects: positive reinforcement, especially praise; natural and logical consequences
h: Effect size d for fewer problems
l1: All families
v1: 0.21
l2: High-risk families
v2: 0.27
l3: Some problems
v3: 0.55
l4: Clinical level
v4: 0.69
ch: Of 26 techniques, linked to bigger effects:
c1: ① positive reinforcement, especially praise
c2: ② natural and logical consequences
c3: No technique predicted better long-term effects
:::

Read these four numbers with Chapter 5's model: universal prevention at d = 0.21 means about {=ch8.per21} more children per 100 crossing the control group's midline; treatment at d = 0.69, about {=ch8.per69}. One likely reason programmes help more when problems are worse is that children with mild problems have little room to improve. Several well-known programmes have their own summaries: 50 studies of the Incredible Years programme average d = 0.27, 0.50 in parent-reported treatment studies, and the strongest predictor of the effect is how severe the child's problems were to begin with (Menting and colleagues, 2013); Parent–Child Interaction Therapy (PCIT) and the Triple P programme showed moderate to large parent-reported effects in a pooling of 24 studies (Thomas and Zimmer-Gembeck, 2007).

**Praise goes with bigger effects, and a reprimand really does get compliance.** In 2012 Daniel Owen, Amy Slep and Richard Heyman reviewed 41 studies of whether a child does what they are told **immediately** after an instruction: reprimands and negative nonverbal responses consistently increased immediate compliance; praise had mixed results. This does not contradict Leijten: one measures this minute, the other the total amount of problem behaviour over months. Chapter 2's matching law is about the second: when asking nicely pays off more often, its share in the child's repertoire grows. When praise backfires, and what to make of "too much praise makes children vain", belong to the series' essay on praise and rewards.

**Time-out in trials.** In a 2019 review in *American Psychologist*, Mark Dadds and Lucy Tully called time-out one of the most common and best-researched discipline procedures in the world, with what they call overwhelming evidence that it is effective and acceptable to parents; having re-examined it from the viewpoints of attachment, self-regulation and trauma, they concluded that when it is carried out in a way consistent with modern learning and attachment theory, it is a positive perturbation of the parent–child system, not a harm (claimed: the reviewers' judgement; the abstract gives no effect sizes). I found no direct evidence that time-out done the way research tests it harms a child's attachment; and neither being shut in a dark room, which also gets called time-out in daily life, nor being ignored for hours (the silent treatment, the third kind in Chapter 4) is what the research tested. In Leijten's analysis, time-out was not among the three techniques linked with bigger effects (the abstract does not report it separately).

**Criticism, and data from China.** The evidence on parenting programmes has its own problems. In 2012 Philip Wilson and colleagues reviewed the evidence on Triple P and found that 32 of 33 studies had authors connected with the programme, that most control groups were waiting lists, and that the only two studies with another intervention as the control found no difference; the effect size was 0.61 by mothers' reports, and fathers' reports were not significant (demonstrated: a critique of one programme's evidence base). Among Chinese families, Hong Kong has a small randomised trial of group Triple P for parents of preschoolers with developmental disabilities: 42 families took the course and 39 waited; children in the course group had clearly fewer behaviour problems, still evident six months later (demonstrated). I found no randomised trial of a parenting programme in mainland China with effect sizes I could check.

A trial can answer "how much better is a whole programme than no programme"; "which ingredient does the work" is much harder. Leijten's breakdown compares between trials and is itself correlational: programmes that include praise may differ in other ways too. Most trials come from Western countries, and outcomes are mostly reported by the parents who took the course, who know they took it and may rate optimistically. For how much evidence there is behind claims such as “time-out damages attachment”, see [[how-attachment-works#ch10|Attachment in Children, chapter 10]]. {.take}

## Which Claims Held Up {#ch9}

::: strings
toc: Which claims held up
:::

Of the most widely repeated claims about discipline, after large samples, long follow-ups and randomised trials, some have grown firmer, some have shrunk or hold only under conditions, and some have no evidence behind them. {.law}

In the 2010s psychology went through a large-scale "re-run", and many famous findings shrank or vanished ([[why-we-choose-badly#ch7|Chapter 7 of "Why We Choose Badly, Predictably"]] gives the ledger for judgement and decision-making, and [[how-we-know-what-causes-what#ch6|Chapter 6 of "How Do We Know What Causes What?"]] the arithmetic behind it). Discipline research is a little different: its central questions almost never allow experiments (no one can randomly assign parents to hit their children), so the categories in this ledger depend more on how many other explanations a design can rule out than on whether an effect survived a repeat.

::: diagram dg-ledger keys=dg.ledger
cap: Figure 10. The claims in this essay, in three groups by the state of the evidence (as of December 2026). The grouping is this essay's summary; details and sources are in each chapter.
aria: Three-part list. Held up: the diary effect includes regression to the mean; spanking and problem behaviour are linked, small and consistent; parenting programmes help, more so for worse problems; positive reinforcement and praise go with bigger effects. Shrank or conditional: the spanking link halves after controlling earlier behaviour; firmness varies by culture, warmth holds everywhere; "a smack gets instant obedience" not significant in the new pooling; "parents decide everything" is partly genes and the child. No evidence: spare the rod; tiger parenting gives the best results; time-out done as in research harms the relationship
h1: Held up
a1: Diary "effects" include regression (ch. 1)
a2: Spanking: small, consistent positive link (ch. 6)
a3: Programmes help, more for worse problems (ch. 8)
a4: Reinforcement, praise: bigger effects (ch. 8)
h2: Shrank, or holds only under conditions
b1: Spanking link roughly halves with controls (ch. 6)
b2: Firmness varies by culture; warmth holds (ch. 7)
b3: Smack = instant obedience: n.s. now (ch. 6)
b4: Parents decide everything: partly genes (ch. 6)
h3: No supporting evidence found
c1: Spare the rod: no reliable lasting benefit
c2: Tiger parenting gives the best results
c3: Time-out done as in research harms the bond
f: One-trick claims: ask what the design was
:::

**What held up.** Chapter 1's regression to the mean is mathematics and needs no re-run. The positive link between spanking and problem behaviour averages d = 0.33 across 75 studies and more than 160,000 children (Chapter 6), points the same way in 69 prospective studies, and points the same way in six countries including China. Randomised trials of parenting programmes show stable effects, larger when problems are worse (154 trials). Positive reinforcement, praise in particular, is the ingredient linked with bigger effects.

**What shrank or holds only under conditions.** The spanking link roughly halves once children's earlier problems are controlled, and whether the remainder is all caused by spanking still depends on methodological assumptions (Chapter 6's model). "Authoritative is best" holds most firmly for the warmth half; the meaning and effect of the firmness half vary between cultures, and the Chinese idea of guan needs its own measure (Chapter 7). "A smack gets instant obedience" was strong in the 2002 pooling and not significant in the 2016 recoded analysis. "Parents decide everything" needs discounting: in biological families, measured parenting effects are mixed with shared genes, and children's genes draw out their parents' behaviour (Klahr and Burt: 23% to 40%). The bigger picture is an old finding of behaviour genetics: children who grow up in the same family differ a great deal, and unrelated adopted siblings correlate close to zero on personality traits (Plomin and Daniels, 1987). That does not mean parents do not matter; it means their influence is not as simple as "same family, same outcome".

**What has no supporting evidence.** "Spare the rod and spoil the child" has found no reliable evidence of long-term benefit under any design (one adjustment method yields "a small benefit", but that cannot be read as causal either; see Chapter 6); in the 69 prospective studies Heilmann and colleagues reviewed, physical punishment was not linked with outcomes improving over time. "Tiger" parenting is not the profile with the best results in Chinese American families (Kim and colleagues, 2013). "Time-out is cold-hearted and harms attachment": I found no direct evidence for this regarding the short, calm time-out that research tests, but there is little evidence on the question at all, so this is "not found", not "shown not to exist"; the long silent treatment is not covered by this item, because it has not been tested.

Two common confusions deserve their own sentence. First, a "small" effect size is not "unimportant": an effect of d = 0.2 spread over tens of millions of children means a great many children; nor is it "certainly causal". Second, "no evidence found" is not "shown not to exist": many questions have never been properly studied, especially in Chinese families. {.take}

## Where the Frontier Is {#ch10}

::: strings
toc: Where the frontier is
:::

Whether to hit is increasingly settled in law; in the evidence, the frontier questions are now what happens after a ban, for whom programmes work and why, and whether they can reach many more families cheaply. {.law}

Each item below gives its date and source, in three groups: established facts or findings, demonstrated studies, and claims by one side or matters in dispute.

::: diagram dg-bans keys=dg.bans
cap: Figure 11. A few milestones in the number of states that fully prohibit corporal punishment of children, including at home. Figures from the End Corporal Punishment initiative's count (accessed December 2026). Schematic; the timeline is not to scale.
aria: A vertical timeline: 1979 Sweden is the first full ban; 1983 to 1989 Finland, Norway and Austria follow; 2021 China's Family Education Promotion Law forbids domestic violence, while physical punishment at home is not fully banned; by 2025, 70 states with full bans
y1: 1979 Sweden
t1: first full legal prohibition
y2: 1983–1989
t2: Finland, Norway, Austria follow
y3: 2021 China
t3: family education law: no domestic violence
y4: By 2025: 70 states
t4: latest include Thailand, Czechia, Switzerland
f: Mainland China: banned in kindergartens, not at home
:::

### Established {#h.est .sub3}

- 70 states fully prohibit corporal punishment of children, including at home, and 25 more have committed to reform; the first was Sweden in 1979, the most recent Thailand, Czechia and Switzerland in 2025 (End Corporal Punishment, countdown page, accessed December 2026). Mainland China: physical punishment at home is not fully prohibited by law, while it is prohibited in kindergartens and childcare settings; Article 23 of the Family Education Promotion Law (passed 23 October 2021, in force 1 January 2022) says parents "shall not commit domestic violence". {#e1}
- The World Health Organization's 2021 fact sheet: in UNICEF's nationally representative surveys of 56 countries in 2005–2013, about 6 in 10 children aged 2 to 14 had experienced physical punishment at home in the past month. {#e2}
- The American Academy of Pediatrics' 2018 policy statement (Sege and Siegel, *Pediatrics* 142(6)): aversive discipline, including all forms of corporal punishment, yelling at and shaming children, is minimally effective in the short term and not effective in the long term; it advises adults to avoid physical punishment and verbal abuse. What is established is what the statement says; the judgement itself is a guideline body's position, which on this essay's grades is "claimed". {#e3}
- Parenting programmes' effects grow with the severity of children's problems; comparing between trials, the ingredients linked with bigger effects are positive reinforcement and natural and logical consequences (Leijten and colleagues, 2019, *Journal of the American Academy of Child and Adolescent Psychiatry* 58(2)). {#e4}

### Demonstrated {#h.demo .sub3}

- **After a ban.** In 2017 Lansford and colleagues used two rounds of UNICEF surveys in 8 countries (56,371 caregivers, around 2005–06 and 2008–13) to look before and after bans: in Ukraine, which banned in 2004, the share using physical punishment in the past month fell from 37% to 32%; in Togo, which banned in 2007, it rose from 72% to 77%; in Montenegro, with no ban, it fell from 45% to 35%. The authors conclude that physical punishment, and the belief that it is necessary, persist despite bans. Data of this kind cannot separate cause and effect between bans and behaviour. After Sweden's 1979 ban, public support for physical punishment declined (Durrant, 1999). {#d1}
- **Individual-participant-data meta-analysis.** Pooling the raw data of every family across several trials makes it possible to ask "for whom does it work". In 2019 Frances Gardner, Leijten and colleagues pooled 1,696 children (aged 2 to 10, 58% from low-income families) from 15 European trials of the Incredible Years in *The Lancet Psychiatry*: the programme lowered a conduct-problem scale by 13.5 points on average (95% confidence interval 10.9 to 16.1), the effect was no smaller for families facing poverty, lone parenthood, minority status or other disadvantages, and the authors conclude that the programme is unlikely to widen socioeconomic gaps. {#d2}
- **Online programmes.** In 2016 Amit Baumel and colleagues pooled 7 randomised trials of digital parent training (718 participants): the effect size on children's disruptive behaviour was 0.44 (95% confidence interval 0.21 to 0.66); there are few trials, and long-term and real-world effects remain unclear. {#d3}
- **Better observational designs.** Propensity-score matching (Gershoff and colleagues, 2018, 12,112 US children) and multi-wave follow-up (Zhu and colleagues, 2017, 342 Chinese middle-school students) both found that physical punishment predicted more aggressive problems later, with small effects. {#d4}

### Claimed or in dispute {#h.claim .sub3}

- How much of spanking's long-term link is causal: Gershoff and colleagues consider the evidence strong enough to say spanking is harmful, and argue that it does not substantially differ from physical abuse; Larzelere, Ferguson and colleagues argue that the link after controlling for earlier behaviour is very small and that conclusions change with the adjustment method (2018 methods paper), and that "conditional" spanking may be no worse than alternatives for short-term compliance (2005 pooling). Neither side has produced reliable evidence of long-term benefit. {#c1}
- The evidence on commercial programmes such as Triple P: most studies are by authors connected with the developers, and independent evaluations are few (Wilson and colleagues, 2012). {#c2}
- Time-out: the reviewers argue that, done the way research does it, it is safe and effective (Dadds and Tully, 2019); critics' concerns mostly come from reasoning within attachment theory, and direct empirical comparisons are scarce. {#c3}

## What This Means at Home {#ch11}

::: strings
toc: What this means at home
:::

{.qs}
- **What your own diary can show.** One telling-off followed by calm, one bout of praise followed by trouble, cannot show which method works (Chapter 1). To judge something, you can watch for a few weeks and compare it with similar situations rather than with the worst day; the cost is more record-keeping and more waiting. {#q1}
- **Which tactic is "earning".** If whining sometimes wins a give-in while polite asking is often ignored, the matching law predicts more and more whining (Chapter 2). Both handles are available: give in to whining less, respond to polite asking more. The first costs a few days of things getting worse (Chapter 4); the second costs more attention. {#q2}
- **If you decide to stop giving in.** Softening once in a while lengthens the extinction period (Chapter 4); in clinical records, bursts were much rarer when extinction was combined with other procedures, such as teaching an alternative at the same time. As for "ignoring", the three kinds stand on different evidence: not responding to the whining itself rests on extinction in animal experiments and clinical treatment records, and the numbers have not been measured this way in typical children; a short time-out with rules agreed in advance is supported by reviews, mostly tested as one part of a whole parenting programme (Chapter 8); for the long silent treatment I found no study that tested it. Holding firm every time is exhausting, and holding firm on one or two things that really matter may be more realistic than trying to hold firm on everything; which things matter is the family's own judgement. {#q3}
- **About hitting.** What the evidence supports: hitting is linked with more problem behaviour later by a small, consistent amount; there is no reliable evidence of long-term benefit; the American Academy of Pediatrics, the World Health Organization and China's preschool guidelines all advise against hitting. What the evidence has not fully answered: how much an occasional light smack, in itself, does. Parents make their own choices in that gap according to their values; if hitting is becoming more frequent or harder, or happens when you have lost control, that is a sign to get outside help. {#q4}
- **Warmth and rules are not either-or.** The most consistent finding is the warmth half; the form firmness takes can differ between families and cultures, and reasoning is one way of making rules clear, though there is no evidence that it is enough on its own (Chapter 7). All of this describes group averages: your child may differ from the average, and the same child differs from one age to the next. {#q5}
- **When to get professional help.** This essay offers no test of whether a child is "normal". If a child's aggression or defiance worries you, or if you feel your own emotions are getting out of hand, you can ask a paediatrician or a child mental-health service, or join a parenting programme led by trained staff. In the research, the biggest effects were in families whose problems were already more serious (Chapter 8). {#q6}

In one sentence: what looks like "it worked" at home is often a fall-back, a moment's compliance, or a cycle that has been trained in; research can tell you what is more likely to help on average, and for your own child the most reliable method is still to watch patiently for a few weeks. {#sum .sum}

::: footer
**Sources.** D. Kahneman, *Thinking, Fast and Slow*, 2011, ch. 17 (the flight-instructor story, as quoted in [[numbers-lie#c1|"Every Number Was True, and the Conclusion Was Still Wrong"]]). R. Herrnstein, Relative and Absolute Strength of Response as a Function of Frequency of Reinforcement, JEAB 4(3), 1961. W. Baum, Matching, Undermatching, and Overmatching in Studies of Choice, JEAB 32(2), 1979. J. Snyder, G. Patterson, Individual Differences in Social Aggression, Behavior Therapy 26(2), 1995. G. Patterson, Coercive Family Process, 1982. T. Börgers, R. Sarin, Learning Through Reinforcement and Replicator Dynamics, J. Economic Theory 77(1), 1997. C. Gallistel, J. Gibbon, Time, Rate, and Conditioning, Psychological Review 107(2), 2000; C. Gallistel, Extinction from a Rationalist Perspective, Behavioural Processes, 2012. D. Lerman, B. Iwata, JABA 28(1), 1995; D. Lerman, B. Iwata, M. Wallace, JABA 32(1), 1999. E. Gershoff, A. Grogan-Kaylor, Spanking and Child Outcomes, J. Family Psychology 30(4), 2016. E. Gershoff, Psychological Bulletin 128(4), 2002. C. Ferguson, Clinical Psychology Review 33(1), 2013. R. Larzelere, B. Kuhn, Clinical Child and Family Psychology Review 8(1), 2005. R. Larzelere, M. Gunnoe, C. Ferguson, Child Development 89(6), 2018. E. Gershoff, K. Sattler, A. Ansari, Psychological Science 29(1), 2018. A. Heilmann et al., Lancet 398(10297), 2021. J. Lansford et al., Child Development 76(6), 2005; Child Abuse & Neglect 71, 2017. Zhu et al., J. Abnormal Child Psychology 45(8), 2017. Tang, Child Abuse & Neglect 30(8), 2006. M. Wang, L. Liu, Child Abuse & Neglect 38(6), 2014. A. Klahr, S. Burt, Psychological Bulletin 140(2), 2014. R. Avinun, A. Knafo, Personality and Social Psychology Review 18(1), 2014. R. Plomin, D. Daniels, Behavioral and Brain Sciences, 1987.

D. Baumrind, Child Development 37(4), 1966; Developmental Psychology Monographs 4(1, Pt. 2), 1971. E. Maccoby, J. Martin, Handbook of Child Psychology Vol. 4, 1983. S. Dornbusch et al., Child Development 58(5), 1987. L. Steinberg et al., Child Development 63(5), 1992. R. Chao, Child Development 65(4), 1994. M. Pinquart, Developmental Psychology 53(5), 2017. M. Pinquart, R. Kauser, Cultural Diversity and Ethnic Minority Psychology 24(1), 2018. X. Chen, Q. Dong, H. Zhou, International J. Behavioral Development 21(4), 1997. S. Kim et al., Asian American J. Psychology 4(1), 2013. Ren et al., Family Process 63(4), 2024. P. Leijten et al., JAACAP 58(2), 2019. A. Menting, B. Orobio de Castro, W. Matthys, Clinical Psychology Review 33(8), 2013. R. Thomas, M. Zimmer-Gembeck, J. Abnormal Child Psychology 35(3), 2007. P. Wilson et al., BMC Medicine 10:130, 2012. D. Owen, A. Slep, R. Heyman, Clinical Child and Family Psychology Review 15(4), 2012. M. Dadds, L. Tully, American Psychologist 74(7), 2019. Hong Kong group Triple P trial, Research in Developmental Disabilities 34(3), 2013. F. Gardner et al., Lancet Psychiatry 6(6), 2019. A. Baumel et al., J. Child and Adolescent Psychopharmacology 26(8), 2016. R. Sege, B. Siegel, Pediatrics 142(6), 2018. World Health Organization, Corporal Punishment and Health (November 2021). End Corporal Punishment, Countdown to Universal Prohibition (accessed December 2026). J. Durrant, Child Abuse & Neglect 23(5), 1999. Family Education Promotion Law of the People's Republic of China (2021). Ministry of Education, Early Learning and Development Guidelines for Children Aged 3 to 6 (2012).

**Models.** Chapter 1: today's and tomorrow's difficulty are standard normal with correlation ρ, and the adult steps in on days above the line; the next day's expectation ρ·φ(c)/(1 − Φ(c)) and the chance of a better next day are computed exactly by numerical integration, and discipline itself does nothing; the diary is a fixed-seed random sample. Chapter 2: the strict matching law, with each round's payoff equal to uses times the chance of working; the whining-to-asking ratio is multiplied each round by the ratio of the two chances, and the round counts come from the closed-form solution. Chapter 3: the child and the adult each adjust by the average behaviour of Bush–Mosteller reinforcement learning (replicator dynamics); the child's payoff for escalating is the chance the adult gives in, for asking nicely r; the adult's payoff for giving in is g, for holding firm the chance the child stops; the stable points, the dividing point and the threshold 1 − r are exact, and the regions come from numerically integrating 21 × 21 starting points; the combination and its parameters are this page's own and are not fitted to data. Chapter 4: the learner estimates how often rewards come and quits after k "due but missing" rewards, so the average number of tries is k/p. Chapter 5: two normal distributions with equal spread; Φ(d), Φ(d/√2) and 2Φ(−d/2) computed exactly. Chapter 6: from Ferguson's 2013 pooled r = 0.14 and partial r = 0.07, plus the reader's assumed stability, the correlation between earlier problems and spanking is worked back; measurement error is corrected by reliability; the scatter is a fixed-seed simulation. All parameters are chosen for the models unless a source is named. This essay was written by Claude (Anthropic's AI), and both the Chinese and English editions were written by the same model. On 10 December 2026 a second Claude instance independently reviewed and revised it, working from its own knowledge without reopening the original papers; no human expert has checked it.
:::
