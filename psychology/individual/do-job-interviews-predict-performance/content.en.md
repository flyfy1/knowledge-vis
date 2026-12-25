---
lang: en
title: Do Job Interviews Predict Performance? What Structured Interviews Change · A Hands-on Essay
desc: How well do job interviews predict performance? What a structured interview is, why its validity was revised in 2022, and where interviewer bias comes in.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
:::

# Do Job Interviews Predict Performance? What Structured Interviews Change {#hero}

::: strings
kicker: Psychology · Individual differences · A Hands-on Essay
:::

Half an hour with a stranger:<br>how much does it really tell you? {.sub}

**A free conversation tells you little about how somebody will do the job, and feeling sure is no sign of being right. An interview in which everybody gets the same job-related questions and the answers are marked on a written scale tells you clearly more. It still leaves most of the difference between people unexplained.** On a scale where 0 is blind guessing and 1 is perfect foresight, a 2022 review puts the average at 0.19 for the first kind and 0.42 for the second. An older table, still widely quoted, says 0.38 and 0.51. This essay explains what such numbers mean, why they were lowered, what structure adds, and what is still in dispute. {.lead}

You need no statistics to read this. The essay was written by an AI. The research figures come from the papers listed at the end; several I could read only as abstracts, and I say so where I use them. The settings in the models are my own unless marked. Research describes averages over many people and jobs. This page is not a guide to passing interviews, and it is not advice on whom to hire or on the law. {.note}

## How accurate is a job interview? What a correlation of 0.4 means {#ch1}

::: strings
toc: How accurate is 0.4?
:::

An interview with a validity of 0.42 is far better than chance and far from certain. It improves the odds over many decisions. It cannot settle one. {.law}

The navigation app says you will arrive at 18:10. Some days it is 18:05, some days 18:30. Nobody calls the app useless. An interview is a forecast too, and the fair question is how far off it tends to be, and how often.

Researchers score many applicants at the interview, wait, and then collect ratings of their work. The two columns of numbers give one correlation, which this field calls the **validity** of the interview. To see what clouds of points with different correlations look like, use the slider in [[regression-correlation#step0|Regression & Correlation, step 0]]. Here I will translate the number into people.

Take two applicants at random. If the interview's validity is 0.42, the one with the higher score will turn out to be the better worker {=ch1.pair}% of the time (assuming, as in Figure 1, bell-shaped scores and a straight-line relation). At 0.19 it is {=ch1.pairU}%. A coin gives 50%.

Now hire only the top fifth by interview score, and ask how many of them do better than the middle applicant would have done:

::: diagram dg-picks keys=dg.picks
cap: Figure 1. Of 100 people hired from the top fifth of the scores, how many do better than the middle applicant (to scale; worked out for bell-shaped scores and a straight-line relation).
aria: Three bars out of 100. Picked by lot, 50. Free conversation with validity 0.19, 61. Structured interview with validity 0.42, 74. A short line in each bar marks half.
no: Picked by lot
loose: Free conversation (0.19)
tight: Structured interview (0.42)
half: half
:::

So the better interview turns 50 into {=ch1.half}. It also means that {=ch1.miss} of the 100 do worse than the middle applicant, although the interview was a good one and nobody made a mistake.

There is another common translation: square the number. 0.42 squared is about 0.18, so interview scores account for about {=ch1.r2}% of the differences in later performance, and 0.19 for about {=ch1.r2u}%. Both translations are correct. The square sounds hopeless and the picture of 100 people sounds rather good, which is a reason to ask for both.

**What the 0.42 is.** It is an average over many studies and many jobs. "Performance" mostly means a supervisor's rating. Before any correction, the averages behind 0.42 and 0.19 were about 0.32 and 0.13; they were raised mainly because supervisors' ratings are themselves unsteady. Chapter 5 shows the steps. {.take}

## Why is "I am a good judge of people" not evidence? {#ch2}

::: strings
toc: "I am a good judge of people"
:::

A conversation nearly always produces a clear impression. It produces one even when the answers are random. {.law}

You meet somebody for coffee and after ten minutes you know what they are like. The feeling is quick and strong. The trouble is that it would be just as strong if you were wrong.

Dana, Dawes and Peterson tested this in 2013. In their first study, 76 students each interviewed another student for 20 minutes and then guessed that student's grades for one term. They also had the earlier grades, and they were told that these alone were the best predictor. For some interviewers, the person opposite secretly followed a rule in the second half: whether to say yes or no depended on the first letters of the last two words of the question. The answers had nothing to do with the truth.

The conversations went on as usual. Afterwards these interviewers rated the interview just as informative as the others did.

::: diagram dg-dana keys=dg.dana
cap: Figure 2. How closely three kinds of guess matched the real grades (to scale; 1 is a perfect match). In study 1 the interview made guesses worse. In study 2, where people only watched an interview, it made no clear difference. Dana, Dawes and Peterson 2013.
aria: Two groups of three bars. Study 1: earlier grades alone 0.65, guess without an interview 0.61, guess after an interview 0.31. Study 2: 0.37, 0.26 and 0.28.
one: Study 1: they held the interview
two: Study 2: they only watched it
prior: Earlier grades alone
without: Guess, no interview
with: Guess after an interview
:::

In the first study, guesses made after an interview were clearly worse than guesses made without one. The interviewers had a good clue, the earlier grades, and diluted it with a lively impression. In the second study this did not happen again: there the interview neither hurt nor helped. In a third, 57% of 169 students ranked even an interview with random answers above having no interview.

Two limits matter. These were students guessing grades, not managers hiring, and all the guesses concerned a handful of interviewed students, 7 grade records in the first study and 8 in the second. The part that carries over is the mechanism: **confidence comes from how well the story hangs together, not from how often such stories have been right.**

Experience at work does not repair this by itself, because the feedback is missing. You see the people you hired. You never see how the people you turned down would have done. If things go well you remember your judgement, and if they go badly you remember their bad luck; that is the habit described in [[why-we-believe-wrong-things#ch1|Confirmation Bias and the Dunning–Kruger Effect, chapter 1]].

Counting honestly is hard as well. Suppose that your interviews really have a validity of 0.42 and that you hire the top fifth. To have an 80% chance of seeing that in your own records you would need about {=ch2.n} hires, all rated in the same way. The reason is the one in [[hypothesis-testing#step4|Hypothesis Testing, step 4]]: a weak signal needs many cases. {.take}

## What is a structured interview? An example {#ch3}

::: strings
toc: What a structured interview is
:::

Structure means deciding beforehand what to ask, asking everybody the same, and marking each answer against a written scale before forming an overall view. {.law}

Imagine a school in which every pupil gets different exam questions, invented on the spot, and the teacher gives one mark at the end for the general feeling. Nobody would accept that as an exam. As an interview it is ordinary.

::: diagram dg-two keys=dg.two
cap: Figure 3. The same three people in two kinds of interview (schematic). Left: each conversation takes its own path and ends in a feeling. Right: the same questions, each answer marked at once, and the marks added up.
aria: Left, three dots with three crooked paths ending in a box "overall feeling". Right, three straight lines through four boxes, Q1 to Q4, each marked 1 to 5, ending in a box "sum of marks".
chat: Free conversation
set: Structured
feel: Overall feeling
sum: Sum of marks
:::

Structure is a matter of degree. In 1997 Campion, Palmer and Campion listed fifteen parts in which an interview can be more or less structured (I read the abstract). They fall into two groups. One is about **what is asked**: questions drawn from the work itself, the same ones for everybody, in the same order. The other is about **how it is judged**: each answer marked separately, on a scale with examples, by people who know how to use it. A "semi-structured" interview fixes the topics and leaves the rest open.

Here is one question written both ways. The job is invented: evening shift in a public library.

- **Loose.** "So, tell me about yourself. Do you like working with people?" {#x1}
- **Structured, about the past.** "Tell me about a time when two people needed your help at once. What did you do, and what happened?" {#x2}
- **Structured, about a situation.** "It is ten minutes to closing. One visitor's card does not work and another cannot find a child. What do you do first?" {#x3}

And a scale to go with the last one, written before anybody was interviewed: 1, deals with whoever spoke first; 3, turns to the child first but leaves the other visitor waiting without a word; 5, turns to the child first, tells the other visitor, and calls a colleague.

Without the scale the interviewer still marks the answer, but on a private scale that shifts during the day.

**The limit of this chapter.** The questions above are illustrations. I have not tested them, and a question that suits one job may tell you nothing in another. In China's civil-service exams, "structured interview" is the name of a set format with its own published rules. This page explains the principle and does not cover practice questions. {.take}

## What does structure add? Which interview questions tell you more {#ch4}

::: strings
toc: What structure adds
:::

More questions remove luck. They do not remove questions about the wrong thing. That sets a ceiling, and only better questions lift it. {.law}

One throw at a dartboard says little about a player. Twenty throws say a lot, provided the board is the one you care about. Twenty throws at the wrong board measure the wrong thing very precisely.

An answer to an interview question mixes three things: the skill the job needs; something lasting that the job does not need, such as smooth talking or a shared hobby; and the luck of that question on that day. Averaging over several questions wears down the third. It leaves the second untouched, because it is there every time.

A free conversation adds two more kinds of luck. If each person gets different questions, some get easier ones. If there is no scale, the same answer gets a different mark at four in the afternoon.

::: lab ch4-model
model.title: How many questions, and which?
model.how: Drag the number of questions and watch the gold dot climb towards the red line. Then drag "About the job": the red line itself moves. Tick the two boxes to take away the extra luck. All settings are mine, not measured values.
ctl.n: Number of questions
ctl.j: About the job, in one answer
ctl.h: Lasting, but not about the job
ctl.same: Same questions for everybody
ctl.scale: Marked on a written scale
cv.aria: A curve of accuracy against the number of questions, rising ever more slowly towards a ceiling; a second curve shows the same with structure
cv.x: number of questions
cv.y: match with job skill
cv.now: your interview
cv.full: with both boxes ticked
cv.cap: ceiling
read.acc: Match with job skill (1 is perfect)
read.right: Picks the more skilled of two
read.cap: Ceiling, however many questions
read.next: Gained by one more question
say.loose: Questions asked: {n}. The match with job skill is <em>{acc}</em>. With the same questions for everybody and a written scale, the same number would reach {full}.
say.full: Questions asked: {n}, with structure. The match with job skill is <em>{acc}</em>, and the ceiling is {cap}.
say.cap: You are close to the ceiling of <em>{cap}</em>. More questions of this kind add little. Only questions that are more about the job, or less about something else, would raise it.
:::

At the start, five questions reach {=ch4.def}. Ticking both boxes gives {=ch4.full}, about as much as asking ten loose questions ({=ch4.ten}). The ceiling stays at {=ch4.cap}. Raise "Lasting, but not about the job" to 30% and the ceiling falls to {=ch4.capH}, even with endless questions.

This is an old piece of test theory: accuracy grows with the number of independent questions, quickly at first, and stops at the share that is about the right thing. [[what-tests-measure#ch3|What Do IQ, Big Five and MBTI Tests Actually Measure?, chapter 3]] calls the two sides reliability and validity.

**Do not read the lab's numbers as validities.** They compare a score with the skill itself. The 0.42 of Chapter 1 compares a score with a supervisor's rating given later, and much happens in between: training, luck, the team, the supervisor. The model also assumes that the answers are independent. In real life, one good answer brightens the marks for the next, a leak known as the [[why-performance-ratings-go-wrong#ch2|halo effect]]. {.take}

## Why was the validity of interviews revised in 2022? {#ch5}

::: strings
toc: Why the numbers were lowered
:::

The interviews had not got worse. The 2022 authors argue that a standard correction had been applied to studies it did not fit, and they added newer studies. {.law}

A shop scale shows 280 grams. The seller says: this scale always reads low, so I add a bit; and you squeezed the bag, so I add a bit more. Each addition may be fair. But by now the price depends on the additions as much as on the scale.

The most quoted table on hiring methods is from Schmidt and Hunter, 1998. It gives 0.51 for structured interviews and 0.38 for unstructured ones. Neither was observed. They were reached in two steps, and Figure 4 shows both.

::: diagram dg-chain keys=dg.chain
cap: Figure 4. How the 1998 figures came about (to scale). Blue is what the studies saw. Violet is added because supervisors' ratings are unsteady. Red is added because only hired people were studied. Figures as set out by Sackett and colleagues, 2022.
aria: Two bars in three pieces. Structured: 0.28 observed, 0.37 after the first correction, 0.51 after the second. Unstructured: 0.21, 0.27 and 0.38.
s: Structured interviews
u: Unstructured interviews
seen: seen in the studies
rate: added for unsteady ratings
range: added for "only the hired"
:::

The first step is generally accepted, though its exact size is argued over. The second is called **correction for range restriction**, and Chapter 6 lets you try it. The idea is sound: if you study only people who were hired, you see less than there is.

In 2022 Sackett, Zhang, Berry and Lievens looked at how large that second addition had been. The factor for interviews, 1.47, came from 14 of 245 studies, and it was then applied to all of them. But many studies work differently. They interview people who **already have the job**, and who were once chosen in some other way. For those, the authors argue, the loss is usually small: if the old way of choosing and the new interview correlate at 0.5 or less, and more than one applicant in ten was hired, the spread of scores stays at about nine tenths or more, and the fair addition is at most about a tenth. Their conclusion was to leave the second addition out where nobody knows how large it should be.

Without the second addition, the old studies give 0.37 for structured interviews and 0.27 for unstructured ones. The authors then took a newer collection, by Huffcutt and colleagues, and worked it through again: the first correction for all of it, the second only for the roughly one quarter of studies that had followed applicants. That gave 0.45 and 0.18. Averaged by the number of people studied, **structured interviews went from 0.51 to 0.42 and unstructured ones from 0.38 to 0.19**. For unstructured interviews the newer studies pulled the figure down as well; the old 0.38 rested on only 9 studies with 531 people.

::: diagram dg-spread keys=dg.spread
cap: Figure 5. The 2022 averages and the range in which the middle 80% of settings are expected to fall (to scale). The upper end for unstructured interviews is my arithmetic from the published average and spread.
aria: Structured interviews: average 0.42, range 0.18 to 0.66. Unstructured interviews: average 0.19, range just below 0 to 0.39.
s: Structured
u: Unstructured
:::

Now look at the width of the bars. The authors themselves wrote in 2023 that 0.42 should be read as "0.42, plus or minus 0.24". The word "structured" covers very different interviews. Some of the better unstructured settings beat some of the weaker structured ones.

That is why this page prints no league table of hiring methods. In the same review, job knowledge tests average 0.40 and work samples 0.33, and their ranges lie inside this one. "Interviews are the best predictor" and "interviews do not work" can both be pulled from the same table.

**Not everybody accepts the revision.** In 2023 Oh, Le and Roth answered in the same journal, about studies of employees (abstract only). A link as high as 0.9 between the old way of choosing and the new interview is not implausible, they argue; hiring three in ten or fewer is not extreme; and the method the authors used understates the loss. Sackett and colleagues replied that they do favour correcting whenever the needed facts are known, that collections of studies usually lack them, and that they regard strong restriction as uncommon (abstract only). Ones and Viswesvaran also defended larger corrections, for mental ability tests. The newer collection shows how much hangs on this. In 2014 Huffcutt and colleagues had themselves got about 0.70 for the most structured interviews from it (abstract only), where Sackett's group gets 0.45. By the account of Sackett's group, which finds this not credible, they had assumed that employees were once picked from the top 5%. The studies are the same. What differs is mainly a guess about people nobody measured. For how pooled studies can mislead, see [[how-to-read-a-medical-study#ch7|How to Read a Medical Study, chapter 7]]. {.take}

## What happens when you only study the people who were hired? {#ch6}

::: strings
toc: Only the hired are seen
:::

Choosing people by a score hides how useful the score was. How much it hides depends on how they were chosen. {.law}

Suppose a basketball club takes only people over 1.95 metres. Inside the club, height will say little about who scores most. That does not mean that height does not matter. The people for whom it mattered most never got in.

Hiring does the same. The people with low interview scores are not there to be compared. So a study of employees finds a weaker link than there is among all applicants. It is a relative of [[numbers-lie#c3|survivorship bias]].

::: diagram dg-study keys=dg.study
cap: Figure 6. Two kinds of study (schematic). Left: applicants are chosen by the very interview under study. Right: the interview is tried out on people who were chosen long ago in another way.
aria: Two chains of boxes. Left: all applicants interviewed, only the best hired, performance compared. Much is hidden. Right: hired in another way, already at work, then interviewed and compared. Usually little is hidden.
new: With applicants
staff: With employees
all: All interviewed
cut: Top scores hired
later: Compare the hired
other: Hired another way
work: Already at work
ask: Interview, compare
big: much is hidden
small: usually little hidden
:::

::: lab ch6-model
model.title: What the researcher sees
model.how: Ten groups of applicants, from the lowest interview scores to the highest. Each column spans the middle 80% of later performance, and the gold part shows how many of the group were hired. The true link among all applicants is fixed at 0.42. Start with "by this interview", then press "in another way" and compare the red number with the true one.
ctl.mode: How people were hired
mode.direct: By this interview
mode.indirect: In another way
ctl.sr: Share of applicants hired
ctl.q: Link between the other way and this interview
ctl.U: Borrowed correction factor
cv.aria: Ten columns by interview score, each showing the spread of later performance; the gold part of each column is the share that was hired
cv.lo: lowest scores
cv.hi: highest
cv.x: interview score, in tenths
cv.y: later performance
cv.hired: hired
cv.mean: average of the group
read.truth: True link, all applicants
read.seen: Seen among the hired
read.own: Corrected with this study's own spread
read.lent: Corrected with the borrowed factor
say.all: Everybody was hired, so nothing is hidden: the link seen is the true one. The borrowed factor {U} turns it into <em>{lent}</em>.
say.hit: Among the hired the link looks like {seen}. The borrowed factor {U} brings it to <em>{lent}</em>, close to the truth. It happens to be near what this study needs, {need}.
say.over: Among the hired the link looks like {seen}. The spread of scores is still {left} of what it was, so this study needs a factor of only {need}. The borrowed {U} overshoots, to <em>{lent}</em>.
say.under: Among the hired the link looks like {seen}, because the spread of scores has shrunk to {left}. This study needs a factor of {need}. The borrowed {U} is not enough: <em>{lent}</em>.
:::

Hire the top fifth by the interview itself, and the spread of scores among the hired shrinks to {=ch6.left}% of what it was. A true link of 0.42 then looks like {=ch6.seen}. Anybody who studied only the hired would call the interview nearly useless.

Now press "In another way", with a link of 0.3 between the two methods. The spread stays at {=ch6.ileft}%, and the link seen is {=ch6.iseen}: hardly anything is hidden. The borrowed factor of 1.47 turns this into {=ch6.ilent}. That is the overshoot the 2022 paper complained about.

The formula is not at fault. In the lab, the green number is right at every setting, because the study's own spread is known. The authors wrote in 2023 that they do not question the formula, only the way it has been used. Their critics point to the other end of the slider. Set the link to 0.9, as if people had been hired by a near copy of this interview, and the spread falls to {=ch6.nleft}% and the link seen to {=ch6.nseen}. How often real studies look like that is exactly what the two sides disagree about.

**What the lab assumes.** Scores are bell-shaped and the relation is a straight line. The other way of hiring tells something about performance only through what it shares with the interview; if it carries information of its own, the green number is no longer exact. And everybody who gets an offer accepts it, which in real life the best do not always do. {.take}

## How many interviewers do you need, and should they sit together? {#ch7}

::: strings
toc: How many interviewers?
:::

Interviewers who share a room agree more. They also share its accidents. Agreement is not the same as accuracy. {.law}

Three friends watch the same film together and all call it brilliant. Three others see it on different evenings, in different moods, and two of them like it. The first group agrees more. The second tells you more about the film.

Huffcutt, Culbertson and Weyhrauch pooled 125 figures in 2013 (abstract only). Interviewers who sat on the same panel agreed at 0.74. Interviewers who met the same candidate in separate conversations agreed at 0.44.

::: diagram dg-room keys=dg.room
cap: Figure 7. One conversation heard by three people, or three conversations (schematic). The numbers are average agreement between two interviewers, from Huffcutt and colleagues 2013.
aria: Left: one room with one candidate and three interviewers, agreement 0.74. Right: three rooms, each with the candidate and one interviewer, agreement 0.44.
panel: One room
apart: Separate rooms
cand: candidate
int: interviewer
:::

It is tempting to conclude that panels are better. But think about what the panel shares. If the candidate slept badly, all three saw it. If the first question happened to suit them, all three enjoyed the answer. The gap between 0.74 and 0.44 is, at least in part, **the accident of that one conversation**. The authors make a similar point in the terms of their field: figures like the panel's leave out some of the sources of error, and should not be taken as the measure of an interview. The rest of a mark belongs to the interviewer alone.

::: lab ch7-model
model.title: Three people in one room, or three rooms
model.how: Every mark is divided into three parts: what this person shows in every conversation, what belongs to this one conversation, and the interviewer's own taste. At the start the first two match the published agreements (0.44, and 0.44 + 0.30 = 0.74). Drag the number of interviewers and compare the two curves.
ctl.k: Number of interviewers
ctl.t: Shown in every conversation
ctl.c: Belongs to this conversation
ctl.goal: Accuracy wanted
cv.aria: Two curves of accuracy against the number of interviewers; the panel curve flattens early under its ceiling, the curve for separate conversations keeps rising
cv.x: number of interviewers
cv.y: match with what is always shown
cv.apart: separate rooms
cv.panel: one room
cv.goal: wanted
read.agree: Agreement: one room / separate
read.panel: Accuracy, one room
read.apart: Accuracy, separate rooms
read.need: Interviewers needed, separate
read.needP: Interviewers needed, one room
never: never
say.one: With a single interviewer there is no difference between the two: <em>{apart}</em>.
say.same: Here the two ways are almost equal ({panel} and {apart}), because little depends on the one conversation.
say.gap: In one room {k} interviewers agree more ({ap} against {as}), and yet they reach only {panel}. In separate rooms they reach <em>{apart}</em>. However many people join the panel, it cannot pass {cap}.
:::

One interviewer reaches {=ch7.one}. Three in separate rooms reach {=ch7.a3}, three in one room {=ch7.p3}, and no panel of any size passes {=ch7.cap}. In separate rooms the second interviewer adds most and each further one less; reaching 0.9 takes {=ch7.need}.

The curve for separate rooms is the same Spearman–Brown arithmetic as in [[why-performance-ratings-go-wrong#ch3|Why Performance Reviews Go Wrong, chapter 3]], where the rater's own share is taken apart. The panel's flat curve is the rule from [[bayes-updating#step3|Bayes, step 3]]: the same evidence, heard by three people, is still one piece of evidence. Courts meet it too; see [[how-courts-decide#ch7|How Courts Decide, chapter 7]]. It is also the rule for crowds whose errors are alike, in [[when-crowds-are-wise#ch4|The Wisdom of Crowds, chapter 4]]. With the settings at the start, the errors of two panel members are {=ch7.like}% alike, so a panel of any size is worth no more than {=ch7.worth} separate interviewers. If interviewers talk before they write down their marks, separate rooms turn back into one.

**Limits.** The two published averages come from different groups of studies. Splitting a mark into 0.44, 0.30 and the rest is my simplification, and other differences between those studies may play a part in the gap. "Accuracy" here means agreement with what the person shows every time, which is not yet performance at work. If all interviewers share a prejudice, more of them will not remove it. And panels have uses this model ignores, such as training a new interviewer or having a witness. {.take}

## Where does bias in job interviews come from? {#ch8}

::: strings
toc: Bias in interviews
:::

In field experiments on ethnic origin, equally qualified applicants were on average treated differently after the first contact too, not only on paper. Small differences in marks grow when few people are chosen in several rounds. {.law}

Two runners are equally fast. One starts each race a single step behind. In one race it hardly shows. After a season of knock-out rounds, one of them has far more medals.

**What careful studies found.** The cleanest method is an experiment: send out matched applicants who differ only in the sign of the group, and count. Most such studies stop at the invitation to interview. In 2020 Quillian, Lee and Oliver collected the 12 that went on to the job offer, with more than 13,000 applications (abstract only). Majority applicants got 53% more invitations than comparable minority applicants, **and 145% more job offers.** So a good part of the difference arose after the invitation.

::: diagram dg-offer keys=dg.offer
cap: Figure 8. For every one received by a comparable minority applicant, majority applicants received this many (to scale). Averages over 12 field experiments on race and ethnic origin; Quillian, Lee and Oliver 2020.
aria: Three bars. Minority applicants 1; majority applicants, invitations 1.53; majority applicants, job offers 2.45.
base: Minority applicants
call: Majority: invitations to interview
offer: Majority: job offers
:::

These are averages of a small number of studies, and "after the invitation" includes more than the interview. They do not tell you about any particular employer.

For women and men the picture is less uniform. Koch, D'Mello and Sackett pooled 136 results from simulated hiring decisions in 2015 (abstract only). Men were preferred for jobs mostly held by men. For other jobs there was no strong preference either way. Clear information that a person was highly competent reduced the difference, and so did a reason to decide carefully. More information as such did not reliably help.

**Where it gets in.** It does not take a wish to be unfair. In a free conversation each candidate is asked something different, warmth grows from shared background, and a vague overall mark leaves room for both. The sociologist Lauren Rivera spoke with 120 people who hired for well-paid professional firms, published in 2012 (abstract only). Many looked for people similar to themselves in hobbies, experience and manner, and this often outweighed concerns about sheer productivity.

How can a small difference become a large one?

::: lab ch8-model
model.title: One step behind, in every round
model.how: Two groups of 1,000 equally good applicants. One group is marked a little lower in every round. Drag "Rounds" and "Share let through" and watch the last number. This is arithmetic with my settings, not an estimate for any country or employer.
ctl.b: Marked lower by (in standard deviations)
ctl.s: Share let through each round
ctl.n: Rounds
cv.aria: Two sets of bars shrinking round by round from 1,000 applicants; the bars of the group marked lower shrink faster
cv.a: marked fairly
cv.b: marked lower
cv.start: at the start
cv.round: after round {i}
perk: per 1,000
permil: per million
read.share: Part of all score differences due to group
read.a: Offers, marked fairly
read.b: Offers, marked lower
read.ratio: Offers for each one in the other group
say.gap: The group explains only {share} of the differences in marks. Rounds: {n}. The group marked fairly ends with <em>{ratio}</em> offers for every one in the other group.
say.none: No difference in marks, so no difference in offers. The ratio is 1 however many rounds there are.
:::

A difference of 0.2 standard deviations is small. The group explains about {=ch8.share}% of the differences in marks, which would be hard to notice from inside any single interview. After one round that lets 30% through, the ratio is {=ch8.one}. After two it is {=ch8.two}: {=ch8.a} offers against {=ch8.b}. Let only 10% through in each of the two and it is {=ch8.tight}. In the picture the bars are drawn on a compressed scale (the square root), so that the last rounds stay visible; the numbers beside them are exact.

**What the model assumes.** Every round is a fresh, independent draw, the handicap is the same each time, and the bar is set by the group that is marked fairly. In real life the same people tend to do well in every round. Then the gap still grows, but more slowly: if 60% of the differences in marks carry over from one round to the next, a simulation gives about 1.4 after two rounds instead of {=ch8.two}.

**Does structure help?** There are good reasons to expect it. Everybody gets the same chances to show the same things, and a written scale leaves less room for liking. The large review by Levashina and colleagues in 2014 treats reducing bias as one of the main topics of the research; I could read only its abstract, which gives no size, so I give none. Structure cannot repair a question that is itself unfair.

Simple remedies can also surprise. In a French experiment published in 2015, employers who had volunteered were given, at random, applications with or without names. Those who saw no names became **less** likely to interview and hire minority candidates (abstract only). The authors explain it partly by who had volunteered, and partly by the fact that a hidden name also hides the reason for a gap in the record. This concerned written applications, not interviews.

**The limit of this chapter.** I have reported averages, dates and methods. What the law forbids differs from country to country and is not covered here. For bias in ratings after hiring, see [[why-performance-ratings-go-wrong#ch8|Why Performance Reviews Go Wrong, chapter 8]]. {.take}

## What predicts job performance better than an interview: judgement or a formula? {#ch9}

::: strings
toc: Judgement or a formula?
:::

In the 2022 review no single method had a clearly higher average than structured interviews. How the pieces are put together matters too: in pooled studies, a fixed rule predicted better on average than an overall impression of the same facts. {.law}

Two cooks have the same recipe and the same scales. One weighs everything. The other knows the recipe too, but today feels that it needs more salt. On average, over many dinners, the scales win. The second cook's idea need not be bad. It is just a different idea every evening.

In 2013 Kuncel and colleagues pooled studies in which people with the same information either formed an overall judgement or used a fixed rule. For job performance (9 samples) the fixed rule reached 0.44 on average and overall judgement 0.28. Allowing for the fact that a rule does a little worse on new people than on those it was made from, the paper puts the rule at 0.40. The judges were often people who knew the job and the organisation well.

::: diagram dg-rule keys=dg.rule
cap: Figure 9. Correlation with later job performance when the same kind of information is combined in two ways (to scale). Kuncel, Klieger, Connelly and Ones 2013; all criteria together, the review covers 25 samples from 17 studies.
aria: Two bars. Combined by a fixed rule 0.44; combined in the head 0.28.
rule: Added up by a fixed rule
head: Combined in the head
:::

A study of 15 firms points the same way (Hoffman, Kahn and Li, published in 2018; abstract only). They had introduced a test that came with a recommendation. Managers who more often overruled it ended up with worse hires on average.

::: lab ch9-model
model.title: Your weights against two rules
model.how: Three signs for each applicant. Set how much each counts for you, and how much your weights change from one applicant to the next. The first rule counts all three equally. The second learned its weights from past employees. Below, 30 new applicants stand in order of how well they will do; each row shows the six that would be hired.
ctl.a: Weight: structured interview
ctl.b: Weight: work sample
ctl.c: Weight: impression from a chat
ctl.whim: Changes from person to person
ctl.n: Past employees the rule learned from
btn.new: New applicants, new past
cv.aria: Three rows of thirty dots, applicants ordered by later performance; larger coloured dots are the six each method would hire
cv.you: you
cv.equal: equal weights
cv.fitted: learned rule
cv.hit: {a} of {b} in the better half
cv.lo: do worst
cv.hi: do best
read.you: You, all new applicants
read.equal: Equal weights
read.fit: Learned rule, this past
read.mean: Learned rule, average of 200 pasts
say.lose: Over all new applicants, your way correlates with performance at <em>{you}</em>, equal weights at {equal} and the learned rule at {fit}. The best that these three signs allow is {best}.
say.win: Your way reaches <em>{you}</em>, about as good as the rules or better (equal weights {equal}, learned rule {fit}). The best that these three signs allow is {best}.
say.whim: Your weights are fine: applied evenly they would reach {steady}, level with the rules. Changing them from person to person brings you down to <em>{you}</em>.
say.empty: With all weights at zero there is no score, so nobody is chosen. Give at least one sign some weight.
:::

At the start "you" lean on the impression and adjust from person to person, and reach {=ch9.you}. With the same weights applied evenly it would be {=ch9.steady}. Counting all three equally gives {=ch9.equal}, although that takes no thought at all. A rule learned from 100 past employees averages {=ch9.f100}, close to the possible {=ch9.best}.

A learned rule needs data. With 20 past employees it averages {=ch9.f20} and with 10 only {=ch9.f10}, worse than equal weights: with so few past cases, counting the signs equally does better in this model. In the row of 30 applicants luck still matters, so any row can win a single draw.

**Why this does not settle it for real hiring.** I built this world so that a rule can win: everything is a straight line, the future is like the past, and there is nothing to see beyond the three signs. The strengths of the three signs are the published averages (0.42, 0.33, 0.19); the links between them are mine. A person may notice something no rule has a box for. The pooled studies say that this happens less often than people think, not that it never happens. And a rule learned from past ratings also learns whatever was unfair in them. {.take}

## What is still disputed? The state of research in December 2026 {#ch10}

::: strings
toc: What is still disputed
:::

It is fairly clear that structure helps on average. How much, for whom, and what happens when a machine asks the questions is open. {.law}

- <span class="tag g">Fairly settled</span> **Structured beats unstructured on average.** Every review I opened finds this, before and after corrections. {#o1}
- <span class="tag r">Disputed</span> **How large the true figure is.** 0.42 rests on leaving out a correction where the facts are missing. The critics think that this leaves the figures too low. The dispute could be settled by studies that record all applicants and not only the hired. Few do. {#o2}
- <span class="tag r">Disputed</span> **Why results differ so much between settings.** A range from 0.18 to 0.66 is too wide for one label. A 2024 review of 37 studies asked instead what the interview was meant to measure. It found 0.30 for skill at the tasks and 0.28 for things like helping and cooperating (abstract only). {#o3}
- <span class="tag r">Disputed</span> **What counts as performance.** Most studies use supervisors' ratings. If interviewers and supervisors like the same kind of person, an interview can "predict" the rating without predicting the work. How much of the 0.42 is of this kind, I have not found reliably measured. {#o4}
- <span class="tag v">New, one study</span> **Interviews held by AI.** Jabarian and Henkel assigned about 67,000 applications for customer-service jobs in the Philippines, received between March and June 2025, at random to a human recruiter, an AI voice agent or a choice between the two; people made all the hiring decisions. Of the applicants sent to the AI, 9.73% got an offer, against 8.70% of those sent to a person. A month after starting, 5.9% against 5.0% of all applicants in each group were still in the job, and no difference was found in the measures of how well they worked. The AI interviews were more uniform, and the authors see that as the reason. This is a working paper (version of September 2026) on one recruitment firm and entry-level jobs. The authors declare that one of them later took an unpaid post with that firm. Whether it holds for other jobs, and what happens once applicants also use AI to answer, is not known. {#o5}

Mental ability tests went through the same change. A review of studies from this century only, published in 2024, puts them at 0.22, down from 0.51 in the old table (abstract only); see [[what-tests-measure#ch7|What Do IQ, Big Five and MBTI Tests Actually Measure?, chapter 7]]. I know of no such separate figure for interviews.

**A note on method.** I chose these items, and other authors would choose others. Several of the papers were open to me only as abstracts. {.take}

## What is worth remembering about job interviews? {#ch11}

::: strings
toc: Three things to remember
:::

Three findings are worth keeping: the same questions for everybody tell more, marks given before any talk stay independent, and adding up usually beats weighing up. {.law}

This is a summary of research, not a hiring procedure, and it says nothing about what the law or an organisation requires.

### What the research says about interviewing {#h.ask .sub3}

{.qs}
- **Interviews with prepared, job-related questions, the same for everybody, predict better on average:** 0.42 against 0.19. (Chapters 3 to 5; many studies, large spread) {#q1}
- **People who sat in the same room agree more, and that is not the same as being right.** In this page's model, two separate conversations tell more than one shared one, as long as the marks are written down before anybody talks. (Chapter 7; arithmetic, plus one review of agreement) {#q2}
- **A rule fixed beforehand has usually done better than an overall impression of the same facts,** and exceptions to a recommendation have on average turned out worse. (Chapter 9; one review of 17 studies and one study of 15 firms) {#q3}

None of this makes anybody certain. Even a good interview is wrong about roughly one pair in three.

### What a rejection says {#h.told .sub3}

A rejection contains little information about the person rejected. It mixes how they came across that day, which questions were asked, who was marking, and how many others applied. The numbers on this page are too weak to carry a verdict on one person, in either direction.

### Questions for a report on a new hiring method {#h.read .sub3}

{.qs .cont}
- **Was the figure observed or corrected?** If corrected, for what, and with whose numbers? (Chapters 5 and 6) {#q4}
- **Who was studied: all applicants, or only the hired?** (Chapter 6) {#q5}
- **How wide is the range, and what is it compared with?** An average says little about one workplace. (Chapter 5) {#q6}

Back to the half hour with a stranger. It tells you something, and with prepared questions, separate marks and simple addition it tells you a good deal more. What it does not give you is what it feels like it gives you: knowledge of the person. It is one measurement, taken on one day, and it works best in the hands of people who treat it as that. {#sum .sum}

::: footer
**Read in full or in the relevant parts.** <a href="https://doi.org/10.1037/apl0000994">Sackett, Zhang, Berry & Lievens 2022</a> (Journal of Applied Psychology) and <a href="https://doi.org/10.1017/iop.2023.24">2023</a> (Industrial and Organizational Psychology); <a href="https://doi.org/10.1037/0033-2909.124.2.262">Schmidt & Hunter 1998</a> (Psychological Bulletin); <a href="https://doi.org/10.1017/S1930297500003612">Dana, Dawes & Peterson 2013</a> (Judgment and Decision Making); <a href="https://doi.org/10.1037/a0034156">Kuncel, Klieger, Connelly & Ones 2013</a> (Journal of Applied Psychology); <a href="https://doi.org/10.1017/iop.2023.43">Ones & Viswesvaran 2023</a>; <a href="https://arxiv.org/abs/2607.28222">Jabarian & Henkel 2026</a> (working paper, first pages).

**Abstract only.** <a href="https://doi.org/10.1037/apl0001078">Oh, Le & Roth 2023</a> and <a href="https://doi.org/10.1037/apl0001116">the reply</a>; <a href="https://doi.org/10.1111/ijsa.12078">Huffcutt, Culbertson & Weyhrauch 2014</a> and <a href="https://doi.org/10.1111/ijsa.12036">2013</a>; <a href="https://doi.org/10.1111/j.1744-6570.1997.tb00709.x">Campion, Palmer & Campion 1997</a>; <a href="https://doi.org/10.1111/peps.12052">Levashina, Hartwell, Morgeson & Campion 2014</a>; <a href="https://doi.org/10.1093/sf/soaa026">Quillian, Lee & Oliver 2020</a>; <a href="https://doi.org/10.1037/a0036734">Koch, D'Mello & Sackett 2015</a>; <a href="https://doi.org/10.1177/0003122412463213">Rivera 2012</a>; <a href="https://doi.org/10.1257/app.20140185">Behaghel, Crépon & Le Barbanchon 2015</a>; <a href="https://doi.org/10.1093/qje/qjx042">Hoffman, Kahn & Li 2018</a>; <a href="https://doi.org/10.1111/ijsa.12494">the 2024 review of 37 interview studies</a>; <a href="https://doi.org/10.1037/apl0001159">the 2024 review of ability tests</a>. **Second-hand.** McDaniel, Whetzel, Schmidt & Maurer 1994, the source of the 1998 interview figures, is quoted from Sackett and colleagues.

**Models.** The five models were written for this page and their settings are its own unless stated. The code is in models.js, and tests/models.cjs checks it against random simulations and the published tables. Written by an AI (Claude). This is an account of research and arithmetic, not advice about any person or employer.
:::
