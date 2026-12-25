---
lang: en
title: Why People Conform: Asch, Milgram and the Bystander Effect
desc: A third of the answers in Asch's line experiment followed an obviously wrong majority. This essay separates the two reasons people conform — information in other people's choices, and not wanting to stand out — with five hands-on models of group size, bystanders and pluralistic ignorance; then it rereads Milgram, explains why the Stanford Prison Experiment is not evidence, and shows how a committed minority flips a majority.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.n: {v}
u.pct: {v}%
u.x: {v}×
u.of12: {v} / 12
na: —
:::

# Why We Go Along with Others {#hero}

::: strings
kicker: Psychology & Cognition · Social Psychology · A long essay you can play with
:::

When everyone in the room gives the wrong answer,<br>why is it so hard to say "that's not right"? {.sub}

The boss finishes presenting a plan, people nod one after another, you nod too, and only in the corridor afterwards do you hear three colleagues mutter that the plan won't work. Someone collapses on the street, a ring of people forms, and each of them waits for someone else to call for help. There is a long queue outside a shop, so you join it. **Going along with others is sometimes laziness, sometimes good sense and sometimes fear. From the outside the three look identical, but they lead to very different places. How do you tell them apart, and how do you not go along when it matters?** Chapter 1 starts with Asch's line experiment, and you can sit in that room yourself. Chapter 2 separates the two reasons people conform. Chapter 3 covers Milgram's shock experiments and what turned up in the archives decades later. Chapter 4 explains why the Stanford Prison Experiment can't be used as evidence. Chapter 5 asks about bystanders: do more people mean less help? Chapter 6 is about rooms where everyone privately disagrees and assumes everyone else agrees. Chapter 7 shows why discussion makes a group more extreme. Chapter 8 asks how a minority changes a majority. Chapter 9 sorts these experiments by how they fared when redone. Chapter 10 is the frontier of conformity online, and Chapter 11 is about getting a room to voice disagreement. {.lead}

This essay was written by AI, from existing knowledge under an "output first" rule; the figures quoted from books and papers were not each re-checked, and a separate AI reviewer will check them. Each model is a toy, scaled down: the numbers come from code on the page, several models have their parameters fitted to published experiments, and each chapter's last paragraph says what the model leaves out. It helps to know a little probability first ([[bayes-updating|Bayes updating]]). Information cascades and herding are covered in [[why-markets-go-mad#ch5|Chapter 5 of How Long Can a Price Stay Wrong?]], thresholds and avalanches in [[how-small-choices-become-big-patterns#ch2|Chapter 2 of How Small Choices Become Big Patterns]], and the replication record of behavioural science in [[why-we-choose-badly#ch7|Chapter 7 of Why We Choose Badly, Predictably]]; here they are linked, not re-taught. {.note}

## Asch's lines: a third of the answers followed the wrong majority {#ch1}

::: strings
toc: Asch's lines
:::

When everyone around you gives the same wrong answer to an obvious question, a sizeable share of people go along with it; but the going-along is spread very unevenly between people: some never follow, and some follow almost every time. {.law}

Around 1951 the psychologist Solomon Asch invited male students at several American colleges to take part in a "visual judgement" experiment. One card showed a standard line; another showed three lines of different lengths. There was only one question: which of the three is the same length as the standard? The task was so easy that people answering alone almost never got it wrong: in the control group, who answered on their own, the error rate was under one per cent.

::: diagram dg-card keys=dg.card
cap: Figure 1. One of Asch's trials. The standard line is on the left; only one of the three on the right matches it. Everyone else in the room worked for Asch and had agreed to give the same wrong answer on certain trials. Drawn to scale, with lengths in the style of Asch's cards.
aria: Diagram: a standard line on the left and three comparison lines A, B and C on the right, of which B matches the standard; below, a row of heads, all of whom say A
std: Standard
q: Which line matches the standard?
a: A
b: B
c: C
says: Everyone before you says: A
you: You
:::

But you were not alone in the room. There were seven to nine others, all of them Asch's confederates. Everyone answered aloud in seating order, and you sat next to last. On the first rounds everyone got it right and the mood was relaxed. Then on the third round the first person looked at the cards and gave a plainly wrong answer. So did the second. So did the third, the fourth, and all the rest. Now it was your turn.

In 1956 Asch published the full report: 123 participants, each facing 12 "critical" trials on which the majority answered wrongly in unison. On those trials, {=ch1.mean}% of the answers went along with the wrong majority. That number went into almost every psychology textbook, usually summarised as "a third of people conform". The summary gets one thing wrong: {=ch1.mean}% is a share of **answers**, not a share of **people**. Asch himself reported that about a quarter of his participants never went along once in 12 trials, while at the other end a few went along nearly every time.

The model below puts these two facts together. Suppose each person has their own "rate of yielding" π: people with a small π rarely go along, people with a large π often do, and π varies across the population following a shape called the **beta distribution**. The number of times a person yields in 12 trials then follows a **beta-binomial distribution**. It has two parameters, which Asch's two numbers pin down exactly: an average yielding rate of {=ch1.mean}%, and 25% of people who never yield.

::: lab ch1-model
model.title: Sit in Asch's room
model.how: Try it yourself first: pick a condition, press "Start", see what the people before you say, then click the line you think is right. After 12 trials you'll see how many times you went along. The bars below show what the model says about this condition: what share of people go along 0, 1, … 12 times. The white triangle marks you. Switch conditions and watch the bars change.
ctl.cond: Condition
opt.one: 1 person against you
opt.two: 2 people
opt.three: 3 people
opt.seven: 7, unanimous
opt.ally: 7 with 1 ally
btn.start: Start / restart
btn.a: Pick A
btn.b: Pick B
btn.c: Pick C
task.aria: A line-judgement trial: a standard line on the left and lines A, B and C on the right; a row of circles above stands for the other people in the room, each showing the answer they gave
cv.aria: Bar chart: the horizontal axis is how many of the 12 critical trials a person went along with the wrong majority, from 0 to 12; the vertical axis is the share of people; a white triangle marks your count
cv.x: Times yielded out of 12
cv.y: Share of people
cv.you: You
task.std: Standard
task.you: You
read.never: Never went along
read.atl1: Went along at least once
read.all: Went along all 12 times
read.me: Your count
me.idle: Not started yet. Pick a condition and press "Start".
me.trial: Trial {i} of 12. Everyone before you has answered. Your turn.
me.done: Done. You went along with the wrong majority <em>{k}</em> times out of 12. In this condition, about {r} of the people in the model went along fewer times than you.
say: In the "{c}" condition, {m} of answers on each critical trial follow the wrong majority on average; {n} of people never go along, {a} go along at least once, and {l} go along all 12 times.
:::

The default is Asch's main condition, a unanimous majority of seven. The bars form a lopsided U: the tallest bar is at zero, the {=ch1.never}% who never went along at all; then the bars fall, and at the far right they rise again, with about {=ch1.all}% going along all 12 times. Nobody told the model about those two ends; it inferred them from the two averages, and Asch's report does say that a few people went along on almost every trial. In between is the large group who sometimes went along and sometimes didn't: {=ch1.atl1}% went along at least once. So "a third of people conform" is wrong, and "a third of answers conform" is right: most people trusted their own eyes on most trials, but most people also wavered at least once.

Asch then varied the conditions to see what was doing the work. With just one person contradicting you, hardly anyone went along: the error rate was only 3.6%. With two it rose to 13.6%; with three it jumped to 31.8%; adding more people after that made almost no difference. The real switch was **unanimity**: if just one of the seven confederates gave the correct answer, errors fell to about a quarter, 5.5%. If that partner later "defected" back to the majority, conformity came back. Later researchers found that even a partner wearing thick glasses, who obviously couldn't see the lines properly, reduced conformity; breaking the unanimity was itself what helped. Switch to "7 with 1 ally" and the share who went along at least once falls from {=ch1.atl1}% to {=ch1.allyAtl1}%.

::: diagram dg-size keys=dg.size
cap: Figure 2. The error rates Asch reported (the share of answers on critical trials that followed the wrong majority). As opponents go from one to three, errors climb fast and then barely change; with a single ally, they fall back to a low level. Bars drawn to scale.
aria: Five horizontal bars: 1 opponent 3.6%, 2 opponents 13.6%, 3 opponents 31.8%, 7 unanimous 36.8%, 7 with one ally 5.5%
r1: 1 opponent
r2: 2 opponents
r3: 3 opponents
r7: 7 unanimous
ra: 1 ally
v1: {=dg.size.one}%
v2: {=dg.size.two}%
v3: {=dg.size.three}%
v7: {=dg.size.seven}%
va: {=dg.size.ally}%
f: Three is enough; unanimity matters more than numbers
:::

How robust is this? In 1996 Bond and Smith pooled 133 studies using Asch's paradigm in 17 countries and found two things. First, in the United States conformity had been declining steadily since the 1950s. Second, in societies classed as "collectivist", conformity was on average higher than in "individualist" ones. Earlier, Perrin and Spencer in Britain reran the study in 1980 with science and engineering students and got just 1 conforming answer out of 396 critical trials; they called Asch's result "a child of its time". But when they later used different participants and confederates, conformity came back. Taken together: the Asch effect is real, but its size is not a constant. It depends on who is there, the era, the society, and what is at stake in the answer.

There is one more fact textbooks tend to skip. When Asch wrote about his own work, he stressed the opposite side: two-thirds of the answers were independent, and most people told the truth under pressure. A 1990 paper asked outright why textbooks had turned a study about independence into a study about conformity. Both readings use the same numbers; they just look at different ends of the bars.

The model assumes each person's rate of yielding stays the same over the 12 trials and that trials don't affect one another; real participants grew more uneasy as the trials went on, and some may have "made up for" a few yieldings by holding firm once. The beta distribution is just a convenient shape: fixing it with two numbers does not prove the population really looks like this, and carrying the main condition's spread over to the other conditions is this essay's assumption. {.take}

## Two reasons: fear of standing out, and thinking others know more {#ch2}

::: strings
toc: Two reasons
:::

People go along with others for two different reasons. In one, other people's choices carry information, and following them may make you more likely to be right. In the other, you don't want to stand out, so you say what they say without necessarily believing it. The first changes your mind even in private; the second appears only when you are being watched. {.law}

In 1935 the Turkish-American psychologist Muzafer Sherif ran an experiment that was the reverse of Asch's. He took people into a pitch-dark room with a small, stationary point of light on the wall. Stare at it for a while and the light seems to "move". This is an illusion of the eye (the autokinetic effect); how far it seems to move varies a lot from person to person, and there is no right answer. Sherif first had people estimate the movement alone several times, then in twos and threes, taking turns to say their estimates aloud. After a few rounds the estimates within a group drew together into a "group norm". The crucial step came next: when people were tested alone again, they kept using that group norm. They weren't just echoing the others; they had actually been persuaded.

Asch's task was the opposite: the answer was plain to see. In interviews afterwards, most of the people who had gone along said they had "started to doubt their own eyes"; some said "I knew they were wrong, but I didn't want to be the odd one out"; only a very few said they had really seen it that way.

In 1955 Deutsch and Gerard gave the two reasons names: **informational influence** (others may know something I don't) and **normative influence** (wanting to be accepted, fearing rejection). They modified Asch's experiment so that participants answered anonymously instead of out loud. Conformity dropped clearly, but did not vanish. The part that dropped was normative; the part that remained was informational. A later study added a contrast: when the task was hard and there was a cash reward for being right, people followed others more, because others' answers really were useful; when the task was easy and there was a reward, people followed others less.

::: diagram dg-routes keys=dg.routes
cap: Figure 3. Two routes to conformity. Left: other people's choices are treated as evidence, private views change too, and the change persists when alone. Right: fear of rejection; people say what the group says, don't change privately, and stop when anonymous. Real conformity usually travels both routes. Schematic.
aria: Diagram: two columns. Left, informational influence: the task is ambiguous, others may know more, private views change, persists under anonymity. Right, normative influence: fear of standing out, only outward agreement, private views unchanged, drops under anonymity
h1: Informational
h2: Normative
a1: Task ambiguous or hard
a2: "Others may know"
a3: Private view changes
a4: Stays when anonymous
b1: Task clear, but watched
b2: "Don't be the odd one"
b3: Says yes, thinks no
b4: Drops when anonymous
ea: Sherif's light
eb: Asch's lines
:::

Informational influence is not stupid. When everyone in a group has a bit of information of their own, the majority view is often more reliable than your judgement alone; that is the logic of the [[when-crowds-are-wise#ch2|"wisdom of crowds"]] ([[same-votes-different-winner#ch9|Condorcet's jury theorem]]). The catch is a condition the logic depends on: **each person's judgement has to be formed independently**. If the people later in line are just copying those earlier, ten voices may have a single source. The model below calculates this exactly.

::: lab ch2-model
model.title: A whole group disagrees with you: whom should you believe?
model.how: There are only two possible answers. "Your accuracy" is how often your own look is right. N people in the room say something different from you; k of them judged independently and the rest are repeating someone else. Drag the sliders and watch the probability that the majority is right. Each dot in the chart is the result for a different value of k; the red dashed line is 50%.
ctl.qy: Your accuracy
ctl.qo: Each independent judge's accuracy
ctl.n: People who disagree with you, N
ctl.k: Of them, independent judges k
cv.aria: Dot chart: the horizontal axis is the number of independent judges k, from 0 to N; the vertical axis is the probability that the majority is right; a red dashed line marks 50%; the current k is shown in gold
cv.x: Independent judges, k
cv.y: Chance the majority is right
read.now: Chance the majority is right
read.all: If all N are independent
read.one: If there is only 1 source
read.flip: Sources needed before you should follow
say.follow: Of these {n} people, {k} are independent sources, and the chance the majority is right is <em>{p}</em>. Going along here is good reasoning.
say.stay: Of these {n} people, only {k} are independent sources, and the chance the majority is right is only <em>{p}</em>. The headcount looks large, but the information is small: trusting your own eyes makes more sense.
:::

The default case: you are 90% sure of what you saw, each independent judge is right 70% of the time, and seven people unanimously disagree with you. If all seven worked it out independently, the chance the majority is right is {=ch2.p7}%, and you should change your answer. But if only one of the seven looked for himself and the other six are repeating him, the seven voices amount to a single piece of information, the chance the majority is right is only {=ch2.p1}%, and you should hold your ground. It takes {=ch2.kflip} independent sources to tip the balance towards the majority.

Use the same model on Asch's room. If you and everyone else are right 99% of the time, then with one person disagreeing, it's a coin toss which of you is right; with two independent people disagreeing, the chance that they are right is already {=ch2.asch2}%. In other words, **if** seven strangers really did each look independently, switching to their answer is not mathematically absurd. That is what makes Asch's experiment genuinely hard: the participants had no reason to suspect a set-up, so both "I've misjudged it" and "seven people have all misjudged it at once" were hard to believe. Some of those who went along were afraid; some were making a reasonable inference whose premise had been rigged.

The model also explains how following the crowd goes wrong. When the people later in line see that the first few all chose the same side, following them may well be the rational thing to do; but then their choice no longer contains their own information, and the people after them see a growing headcount with no growth in information. This is an **information cascade**. Its exact model, and why a single piece of news can turn the whole line around, has a hands-on version in [[why-markets-go-mad#ch5|Chapter 5 of How Long Can a Price Stay Wrong?]], which this essay doesn't rebuild.

The model has only two answers and equally accurate independent judges, and you know how many of them are independent; in real life you usually don't. Kelman in 1958 also split conformity into three levels: compliance (for rewards and punishments), identification (wanting to be like a group) and internalisation (actually believing it). The two routes here are only the coarsest division. For how much luck decides which song becomes a hit once people see what others chose, see [[why-some-things-go-viral#ch5|Why Do Some Things Go Viral?, chapter 5]]. {.take}

## Milgram's shock experiments, and the rereading {#ch3}

::: strings
toc: Milgram, reread
:::

Asked step by step by an authority that seems legitimate, most ordinary people will do something they were sure beforehand they would never do. But how large "most" is depends heavily on whether the authority is in the room, how close the victim is, whether anyone nearby refuses, and whether the participants actually believe it is real. {.law}

In the summer of 1961 Stanley Milgram, a young assistant professor at Yale, placed newspaper ads in New Haven for participants in "a study of memory and learning", paying four dollars plus fifty cents for carfare. Those who came were postal workers, teachers, salesmen and labourers, aged 20 to 50. They came two at a time and drew lots for who would be "teacher" and who "learner"; the draw was rigged, and the genial middle-aged accountant who became the "learner" was Milgram's confederate.

The learner was strapped into a chair in the next room with electrodes on his wrist. The teacher sat at a shock generator with 30 switches from 15 to 450 volts in steps of 15, labelled from "Slight Shock" up to "Danger: Severe Shock", with the last two marked only "XXX". Every time the learner made a mistake, the teacher had to press the next switch up. The shocks were fake and the learner's cries were recorded: groans from 75 volts, at 150 volts shouting to be let out and complaining about his heart, after 300 volts pounding on the wall and refusing to answer, and after 330 volts, silence.

Whenever the teacher hesitated, the experimenter in a grey lab coat used four set prods, in order: "Please continue." "The experiment requires that you continue." "It is absolutely essential that you continue." "You have no other choice, you must go on." If the teacher still refused after all four, the session ended.

Before the experiment, Milgram asked psychiatrists to predict the outcome; they expected only about one person in a thousand to go all the way. In fact, in the condition where the learner's cries could be heard through the wall, 25 of 40 people (62.5%) went all the way to 450 volts.

Milgram went on to run more than twenty variations with over seven hundred participants in total, usually 40 per condition. The variations are more informative than the headline result.

::: diagram dg-milgram keys=dg.milgram
cap: Figure 4. The share of people who went all the way to 450 volts in several of Milgram's conditions, 40 people each. The closer the victim, the more distant the authority, and the more peers who refuse first, the less obedience. Figures from Milgram's 1974 book; bars drawn to scale.
aria: Seven horizontal bars: learner in next room, only pounding heard 65%; cries heard through wall 62.5%; learner in same room 40%; teacher must hold learner's hand on the plate 30%; experimenter gives orders by phone 22.5%; moved to an ordinary office building 47.5%; two peers refuse first 10%
r1: Remote, pounding
r2: Voice through wall
r3: Same room
r4: Hand on the plate
r5: Orders by phone
r6: Office building
r7: Two peers refuse
v1: {=dg.mil.remote}%
v2: {=dg.mil.voice}%
v3: {=dg.mil.prox}%
v4: {=dg.mil.touch}%
v5: {=dg.mil.phone}%
v6: {=dg.mil.office}%
v7: {=dg.mil.peers}%
f: 40 people in each condition
:::

Line the conditions up and the pattern is clear. The closer the victim, the fewer people went to the end: when the teacher had to press the learner's hand onto the shock plate, only 30% did. The more distant the authority, the less obedience: when the experimenter left the room and gave orders by phone, it fell to 22.5%, and quite a few people quietly pressed lower switches than they were told to. The strongest factor was peers: when two other "teachers" (also confederates) refused to continue one after the other, only 10% went to the end. It is the same thing as Asch's ally: refusing alone is hard, and much easier once someone else has refused. When the study moved from Yale to an ordinary office building in a commercial district, without Yale's name, 47.5% still went to the end: the university's prestige did some of the work, but not all of it.

**The other side of the archive.** In 2012 the Australian psychologist Gina Perry published *Behind the Shock Machine*. She listened to the session recordings in the Yale archive and tracked down former participants and their families. She pointed out several things. First, the experimenter did not always stick to the four prods; at times he pushed repeatedly and improvised, in some sessions going well beyond the "stop after four" rule. Second, in Milgram's own follow-up questionnaire a sizeable share of participants said they had doubted whether the shocks were real; later reanalysis of those questionnaires found that the more people believed the shocks were real, the more likely they were to stop. Third, many participants were not told the truth until long afterwards. None of this overturns "many people obey", but it makes "65% of ordinary people would electrocute a stranger" doubtful: some of those who went to the end may have done so precisely because they thought it couldn't really be hurting anyone.

Another rereading comes from Haslam and Reicher. They noticed that the only real order among the four prods was the fourth, "you have no other choice", and that almost everyone who heard it stopped. They argued that people kept pressing not out of blind obedience to commands, but because they identified with the experimenter's project of "doing something important for science", which they called **engaged followership**. People were contributing to a cause they accepted, not mechanically carrying out orders.

**Can it be redone?** The version that goes to 450 volts would not pass an ethics review today. In 2009 the American psychologist Jerry Burger found a compromise: go only as far as 150 volts, the moment the learner first shouts "let me out". Milgram's data showed that the great majority of those who passed that point went on to the end, so 150 volts is a key fork in the road. Burger screened out people who might be harmed and told participants they could leave at any time and still be paid. 70% were willing to go past 150 volts, against 82.5% in Milgram's comparable condition; the difference was small and not statistically significant. In 2017 a team in Poland ran a similar study with lower voltages and reported that most people pressed the highest button.

The redone studies point the same way: in a carefully designed situation, most people will do something uncomfortable when an authority asks. What they can't tell us is how much of that share survives outside the lab, and whether "obedience" is blind compliance, trust, or identification. Milgram is often used to explain the Holocaust, and he drew the analogy himself. But between an experiment lasting a quarter of an hour, with someone standing by taking responsibility, and a system lasting years, with ideology, peer pressure and room to choose, lies a very long distance.

This chapter has no model: the obedience figures are counts from a handful of classic studies, and this essay just draws them to scale. With only 40 people per condition, the 95% confidence interval around a share is roughly plus or minus 15 percentage points wide; when two conditions differ by ten points, don't treat the difference as certain. {.take}

## Why the Stanford Prison Experiment doesn't count {#ch4}

::: strings
toc: Stanford Prison Experiment
:::

For a study to count as evidence, its participants' behaviour has to come from the situation itself, not from what they guessed, or were told, the researcher wanted to see. The archives of the Stanford Prison Experiment show that the guards were steered and the participants knew what they were acting out, so it was a thought-provoking demonstration, not an experiment showing that "good people in a bad situation turn bad". {.law}

In August 1971 Philip Zimbardo, a psychology professor at Stanford, built a "prison" in the basement of the psychology building. From the students who applied he picked about two dozen young men judged psychologically healthy and divided them by coin toss into guards and prisoners, paying 15 dollars a day, for a planned two weeks. The prisoners were "arrested" at home by real police, put in leg chains and smocks, and called only by number. Within days some of the guards were increasingly humiliating the prisoners, with roll calls in the night, push-ups as punishment and solitary confinement; one prisoner broke down emotionally and was released early. On the sixth day Christina Maslach, who had just finished her PhD and came to visit, objected strongly, and Zimbardo then ended the experiment.

For decades this story was one of the most famous lessons in psychology classes: it isn't the people who are bad, it's the situation. It was always questioned, and after 2018 the questions became evidence from the archive.

::: diagram dg-spe keys=dg.spe
cap: Figure 5. The Stanford Prison Experiment: the story as told, and the record in the archive. Top, the classroom version; bottom, what Le Texier and others assembled from the Stanford archive, recordings and later interviews. Schematic.
aria: Diagram: two sections. The story as told: guards became cruel on their own, prisoners really broke down, the researchers only watched, the situation decides everything. The archive: guards were told before the start to create fear, a prisoner said his breakdown was partly faked, the harshest guard said he was imitating a film character, participants could guess the hypothesis
h1: The story as told
h2: The archive and later interviews
a1: Guards turned cruel on their own
a2: Prisoners truly broke down
a3: Researchers only watched
a4: The situation decides all
b1: Guards were told to create fear
b2: A prisoner says he partly faked it
b3: Harshest guard copied a film role
b4: Many could guess the hypothesis
:::

**What the archive holds.** The French scholar Thibault Le Texier published a book in 2018 (its French title means *History of a Lie*) and an English paper in *American Psychologist* in 2019. He went through the recordings, notes and documents in the Stanford archive and showed the following. Before the experiment the guards attended an orientation at which Zimbardo told them they could make the prisoners feel fear, powerlessness and control; the research assistant playing "warden" gave the guards suggestions, and some of the rules were proposed by the research team; and several guards said afterwards that they believed the researchers wanted them to be tough, and acted accordingly. The most cited, harshest guard said in later interviews that he was imitating the prison captain in the film *Cool Hand Luke*. The prisoner who was released early told a journalist in 2017 that his breakdown was partly an act, because he wanted to get out early to study for exams.

**Demand characteristics.** In 1962 the psychologist Martin Orne described a problem: people taking part in an experiment pick up cues about "what the researcher wants to see", and often go along with it. These cues are called **demand characteristics**. In 1975 researchers showed a description of the Stanford study to students who had not taken part; most of them correctly guessed what the study was trying to show and how the guards were "supposed" to behave. A 2007 study also found that when a recruitment ad said "a psychological study of prison life", the people who applied scored higher on scales of aggressiveness and authoritarianism, so even "ordinary people chosen at random" needs a discount.

**What happens when you do it differently.** In 2002 Reicher and Haslam in Britain, working with the BBC, ran a similar "prison study" under much tighter ethical oversight. The guards did not become brutal; instead they hesitated and were reluctant to use their power, while the prisoners formed a united group, and later the power structure reversed. Their conclusion: people don't automatically turn bad by putting on a uniform; what matters is whether a group identifies with a particular identity and with the direction its leaders propose. That study was also run only once and has its own critics, but at least it shows that "the situation automatically makes people bad" is not the only possible outcome.

Zimbardo responded to his critics, saying the study was never a standard controlled experiment but a "demonstration", and that most of the guards' behaviour had not been specifically instructed. That is in fact the heart of the matter: a demonstration with no control group, where the researcher himself served as "prison superintendent" and the participants knew the direction of the research, can raise questions but cannot answer them. It belongs in a discussion as a story, not in a textbook as evidence.

This chapter also has no model. The point is a lesson in method: a study's conclusion can be only as strong as its design. Demand characteristics and steering by the researcher are a common risk in the classic experiments of social psychology; Asch's and Milgram's studies are not entirely free of them either, only less exposed. {.take}

## Bystanders: do more people mean less help? {#ch5}

::: strings
toc: The bystander effect
:::

In the lab, feeling that "someone else is here too" makes each person less likely to help, and the more people, the less each one acts. But "each person acts less" is not the same as "nobody helps": real street footage shows that in the great majority of conflicts somebody steps in, and the more bystanders there are, the more likely it is that someone does. {.law}

In March 1964 Kitty Genovese, aged 28, was murdered outside her apartment building in Queens, New York. Two weeks later a front-page story in *The New York Times* reported that 38 neighbours had watched or listened for more than half an hour without one of them calling the police. The story of the "38 witnesses" shook America and became a symbol of urban apathy. Investigations decades later found it badly wrong: very few people saw clearly what was happening, most heard only some noise and didn't know what it was, at least one person did call, and a neighbour went down and held her until the ambulance came. In 2007 Manning, Levine and Collins wrote in *American Psychologist* that the parable itself was a "fact" in need of correction.

But that inaccurate news story inspired a set of very careful experiments. In 1968 Darley and Latané invited students in New York to a group discussion held over an intercom, each in a separate small room, speaking in turn. Participants believed the group had 2, 3 or 6 members; in fact all the other voices were recordings. During the discussion, one person began stammering that he was having a seizure, begged for help, and then went silent. The researchers recorded how quickly the participant left the room to report it.

When participants believed they were the only one who could hear, 85% reported it before the voice was cut off; when they believed one other person could hear, 62%; when they believed four others could hear, only 31%.

In another experiment the same year, smoke poured through a vent into a room where people were filling in a questionnaire. Alone, 75% went out to report it within a few minutes; with two confederates who acted unconcerned, only 10% reported it; among groups of three real participants, someone reported it in 38% of groups. The last result shows that even without actors, three people watching each other's calm can make each of them think "it's probably nothing".

Latané and Darley called this the **bystander effect** and proposed three causes: **diffusion of responsibility** (with others here, it isn't necessarily my job), **evaluation apprehension** (fear of looking foolish or misjudging), and **pluralistic ignorance** (others aren't panicking, so it must be fine; that is the subject of Chapter 6). The model below deals only with the first.

::: lab ch5-model
model.title: Responsibility split into shares
model.how: Suppose a person alone acts within the critical few minutes with probability 85% (Darley and Latané's figure). With n bystanders, each person's sense that "this is mine to deal with" is divided by n to the power a. The gold line is the probability that each person acts; the cyan line is the probability that at least one person acts (assuming all n are real people deciding on their own). The white dots are the three measured figures from 1968. Drag a and n.
ctl.n: Bystanders, n
ctl.a: Diffusion strength, a
cv.aria: Line chart: the horizontal axis is the number of bystanders from 1 to 20; the vertical axis is probability; the gold line is the probability each person acts, the cyan line the probability at least one acts; three white dots are Darley and Latané's 1968 data
cv.x: Bystanders
cv.each: Each person acts
cv.some: At least one acts
cv.dl: 1968 measured
read.each: Chance each person acts
read.some: At least one acts
read.fit: a fitted to the 3 points
read.n: Bystanders
say.one: One person present: the chance of acting is simply {e}.
say.flat: a = {a}: each person's chance of acting falls to {e}, yet the chance that at least one acts is still <em>{s}</em>. Responsibility is shared out evenly: the more people, the less each acts, and the total help neither rises nor falls.
say.up: a = {a}: each person acts with probability {e}, and the chance that at least one acts rises to <em>{s}</em>. The diffusion isn't strong enough; more people actually makes help more likely.
say.down: a = {a}: each person's chance of acting drops to {e}, and the chance that anyone acts drops to <em>{s}</em>. This is "the more people, the less help".
:::

Start with the fit. Fix the tendency of a lone person with the 85%, assume each person's tendency is divided by n (that is, a = 1), and the model gives {=ch5.p2}% with two people and {=ch5.p5}% with five, almost exactly the measured 62% and 31%. Let the computer search for the best a between 0 and 3 and it finds {=ch5.a}. In other words, for this experiment the plainest assumption, "each person carries 1/n of the responsibility", is enough to explain the data.

Now something the model tells us that the experiment didn't measure directly. With a = 1, the chance that at least one person acts **doesn't change with the number of people**: it stays at {=ch5.some}%. The more people, the less each acts, but the extra people exactly make up for it. To get "the more people, the less help" you need a greater than 1, responsibility splitting faster than headcount grows; to get "the more people, the more help" you need a less than 1. Set a to 0.5: with five people each person still acts with probability {=ch5.e5h}%, and the chance that at least one acts rises to {=ch5.s5h}%.

Note that in Darley and Latané's experiment, each group really had only one real person; what they measured was the reaction of **each individual**, not whether "anyone in this group helped". News reports often mix the two up.

**What the street looks like.** In 2011 Fischer and colleagues pooled 105 independent effect sizes from bystander research, covering more than seven thousand participants. They found the bystander effect does exist in the lab but weakens markedly in clearly dangerous emergencies (for instance with a perpetrator present, or a victim facing physical harm). Their explanation: the more obvious the danger, the less room for the misreading that "it's probably nothing", and another person present means another potential helper to act with. In 2019 Philpot, Liebst, Levine and colleagues analysed CCTV footage from three cities, Amsterdam, Lancaster in England and Cape Town: in 219 real public conflicts, in roughly nine out of ten at least one bystander intervened, and the more bystanders were present, the more likely someone was to intervene.

::: diagram dg-smoke keys=dg.smoke
cap: Figure 6. From lab to street. The two groups on the left are the 1968 experiments: the share who reported falls when "others are present". On the right, CCTV from three cities in 2019: someone stepped in in about nine out of ten of the 219 conflicts. The lab measured individuals, the footage looks at whole groups; the two kinds of figure can't be compared directly. Bars drawn to scale.
aria: Diagram: vertical bars. Intercom study: alone 85%, one other 62%, four others 31%. Smoke study: alone 75%, two unconcerned confederates 10%. CCTV footage: someone intervened in about 90% of conflicts
g1: Intercom
g2: Smoke
g3: CCTV
l1: Alone
l2: +1
l3: +4
l4: Alone
l5: Actors
l6: Helped
f: Each person acting less is not nobody acting
:::

This fits the model: as long as a is not above 1, each person holding back does not make the whole crowd stand idle. The footage has its own limits: it sees only conflicts that happen in front of a camera, and it can't know what each bystander was thinking. But it is enough to show that stories like "38 people coldly looking on" are the exception, not the rule.

The model assumes each person decides independently, but real bystanders watch each other (Chapter 6), move once one person moves (the ally effect of Chapters 1 and 8), and in danger give each other courage; 85% is a figure from one experiment, and in a different situation even the rate at which a lone person acts will change. {.take}

## Everyone thinks everyone else agrees {#ch6}

::: strings
toc: Pluralistic ignorance
:::

In a group where most people privately disapprove of some practice, each person sees that nobody else objects, concludes that they alone disapprove, and stays quiet; the silence in turn becomes, in everyone else's eyes, evidence that "everybody approves". This is pluralistic ignorance. It can last a long time, and it can collapse overnight. {.law}

Hans Christian Andersen's "The Emperor's New Clothes" is about exactly this: everyone sees that the emperor has no clothes, and everyone assumes that everyone else sees clothes. The social psychologists Katz and Allport gave the phenomenon a name in 1931: **pluralistic ignorance**.

The most cited modern study comes from Princeton. In 1993 Prentice and Miller asked undergraduates two questions: how comfortable are you with the heavy drinking on campus, and how comfortable do you think the average Princeton student is? Students generally believed "others" were more comfortable than they themselves were. In other words, most were privately a little uneasy, yet each thought the others were enjoying it. Following students over a semester, they found that men's attitudes gradually moved towards the majority view they *believed* existed: a mistaken estimate slowly pulled people's real views along with it.

::: diagram dg-pi keys=dg.pi
cap: Figure 7. Pluralistic ignorance. Ten people in a room; seven privately disapprove (red), but all anyone sees is ten silent faces, so each thinks "I'm the only one who disapproves". Schematic.
aria: Diagram: the top row shows what ten people think, seven red for disapproval and three grey for approval; the bottom row shows what everyone can see, ten silent grey faces
inner: What they think
outer: What everyone sees
red: Disapprove
grey: Approve or silent
f: Each thinks: only I disapprove
:::

There is an example on a much larger scale. In 2020 the economists Bursztyn, González and Yanagizawa-Drott reported in the *American Economic Review* that in Saudi Arabia the great majority of young married men privately supported their wives working outside the home, but clearly underestimated how much other men like them supported it. When the researchers showed some of them the true results of an anonymous survey, those men became more willing to sign their wives up for a job-matching service, and months later the wives in those households were more likely to have applied and interviewed for jobs. A mistaken estimate of "what others think" was corrected, and behaviour moved. The same goes for paying into a common pot: many people give according to what they expect others to give; see [[why-strangers-cooperate#ch6|Why Strangers Cooperate, chapter 6]].

You can look at this kind of situation with Granovetter's threshold model (the model itself is covered in [[how-small-choices-become-big-patterns#ch2|Chapter 2 of How Small Choices Become Big Patterns]]): each person who privately disapproves has a "threshold", and speaks up only once the share of people openly objecting reaches it. There is one extra layer here: nobody can see what others think, only whether they have spoken.

::: lab ch6-model
model.title: A roomful of silence
model.how: Of a hundred people, some privately disapprove of a practice. Each of them has a threshold for speaking up: once the share of people openly objecting reaches it, they speak. The grid at the top is the hundred people: solid red have spoken, hollow red disapprove but stay silent, grey approve. The cobweb chart below steps to the point where the room finally settles. Press "Anonymous poll" to let everyone see the true share at once.
ctl.d: Share who privately disapprove
ctl.mu: Average threshold
ctl.b: A minority who speak regardless
btn.poll: Anonymous poll: show the true share
btn.quiet: Back to nobody speaking
cv.aria: At the top, a ten-by-ten grid of a hundred people, coloured by whether they object and whether they have spoken; below, a cobweb chart whose horizontal axis is the share openly objecting now and vertical axis the share in the next round; where the curve meets the diagonal is where the room settles
cv.x: Share openly objecting now
cv.y: Next round
read.d: Privately disapprove
read.v: Openly object
read.seen: Seem to approve
read.tip: Committed minority to break the silence
tip.never: Can't be broken
say.quiet: {d} privately disapprove, but only {v} object openly, so the room appears <em>{s}</em> in favour. All anyone sees is everyone else's silence.
say.poll: The poll revealed the true share, {d}. Seeing so many others like themselves, nearly all who disapprove speak up: open objection settles at <em>{v}</em>.
say.fail: The poll revealed the true share, {d}, but that isn't enough: people with high thresholds don't see enough to speak, the room slides back into silence, and open objection falls to <em>{v}</em>.
say.tipped: {b} speak up no matter what, and that is enough to set off the others: open objection climbs all the way to <em>{v}</em>.
:::

By default 70% privately disapprove and the average threshold is 35%. Starting from a room where nobody has spoken, only a tiny number with very low thresholds speak up; open objection is just {=ch6.quiet}%, and the room appears {=ch6.seen}% in favour. Press "Anonymous poll": everyone suddenly sees that seven in ten feel the same way, nearly everyone who disapproves crosses their threshold, and open objection rises to {=ch6.poll}%, and stays there; it doesn't slide back. The same people with the same views have two stable states: everyone silent, or everyone open. The only difference is whether people **know** what the others think.

This is also why such silence can collapse so suddenly. Nobody has to be persuaded to change their mind; people only have to see one another. Drag "a minority who speak regardless" to the right: at around {=ch6.tip}%, this committed group is enough to set off the others step by step, with no poll needed.

But revealing the truth doesn't always work. Drag "privately disapprove" to one half: the poll shows 50%, but that isn't enough for those with high thresholds; some speak and some don't, and the room slides back into silence step by step. Breaking pluralistic ignorance needs enough real disagreement, or low enough thresholds.

**The same mechanism is used to sell things.** The psychologist Robert Cialdini called deciding what to do by watching what others do **social proof**. In 2008 Goldstein, Cialdini and Griskevicius ran an experiment in a hotel: when the card in the bathroom said "please reuse your towels for the environment", about 35% of guests reused them; when it said "most guests who stayed here reused their towels", about 44%; when it said "most guests who stayed in this room…", slightly more. However, a later replication in Germany didn't find the effect, and the influence of such "descriptive norm" messages is smaller and less stable than first reported. Larger-scale evidence comes from home energy reports in the United States: telling households "you use more electricity than your neighbours" reduced use by about 2% on average. Two per cent isn't much, but across millions of households it is a real number. The research also found that telling people only "how much the average household uses" led homes that had been using less to **increase** their use towards the average; adding a smiley face of approval removed this "boomerang". Describing "what others do" and expressing "what is right" are two different messages.

The model's thresholds follow a bell curve, people see the share of the whole room who have spoken, and everyone can see everyone; real people see only those near them, and thresholds shift with time and consequences. "Two stable states" depends on the shape of the threshold distribution; if the average threshold is very low, the room can't stay silent at all. One public sentence can sometimes break such a silence; see [[what-is-common-knowledge#ch9|What Is Common Knowledge?, chapter 9]]. {.take}

## Discussion makes groups more extreme {#ch7}

::: strings
toc: More extreme after talking
:::

When a group that already leans one way talks it over, the group as a whole moves further in that direction, and its members' views also move closer together. One reason is simple: most of the new arguments you hear in the discussion come from the side you already leaned towards. {.law}

In 1961 Stoner, a master's student at MIT, found that when people first answered a set of "how much risk to take" dilemmas on their own and then discussed them in groups to reach a consensus, the group decisions were riskier than the average of the individual answers before discussion. This became known as the "risky shift", and for a while it was thought to be a general law: groups take more risks than individuals. But later research found that on some items discussion made groups more cautious. In 1969 Moscovici and Zavalloni found that after discussion French students' liking for de Gaulle grew stronger, and so did their dislike of Americans. The rule was revised: discussion moves a group further in **the direction it already leaned**. This is called **group polarisation**.

A clear modern example is an experiment in Colorado in 2005. Researchers brought together ordinary residents of two cities, liberal-leaning Boulder and conservative-leaning Colorado Springs, split each city's residents into small groups of five or six, and had them discuss global warming, affirmative action and civil unions for same-sex couples. After discussion the Boulder groups became more liberal on all three issues and the Colorado Springs groups more conservative; disagreement within each group shrank, while the gap between the two cities grew.

Psychologists have two explanations. One is **social comparison**: everyone wants to be a little "better" than the group average, and on finding during discussion that others are more extreme than they are, they move forward. The other is **persuasive arguments**: discussion exchanges reasons, and in a group that already leans one way, most of the reasons come from that side. A 1986 meta-analysis concluded that both mechanisms operate and the second is the larger. The model below is the simplest version of the second.

::: lab ch7-model
model.title: Pool what everyone knows
model.how: On some question there are a number of arguments for and a number against. Each group member knows only some of them (each argument is known to a member with probability s). A member's lean = arguments for they know − arguments against they know. After discussion, any argument known to anyone in the group is known to everyone. The top row is each member's lean before discussion, the bottom row the whole group's lean after; the vertical lines are expected values. Drag the sliders and press "New group".
ctl.pro: Arguments for
ctl.con: Arguments against
ctl.s: Chance a person knows an argument, s
ctl.g: Group size
btn.run: New group
cv.aria: Two rows of dots: the top row is each member's lean before discussion, the bottom row the group's shared lean after; the horizontal axis is lean, negative for against and positive for; the gold vertical line is the expected lean before, the cyan line the expected lean after
cv.x: Lean (arguments for − against)
cv.before: Before
cv.after: After
read.before: Average lean before
read.after: After
read.factor: Amplified by
read.known: Argument known to at least one
say.lean: Average lean before discussion {b}, after <em>{a}</em>: the group has moved {x} as far in the direction it already leaned. Nobody was pressured; people just heard more of the majority side's reasons.
say.flat: Equal numbers of arguments for and against: discussion makes everyone know more, but the average lean doesn't move. Group polarisation needs an existing lean.
:::

The default is 12 arguments for and 6 against, each known to a person with probability 30%, in groups of five. Before discussion, each person knows on average 3.6 arguments for and 1.8 against, an average lean of {=ch7.before}. After discussion, each argument is known to at least one person with probability {=ch7.known}%, and the group's shared lean becomes {=ch7.after}, amplified {=ch7.factor} times. Nobody was persuaded to "please" anyone; everyone just laid their cards on the table, and there were more cards for than against. Press "New group" a few times to see a second effect: before discussion the members differ widely, after it the whole group has one voice, which is the "disagreement within groups shrank" part of the Colorado experiment.

Make the arguments for and against equal and discussion no longer moves the average lean. This shows that group polarisation is not some magic of discussion itself but a result of **who is in the group**: a group made up only of similar people exchanges reasons from only one side. It is the same point as the model in Chapter 2: a group of similar people are not independent sources of information.

"Groupthink" is another idea often mentioned alongside. The psychologist Irving Janis analysed policy failures such as the Bay of Pigs in 1972 and argued that tight-knit decision groups whose leader declares a position early and who are cut off from outside views suppress dissent. The idea has been very influential, but later empirical tests have supported only parts of it; it is better used as a checklist of warning signs than as a proven law.

The model weighs every argument equally, members share everything and hide nothing, and there's no social comparison; in real discussions the arguments of those who speak first or have higher status are heard more, and some arguments known to only one person never get said at all (group decision research calls this "hidden profiles"). For whether people also move apart when each reads the evidence alone, see [[why-we-believe-wrong-things#ch3|Confirmation Bias and the Dunning–Kruger Effect, chapter 3]]. {.take}

## How a minority changes a majority {#ch8}

::: strings
toc: Minority influence
:::

A majority makes people conform through numbers; a minority, through consistency and persistence, makes people think again. Minority influence often shows up not in public but in private, later, and on related questions; and once a committed minority reaches a certain size, a whole group's convention can flip. {.law}

Asch studied how a majority overwhelms an individual. In 1969 the French social psychologist Serge Moscovici turned the question round: can a minority influence a majority? He had groups of six look at a series of blue slides and name the colour. Two of the six were confederates. In the "consistent" condition, both always said "green"; in the "inconsistent" condition they said green sometimes and blue other times.

The result: the consistent minority led to 8.42% "green" answers among the real participants, and about a third of participants said green at least once; the inconsistent minority had almost no effect, 1.25%; in the control group with no confederates it was 0.25%. Eight per cent doesn't sound like much, but it was about something anyone could see was blue. More interesting was a follow-up test: in a private colour-discrimination task, people who had been exposed to the consistent minority placed the blue–green boundary further towards "green".

::: diagram dg-minority keys=dg.minority
cap: Figure 8. Moscovici and colleagues' blue–green slide experiment of 1969: the share of participants' answers that said "green". A consistent minority had an effect; an inconsistent one had almost none. Bars drawn to scale.
aria: Three horizontal bars: two confederates always saying green 8.42%, sometimes green and sometimes blue 1.25%, no confederates 0.25%
r1: Always "green"
r2: Green or blue
r3: No minority
v1: {=dg.min.cons}%
v2: {=dg.min.inc}%
v3: {=dg.min.ctl}%
f: Consistency is a minority's only strength
:::

In 1994 Wood and colleagues pooled nearly a hundred studies of minority influence and found a stable pattern: a minority has little effect on what people say in public, and a clearer effect on private, indirect and delayed measures. People don't want to stand with the minority in public, but in private they do think over its arguments. The psychologist Charlan Nemeth also ran a series of experiments showing that hearing genuine minority dissent leads people to consider more possibilities and find more answers in later tasks, while a group member **assigned** to argue against (a "devil's advocate") was clearly less effective than someone who really disagreed.

How does a minority flip a whole group? The threshold model of Chapter 6 shows it: a small group who speak up no matter what, once they reach a certain share, can set off those with higher thresholds step by step. In 2018 Centola and colleagues reported an online experiment in *Science*: groups of a few dozen people were paired off repeatedly to name a face, with a reward for matching, and soon the whole group used the same name. The researchers then added a small "committed minority" who insisted on a different name. When the committed minority reached about 25%, the whole group's naming flipped; below that it had almost no effect. The figure depends on the setup and is not a universal constant, but the existence of a tipping point is what threshold models predict. In Chapter 6's model, the tipping point under default settings is {=ch6.tip}%.

The ally effect belongs here too. In Asch's room, with one ally present, the share of people who went along fell from {=ch1.atl1}% to {=ch1.allyAtl1}% (Chapter 1); in Milgram's experiment, when two peers refused first, only 10% went to the end (Chapter 3). The most direct effect of a minority is not to convince the majority, but to let others with private doubts know: I'm not the only one.

Minorities don't always win. If the persistent minority is seen as stubborn or odd, or as "outsiders", its influence is discounted; and real social movements also involve organisation, resources and timing, far more than one experiment can explain. {.take}

## Which experiments held up {#ch9}

::: strings
toc: What held up
:::

The most famous experiments in social psychology were done between the 1950s and the 1970s, with small samples, mostly of American male students, and many details known only from the researchers' own reports. In recent years they have been redone and reread: some effects remain, but smaller than before or only under conditions; some conclusions have been overturned by the archives. {.law}

This chapter doesn't re-teach the arithmetic behind the replication crisis (small samples, multiple comparisons, publication bias); it is explained, with hands-on models, in [[why-we-choose-badly#ch7|Chapter 7 of Why We Choose Badly, Predictably]] and [[how-we-know-what-causes-what#ch6|Chapter 6 of How Do We Know What Causes What?]]. Here we just sort this essay's topics.

::: diagram dg-ledger keys=dg.ledger place=wide
cap: Figure 9. How several classic findings in this essay stand after being redone and reread (as of 2026). The grouping is this essay's summary; details are in the text.
aria: Three-part list. Held up: Asch-type conformity, the tendency to obey, diffusion of responsibility in the lab, pluralistic ignorance, group polarisation. Smaller or conditional: the size of conformity across eras and cultures, Milgram's exact percentages, the bystander effect in danger, towel-style social proof messages. Not evidence: the Stanford Prison Experiment, the 38 apathetic witnesses, the universal risky shift
h1: Held up
h2: Smaller, or conditional
h3: Not usable as evidence
a1: Asch-type conformity
a2: Tendency to obey
a3: Diffusion (lab)
a4: Pluralistic ignorance
a5: Group polarisation
b1: How big conformity is
b2: Milgram's percentages
b3: Bystanders in danger
b4: Towel-style messages
c1: Stanford Prison Exp.
c2: 38 silent witnesses
c3: Universal risky shift
f: The more dramatic the story, check the record
:::

**What held up.** Asch-type conformity appeared across 133 studies in 17 countries (Chapter 1). The tendency to obey is still visible in partial replications such as Burger's in 2009 and the Polish study of 2017 (Chapter 3). The bystander effect in the lab is present on average in Fischer's 2011 meta-analysis (Chapter 5). Pluralistic ignorance has been measured again and again, about drinking, gender attitudes, workplace norms and much else, and there are field experiments in which correcting the mistaken estimate changed behaviour (Chapter 6). Group polarisation is one of the most stable findings in social psychology (Chapter 7).

**Smaller or conditional.** The size of conformity is not a constant: it fell over the decades in the United States, varies a great deal between societies, and is larger when the task is ambiguous and the answer public (Chapters 1 and 2). Milgram's "65%" depends on the specific conditions, and the archive shows the experimenter's prods were not uniform and not all participants believed the shocks were real (Chapter 3). In dangerous real conflicts the bystander effect weakens, and can even reverse into "more people, more help" (Chapter 5). Social proof messages like "most guests reused their towels" have smaller effects than first reported, and some replications found none (Chapter 6). Minority influence shows up mainly on private and indirect measures (Chapter 8).

**Not usable as evidence.** The Stanford Prison Experiment had no control group, its guards were steered, and its participants could guess the hypothesis (Chapter 4). The report of "38 apathetic witnesses" was badly wrong (Chapter 5). "Groups always take more risks than individuals" has been replaced by group polarisation: the direction depends on where the group already leaned (Chapter 7).

A shared lesson: what held up best in these experiments is usually the **structure**, not the **number**. "Unanimity matters more than numbers", "one ally makes refusing easy", "each person acting less is not nobody acting", "silence gets misread as agreement": these regularities appear again and again across eras and populations, while specific shares like "a third of people" or "65% of people" depend heavily on the details of that particular room.

One more point: many of these classic experiments would not pass an ethics review today. Asch's deception was relatively mild; Milgram put some participants through intense distress, for which Diana Baumrind criticised him in 1964; the ethical problems of the Stanford study were more serious still. Research today leans more on gentler designs, observation of the real world (such as CCTV footage) and large online experiments, which is the subject of the next chapter. For another famous figure, “90% accurate from watching couples argue”, and how it did on new couples, see [[what-couples-arguments-predict#ch3|Can Arguments Predict Divorce?, chapter 3]]. {.take}

## The frontier: conformity online {#ch10}

::: strings
toc: The frontier
:::

Research on conformity has moved from the lab to the internet: likes, ratings, shares and recommendation algorithms make "what others do" visible at every moment, countable, and open to manipulation; researchers can run randomised experiments on millions of people, and the question has shifted from "do people conform?" to "how much does visible conformity get amplified across a network?". {.law}

Each item below is dated and sourced and sorted into three groups: established findings, demonstrated methods or measurements, and claims by one party or matters still in dispute. The large online experiments themselves (MusicLab, the feed-algorithm studies) are covered more fully in [[how-small-choices-become-big-patterns#ch7|Chapter 7 of How Small Choices Become Big Patterns]]; here we take only what bears on conformity.

### Established {#h.est .sub3}

- **Social influence makes success more unequal and less predictable.** Salganik, Dodds and Watts (2006, *Science* vol. 311) built a music download site; more than fourteen thousand participants were randomly assigned to eight "worlds" in which they could see others' download counts, or to a control group that couldn't, with 48 unknown songs. When download counts were visible, popular songs became more popular and unpopular ones less so, and the same song ranked very differently in different "worlds": which songs became hits was to a large extent early luck. {#e1}
- **One random up-vote snowballs.** Muchnik, Aral and Taylor (2013, *Science* vol. 341) ran a randomised experiment on about a hundred thousand comments on a news-aggregation site: giving a comment one random up-vote made the next reader about a third more likely to up-vote it, and months later those comments' average ratings were about a quarter higher; a random down-vote, by contrast, was corrected by later readers. Herding in online ratings is asymmetric: following the crowd upwards is easier. {#e2}
- **Social information online can change behaviour offline.** Bond and colleagues (2012, *Nature* vol. 489) ran a randomised experiment on about 61 million Facebook users on the day of the 2010 US congressional elections: users who saw "your friends have voted" with friends' photos voted at a slightly higher rate than those who saw only a voting reminder; the researchers estimated the message brought about three hundred thousand or more extra votes, directly and through friends. The effect on each person is tiny; multiplied by tens of millions it is not. {#e3}

### Demonstrated {#h.demo .sub3}

- **Experimental evidence for a critical minority.** Centola, Becker, Brackbill and Baronchelli (2018, *Science* vol. 360) found in an online naming game that once a committed minority reached about 25%, the group's convention flipped (Chapter 8). The figure varies with the setup, but the experiment was the first to see the tipping point that theory predicted under controlled conditions. {#d1}
- **Street footage instead of the lab.** Philpot and colleagues (online in 2019; in print in 2020, *American Psychologist* vol. 75) used 219 CCTV recordings from three cities to study bystanders in real conflicts (Chapter 5), opening a line of research that needs no deception of participants. {#d2}
- **Changing the feed algorithm need not change attitudes.** In July 2023 researchers working with Meta published a set of experiments on the 2020 US election in *Science* and *Nature*. One switched tens of thousands of users' feeds from algorithmic ranking to reverse-chronological order for three months: the time users spent and what they saw changed, but no significant change in political attitudes or polarisation was detected. The researchers themselves cautioned that three months may be too short, and that the experiment can't say what algorithms have done to society over the past decade. {#d3}
- **Fake reviews explicitly banned.** In August 2024 the US Federal Trade Commission adopted a rule banning the buying and selling of fake reviews and testimonials and the suppression of negative reviews, in force from October that year (FTC announcement). Reviews are used as social proof, so faking them is regulated as a form of deception. {#d4}

### Claims and disputes {#h.claim .sub3}

- **How big are "echo chambers"?** A popular view holds that social media shuts people into echo chambers where they hear only like-minded voices, driving up polarisation. Many measurement studies have found that most people's news sources are less segregated than imagined, with only a small minority highly concentrated; on the other hand, a 2018 randomised experiment on Twitter (Bail and colleagues, *PNAS*) found that having people follow accounts from the opposing political side for a month made some of them more extreme. How far networks amplify the group polarisation of Chapter 7 is still debated. {#c1}
- **AI that agrees with you.** Since 2023 several research teams (including researchers at Anthropic, in an October 2023 preprint) have reported that large language models tend towards "sycophancy": once a user states a view, the model is more likely to agree, even dropping an answer that was originally correct. The reverse question, whether people talking to an AI treat it as a "majority" to follow, and whether an AI's consistent answers work like Asch's confederates, is under study, with no reliable large-scale conclusion yet. {#c2}
- **Is online conformity normative or informational?** A like count can be information that "many people think it's good", or pressure because "everyone can see whether you like it". Researchers have tried to separate the two with anonymous and public settings, but the results depend on the platform and topic, with no single answer (Chapter 2). {#c3}

## Getting a room to voice disagreement {#ch11}

::: strings
toc: Getting a room to disagree
:::

{.qs}
- **Write first, then talk.** Before a meeting discusses a judgement, have everyone write down their own estimate or view independently, then reveal them. This protects the most valuable thing in Chapter 2's model: independent sources of information. Seven answers written separately are worth far more than seven answers given one after another. {#q1}
- **Let the most senior person speak last.** Once the leader has declared a view, those who follow are no longer hearing a question but an answer (Chapters 3 and 7). The chair can start with the most junior person. {#q2}
- **You can be the ally.** In Asch's room, a single person telling the truth cut conformity to about a quarter of what it had been (Chapter 1). If you have doubts, saying so does more than express yourself: it gives others who are hesitating a way out (Chapter 8). {#q3}
- **Take an anonymous reading.** If you suspect a rule is one that "nobody actually likes", a single anonymous vote may be enough to collapse the silence (Chapter 6); but be ready to find that you were wrong. {#q4}
- **In an emergency, name someone.** "Somebody call an ambulance!" is said to everyone, and so to no one; "You in the blue jacket, please call an ambulance" puts the responsibility in one person's hands (Chapter 5). {#q5}
- **Real dissent beats pretend dissent.** Assigning someone to argue the other side helps a little, but less than someone who genuinely disagrees (Chapter 8); rather than casting an actor, make room for real disagreement and make sure it doesn't cost the person who voices it. {#q6}

In a sentence: going along with others isn't necessarily wrong; what goes wrong is not knowing whether you are following information or just other people's silence. {#sum .sum}

::: footer
**Sources.** S. Asch, Effects of Group Pressure upon the Modification and Distortion of Judgments, 1951; Opinions and Social Pressure, Scientific American 193(5), 1955; Studies of Independence and Conformity, Psychological Monographs 70(9), 1956. R. Bond, P. Smith, Culture and Conformity, Psychological Bulletin 119(1), 1996. S. Perrin, C. Spencer, The Asch Effect: A Child of Its Time?, Bulletin of the BPS, 1980. R. Friend, Y. Rafferty, D. Bramel, A Puzzling Misinterpretation of the Asch "Conformity" Study, European Journal of Social Psychology 20(1), 1990. V. Allen, J. Levine, Social Support and Conformity, JESP 7(1), 1971. M. Sherif, A Study of Some Social Factors in Perception, Archives of Psychology 27(187), 1935. M. Deutsch, H. Gerard, A Study of Normative and Informational Social Influences, JASP 51(3), 1955. R. Baron, J. Vandello, B. Brunsman, JPSP 71(5), 1996. H. Kelman, Compliance, Identification, and Internalization, Journal of Conflict Resolution 2(1), 1958. S. Bikhchandani, D. Hirshleifer, I. Welch, JPE 100(5), 1992.

S. Milgram, Behavioral Study of Obedience, JASP 67(4), 1963; Obedience to Authority, 1974. D. Baumrind, American Psychologist 19(6), 1964. G. Perry, Behind the Shock Machine, 2012. S. A. Haslam, S. Reicher and colleagues, papers on "engaged followership", 2012 onwards. J. Burger, Would People Still Obey Today?, American Psychologist 64(1), 2009. D. Doliński and colleagues, Social Psychological and Personality Science, 2017. C. Haney, C. Banks, P. Zimbardo, Interpersonal Dynamics in a Simulated Prison, 1973. T. Le Texier, Histoire d'un mensonge, 2018; Debunking the Stanford Prison Experiment, American Psychologist 74(7), 2019. M. Orne, On the Social Psychology of the Psychological Experiment, American Psychologist 17(11), 1962. A. Banuazizi, S. Movahedi, American Psychologist 30(2), 1975. T. Carnahan, S. McFarland, PSPB 33(5), 2007. S. Reicher, S. A. Haslam, Rethinking the Psychology of Tyranny: The BBC Prison Study, BJSP 45(1), 2006.

J. Darley, B. Latané, Bystander Intervention in Emergencies: Diffusion of Responsibility, JPSP 8(4), 1968. B. Latané, J. Darley, Group Inhibition of Bystander Intervention in Emergencies, JPSP 10(3), 1968. R. Manning, M. Levine, A. Collins, The Kitty Genovese Murder and the Social Psychology of Helping, American Psychologist 62(6), 2007. P. Fischer and colleagues, The Bystander-Effect: A Meta-Analytic Review, Psychological Bulletin 137(4), 2011. R. Philpot, L. Liebst, M. Levine, W. Bernasco, M. Lindegaard, Would I Be Helped?, American Psychologist 75(1), 2020. D. Katz, F. Allport, Students' Attitudes, 1931. D. Prentice, D. Miller, Pluralistic Ignorance and Alcohol Use on Campus, JPSP 64(2), 1993. L. Bursztyn, A. González, D. Yanagizawa-Drott, Misperceived Social Norms: Women Working Outside the Home in Saudi Arabia, AER 110(10), 2020. M. Granovetter, Threshold Models of Collective Behavior, AJS 83(6), 1978. R. Cialdini, Influence, 1984. N. Goldstein, R. Cialdini, V. Griskevicius, A Room with a Viewpoint, JCR 35(3), 2008. G. Bohner, L. Schlüter, PLoS ONE, 2014. H. Allcott, Social Norms and Energy Conservation, Journal of Public Economics 95, 2011. P. W. Schultz and colleagues, The Constructive, Destructive, and Reconstructive Power of Social Norms, Psychological Science 18(5), 2007.

J. Stoner, master's thesis, MIT, 1961. S. Moscovici, M. Zavalloni, JPSP 12(2), 1969. D. Schkade, C. Sunstein, R. Hastie, What Happened on Deliberation Day?, California Law Review 95, 2007. D. Isenberg, Group Polarization: A Critical Review and Meta-Analysis, JPSP 50(6), 1986. E. Burnstein, A. Vinokur, JESP 13, 1977. I. Janis, Victims of Groupthink, 1972. S. Moscovici, E. Lage, M. Naffrechoux, Influence of a Consistent Minority, Sociometry 32(4), 1969. W. Wood and colleagues, Minority Influence: A Meta-Analytic Review, Psychological Bulletin 115(3), 1994. C. Nemeth and colleagues, EJSP 31(6), 2001. D. Centola and colleagues, Experimental Evidence for Tipping Points in Social Convention, Science 360, 2018. M. Salganik, P. Dodds, D. Watts, Science 311, 2006. L. Muchnik, S. Aral, S. Taylor, Social Influence Bias, Science 341, 2013. R. Bond and colleagues, A 61-Million-Person Experiment, Nature 489, 2012. A. Guess and colleagues, How Do Social Media Feed Algorithms Affect Attitudes and Behavior?, Science 381, 2023. C. Bail and colleagues, PNAS 115(37), 2018. M. Sharma and colleagues, Towards Understanding Sycophancy in Language Models, arXiv, 2023. US Federal Trade Commission announcement of its rule on fake reviews, August 2024.

**Models.** Chapter 1: the number of times each person yields on 12 critical trials follows a beta-binomial distribution, whose two beta parameters are fixed exactly by an average yielding rate of 36.8% and 25% of people who never yield; the other conditions keep the same spread and use only Asch's reported average error rates; the trials you take are designed in the style of Asch's cards, with lengths that are not the originals. Chapter 2: two candidate answers, even prior odds, posterior odds = (qo/(1 − qo))^k × (1 − qy)/qy, exact Bayes. Chapter 5: a lone person acts with probability 1 − e^(−Λ), with Λ backed out of 85%; with n people, each acts with probability 1 − e^(−Λ/n^a), and at least one with 1 − e^(−Λ·n^(1−a)); a is fitted to the three measured points by least squares. Chapter 6: Granovetter's threshold model with normally distributed thresholds, open objection v' = b + (d − b)Φ((v − μ)/σ), iterated from 0 or from d to a fixed point; the critical minority is found by bisection. Chapter 7: persuasive-arguments model, expected lean before s(P − C), after (1 − (1 − s)^g)(P − C); the dots are one sample with a fixed seed. The figures in Figures 2, 4, 6 and 8 come from the original studies and are drawn to scale. All other parameters are chosen for the models; random numbers use fixed seeds. This essay was written by Claude (Anthropic's AI) and has not yet been reviewed by a human.
:::
