---
lang: en
title: How to Read a Medical Study · A Hands-on Essay
desc: “Study finds X cuts the risk by 30%” may come from a few case reports, from hundreds of thousands of people followed for years, or from a randomised trial; it may mean a fall from 5% to 3.5% or from one in a thousand to 0.7 in a thousand; it may count deaths or only a lab value. Starting from study designs, this essay shows how healthy users and reverse causation fool observational studies, how a relative risk becomes a number needed to treat, why surrogate endpoints and five-year survival mislead, how to read confidence intervals, subgroups and meta-analyses, and how unpublished trials and press releases inflate a finding, with six hands-on models; then which medical findings were overturned, the frontier, and seven questions to ask of any health story.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.per1000: {v} per 1,000
u.n: {v} people
u.yr: {v} yr
u.x: ×{v}
u.ci: {lo} to {hi}
na: —
g.est: Established
g.demo: Demonstrated
g.claim: Claimed
:::

# How to Read a Medical Study {#hero}

::: strings
kicker: Health & the Body · Weighing the Evidence · A Hands-on Essay
:::

**An AI wrote this page, and no doctor has reviewed it.** Get medical help for symptoms, and do not change your medicines because of this page. {#nodoc .note}

“Study finds X cuts the risk of a disease by 30%.”<br>What does that sentence actually tell me? {.sub}

Stories like this arrive every day: coffee drinkers live longer, people who take a supplement get less cancer, a new drug halves some lab value. Some are overturned by bigger studies a few years later; some really do change what doctors do. **The same words, “a study found”, can stand for a handful of patients or for a randomised trial of tens of thousands; the same “30% lower risk” can mean one fewer case in a hundred people or one fewer in ten thousand. How do you tell from one sentence what it is worth?** Chapter 1 covers the five sources a health claim can come from. Chapter 2 covers the most common mistake of observational studies: people who look after themselves were healthier to begin with, and people who fall ill change their habits. Chapter 3 turns “30% lower” into “how many people must be treated for one to benefit”. Chapter 4 is about lab values that get better while the patient does not. Chapter 5 shows why screening almost always raises “five-year survival”. Chapter 6 reads confidence intervals and asks what happens when one trial is cut into many pieces. Chapter 7 pools many trials and looks at how the unpublished ones in the drawer change the answer. Chapter 8 follows a finding from the paper to the headline. Chapter 9 takes stock of which medical findings held up and which were overturned, Chapter 10 is the frontier, and Chapter 11 is seven questions to ask of any health story. {.lead}

This essay was written by an AI. Each model is a scaled-down toy: the numbers are computed by code on this page, most parameters were chosen to make a point clearly, every place that uses a real study's numbers names it, and the last paragraph of each chapter says what the model leaves out. It helps to know what a p-value is ([[hypothesis-testing#step0|the hypothesis-testing lesson]]) and why correlation is not causation ([[concept:confounding-causal-diagram]]). Several statistical tools are explained on other pages and only used here: relative versus absolute risk in [[numbers-lie#c7|chapter 7 of “Every Number Was True”]], multiple comparisons in [[numbers-lie#c4|chapter 4 of the same essay]], why randomised trials work in [[how-we-know-what-causes-what#ch2|chapter 2 of “How Do We Know What Causes What?”]], statistical power and replication in [[how-we-know-what-causes-what#ch6|chapter 6 of that essay]], and the funnel plot in [[why-we-choose-badly#ch7|chapter 7 of “Why We Choose Badly”]]. The evidence is graded: <span class="g g1">Established</span> means several large studies or systematic reviews agree, <span class="g g2">Demonstrated</span> means seen in particular studies but not yet widely repeated, <span class="g g3">Claimed</span> means the position of an author or institution. **This is not medical advice**: the essay is about reading evidence, not about whether to take a particular drug or have a particular test; that is a decision to make with a doctor. {.note}

## Five sources of a health claim {#ch1}

::: strings
toc: Five sources of a health claim
:::

The same sentence, “X is linked to Y”, can come from a few patients one doctor noticed, from tens of thousands of people followed for decades, or from a trial that split people by the toss of a coin. Different sources answer different questions. {.law}

**Case reports.** In December 1961 the Australian obstetrician William McBride sent a short letter to the Lancet: several babies born with severely malformed limbs had mothers who had taken a sedative called thalidomide early in pregnancy. At about the same time the German physician Widukind Lenz raised the same suspicion. Within months the drug was withdrawn in country after country. That is what a case report is: an attentive person sees several patients with the same unusual history and writes it down. It is the best alarm there is, especially for rare and serious harms; but it has no comparison group, so it cannot say what share of pregnant women who took the drug were affected, or whether women who did not take it would have had the same thing happen.

**Case-control studies.** Once a disease has appeared you can work backwards: gather people who have it (cases) and people who do not but are similar in other ways (controls), and compare their pasts. In 1950 Richard Doll and Austin Bradford Hill did this in twenty London hospitals: of 649 men with lung cancer, 647 smoked; of 649 men in hospital for other diseases, 622 smoked. The gap looks small, but split by how much they smoked, heavy smokers were far more common among the cases. Case-control studies are quick and cheap and suit rare diseases; their weak points are memory and the choice of controls: people who are ill may search their past harder, and a badly chosen control group skews the comparison. <span class="g g1">Established</span>

**Cohort studies.** The other way is to look forward: record the habits of a large group of people, then wait. In 1951 Doll and Hill wrote to every doctor on the British medical register asking whether and how much they smoked, and about forty thousand replied. For the next fifty years the researchers followed their deaths. The fifty-year summary, published in 2004, found that men who smoked throughout their lives died about ten years earlier on average than non-smokers, and that those who stopped at about 30 gained almost all of those ten years back. A cohort study measures directly what share of each group falls ill, which a case-control study cannot; but it is still observation: the researchers did not decide who smoked. <span class="g g1">Established</span>

::: diagram dg-ladder keys=dg.ladder
cap: Figure 1. The five sources answer different questions. Higher up, they can say whether X causes Y and how large the average effect is; lower down, they are faster, cheaper and better at spotting problems. Schematic, not to scale.
aria: Schematic: five steps, from bottom to top case report, case-control study, cohort study, randomised trial, systematic review and meta-analysis; to the right the main question each answers: is it possible, is there a link, how common is it, is it the cause, what does all the evidence say
h: What it can answer
r1: Case report
r2: Case-control
r3: Cohort study
r4: Randomised trial
r5: Meta-analysis
a1: Is it possible?
a2: Is there a link?
a3: How common?
a4: Is it the cause?
a5: All evidence?
f: Animal and cell studies sit below: mechanism only
:::

**Randomised controlled trials.** Let a coin decide who gets the drug and who gets a placebo, and every difference between the groups, measured or not, is spread between them by chance (the reasoning is in [[how-we-know-what-causes-what#ch2|chapter 2 of “How Do We Know What Causes What?”]]). A good trial also keeps patients and doctors from knowing who is in which group (blinding), and analyses everyone in the group they were first assigned to (intention-to-treat), even those who stopped taking the drug. A randomised trial is the most direct way to answer “did this cause that?”

**Systematic reviews and meta-analyses.** A question often has a dozen trials, some favourable and some not. A systematic review fixes its search and selection rules in advance and gathers every relevant study; a meta-analysis then pools their results, weighting each by its precision (chapter 7). It sits at the top of the ladder, provided the studies underneath are sound and have not been cherry-picked.

The ladder is not a rigid rule. Almost all the evidence that smoking causes lung cancer is observational: nobody randomises people to smoke, but smokers' risk of lung cancer is more than ten times that of non-smokers, it rises with dose, it repeats in country after country, smoking comes before the cancer, and the mechanism makes sense. In 1965 Hill listed nine such considerations (strength of the association, consistency, temporal order, dose–response and others), and they are still used to judge how likely an observed link is to be causal. Conversely, some things plainly need no trial: in 2003 the BMJ published a tongue-in-cheek “systematic review” concluding that no randomised trial had shown parachutes prevent death in people jumping from aircraft. An effect large enough to see at a glance needs no trial; the “10% lower” or “20% lower” of the typical news story is exactly the size observational studies most easily get wrong.

One more source sits below the ladder: mice, cells and test tubes. “Study finds compound inhibits cancer cells” often means a Petri dish with a concentration far above anything a person could eat. Such work matters for understanding mechanisms, but it is not about people; a headline that drops the words “in mice” is one of the exaggerations chapter 8 covers.

The ladder ranks designs by how hard it is to rule out bias, not by how well a particular study was done: a randomised trial of a few dozen people, half of whom dropped out, may be worth less than a careful cohort of several hundred thousand. When you read a study, ask first which rung it is on, then how well it was done on that rung. "People who often eat spicy food die less" is a claim that rests on observational studies alone; see [[why-spicy-is-not-a-taste#ch9|Why Spicy Is Not a Taste, chapter 9]]. For which rung the evidence on microplastics and health has reached, see [[what-plastic-is#ch9|What Is Plastic Made Of?, chapter 9]]. {.take}

## Adjusted, and still wrong: healthy users and reverse causation {#ch2}

::: strings
toc: Healthy users and reverse causation
:::

People who take supplements, go for check-ups and take their pills on time differ from everyone else in many ways. An observational study credits those differences to the supplement; “adjusted for age, income and smoking” removes only the part that was measured, and the rest stays in the result. {.law}

In the 1980s and 1990s many observational studies found that women who used oestrogen after the menopause had 40% to 50% less coronary heart disease than women who did not; among them was the Nurses' Health Study, which followed tens of thousands of American nurses. There was a plausible mechanism too: oestrogen improves blood lipids. Many doctors began prescribing hormones to post-menopausal women “to protect the heart”. In the 1990s the United States began the Women's Health Initiative, part of which randomly assigned 16,608 women aged 50 to 79 to oestrogen plus progestin or to placebo. In 2002 that part was stopped early, after an average of 5.2 years: the hormone group had 1.29 times the placebo group's risk of coronary heart disease, 1.41 times the risk of stroke and 1.26 times the risk of breast cancer; in absolute terms, about 7 more cases of heart disease, 8 more strokes and 8 more invasive breast cancers per 10,000 women per year (with somewhat fewer hip fractures and colorectal cancers). “Protects the heart” turned into its opposite. <span class="g g1">Established</span>

Why did the observational studies get it wrong? The women who used hormones were on average better educated, better off, slimmer, more often under a doctor's care and more careful about their health. They were less likely to get heart disease anyway. This is the **healthy-user effect**: people who choose to do one thing that is good for their health tend to be doing many other things that are good for it too.

The most famous evidence comes from an odd place: the placebo. The Coronary Drug Project, an American trial of cholesterol-lowering drugs in the 1970s, found that among men taking the placebo, those who took at least 80% of their pills had a five-year death rate of 15.1%, while those who did not had 28.2%. The pills contained nothing; the whole difference came from what kind of person takes their pills. Adjusting for dozens of known risk factors shrank the gap only a little. <span class="g g1">Established</span>

::: diagram dg-dag keys=dg.dag
cap: Figure 2. Two back doors in a supplement study. Health-consciousness pushes up both supplement use and survival; people who are already ill stop the supplement and are also more likely to die. Even if the supplement does nothing, users look longer-lived. Schematic.
aria: Schematic: in the middle a dashed arrow with a question mark from “takes supplement” to “death”; above, “health-conscious” points to the supplement (takes more) and to death (fewer); below, “already ill” points to the supplement (stopped) and to death (more)
x: Supplement
y: Death
q: Real effect?
u: Health-conscious
s: Already ill
u1: takes more
u2: fewer deaths
s1: stopped
s2: more deaths
f: Both back doors make users look healthier
:::

The model below writes this as a table. Four in ten people are “health-conscious”: 60% of them take a supplement, and their risk of dying during follow-up is 6%; of everyone else only 20% take it, and their risk is 12%. You set the supplement's real effect; by default it does nothing at all. The researcher cannot see health-consciousness itself and must estimate it from a few questionnaire items; you set how accurate that is. You can also add a small group who are already ill at the start: they are at high risk of dying and most have already stopped the supplement. There are three readings: compare users and non-users directly; compare within the two groups the questionnaire defines and combine (this is “adjustment”); or randomise the same people. Every number is computed exactly from proportions; the dots are one sample of what such a population looks like.

::: lab ch2-model
model.title: Why do supplement users live longer?
model.how: Above are 400 people: gold take the supplement, cyan do not, and a filled dot died during follow-up; within each colour the first stretch is the health-conscious. Drag the three sliders and watch the three risk ratios below: 1 means no difference, below 1 means users died less.
ctl.rr: Real effect of the supplement (risk ratio)
ctl.acc: Questionnaire accuracy for “health-conscious”
ctl.s: Already ill at the start
cv.aria: 400 dots in two blocks, gold for users and cyan for non-users, filled for those who died during follow-up; below, three bars give the risk ratio from three readings, with a line at 1
cv.take: Users
cv.skip: Non-users
cv.crude: Direct
cv.adj: Adjusted
cv.rand: Randomised
cv.one: No difference
read.rt: Users who died
read.ru: Non-users who died
read.crude: Direct risk ratio
read.adj: Adjusted risk ratio
read.rand: Randomised risk ratio
say.null: The supplement does nothing, yet compared directly users have a {c} lower risk of dying, and after adjustment still {a} lower. Only randomisation gives the right answer: no difference.
say.real: The supplement's real effect is a {r} reduction; the direct comparison says {c} and the adjusted one {a}. The observational study also credits it with the healthy users' advantage.
say.harm: The supplement is actually harmful (real risk ratio {t}), yet the direct risk ratio is {cr}: something harmful can look harmless or even helpful in an observational study.
:::

By default the supplement does nothing, yet {=ch2.riskT}% of users die against {=ch2.riskU}% of non-users, a risk ratio of {=ch2.crude}, which the news would report as “{=ch2.crudePct}% lower risk”. With the questionnaire 80% accurate, the adjusted risk ratio is {=ch2.adj}, still “{=ch2.adjPct}% lower”: adjustment removed part of the bias, not all of it. Only at 100% accuracy does the adjusted ratio return to 1. In real studies something like health-consciousness can never be measured precisely by a questionnaire, so “adjusted for dozens of factors” does not guarantee that the remaining difference is the supplement's doing. What remains is called **residual confounding**. Drag accuracy down to 50% and the questionnaire is a coin toss: adjustment does nothing.

Now set “already ill at the start” to 5%. These people have stopped the supplement and are more likely to die, so they drag down the non-user group, and the direct risk ratio falls to {=ch2.sick}. This is **reverse causation**: health affects whether people take the supplement, not the other way round. The “J-shaped curve” of alcohol and death is a classic dispute: many observational studies find light drinkers die less than lifelong abstainers, but the non-drinkers include people who stopped because they were ill. In 2019 a study of about half a million adults in China used genes as a “natural randomisation” (some people carry variants that make alcohol cause flushing and discomfort, so they drink less) and found that stroke risk rose steadily with drinking, with no sign of a protective effect at low intake. <span class="g g2">Demonstrated</span>

Beta-carotene is another case. Observational studies found again and again that people who ate more fruit and vegetables, and had more beta-carotene in their blood, got less lung cancer. In 1994 a Finnish trial randomised 29,133 male smokers, and the beta-carotene group got about 18% more lung cancer; in 1996 an American trial was stopped early because the supplement group had about 28% more lung cancer. Eating more fruit and vegetables and swallowing carotene pills turned out to be different things. <span class="g g1">Established</span>

The model has a single unseen confounder and one kind of reverse causation, and their sizes were chosen to make the point. Real studies have many confounders, some pushing toward benefit and some toward harm; residual confounding can be large or small, and not every observational finding is overturned by a trial (chapter 9). Higher death rates among long sleepers are a common case of reverse causation; see [[what-sleep-does#ch9|Stages of Sleep, chapter 9]]. {.take}

## “30% lower”: how many must be treated for one to benefit {#ch3}

::: strings
toc: How many to treat for one to benefit
:::

A relative risk says by what proportion the risk falls; the number needed to treat says how many people must be treated for one more to benefit. The same drug with the same relative effect can need dozens of times more people treated in a low-risk group than in a high-risk one. {.law}

“30% lower” is a proportion: it does not say from what to what. A fall from 10% to 7% and a fall from one in a thousand to 0.7 in a thousand are both 30% lower (the difference is explained with the contraceptive pill scare in [[numbers-lie#c7|chapter 7 of “Every Number Was True”]]). In medicine the difference between the two groups' risks is the **absolute risk reduction**.

In 1988 Andreas Laupacis, David Sackett and Robin Roberts proposed in the New England Journal of Medicine to turn the absolute risk reduction upside down: its inverse is the **number needed to treat** (NNT), the average number of people who must be treated to prevent one more bad outcome. A drug that lowers the five-year risk of a heart attack from 5% to 3.5% has an absolute risk reduction of 1.5 percentage points and an NNT of 1 ÷ 0.015 ≈ 67: if 67 people take it for five years, on average one is spared a heart attack, and the other 66 either would not have had one anyway or have one despite the drug. An NNT always needs a time span: “67 over five years” and “67 over one year” describe very different drugs.

Harm can be counted the same way: the **number needed to harm** (NNH) is the average number treated for one more serious side effect. Only with both numbers side by side can you see whether a treatment is worth it for a given kind of patient. The model below assumes the drug's relative effect is fixed and the absolute risk of a serious side effect is fixed (the same for everyone who takes it), and changes only the patient's baseline risk.

::: lab ch3-model
model.title: The same drug, in different people
model.how: Drag the baseline risk (the chance of an event within five years) and watch the NNT change. Above are 1,000 people: grey are fine either way, red have the event despite the drug, green are spared because of the drug. Below, the solid line is events prevented per 1,000 at each baseline risk, the dashed line extra serious side effects per 1,000. Or tap “high-risk people” and “low-risk people”.
ctl.b: Baseline risk (5 years, per 1,000)
ctl.r: Drug's relative effect (reduction)
ctl.h: Serious side effects (5 years, per 1,000)
btn.hi: High-risk people
btn.lo: Low-risk people
cv.aria: A grid of 1,000 dots, red for people who have the event despite the drug, green for those spared by it; below, a line chart with baseline risk across, a solid line for events prevented per 1,000 and a dashed line for extra serious side effects per 1,000
cv.x: Baseline risk (per 1,000)
cv.y: Per 1,000
cv.ben: Events prevented
cv.harm: Extra side effects
cv.now: Now
read.arr: Prevented per 1,000
read.nnt: Number needed to treat
read.nnh: Number needed to harm
read.cross: Risk where benefit = harm
say.good: The baseline risk is {b} per 1,000: one event is prevented for every {n} people treated for five years, and one serious side effect added for every {h}. More are spared than harmed.
say.bad: The baseline risk is only {b} per 1,000: {n} people must be treated for five years to prevent one event, while one in every {h} has a serious side effect. For people like this the harm may outweigh the benefit.
say.none: With no effect, there is no number needed to treat.
:::

By default the baseline risk is 50 per 1,000 and the drug lowers it by 30%: the NNT is {=ch3.nnt}; serious side effects run at 5 per 1,000, an NNH of {=ch3.nnh}. Tap “low-risk people” (10 per 1,000): the relative effect is exactly the same, but the NNT becomes {=ch3.nntLo}, larger than the NNH; tap “high-risk people” (200 per 1,000) and it is only {=ch3.nntHi}. Benefit equals harm at a baseline risk of about {=ch3.cross} per 1,000. The same “30% lower” is a good deal for some people and possibly a bad one for others. That is why many guidelines first estimate a person's absolute risk from age, blood pressure, cholesterol and the like, and only then decide on a drug, rather than looking only at how much the drug lowers the risk in proportion.

Of course a heart attack and a serious side effect do not weigh the same; the model compares them one for one only to show the direction. And the NNT is an average: it does not mean the 67th person benefits, but that among 67 people who look alike one benefits on average, and no one can tell in advance which.

Screening numbers can be read the same way. In 2012 an independent panel in the UK reviewed breast cancer screening and estimated that an invitation to screening reduced breast cancer deaths by about 20%; in absolute terms, roughly one breast cancer death prevented for every 235 women invited to screening for 20 years, and for every death prevented about three women diagnosed with a cancer that would never have troubled them, treated for no benefit. “20% lower” and “one death prevented per 235 women, three overdiagnosed” describe the same thing; only the second lets a woman weigh it for herself. The exact figures differ considerably between reviews, the Nordic Cochrane Centre's estimate is less favourable, and the dispute has not fully ended. <span class="g g2">Demonstrated</span>

The model assumes the relative effect is the same at every level of risk and that side effects do not depend on the baseline risk. Real drugs often break both: some have a larger relative effect in high-risk people, side effects may rise with age, and people in trials tend to be younger and healthier than those who take the drug afterwards. For absolute differences and side effects in blood pressure trials, see [[what-blood-pressure-means#ch8|What Do Blood Pressure Numbers Mean?, chapter 8]]. {.take}

## A better number, not a better patient: surrogate endpoints {#ch4}

::: strings
toc: A better number, not a better patient
:::

Blood pressure, cholesterol, blood sugar and tumour shrinkage are “surrogate endpoints”: they arrive sooner than deaths and heart attacks and cost less to measure. But a drug that improves the number does not thereby make people live longer, unless the number lies on the path by which the drug works and the drug takes no other path. {.law}

After a heart attack, frequent “ventricular premature beats” on the ECG predict a higher risk of sudden death. In the 1980s several anti-arrhythmic drugs could suppress them, and the logic seemed obvious: suppress the extra beats and you prevent sudden death. The American Cardiac Arrhythmia Suppression Trial randomised more than a thousand heart-attack survivors with such beats to a drug or a placebo. In 1989 part of the trial was stopped early: patients on encainide or flecainide did have fewer extra beats, but more than twice as many of them died as on placebo. By then such drugs had been in wide use for years. <span class="g g1">Established</span>

Another example is the “good cholesterol”. People with high HDL cholesterol have less heart disease; in observational studies this is very stable. Torcetrapib was a drug that raised HDL sharply: in the large trial published in 2007 it raised HDL by about 72% and lowered the “bad” LDL cholesterol by about 25%, both numbers moving the “right” way. But 93 people died in the drug group against 59 in the control group, and the trial was stopped. The drug turned out also to raise blood pressure and may have done harm by other routes as well. High HDL may go with less heart disease because it marks a body that is healthy in other ways, not because HDL protects the heart. <span class="g g1">Established</span>

In 2008 the ACCORD trial randomised more than ten thousand people with type 2 diabetes to intensive glucose control (an HbA1c target below 6.0%) or standard control (7.0% to 7.9%). The intensive group did have lower blood sugar, but more of them died, and the intensive arm was stopped early. High blood sugar is certainly harmful, but “how low a drug pushes it” and “how long a person lives” are not on one straight line. <span class="g g1">Established</span>

::: diagram dg-chain keys=dg.chain
cap: Figure 3. When a surrogate endpoint can be trusted. The drug must act through the marker (the upper path) for a change in the marker to stand for a change in the outcome; if the drug also takes another route (the lower path), or the marker merely moves together with the outcome, the marker misleads. Schematic.
aria: Schematic: “drug” on the left, “outcome: heart attack, death” on the right; an upper path goes from the drug through the “marker” to the outcome; a red dashed path runs from the drug straight to the outcome, labelled “other effects”; a grey line between marker and outcome is labelled “may just move together”
d: Drug
m: Marker
o: Outcome
p1: through the marker
p2: other effects
p3: just moves along?
f: Better marker ≠ better outcome
:::

The model below puts the three cases side by side. Observational data say each unit of improvement in the marker comes with about a fifth lower risk of events (the figure is taken from cholesterol-lowering trials: in the Cholesterol Treatment Trialists' 2010 pooled analysis, each 1 mmol/L lower LDL came with about a fifth fewer major vascular events). By the surrogate, a drug that improves the marker by Δ units should multiply events by 0.8 to the power Δ. But only the truly causal part of the link between marker and outcome follows the drug, and the drug's other effects multiply the outcome by a further factor.

::: lab ch4-model
model.title: How much the marker improved, how many events fell
model.how: Drag how much the drug improves the marker, how much of the marker–outcome link is causal, and the drug's other effects, or tap the three examples. The three bars are events per 1,000 over five years: no drug, predicted from the marker, and actual.
ctl.d: Marker improvement (units)
ctl.c: Causal share of the marker–outcome link
ctl.h: Drug's other effects (multiplies the risk)
btn.clean: Acts only via the marker
btn.off: Better marker, other harm
btn.by: Marker is a bystander
cv.aria: Three vertical bars: events per 1,000 with no drug, predicted from the marker, and actual
cv.base: No drug
cv.pred: From marker
cv.act: Actual
read.pred: Predicted risk ratio
read.act: Actual risk ratio
read.evp: Predicted events
read.eva: Actual events
say.ok: The marker's prediction and the actual result agree: from {b} to {a} per 1,000. Here the surrogate endpoint can be trusted.
say.over: The marker predicts a fall from {b} to {p} per 1,000; the actual fall is only to {a}. The marker overstates the benefit.
say.worse: The marker predicts a fall from {b} to {p} per 1,000; in fact there are <em>{a}</em>, more than with no drug. The number keeps getting better while the patients get worse.
say.flat: The marker predicts a fall from {b} to {p} per 1,000; in fact there are still <em>{a}</em>, the same as with no drug. The number got better and the outcome did not move.
:::

By default the drug improves the marker by 1 unit, all of it through the causal path, with no other effects: predicted and actual are both {=ch4.clean} per 1,000 (against {=ch4.base} with no drug). Tap “better marker, other harm”: the marker improves by 1.5 units and the prediction falls to {=ch4.offPred} per 1,000, but the drug's other effects multiply the risk by 1.6 and the actual figure is {=ch4.offAct}, more than with no drug at all, roughly the shape of the torcetrapib story. Tap “marker is a bystander”: the marker improves, but it has no causal link to the outcome, and the actual figure stays at {=ch4.base}.

When can a surrogate be trusted? When many trials of the same class of drug have already shown that so much improvement in the marker brings so much improvement in the outcome, as with statins and LDL, or with several classes of blood-pressure drugs and blood pressure. A new drug with a different mechanism has to prove that link again. Regulators sometimes approve a drug conditionally on a surrogate so that seriously ill patients get it sooner (in the United States this is called accelerated approval), with outcome trials to follow. In June 2021 the US Food and Drug Administration gave accelerated approval to the Alzheimer's drug aducanumab on the basis of reduced amyloid in the brain, although its expert advisory committee had voted almost unanimously against; in January 2024 the maker announced it was discontinuing the drug. Quite a few cancer drugs approved on tumour response or “progression-free survival” have also not gone on to show longer overall survival. <span class="g g2">Demonstrated</span>

In the model, “each unit lowers the risk by a fifth” is log-linear, and the causal share and the other effects are two independent knobs. Real drugs may have thresholds on the marker or work differently in different people; nor are surrogates bad in general: without them many drugs would take ten years longer to develop. The point is this: when a story says a drug halves some lab value, ask whether anyone has measured whether it makes people less ill or less likely to die. The same question suits news about regrowing teeth; see [[why-teeth-decay#ch10|What Causes Cavities?, chapter 10]]. {.take}

## Survival went up; did fewer people die? The illusions of screening {#ch5}

::: strings
toc: The illusions of screening
:::

Screening finds cancers earlier, so “five-year survival” almost always rises, even if not one person lives a day longer. To know whether screening helps, look at how many people per 100,000 die of the disease. {.law}

South Korea launched national cancer screening in 1999, and many hospitals added a cheap thyroid ultrasound to their check-up packages. Over the following decade or so, thyroid cancer diagnoses rose about fifteenfold, making it the most commonly diagnosed cancer in the country; over the same period the number of people dying of thyroid cancer barely changed. Most of what was found were small papillary cancers, many of which would never have caused symptoms in a lifetime. In 2014 three researchers described this in the New England Journal of Medicine as an “epidemic” of diagnosis: the disease had been found, not caught. <span class="g g1">Established</span>

Why can diagnoses rise, deaths stay flat and survival still go up? There are three reasons. The first is **lead time**: if a person's cancer is found two years earlier, he “survives” two years longer counted from diagnosis, even if he dies on the same day. The second is **length bias**: slow-growing tumours spend a long time in the symptom-free stage and are more likely to be hit by one round of screening; fast-growing tumours often produce symptoms between two screens. So the tumours screening finds are biased toward those with a good outlook. The third is **overdiagnosis**: finding cancers that would never have done harm; these people all “survive” and pull survival up.

::: diagram dg-lead keys=dg.lead
cap: Figure 4. Two timelines of the same person. Without screening, the cancer is diagnosed when symptoms appear and he dies three years later; screening finds it two years earlier, treatment does not change the outcome, and he dies on the same day. Survival from diagnosis goes from three years to five, and “five-year survival” goes from no to yes. Schematic.
aria: Schematic: two parallel timelines. Top, “no screening”: cancer begins, symptoms and diagnosis, death three years later; bottom, “screening”: cancer begins, found by screening two years earlier, symptoms, death on the same day; the bracket from diagnosis to death is longer below
t0: No screening
t1: Screening
on: Onset
dx: Diagnosis
sy: Symptoms
de: Death
s0: 3 years after diagnosis
s1: “5 years” after diagnosis
lt: Lead time
f: Same day of death, longer survival
:::

The model below is a group of patients who will all eventually die of a cancer. Without screening they are diagnosed when symptoms appear and then live μ years on average (exponentially distributed). Screening moves the diagnosis forward by between 0 and a years (uniformly), and by default the timing of treatment does not change the day of death. Screening also finds o tumours that will never kill for each such patient. You can let a share of the earlier-diagnosed patients be cured, to see what a real benefit looks like. Five-year survival is computed exactly.

::: lab ch5-model
model.title: Found earlier, but living longer?
model.how: Each row above is a patient: the grey line is the symptom-free stage, the gold dot is when screening finds the cancer, the cyan dot is when symptoms appear, the red cross is death. Below, three pairs of bars compare five-year survival, diagnoses and deaths without and with screening. Drag the sliders and see which numbers change and which do not.
ctl.mu: Mean survival after symptoms (years)
ctl.a: Screening finds it up to (years) earlier
ctl.o: Harmless cancers found per fatal one
ctl.k: Share actually cured by earlier treatment
cv.aria: Several patient timelines marking when screening finds the cancer, when symptoms appear and death; below, three pairs of bars compare five-year survival, diagnoses and deaths without and with screening
cv.yr: years
cv.surv: 5-yr survival
cv.dx: Diagnoses
cv.dead: Deaths
cv.no: No screening
cv.yes: Screening
read.s0: No screening: 5-yr survival
read.s1: Screening: 5-yr survival
read.dx: Diagnoses (100 without)
read.dead: Deaths (100 without)
say.none: Five-year survival rises from {s0} to <em>{s1}</em> and diagnoses from 100 to {dx}, yet not one death is avoided. Screening changed only when the clock starts and who gets counted.
say.some: Five-year survival rises from {s0} to {s1}, and deaths fall from 100 to <em>{d}</em>. Only the fall in deaths is a real benefit; most of the rise in survival comes from lead time and overdiagnosis.
:::

By default five-year survival rises from {=ch5.s0}% to {=ch5.s1}%, diagnoses from 100 to {=ch5.dx1}, and deaths stay at 100. Drag “harmless cancers found” to 0, leaving only lead time, and five-year survival still rises to {=ch5.s1o}%. Drag “share actually cured” to 20%: deaths fall to 80, and five-year survival is {=ch5.s1k}%, only a little higher than with no benefit at all. The change in survival says almost nothing about how large the benefit is.

This is not just theory. In 2007 an American presidential candidate said in an advertisement that he had had prostate cancer, and that five-year survival was 82% in the United States but only 44% under England's “socialised medicine”. Both figures may well have been right, but PSA screening was widespread in the United States and not in England, and the share of men dying of prostate cancer in the two countries was not very different. In 2000 H. Gilbert Welch and colleagues compared 20 cancers in the United States over about four decades: cancers whose five-year survival rose most had not seen their death rates fall most; the two were almost unrelated. <span class="g g2">Demonstrated</span>

So screening is judged by randomised trials that compare deaths from the cancer, and ideally deaths from all causes, in two large groups: those invited to screening and those not. The breast-screening figures of chapter 3 come from such trials, and so does the estimate of overdiagnosis: the extra cancers diagnosed in the screened group compared with the control group over long follow-up.

In the model every patient dies of the cancer, survival follows the simplest exponential distribution, lead time and overdiagnosis are independent, and length bias is not simulated. Real screening has real benefits as well: cervical screening finds precancerous changes and removes them before they become cancer, as colonoscopy does for the bowel, so these screens reduce how many people get the cancer, not just when it is diagnosed. For what breast screening gains and costs per 10,000 women, see [[how-cancer-starts#ch9|How Does Cancer Start?, chapter 9]]. {.take}

## One line and many pieces: confidence intervals and subgroups {#ch6}

::: strings
toc: Confidence intervals and subgroups
:::

A confidence interval says more than a p-value: it tells you both how large and how small the effect might be. And if you cut one trial into many pieces, some piece will always look “different”, most likely by chance alone. {.law}

A three-sentence recap. A p-value is the probability of a result this extreme or more if the drug did nothing at all, not the probability that the drug does nothing ([[hypothesis-testing#step0|the hypothesis-testing lesson]]). A 95% confidence interval is a range that, if the experiment were repeated the same way, would cover the true value 95% of the time, and its width shrinks with the square root of the number of people ([[concept:confidence-interval]], and the [[central-limit-theorem#step2|central limit theorem]]). In medical papers, a risk ratio interval that excludes 1 corresponds to p < 0.05.

::: diagram dg-ci keys=dg.ci
cap: Figure 5. Four confidence intervals, four readings. The vertical line is “no difference” (risk ratio 1); left means the drug is better. A is significant and important; B is significant, but the benefit may be too small to matter; C is not significant, but so wide that the drug could be very good or harmful, so it proves nothing; D is not significant and narrow, so the drug probably has no effect worth mentioning. Schematic.
aria: Schematic: a vertical line marks a risk ratio of 1, with four horizontal lines A, B, C and D. A lies well to the left; B is short and just left of the line; C is long and crosses the line; D is short and crosses the line
one: 1: no difference
l: ← drug better
r: drug worse →
a: A: significant, large
b: B: significant, small
c: C: not significant, wide
d: D: not significant, narrow
f: Read both ends, not just the p
:::

The difference between C and D is what the news most often misses. “The study found no difference” can be C: the trial was too small to show anything; or D: the trial was large enough to rule out a big effect. The first must not be reported as “proved useless”. B, meanwhile, is the common case with big data: among hundreds of thousands of people, a tiny difference becomes “significant”; significant is not the same as important, and only the absolute risk and the NNT of chapter 3 say whether it matters.

Now subgroups. The ISIS-2 trial, published in 1988, tested aspirin and a clot-busting drug in more than seventeen thousand patients with suspected heart attacks: aspirin cut vascular deaths within five weeks by about 23%. Reviewers asked the authors to report results for more subgroups. The authors did, and added one of their own: by star sign. For Geminis and Libras aspirin seemed to bring no benefit, or even slight harm. The authors used this absurd subgroup to warn readers: cut finely enough, and some pieces will always look different. <span class="g g1">Established</span>

The model below is a trial whose effect is exactly the same in everyone: a 10% risk in the control group, 4,000 people per arm, and a drug that lowers the risk by 25%. It is cut by some characteristic into equal subgroups; each holds only a fraction of the people, and its confidence interval widens with the square root of the number of subgroups.

::: lab ch6-model
model.title: Cutting one trial into many pieces
model.how: Each row is one subgroup's risk ratio with its 95% confidence interval; the diamond at the bottom is the whole trial. The vertical line is 1. The true effect is the same in every subgroup (green line). Drag the number of subgroups and the true effect, and tap “cut it another way” to draw again. The readouts are exact expectations.
ctl.K: Number of subgroups
ctl.rr: True risk ratio (same in every subgroup)
btn.run: Cut it another way
cv.aria: Forest plot: each row a subgroup's point and confidence interval, a diamond at the bottom for all patients, a vertical line at risk ratio 1 and a green line at the true effect
cv.all: All
cv.one: 1
cv.truth: True
read.all: Whole trial
read.non: Subgroups expected to “show no effect”
read.wrong: Subgroups expected to point the wrong way
read.any: If the drug does nothing: at least one subgroup “significant”
say.eff: The whole trial is clear: risk ratio {rr}, interval {ci}. Yet of {k} subgroups, about {n} are expected to “show no effect” and {w} to point the wrong way. They differ from the others in nothing but size.
say.nul: The drug does nothing. Yet cut into {k} pieces, the chance that at least one is “significant” is <em>{a}</em>. That piece would be reported as “works for this kind of patient”.
:::

By default the whole trial has a risk ratio of 0.75, with a 95% confidence interval of {=ch6.lo} to {=ch6.hi} and a p-value far below 0.001. Cut into 12 subgroups, though, each one alone has only a {=ch6.sigPct}% chance of being significant; about {=ch6.nonN} subgroups are expected to “show no effect”, and in about {=ch6.wrongN} the point estimate even lands to the right of 1. Drag the true effect to 1: the drug does nothing, and the chance that at least one of 12 subgroups is “significant” is {=ch6.any12}%, or {=ch6.any20}% with 20. This is what [[numbers-lie#c4|multiple comparisons]] look like inside a clinical trial.

So when you read “works in women but not in men” or “only works over 65”, ask four things. Was this subgroup written into the protocol beforehand, or picked afterwards? Did the authors run an interaction test (comparing whether the effects in the two subgroups really differ, rather than whether each is significant on its own)? How many subgroups were examined in all? Is there a biological reason, and has the finding been repeated in another trial? The same problem arises with endpoints: a trial can measure dozens of outcomes, and if the primary endpoint is not significant, reporting a significant secondary one instead is just like picking a subgroup. Trial registration (chapter 10) lets readers compare what was announced in advance with what was finally reported; such comparisons show that reported endpoints that differ from the registered ones are not rare. <span class="g g2">Demonstrated</span>

In the model every subgroup is the same size and independent, and the true effect is the same everywhere. Real subgroups vary in size, and some differences are real (a drug that works only on tumours with a particular mutation, for example); such differences usually have a biological reason and are tested as a planned question from the start. {.take}

## Pooling trials: the forest plot and the drawer {#ch7}

::: strings
toc: The forest plot and the drawer
:::

Pooling every trial of one question, weighted by precision, can reveal an effect no single trial shows; but if unpublished trials never reach the plot, what you pool is only the average of the published ones. {.law}

The logo of the Cochrane Collaboration is a simplified forest plot: seven horizontal lines and a diamond beneath them. It shows seven trials, from 1972 to the early 1980s, of whether a short course of corticosteroids given to women likely to give birth prematurely reduces deaths among premature babies. Taken one by one, some were significant and some were not; pooled, the diamond falls clearly on the “works” side, with about 30% to 50% fewer deaths among premature babies. Yet for more than a decade before that plot was drawn, most obstetricians did not know the result, and many deaths that could have been prevented were not. The story is often told to show why systematic reviews matter. <span class="g g1">Established</span>

::: diagram dg-forest keys=dg.forest
cap: Figure 6. How to read a forest plot. Each row is a study: the square is its estimate, and a bigger square means more weight (a larger, more precise study); the line is its 95% confidence interval. The diamond at the bottom is the pooled result, its width the pooled confidence interval. The vertical line is “no difference”. Schematic.
aria: Schematic: five rows of studies, each with a square and a line, the squares of different sizes; a diamond at the bottom; a vertical line in the middle labelled “no difference”; “favours treatment” on the left and “favours control” on the right
s1: Study 1
s2: Study 2
s3: Study 3
s4: Study 4
s5: Study 5
pool: Pooled
one: No difference
l: ← favours treatment
r: favours control →
w: Bigger square = more weight
:::

The pooling itself is simple: each study's estimate is multiplied by a weight and averaged, the weight being the inverse of its variance, so more precise studies count for more. If the studies differ more than chance can explain, they may not be measuring the same thing (different patients, doses or follow-up); this is called **heterogeneity**, often summarised as I², the share of the variation that is not chance.

The drawer problem has a classic measurement in medicine. In 2008 Erick Turner and colleagues obtained all 74 trials (12,564 patients) that the US Food and Drug Administration had received for approving 12 antidepressants, then checked which had been published. Of the 38 the regulator judged positive, 37 were published; of the 36 judged negative or questionable, 22 went unpublished, 11 were published in a way that conveyed a positive result, and only 3 were published as negative. Reading the journals, you would see about 94% positive trials; by the regulator's full set, 51%. Measured from the published literature, the effect size was overstated by about a third on average. The drugs did work, just not as well as the literature suggested. <span class="g g1">Established</span>

::: lab ch7-model
model.title: Trials in the drawer
model.how: A drug has been tested in 16 trials, each with 30 to 400 people per arm. Trials showing a significant benefit are always published; the rest only with some probability. In the forest plot gold squares are published trials and hollow grey squares are left in the drawer (they can be hidden); the red diamond pools only the published trials, the green diamond pools them all. Drag the true effect and the chance that a non-significant trial is published, and tap “new batch of trials”.
ctl.rr: Drug's true effect (risk ratio)
ctl.q: Chance a non-significant trial is published
chk.drawer: Show the trials in the drawer
btn.run: New batch of trials
cv.aria: Forest plot: 16 rows of trials, published ones as filled gold squares and unpublished ones as hollow grey squares, each with a confidence interval line; two diamonds at the bottom, red pooling the published trials only and green pooling them all; a vertical line at risk ratio 1 and a green dashed line at the true effect
cv.pub: Published only
cv.all: All trials
cv.one: 1
cv.truth: True
read.k: Published trials
read.pub: Pooled (published only)
read.all: Pooled (all trials)
read.lr: Long run (published only)
say: Of 16 trials, {k} were published. Pooling them gives a risk ratio of <em>{p}</em> (interval {pci}); pooling all gives {a} (interval {aci}). The same drug looks different in the journals and in the full data.
say1: Every trial was published and the two diamonds coincide: the pooled result is all the evidence.
:::

By default the drug's true risk ratio is 0.90 (a 10% reduction), and only one in ten non-significant trials gets published. In this batch of 16 trials, {=ch7.k} were published: pooled, they give a risk ratio of {=ch7.pub}, 95% confidence interval {=ch7.pubLo} to {=ch7.pubHi}, a drug that “significantly cuts the risk by over a fifth”; pooling all 16 gives {=ch7.all}, interval {=ch7.allLo} to {=ch7.allHi}, which crosses 1. The bias comes from the same place as in chapter 6's subgroup model: small trials have wide intervals (in that model, each of 12 subgroups alone had only a {=ch6.sigPct}% chance of being significant), and here too only the small trials that happened to come out favourable cross the line into the journals. This batch is one random draw, and another batch gives other numbers; in the long run, pooling only the published trials gives {=ch7.lr} while the truth is 0.90. Drag the chance of publishing a non-significant trial up to 1 and the two diamonds come together. Note that pooling all the trials is not significant either: the true effect is small, and 16 small trials together are not yet large enough, which is itself an honest conclusion.

A filtered literature leaves traces on a plot: among small studies only the side with large effects remains, and the funnel plot loses a corner ([[why-we-choose-badly#ch7|chapter 7 of “Why We Choose Badly”]] has a funnel you can play with). But the best remedy is not a correction afterwards; it is to make everything in the drawer visible. In 2010 Germany's Institute for Quality and Efficiency in Health Care assessed the antidepressant reboxetine and found that about three quarters of the patient data had never been published; with all the data pooled, reboxetine showed no reliable benefit over placebo and was worse than other antidepressants. <span class="g g2">Demonstrated</span>

In the model all trials measure the same effect (heterogeneity exists in the model but not in the controls), publication depends only on significance, and pooling uses the simplest fixed-effect method. Real meta-analyses must also judge each study's quality and choose between fixed and random effects; and “garbage in, garbage out”: pooling biased observational studies does not average the bias away, it only makes it look more precise. For how two meta-analyses of much the same studies can reach opposite conclusions, see [[does-praise-help-children#ch8|Does Praise Help Children?, chapter 8]]. {.take}

## From paper to headline: how a finding gets inflated {#ch8}

::: strings
toc: From paper to headline
:::

From the paper to the press release to the headline, each step can turn “associated with” into “causes”, “mice” into “people” and “may” into “does”. Much of the exaggeration is not added by journalists; it is already in the press release. {.law}

In 2014 Petroc Sumner and colleagues at Cardiff University published a study in the BMJ: they took the 462 health-related press releases issued in 2011 by 20 leading UK universities and compared them with the original papers and the news stories that followed. About 40% of the releases gave more direct health advice than the paper did, about 33% turned an observational correlation into a causal claim, and about 36% applied the results of animal or cell studies directly to humans. When the release exaggerated, the news usually did too; when it did not, far fewer stories exaggerated. In other words, the most effective place to stop exaggeration is the university press office and the authors themselves. <span class="g g2">Demonstrated</span>

::: diagram dg-spin keys=dg.spin
cap: Figure 7. Three versions of one study. The paper says “associated with”; the press release says “may lower”; the headline says “prevents”. Each step changes only a few words. Schematic; the example is invented.
aria: Schematic: three boxes from top to bottom joined by arrows. Paper: people who drank more green tea had somewhat less liver cancer (observational, a correlation); press release: green tea may lower liver cancer risk; headline: a cup of green tea a day keeps liver cancer away
p: Paper
pr: Press release
hd: Headline
t1: Green-tea drinkers had less liver cancer
t2: Green tea may lower liver cancer risk
t3: A cup a day keeps liver cancer away
k1: Observational: a correlation
k2: “May lower” added
k3: Now advice, and causal
f: Each step changes only a few words
:::

Some words are worth recognising at a glance. “Linked to”, “associated with” and “correlated with” almost always mean an observational study and do not claim causation; when you see “lowers”, “prevents” or “can”, go back and check the design: if it was observational, that is causal language. “As much as”, “doubles” and “dramatically” are usually followed by a relative risk. “In the laboratory” and “in an animal model” are often dropped from the headline. “Preliminary study”, “conference abstract” and “preprint” mean the work has not been fully peer reviewed, or has been but stands alone.

Exaggeration also appears in the papers themselves. Researchers call it “spin”: a randomised trial whose primary endpoint is not significant, but whose abstract highlights a significant secondary endpoint or a subgroup, or calls “no significant difference” a “trend”. A 2010 analysis of such trials found some form of spin in the conclusions of more than half of the abstracts. <span class="g g2">Demonstrated</span>

Nutrition research is the worst afflicted. In 2013 Jonathan Schoenfeld and John Ioannidis picked 50 common ingredients at random from an ordinary cookbook and searched for studies of their link to cancer: 40 had been studied. Almost every one had studies saying it raised the risk and others saying it lowered it; most reported effects were implausibly large while the evidence was weak. Coffee causes cancer today and prevents it tomorrow, usually because many small observational studies, many optional endpoints and subgroups, publication bias and the press release are stacked one on another (chapters 2, 6 and 7). <span class="g g2">Demonstrated</span>

This chapter has no model: it is about how words change meaning. Sumner's study covered only UK university press releases; things may differ in other countries, hospitals, drug companies and social media. Later work also found that more cautious press releases did not lead to less news coverage, so the worry that “caution means nobody reports it” may be unfounded. {.take}

## What held up and what was overturned {#ch9}

::: strings
toc: What held up
:::

Medical knowledge is always being corrected: some findings are confirmed again and again, some shrink or hold only for some people, and some are overturned by large randomised trials. Most of those overturned came from observational studies and surrogate endpoints. {.law}

In 2013 Vinay Prasad and colleagues went through ten years (2001 to 2010) of articles in the New England Journal of Medicine that tested an established medical practice: of 363 such articles, 146 (about 40%) concluded that the practice was no better than a simpler one or than doing nothing, a “medical reversal”. This does not mean medicine cannot be trusted; it means a sizeable share of the practices adopted before randomised trials did not hold up. <span class="g g2">Demonstrated</span>

::: diagram dg-ledger keys=dg.ledger
cap: Figure 8. Some well-known medical findings after large studies (as of 2026). The grouping is this essay's summary; details and sources are in the text.
aria: Three-part list. Held up: smoking causes lung cancer, folic acid before pregnancy prevents neural tube defects, statins in high-risk people, lowering blood pressure. Smaller or conditional: aspirin for prevention in healthy older people, the benefit of breast screening, fish oil, light drinking protecting the heart. Overturned: hormone therapy protecting the heart, beta-carotene against cancer, vitamin E for the heart, suppressing extra beats after a heart attack
h1: Held up
h2: Smaller, or conditional
h3: Overturned
a1: Smoking → lung cancer
a2: Folic acid vs NTDs
a3: Statins, high risk
a4: Lower BP vs stroke
b1: Aspirin, healthy old
b2: Breast screening gain
b3: Fish oil for heart
b4: Light drinking, heart
c1: HRT for the heart
c2: Beta-carotene, cancer
c3: Vitamin E, heart
c4: Suppress extra beats
f: Overturned: mostly observational or surrogate
:::

**Held up.** That smoking causes lung cancer is covered in chapter 1. Folic acid before and early in pregnancy reduces neural tube defects in the baby: the UK Medical Research Council's randomised trial of 1991, in women who had had such a pregnancy before, found folic acid cut the risk of recurrence by about seven tenths, and many countries have since fortified flour with folic acid. Lowering LDL and lowering blood pressure reduce cardiovascular events, confirmed again and again in dozens of large randomised trials, with the benefit roughly in proportion to the fall in the marker (exactly the case in chapter 4 where a surrogate can be trusted). What these findings share: large effects, many consistent randomised trials, and a dose–response. <span class="g g1">Established</span>

**Smaller or conditional.** Aspirin reduces repeat heart attacks after a first one; that stands. But in healthy older people without cardiovascular disease, the ASPREE trial published in 2018 (Australia and the United States, 19,114 people around 70) found it did not extend disability-free survival and caused more serious bleeding, and guidelines in several countries have since narrowed their advice on aspirin for prevention. Breast screening still reduces breast cancer deaths, but the benefit is smaller than early trials suggested and the cost of overdiagnosis larger than once thought (chapters 3 and 5). Large trials of fish-oil supplements disagree. The heart benefit of light drinking comes from observational studies and is being challenged by reverse causation and genetic studies (chapter 2). <span class="g g2">Demonstrated</span>

**Overturned.** Hormone therapy protecting the heart and beta-carotene preventing cancer (chapter 2); vitamin E for the heart: in observational studies people with more vitamin E in their blood had less heart disease, but several large randomised trials found no reduction in cardiovascular events from vitamin E supplements; and drugs to suppress extra beats after a heart attack (chapter 4). Add the VITAL trial, published in 2019, which tested vitamin D supplements in more than twenty-five thousand American adults and found no reduction in cancer or cardiovascular disease. <span class="g g1">Established</span>

Look down the overturned column and three things recur: the claim first came from observational studies or a surrogate endpoint; it had a plausible mechanism (oestrogen improves lipids, antioxidants mop up free radicals, suppressing extra beats prevents sudden death); and the effect was of moderate size, exactly the range that healthy users and residual confounding can fake: in chapter 2's healthy-user model, a supplement that does nothing shows a direct risk ratio of {=ch2.crude}, and {=ch2.adj} after adjustment. The findings that held up either had effects too large for confounding to explain, or had many randomised trials behind them.

The grouping is this essay's summary, and every entry has details and disputes behind it: whether hormone therapy is different for younger women just past the menopause, for example, is still being studied, and fish-oil trials vary widely with the preparation and dose. The table is about prevention in the general population, not about how any particular patient should be treated. If you take aspirin, hormones, a heart-rhythm drug or diabetes medicine, do not stop because of these stories; ask your doctor first. And do not skip a screening test you have been offered because of Chapter 5; if in doubt, talk it over with a doctor. {.take}

## Where the frontier is {#ch10}

::: strings
toc: Where the frontier is
:::

The questions of method are well understood; the frontier is about making evidence harder to cherry-pick and quicker to produce, and about getting as close as possible to a randomised trial with data that cannot be randomised. {.law}

Each item below is dated and sourced, in three groups: established facts, methods that have been demonstrated, and claims by one party or matters still in dispute.

### Established {#h.est .sub3}

- **Trial registration.** Since 2005 the International Committee of Medical Journal Editors has required that trials be publicly registered before the first patient is enrolled, or they will not be published; the US Food and Drug Administration Amendments Act of 2007 requires many drug trials to post their results on ClinicalTrials.gov within about a year of completion (with detailed rules in force from 2017). Registration means that the problems of chapters 6 and 7, switched endpoints and hidden results, can at least be checked. {#e1}
- **Large platform trials.** The UK's RECOVERY trial began in March 2020 and within months had randomised more than ten thousand patients (over forty thousand in later years) in hospital with Covid-19 to several treatments, testing several drugs under one protocol at once. In June 2020 it announced that dexamethasone cut deaths by about a third in patients on ventilators and by about a fifth in those on oxygen, with no benefit for patients not needing oxygen; the same trial showed hydroxychloroquine did not work. A cheap old drug was shown to save lives about a hundred days into the pandemic, an example of how fast randomised trials can be (results published in the New England Journal of Medicine, 2021). {#e2}
- **Reporting standards.** The CONSORT statement for reporting randomised trials and the SPIRIT statement for trial protocols were both updated in 2025, asking for fuller reporting of registration, changes to endpoints and data sharing. {#e3}

### Demonstrated {#h.demo .sub3}

- **Target trial emulation.** In 2016 Miguel Hernán and James Robins set out systematically that, to answer a causal question with observational data, one should first write down the protocol of the randomised trial one would run if one could (who is eligible, when follow-up starts, what is compared), then make the observational data imitate it. Reanalysing the Nurses' Health Study this way explains most of the clash between hormone therapy and heart disease: the key is to compare women who have just started treatment, not women who have been using it for years. It cannot remove confounders that were never measured. {#d1}
- **Mendelian randomisation.** Using inborn genetic differences as a “natural randomisation”; the alcohol study in chapter 2 is one example. It rests on strong assumptions (that the genes affect the outcome only through this one route), and its conclusions should be read alongside other evidence. {#d2}

### Claimed or disputed {#h.claim .sub3}

- **Fraudulent and untrustworthy trials can enter meta-analyses.** In 2021 a large preprint from Egypt claiming that ivermectin sharply cut Covid-19 deaths was withdrawn over problems with its data; it had been one of the most heavily weighted studies in several meta-analyses that found ivermectin effective, and removing it changed their conclusions. Later large randomised trials (such as the TOGETHER trial, published in 2022) found no benefit from ivermectin. In 2021 the anaesthesia editor John Carlisle reported that among trials submitted to his journal for which individual patient data were available, a considerable share showed signs of fabrication or serious problems; how high such rates are, and how widely they apply, is still debated. {#c1}
- **Should p < 0.05 be a threshold?** In 2019 more than eight hundred researchers signed a call to stop treating “statistical significance” as a yes-or-no threshold; others have proposed tightening the threshold to 0.005. Both sides agree that deciding on one p-value alone is not enough: effect size, intervals and the pre-registered plan all matter. {#c2}

## Seven questions to ask of a health story {#ch11}

::: strings
toc: Seven questions
:::

{.qs}
- **What was studied?** People, animals or cells? An observational study or a randomised trial? One study or a review of many (chapter 1)? {#q1}
- **Who was compared with whom?** If it was observational: were the people who did this healthier to begin with, and did people who fell ill change their habits (chapter 2)? {#q2}
- **From what to what, over how long?** Turn “30% lower” into how many per 1,000 people, over how many years. How many must use it for one to benefit, and how many will be harmed (chapter 3)? {#q3}
- **Did it measure people or a number?** Less illness and fewer deaths, or a better lab value? Is it the death rate or the survival rate (chapters 4 and 5)? {#q4}
- **How wide is the interval, and was it picked?** Look at both ends of the confidence interval; is the result the pre-specified primary endpoint, or a subgroup or a secondary endpoint (chapter 6)? {#q5}
- **What do other studies say?** Is there a systematic review? Was the trial registered? What about unpublished results? Who paid (chapter 7)? {#q6}
- **Is that what the paper says?** Between the headline, the press release and the abstract, did “associated with” become “causes”, or “mice” become “people” (chapter 8)? {#q7}

In one sentence: what a health story is worth depends on what kind of study it came from, who was compared, from what to what the risk fell, whether it measured people or a number, and whether we see all the evidence; settle those, then decide with a doctor. {#sum .sum}

::: footer
**Sources.** W. McBride, Thalidomide and Congenital Abnormalities, Lancet 278(7216), 1961. R. Doll, A. B. Hill, Smoking and Carcinoma of the Lung, BMJ 2(4682), 1950. R. Doll et al., Mortality in Relation to Smoking: 50 Years' Observations on Male British Doctors, BMJ 328(7455), 2004. A. B. Hill, The Environment and Disease: Association or Causation?, Proc. R. Soc. Med. 58(5), 1965. G. Smith, J. Pell, Parachute Use to Prevent Death and Major Trauma, BMJ 327(7429), 2003. Writing Group for the Women's Health Initiative, JAMA 288(3), 2002. Coronary Drug Project Research Group, NEJM 303(18), 1980. I. Millwood et al. (China Kadoorie Biobank), Lancet 393(10183), 2019. ATBC Study Group, NEJM 330(15), 1994. G. Omenn et al. (CARET), NEJM 334(18), 1996. A. Laupacis, D. Sackett, R. Roberts, NEJM 318(26), 1988. Independent UK Panel on Breast Cancer Screening, Lancet 380(9855), 2012. CAST Investigators, NEJM 321(6), 1989. P. Barter et al. (ILLUMINATE), NEJM 357(21), 2007. ACCORD Study Group, NEJM 358(24), 2008. Cholesterol Treatment Trialists' Collaboration, Lancet 376(9753), 2010. H. S. Ahn, H. J. Kim, H. G. Welch, Korea's Thyroid-Cancer "Epidemic", NEJM 371(19), 2014. H. G. Welch, L. Schwartz, S. Woloshin, JAMA 283(22), 2000. ISIS-2 Collaborative Group, Lancet 332(8607), 1988. E. Turner et al., Selective Publication of Antidepressant Trials, NEJM 358(3), 2008. D. Eyding et al., BMJ 341, 2010. P. Sumner et al., BMJ 349, 2014. I. Boutron et al., JAMA 303(20), 2010. J. Schoenfeld, J. Ioannidis, Am. J. Clin. Nutr. 97(1), 2013. V. Prasad et al., Mayo Clin. Proc. 88(8), 2013. MRC Vitamin Study Research Group, Lancet 338(8760), 1991. J. McNeil et al. (ASPREE), NEJM 379(16), 2018. J. Manson et al. (VITAL), NEJM 380(1), 2019. RECOVERY Collaborative Group, NEJM 384(8), 2021. M. Hernán, J. Robins, Am. J. Epidemiol. 183(8), 2016. G. Reis et al. (TOGETHER), NEJM 386(18), 2022. J. Carlisle, Anaesthesia 76(4), 2021. V. Amrhein et al., Nature 567, 2019.

These sources and numbers were compiled from the writing model's memory; issue numbers, pages and some figures may be wrong and are checked one by one in review; BRIEF.md lists the status of each number.

**Models.** Chapter 2: three strata (health-conscious, others, already ill), with supplement use and death risk set per stratum and a questionnaire proxy that is right with a given accuracy; the crude risk ratio, the Mantel–Haenszel risk ratio across the proxy strata and the randomised risk ratio are computed exactly from expected counts, and the dots are a fixed-seed sample of 400 people. Chapter 3: absolute risk reduction = baseline risk × relative reduction, the NNT is its inverse, the NNH is the inverse of the absolute risk of a side effect. Chapter 4: risk ratio predicted from the marker (1 − f)^Δ, actual (1 − f)^(cΔ)·h, f = 0.2. Chapter 5: survival after diagnosis is exponential with mean μ, lead time uniform from 0 to a, with P(S + L > 5) in closed form; overdiagnosed people all survive. Chapter 6: each subgroup's log risk ratio has √K times the overall standard error; the significant and wrong-way shares are exact normal probabilities, and the forest is a fixed-seed sample. Chapter 7: trial sizes drawn with equal chance from eight values, significant benefit always published, the rest with probability q; fixed-effect inverse-variance pooling; the long-run figure is exact from truncated-normal moments per trial size, and the forest is one fixed-seed batch of trials. All parameters were chosen for the models unless a source is named; random numbers use fixed seeds. This essay was written by Claude (Anthropic's AI) and has not yet had human review.
:::
