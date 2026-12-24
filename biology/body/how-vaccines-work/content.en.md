---
lang: en
---

::: strings
doc.title: How Vaccines Protect You and the People Around You · a long essay you can play with
doc.desc: A vaccine contains no drug that kills the virus, so how does it keep you from getting ill, and how does it protect a baby too young for the jab? Seven models you can push: the race against the virus, why the second dose is faster and bigger, infection versus severe disease, what "95% effective" means, why most cases can be vaccinated people, the coverage needed, and waning.
nav.back: ← Knowledge index
nav.lang: Language
:::

::: prose hero
Biology · the body and drugs · a long essay you can play with {#hero.kicker .kicker tag=div i18n=text}
:::

# How Vaccines Protect You and the People Around You {#hero.title}

::: prose hero-2
**An AI wrote this page, and no doctor has reviewed it.** Get medical help for symptoms, and do not change your medicines because of this page. {#hero.nodoc .note}

Take a shot to protect yourself,<br>and protect the people around you who can't get one {#hero.sub .sub}

A vaccine contains no drug that kills the virus, and it doesn't stay in your body for long after the shot. So how does it keep you from getting sick, and how can it keep a baby who hasn't been vaccinated from getting sick too? This essay answers just one question: **how does a vaccine protect you, and how does it protect the people around you?** The first three chapters look inside one person's body: how the virus and the immune system race each other, how the first shot differs from the second, and what happens when that person meets the virus months later. The last four chapters pull back to a whole population: what "95% effective" actually says, why vaccinated people may account for most of the cases, how many people must be vaccinated to stop an outbreak, and what happens when protection wanes. {#hero.lead .lead}

An AI wrote this page. The models are textbook simplifications: the numbers in the immune model are relative amounts, not fitted to any particular vaccine or disease; the population models assume everyone mixes evenly. Real immune responses vary widely from person to person, disease to disease, and vaccine to vaccine. **This page explains mechanisms only and is not medical advice**: whether a person should be vaccinated, when, and with which vaccine should be decided by local immunization programs and a doctor. Each real-world number cited in the essay (trial results, R₀, vaccine efficacy) states the conditions it applies to; sources are listed at the bottom of the page. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: Racing the Virus
ch2.title: Why the second time is faster and bigger
ch3.title: Meeting the virus after vaccination
ch4.title: What "95% effective" actually means
ch5.title: Why vaccinated people may make up most of the cases
ch6.title: Protecting people who cannot be vaccinated
ch7.title: Protection wanes, so the threshold must be kept
ch8.title: When you hear a vaccine number, ask three questions first
:::

::: prose ch1
An infection is a race: the virus can double every few hours, while an immune system that has never seen it takes more than a week to catch up. {#ch1.law .law}

A virus particle lands in the nose and gets into a cell, and a few hours later that cell releases many new viruses. As long as each infected cell, on average, infects more than one new cell, the number of viruses doubles, and then doubles again. {#ch1.p1}

The immune system has a type of cell called B cells, and each one recognizes only one specific invader. At first, only a handful of B cells can recognize this particular virus. They must first recognize it, then multiply while turning into cells that make **antibodies**. Antibodies stick to the virus and keep it from getting into cells. The trouble is that the B cells also multiply by doubling, generation after generation, and they start from a far lower number than the virus does. For why a body that has never met this virus already has a few B cells that fit it, see <a href="../../../health/body/how-the-immune-system-decides/#ch2">How the Immune System Works: Telling Friend from Foe, chapter 2</a>. {#ch1.p2}
:::

::: prose ch1-2
### The first encounter with this virus {#ch1.model.title}

One virus particle enters a person on day 0 who has never seen it. The vertical axis is logarithmic, and each gridline is 100-fold. The red line is the virus, the gold line is the B cells in the fight, and the blue line is antibodies. Drag "virus doubling speed" to see who runs faster and how high the virus climbs. The two dashed lines mark the model's boundaries for "symptomatic" and "severely ill"; they are illustrative only. The immune model in this chapter and the next two has parameters picked by hand to give the right shapes, not fitted to any disease or vaccine: the ratios and day counts in the chart and the text belong to this model only and are not data about any real vaccine. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Virus, responding B cells and antibodies over time during a first infection (log scale)
leg.virus: Virus
leg.cells: Responding B cells
leg.ab: Antibodies
leg.sick: Symptomatic (illustrative)
leg.severe: Severely ill (illustrative)
ctl.speed: Virus doubling speed
common.replay: Replay from the start
ch1.read.peak: Peak virus (relative amount)
ch1.read.tpk: Day the virus peaks
ch1.read.sick: Days with symptoms (model)
ch1.read.det: Antibodies detectable
:::

::: prose ch1-3
In the model, the default virus doubles every 5.5 hours. Going from 1 particle to a peak of 9.7 × 10⁷ takes about 27 doublings, and the virus peaks on day 7.8; antibodies do not become detectable until day 8.3. The person has symptoms for about 9.2 days, of which about 6.7 days are "severely ill". In the model, the virus is eventually cleared by the B cells and antibodies that catch up (in a real body, T cells do much of the work too), but before they do, more than a week has passed and the person is already sick. Slow the virus to double every 16.6 hours: it peaks at only 1.1 × 10⁶, on day 15.0, with about 5.1 days of symptoms and no crossing of the "severely ill" line. The immune system gets more time, and the person still gets sick, just much less so. {#ch1.p3}

So the problem is not that the immune system fails to recognize the virus; in the end it always does. The problem is that it **starts too late and from too low a level**. This is called the **primary immune response**. Textbook descriptions say that after first exposure, antibodies are undetectable in the blood for about 10 days, and the main class of antibody (IgG) takes about three weeks to peak. This is exactly what vaccines change: they let the immune system practice once before the real virus arrives. {#ch1.p4}

This is a toy model: the immune system is reduced to "a population of B cells and their antibodies." It has no T cells, no innate immunity such as interferons, and it does not distinguish between kinds of antibodies. The viral load and the "symptomatic" and "severely ill" lines are relative, illustrative values; real illness also depends on which tissues the virus damages and how strong the body's inflammatory response is. {#ch1.limit .take}
:::

::: strings
ch1.say.running: Day {day}. Watch the red and gold lines to see which rises faster.
ch1.say.severe: The virus doubles every {td} hours, reaching {pk} on day {tpk} and crossing the "severely ill" line: symptoms for about {sick} days, of which about {sev} days are severe. Antibodies become detectable on day {det}.
ch1.say.sick: The virus doubles every {td} hours, reaching {pk} on day {tpk} and crossing the "symptomatic" line but not the "severely ill" line: symptoms for about {sick} days. Antibodies become detectable on day {det}.
ch1.say.mild: The virus doubles every {td} hours, but peaks at only {pk}, never crossing the "symptomatic" line.
:::

::: prose ch2
A vaccine lets the immune system fight a battle with no danger. When the battle ends, it leaves behind a population of memory cells; when the same enemy returns, the response starts from a much higher point. {#ch2.law .law}

A vaccine contains a part of the pathogen, a killed or weakened pathogen, or instructions that get your own cells to make such a part. What most vaccines contain **does not multiply in your body**: what you get is all there is, and it is cleared after a while. Live attenuated vaccines (such as the measles vaccine) are the exception: the weakened pathogen in them copies itself to a limited extent for a while. Either way, the immune system recognizes it, multiplies its matching cells and makes antibodies, running through the process from chapter 1, except that this time no virus is doubling at full speed alongside. The model below shows the kind that does not multiply. {#ch2.p1}

When the battle is over, most of the B cells that joined it die, and the antibodies slowly break down (the most common antibody in blood, IgG, has a half-life of about 21 days). But a small number of B cells become **memory cells** and persist for the long term. The next time the same thing appears, the response does not start from the first few cells, but from a whole population of memory cells. {#ch2.p2}
:::

::: prose ch2-2
### One shot, or two {#ch2.model.title}

The short gold vertical lines mark the moments of vaccination. Blue is antibodies, purple is memory cells, and the grey dashed line is the detectable antibody level; the vertical axis is again logarithmic. First choose "one shot" and watch, then choose "two shots" and drag the interval between them, from 4 to 26 weeks. The parameters are the same hand-set ones as in chapter 1. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Antibodies and memory cells over time after one or two shots (log scale)
leg.mem: Memory cells
leg.detect: Detectable antibody level
leg.dose: Shot
ch2.ctl.plan: Number of shots
ch2.plan.one: One shot
ch2.plan.two: Two shots
ch2.ctl.gap: Interval between shots
ch2.read.pk1: Peak antibodies after the first shot
ch2.read.pk2: Peak antibodies after the second shot
ch2.read.start: Days for responding cells to reach 100
ch2.read.mem: Memory cells (starting from 1)
:::

::: prose ch2-3
The model's default is two shots 4 weeks apart. After the first shot, antibodies become detectable on day 7.3 and peak on day 22.7 at about 3,804, the same shape as the textbook description of "undetectable for about 10 days, peaking around three weeks." After the second shot, the responding B cells reach 100 cells in 1.2 days, versus 8.0 days for the first shot; antibodies peak at 2.6 × 10⁴, which is 6.9 times the first shot's peak. Both faster and bigger, because the starting point is higher: the first shot left 49 units of memory cells, while the first response started with just 1. This is called the **secondary immune response**, and it is how a **booster** works. But 6.9 times and 1.2 days are only the model's output: how much faster and higher a real secondary response is varies widely with the vaccine, the person and how it is measured; the textbook says only that it comes sooner and stronger, and is mostly IgG. {#ch2.p3}

Now stretch the interval to 26 weeks. By the time the second shot is given, antibodies have fallen to about 79, below detection (with one shot alone, they become undetectable after about 5.4 months). But the second shot still drives antibodies up to 2.7 × 10⁴, close to the result at a 4-week interval. In this model, antibodies wane but memory cells do not, so "antibodies are no longer detectable" does not mean "immunity is gone." The next chapter shows that these two things each do a different job. {#ch2.p4}

In the model, memory cells never decline once formed, which is its biggest simplification: real immune memory lasts for decades in some cases and fades noticeably within a few years in others, depending on the pathogen and the vaccine. The model also omits "affinity maturation" (antibodies becoming more precise with repeated encounters), which is another reason antibodies work better after a booster. How far apart two shots should be differs for each vaccine; that answer comes from clinical studies and cannot be read off this model. For how affinity maturation happens, see <a href="../../../health/body/how-the-immune-system-decides/#ch6">How the Immune System Works: Telling Friend from Foe, chapter 6</a>. {#ch2.limit .take}
:::

::: strings
ch2.say.running: Time is passing. Watch the blue and purple lines.
ch2.say.one: One shot: antibodies become detectable on day {det1}, peak on day {tpk1} at {pk1}, then fall, and about {lost} months after the shot they are undetectable again. The purple line does not fall: memory cells went from 1 to {m1}.
ch2.say.onekept: One shot: antibodies become detectable on day {det1}, peak on day {tpk1} at {pk1}. Memory cells went from 1 to {m1}.
ch2.say.two: The second shot is given at week {gap}, when antibodies are still at {ab2}. This time the responding cells took {s2} days to reach 100 cells (the first shot took {s1} days), and antibodies peak at <em>{pk2}</em>, which is {ratio} times the first shot's peak; memory cells rise from {m1} to {m2}.
ch2.say.lost: The second shot is given at week {gap}, when antibodies have fallen to only {ab2} and are no longer detectable. But the memory cells are still there: the responding cells took {s2} days to reach 100 cells (the first shot took {s1} days), and antibodies peak at <em>{pk2}</em>, which is {ratio} times the first shot's peak.
:::

::: prose ch3
Vaccine protection works on two fronts: antibodies block at the door, and memory cells chase inside. The door layer thins over time; the inside layer lasts far longer. {#ch3.law .law}

Back to the race from chapter 1. This time the runner has had two vaccine shots, and has two things chapter 1 did not: some antibodies still left in the blood, and a population of memory cells. {#ch3.p1}

When antibodies are plentiful, the virus is stuck as soon as it enters, before it gets any chance to double; that is blocking at the door. When antibodies run low, the virus can take hold in the nose and throat first, and strictly speaking the person is then "infected"; but once the virus starts to grow, memory cells are roused and catch up much faster than they did the first time. {#ch3.p2}
:::

::: prose ch3-2
### The same virus: a vaccinated person and an unvaccinated one {#ch3.model.title}

This person received the default two-shot schedule from chapter 2 (4 weeks apart). Drag "months since the second shot" to see what happens when they meet the virus at that point. The "threshold" is the antibody level at which antibodies alone reduce the virus as soon as it enters; the faster the virus grows, the higher the threshold. The red line is the virus in this person, the grey line is the virus in someone who was never vaccinated and meets the same virus, and the blue line is this person's antibodies. You can also make the virus faster or slower. The parameters are still chapter 1's hand-set values. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Virus load and antibodies over time after meeting the same virus, for a vaccinated and an unvaccinated person (log scale)
leg.virusVax: Virus in a vaccinated person
leg.virusNaive: Virus in an unvaccinated person
leg.abVax: Antibodies in a vaccinated person
ch3.ctl.months: Months since the second shot
ch3.read.ab: Antibodies when the virus arrives (threshold)
ch3.read.pk: Peak virus: vaccinated / unvaccinated
ch3.read.sick: Symptomatic: vaccinated / unvaccinated
ch3.read.sev: Severely ill: vaccinated / unvaccinated
:::

::: prose ch3-3
The model's default is 12 months after the second shot, with the virus doubling every 5.5 hours. Antibodies are down to 338, below the threshold of 3,000, and the virus takes hold: in this model the person is infected, with about 2.0 days of symptoms. But the virus peaks at only 3.6 × 10⁵, which is 1/267 of the peak in an unvaccinated person (9.7 × 10⁷), and never crosses the "severely ill" line, while the unvaccinated person spends about 6.7 days past it. Move the months back: at month 2 the virus is stopped at the door; at month 3 antibodies have dropped to 2,955, just under the threshold, so the virus begins to take hold, though it still does not reach symptoms. {#ch3.p3}

These are two numbers that are often confused: **protection against infection** and **protection against severe disease**. The door layer (antibodies) thins within months, while the inside layer (memory cells) stays constant in this model. Real-world data point the same way: a systematic review that pooled 18 studies found that between month 1 and month 6 after full COVID-19 vaccination, protection against infection fell by about 21 percentage points on average, while protection against severe disease fell by only about 10 points, and most estimates of protection against severe disease stayed above 70%. All these studies were done before the Omicron wave, and the authors also cautioned that some of them may be biased. Now make the virus double every 3.3 hours: memory cells struggle too, and in the model the vaccinated person also becomes "severely ill" for about 1.9 days (the unvaccinated person, 8.2 days). The vaccine makes this race much easier to win, but it is not impossible to lose. {#ch3.p4}

The "threshold" in the model is a hard switch, while real protection is gradual; the mapping from viral load to illness is illustrative only. How quickly memory cells catch up may be much slower in older adults or people with weakened immune systems, and this model does not include those differences. {#ch3.limit .take}
:::

::: strings
ch3.unit.ab: {v} (threshold {door})
ch3.say.running: The virus has arrived. Watch whether the red line can take hold.
ch3.say.door: At month {m} after the second shot, antibodies are still at {ab}, above the threshold of {door}: the virus is stopped as soon as it enters and never doubles even once. Here the vaccine is blocking the infection itself.
ch3.say.silent: At month {m} after the second shot, antibodies have fallen to only {ab}, below the threshold of {door}: the virus takes hold and peaks at {pk}, so strictly speaking this person is infected. But memory cells catch up quickly, and the virus never reaches the "symptomatic" line.
ch3.say.mild: At month {m} after the second shot, antibodies have fallen to only {ab}, below the threshold of {door}: the virus takes hold, and this person has about {vs} days of symptoms. But the virus peaks at only 1/{ratio} of the level in an unvaccinated person and never reaches the "severely ill" line; in the model, an unvaccinated person has about {ns} days of symptoms.
ch3.say.severe: The virus doubles every {td} hours, fast enough that memory cells struggle to keep up: in the model, the vaccinated person also has about {vv} days of "severely ill". The unvaccinated person has {nv} days; symptom days are {vs} versus {ns}.
:::

::: prose ch4
Vaccine efficacy compares the disease risk of two groups: vaccinated people's risk is lower than unvaccinated people's by some percentage. It does not mean "some percentage of vaccinated people will get sick." {#ch4.law .law}

How do we know whether a vaccine works? The most reliable method is a **randomized controlled trial**: tens of thousands of volunteers are randomly split into two groups, one receives the vaccine and the other a placebo that looks the same. No one knows who got which, and then they wait and count how many people in each group get sick. {#ch4.p1}

A real example is the key trial of the Pfizer–BioNTech COVID-19 vaccine in 2020. Among participants who had not been infected before, 18,198 people were in the vaccine group and 18,325 in the placebo group; counting from day 7 after the second shot, 8 people in the vaccine group got symptomatic COVID-19, versus 162 in the placebo group. The paper reported an efficacy of 95.0%. {#ch4.p2}
:::

::: prose ch4-2
### A two-group trial {#ch4.model.title}

The top chart draws 10,000 squares for each group, scaled to "per 10,000 people"; red squares are people who got sick. The bottom chart shows the efficacy estimate and its 95% confidence interval (from a normal approximation to the log risk ratio, called the Katz method). The defaults are the numbers from the trial above. Drag the group sizes and the case counts in the two groups to see how efficacy and its interval change; click "Restore real trial" to reset. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria1: People who got sick in the two groups, scaled to 10,000 people per group
ch4.model.aria2: Vaccine efficacy estimate and 95% confidence interval
ch4.ctl.n: People per group
ch4.ctl.cP: Cases in the placebo group
ch4.ctl.cV: Cases in the vaccine group
ch4.btn.real: Restore real trial
ch4.read.ve: Efficacy = 1 − risk ratio
ch4.read.ci: 95% confidence interval
ch4.read.risk: Sick per 10,000 people: vaccine / placebo
ch4.read.nnv: Vaccinated per case prevented during the trial
:::

::: prose ch4-3
Let's work through the trial's numbers. The vaccine group's share who got sick is 8 ÷ 18,198, or 4.4 per 10,000 people; the placebo group's is 162 ÷ 18,325, or 88.4 per 10,000. The former is 5.0% of the latter, so efficacy is 1 − 5.0% = 95.0%. Using only the group sizes and case counts, this page gets a 95% confidence interval of 89.9% to 97.6% from a normal approximation to the log risk ratio (the Katz method). The published interval is **90.3% to 97.6%**: the paper used a Bayesian beta-binomial model and counted each group's actual follow-up time in person-years, which is why its lower limit differs slightly. So "95% effective" means: **under the conditions of this trial, the risk of symptomatic COVID-19 for vaccinated people was 95% lower than for unvaccinated people**. It does not mean that 5% of vaccinated people get sick: in this trial, only about 0.04% of the vaccine group got sick. {#ch4.p3}

A single efficacy number leaves out two things. The first is **absolute risk**: the observation period of this analysis was short. Counting from day 7 after the second shot, each person was followed for only about one and a half months on average, and even in the placebo group only about 0.88% of people got sick, so the shot prevented about 84 cases per 10,000 people, which works out to roughly 119 people vaccinated per case prevented. That 119 belongs to this trial's follow-up of about a month and a half; it is not a fixed property of the vaccine. The more the disease is circulating and the longer people are followed, the more cases the shot prevents and the smaller this number gets; when little disease is circulating, it gets larger. The difference between relative and absolute risk is covered in <a href="../../../probability/everyday/numbers-lie/#c7">chapter 7 of "Every Number Was True, and the Conclusion Was Still Wrong"</a>. The second is **uncertainty**: if you drag each group's size down to 500 and set the cases to 10 in the placebo group and 1 in the vaccine group, the estimated efficacy is 90.0%, but its 95% confidence interval widens to 22.2% to 98.7%. Two figures both around 90% can carry very different weight: one rests on 170 cases, the other on just 11. {#ch4.p4}

Efficacy holds only for the people, the time period, and the outcome in the trial (here, symptomatic COVID-19), and for the virus circulating at the time. With a different population (for example, older people), a different outcome (infection, hospitalization, death), or a different variant, the number may differ; later real-world studies (called "effectiveness") answer these questions. The interval on the page uses a common approximation for the log risk ratio, which is not very accurate when cases are few or when a group has 0 cases. {#ch4.limit .take}
:::

::: strings
ch4.cv.vax: Vaccine group
ch4.cv.pla: Placebo group
ch4.cv.axis: Efficacy (dot) and 95% interval (bar)
ch4.unit.real: {a} / {b} (real trial)
ch4.unit.n: {v} people per group
ch4.unit.risk: {v} / {p}
ch4.say.noplacebo: No one in the placebo group got sick, so there is nothing to compare against and efficacy cannot be calculated. The trial has to wait until enough people get sick before it can draw a conclusion.
ch4.say.worse: The vaccine group's risk is actually higher: estimated efficacy is negative ({ve}), with a 95% confidence interval from {lo} to {hi}.
ch4.say.unsure: Estimated efficacy is {ve}, but the 95% confidence interval runs from {lo} to {hi} and includes 0: this trial cannot rule out that the vaccine has no effect at all.
ch4.say.zerounsure: No one in the vaccine group got sick, and the placebo group's case count was only {cp}. "100%" is only the uncorrected estimate: with so few cases, using the common correction of adding 0.5 to each cell, the estimate is {vec} and the 95% confidence interval runs from {lo} to {hi} and includes 0, so it is still unclear whether the vaccine works at all.
ch4.say.zero: No one in the vaccine group got sick; the placebo group's case count was {cp}. "100%" is only the uncorrected estimate; with the common correction of adding 0.5 to each cell, the estimate is {vec} and the 95% confidence interval is {lo} to {hi}.
ch4.say.ok: In the vaccine group, {rv} people per 10,000 got sick, versus {rp} in the placebo group. The risk ratio is {rr}, so efficacy is <em>{ve}</em> (95% confidence interval {lo} to {hi}). Note that the share of sick people in the vaccine group is only {sick}; efficacy does not refer to that number.
:::

::: prose ch5
The more people are vaccinated, the larger the share of cases among vaccinated people, even when the vaccine works well. What matters is the share of people in each group who get sick, not how the cases split between the two groups. {#ch5.law .law}

News reports sometimes include a line like: "Most of the patients this time were vaccinated." That sounds as if the vaccine doesn't work. Start with an extreme case: if everyone were vaccinated, then all the cases would of course be vaccinated people, but that would not show any problem with the vaccine. {#ch5.p1}

Ordinary situations fall between the two extremes. The share of cases that are vaccinated depends on two numbers: how many people are vaccinated (vaccination coverage), and how much the vaccine lowers each person's risk (efficacy). {#ch5.p2}
:::

::: prose ch5-2
### 100,000 people, one epidemic {#ch5.model.title}

The two bars at the top show the shares of vaccinated (green) and unvaccinated (grey) people in the whole population; the bar below shows their shares among cases. The chart underneath shows how the share of cases that are vaccinated changes with vaccination coverage; the gold dot is the current setting, and the gold dashed line marks where that share crosses one half. In this epidemic, unvaccinated people have a 10% chance of getting sick, and the vaccine lowers each person's risk according to its efficacy. Drag vaccination coverage and efficacy. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria1: Shares of vaccinated and unvaccinated people in the whole population and among cases
ch5.leg.v: Vaccinated
ch5.leg.u: Unvaccinated
ch5.model.aria2: Share of cases that are vaccinated, as vaccination coverage changes
ch5.ctl.c: Vaccination coverage
ch5.ctl.e: Efficacy
ch5.read.cv: Cases: vaccinated
ch5.read.cu: Cases: unvaccinated
ch5.read.share: Share of cases who were vaccinated
ch5.read.rate: Risk of getting sick: vaccinated / unvaccinated
:::

::: prose ch5-3
The defaults are 95% coverage and 90% efficacy. Among 100,000 people, 950 of the 95,000 vaccinated people get sick and 500 of the 5,000 unvaccinated people get sick, so about 66% of cases are vaccinated people. Now look at individual risk: for vaccinated people it is 1.0%, and for unvaccinated people 10.0%, a 10-fold difference. "Most cases are vaccinated" and "the vaccine cut risk by 90%" come from the same numbers, and both statements are true at once. {#ch5.p3}

The curve in the chart crosses one half at a point given by a simple formula: coverage = 1 ÷ (2 − efficacy). With 90% efficacy, that is 90.9%. Higher efficacy moves this point further right, but as long as coverage is high enough, it will always be crossed. At heart this is a question of **base rates**: vaccinated people are far more numerous to begin with. <a href="../../../probability/everyday/numbers-lie/#c6">Chapter 6 of "Every Number Was True, and the Conclusion Was Still Wrong"</a> covers the same structure, using a positive test as the example. {#ch5.p4}

The model assumes the two groups are identical apart from whether they were vaccinated. The real world is not like that: people who get vaccinated are often older or at higher risk to begin with, and testing frequency and contact patterns also differ. Comparing case counts directly between the two groups mixes these differences in, so researchers stratify or adjust for factors such as age. This is exactly what the <a href="../../../probability/everyday/numbers-lie/#c5">chapter on Simpson's paradox</a> is about. {#ch5.limit .take}
:::

::: strings
ch5.cv.pop: Everyone
ch5.cv.cases: Cases
ch5.cv.x: Vaccination coverage
ch5.cv.y: Vaccinated share of cases
ch5.say.none: No one is vaccinated, so all cases are unvaccinated people: {nu} of 100,000 people got sick.
ch5.say.all: Everyone is vaccinated, so 100% of cases are vaccinated people ({nv} people). This does not show that the vaccine is useless: there are no unvaccinated people, so there is nothing to compare.
ch5.say.useless: A vaccine with 0 efficacy changes no one's risk, so the share of cases that are vaccinated simply equals the coverage, {c}.
ch5.say.most: Coverage {c}, efficacy {e}: <em>{share}</em> of cases are vaccinated people ({nv} vs {nu} cases). Yet a vaccinated person's risk of getting sick is only {rv}, versus {ru} for an unvaccinated person, so the latter is {times} times the former. Once coverage passes {cross}, vaccinated people make up the majority of cases.
ch5.say.few: Coverage {c}, efficacy {e}: vaccinated people make up {share} of cases ({nv} vs {nu} cases). A vaccinated person's risk of getting sick is {rv}, versus {ru} for an unvaccinated person. Only once coverage goes above {cross} will vaccinated people make up a majority of cases.
:::

::: prose ch6
When each case passes the disease on to fewer than one other person on average, an epidemic dies out on its own. When the vaccine is imperfect, and if everyone mixes evenly, the coverage needed is (1 − 1/R₀) ÷ efficacy; if this number exceeds 100%, that vaccine alone cannot stop the disease. {#ch6.law .law}

Some people cannot receive certain vaccines: very young infants, people undergoing treatments that leave their immunity very weak, and people with a severe allergy to a vaccine ingredient. Whether they are protected depends on the people around them. {#ch6.p1}

When everyone is susceptible, the average number of people one case infects is called **R₀** (what determines it is explained in step 0 of <a href="../public-health/#step0">"Public Health"</a>). If part of the population is immune, the number of people each case can actually infect becomes R₀ × (1 − the immune share); when that is pushed below 1, each generation of cases is smaller than the one before. So the immune share must exceed 1 − 1/R₀, which is called the **herd immunity threshold**; <a href="../body-in-balance/#ch9">chapter 9 of "How the Body Keeps Things Steady"</a> demonstrated it with a grid of 1,200 people. This essay adds one thing that chapter did not: vaccines are not 100% effective. Among vaccinated people, only the share given by "efficacy" is truly immune, so the share that must be vaccinated has to be divided by efficacy. Here "efficacy" must mean protection **against infection, and so against passing it on**; efficacy against illness (chapter 4) or against severe disease (chapter 3) cannot simply be plugged in. {#ch6.p2}
:::

::: prose ch6-2
### One infectious disease, part of the population vaccinated {#ch6.model.title}

The top chart shows the share of the population who are sick at the same time during a year (an SIR model, in which each patient is infectious for 7 days on average). The purple line in the bottom chart shows the probability that an unvaccinated person (such as an infant) is infected by the end of this round of the epidemic, as vaccination coverage changes; the green dashed line is the coverage needed, and the gold dot is the current setting. Drag R₀, efficacy and coverage. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria1: Change in the share of the population sick at the same time over a year
ch6.model.aria2: Probability that an unvaccinated person is infected, as vaccination coverage changes
ch6.leg.i: Sick at the same time
ch6.leg.risk: Probability an unvaccinated person is infected
ch6.leg.thr: Coverage needed
ch6.leg.now: Current setting
ch6.ctl.r0: R₀
ch6.ctl.e: Vaccine efficacy
ch6.ctl.c: Vaccination coverage
ch6.read.re: People each case actually infects
ch6.read.need: Coverage needed
ch6.read.risku: Unvaccinated: probability of infection
ch6.read.riskv: Vaccinated: probability of infection
:::

::: prose ch6-3
The default is R₀ 4, efficacy 90%, and coverage 70%: each case actually infects 1.48 people, the epidemic takes off, and an unvaccinated infant has about a 57% chance of being infected in this round. Raise coverage to 80%: the infant, who has done nothing, has that risk cut to about 21%; push past 83.3%, and in the model it drops to 0. Note that the purple line is very steep near the threshold: the last few percentage points are what protect the people who cannot be vaccinated. {#ch6.p3}

A real-world example is measles. Its R₀ is often cited as 12–18 (one systematic review found that the range of reliable estimates is even wider). The US CDC says one dose of measles vaccine is about 93% effective and two doses about 97%. Those figures are protection against measles illness; plugging them into the formula as protection against infection and transmission, as below, is an approximation. with two doses, the coverage needed is between 94.5% (R₀ = 12) and 97.4% (R₀ = 18); with one dose, R₀ = 12 requires 98.6%, and once R₀ exceeds 14.3, the coverage needed goes above 100%. With this simplified formula, it is easy to see why the measles vaccine is usually given in two doses, and why the coverage requirement is so demanding. {#ch6.p4}

There is one kind of "not enough" that the model does not show: some vaccines protect very well against severe disease but are much weaker at preventing infection and transmission. People who get such a vaccine may have mild illness themselves, yet can still pass the virus on; in the formula, this means the efficacy at "blocking transmission" is low, and herd immunity may never be reached. The waning covered in the next chapter makes this problem harder still. {#ch6.p5}

The model assumes people mix evenly, that each person is equally easy to infect, that the vaccine is all-or-nothing (some people fully immune, the rest not at all), and that protection does not wane. If the vaccine is instead "leaky" (it lowers every vaccinated person's risk part of the way), the threshold formula is the same, but the size of an outbreak that does take off is somewhat different. Real populations are divided into households, schools and communities; when people with low coverage cluster together, outbreaks can still happen locally even if the national average has passed the threshold. Conversely, the structure of contact networks can sometimes make the coverage actually needed somewhat lower than the formula gives. The formula gives an order of magnitude, not a precise line. {#ch6.limit .take}
:::

::: strings
ch6.cv.y1: Sick at the same time
ch6.cv.x2: Vaccination coverage
ch6.cv.y2: Unvaccinated people infected
ch6.unit.unreach: Over 100%
ch6.say.nospread: R₀ is only {r0}: even if no one were vaccinated, each case would on average infect fewer than one more person, so the disease cannot spread on its own.
ch6.say.below: Each case actually infects {re} people, which is no more than 1, so the epidemic cannot take off. An unvaccinated person (such as an infant) has a 0% chance of being infected in this round, in the model; what protects them is the vaccinated people around them.
ch6.say.above: Each case actually infects {re} people, more than 1, so the epidemic can take off: by the end, {ru} of unvaccinated people are infected, versus {rv} of vaccinated people. To push this number below 1, coverage must reach {need}.
ch6.say.unreach: With R₀ at {r0} and efficacy at {e}: even if everyone were vaccinated, each case could still infect {full} people, more than 1. This vaccine can stop diseases with an R₀ of at most {max}, so on its own it cannot stop this one. It is not useless, though: at the current coverage, {ru} of unvaccinated people are infected by the end, versus {rv} of vaccinated people; if no one were vaccinated, it would be {none} for everyone.
:::

::: prose ch7
Crossing the herd immunity threshold is not a one-time fix: protection wanes, and the number of people each case can infect slowly climbs back above 1. {#ch7.law .law}

Chapter 3 showed that the antibodies blocking at the door thin out within months, and protection against infection falls with them. Applied to a population, this means the "immune share" from chapter 6 shrinks day by day. {#ch7.p1}

The model below does just one thing: a population is vaccinated at the same time, and afterwards each person's protection against infection decays with a fixed half-life. Alternatively, a booster can be given at intervals to pull protection back up. {#ch7.p2}
:::

::: prose ch7-2
### Four years after vaccination {#ch7.model.title}

Take a disease with an R₀ of 3, and a vaccine with 95% efficacy right after vaccination. The gold line is the number of people each case actually infects; the green dashed line is 1, and the red area is the period when the gold line is above 1, when an outbreak is possible. Drag the protection half-life and coverage, and try different booster intervals. Waning at a fixed half-life is this model's assumption, and the half-life values are assumptions too, not measurements of any vaccine. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Number of people each case actually infects over four years after vaccination
ch7.leg.re: People each case actually infects
ch7.leg.one: 1: the line between outbreak and no outbreak
ch7.leg.above: Periods above 1
ch7.ctl.half: Protection half-life
ch7.ctl.c: Vaccination coverage
ch7.ctl.boost: Booster
ch7.boost.none: No booster
ch7.boost.6: Every 6 months
ch7.boost.12: Every 12 months
ch7.boost.24: Every 24 months
ch7.read.re0: Right after vaccination: each case infects
ch7.read.t: Time until back above 1
ch7.read.share: Share of four years above 1
ch7.read.now: Right now: each case infects
:::

::: prose ch7-3
The default protection half-life is 24 months and coverage is 90%. Right after vaccination, each case infects only 0.44 people, far below 1; but by month 8.6 it is back above 1. Without a booster, about 82% of the four years could see outbreaks. A booster every 12 months shrinks the gaps to about 3.4 months a year (28% of the time); with a booster every 6 months, the gold line stays below 1 throughout. {#ch7.p3}

One point is less intuitive: how long it takes to climb back above 1 depends on the ratio between the immune share right after vaccination and the threshold, and only through the logarithm of that ratio. Raising coverage from 90% to 100% extends this period only from 8.6 months to 12.3 months. The thinner the margin above the threshold, the faster waning eats it away. In the real world, the speed of waning varies widely by vaccine and pathogen; the decline in COVID-19 vaccine protection against infection cited in chapter 3 is just one example. In that review, protection against severe disease fell much more slowly, and this model deals only with blocking infection. {#ch7.p4}

This model is the crudest: it treats waning as a neat exponential curve, has everyone vaccinated on the same day, includes no newborn infants and no immunity gained from infection, and assumes the pathogen does not change. It serves to illustrate one thing: the threshold is not a line that counts once you have crossed it. Real waning rates must be measured through long-term follow-up, and they differ by vaccine, pathogen and age. {#ch7.limit .take}
:::

::: strings
ch7.cv.x: Months
ch7.cv.y: People each case infects
ch7.unit.never: Above 1 from the start
ch7.say.running: Time is passing. Watch when the gold line crosses the green line.
ch7.say.never: Right after vaccination, each case still infects {re0} people: coverage is not high enough, so it cannot block spread from the start.
ch7.say.lapse: Right after vaccination, each case infects only {re0} people; but protection halves every {H} months, and after {T} months it is back above 1. Without a booster, about {share} of the four years could see outbreaks.
ch7.say.kept: It takes {T} months for protection to fall to the threshold, and a booster every {B} months arrives before that: the gold line stays below 1 throughout.
ch7.say.gaps: A booster every {B} months, but protection falls to the threshold after {T} months: each cycle has a gap of about {gap} months, and about {share} of the four years are above 1.
:::

::: prose ch8
Vaccine protection works on two levels: in you, it lets the immune system practice once in advance; in the population, it leaves the virus without anyone new to infect. Understanding these two levels lets you read most vaccine numbers for yourself. {#ch8.law .law}

The next time you hear a number about vaccines, you can ask three questions, in order: {#ch8.p1}

{.plain .qs}
1. **What does it protect against, and when was it measured?** Protection against infection, against symptomatic disease, and against severe disease are three different numbers (chapter 3), and all of them change over time (chapter 7). A "95%" must be read together with its outcome and its observation period (chapter 4). {#ch8.q1}
2. **Compared with whom, and what is the denominator?** Efficacy is a ratio of two groups' risks (chapter 4). When you hear "most cases were vaccinated," first ask how many vaccinated people there are in total (chapter 5). {#ch8.q2}
3. **Is it enough to block transmission?** Look at R₀, efficacy and coverage: is (1 − 1/R₀) ÷ efficacy above 100% (chapter 6); and how fast does protection wane (chapter 7)? {#ch8.q3}

With these three questions in mind, you can now explain these things yourself: {#ch8.p2}

- Why you can still get sick after vaccination, and why that does not mean the vaccine doesn't work: antibodies wane and the door layer thins, but memory cells often keep the illness much milder. {#ch8.c1}
- Why an unvaccinated infant is safer when the people around it have been vaccinated, and why, near the threshold, the last few percentage points of coverage matter most. {#ch8.c2}
- Why some vaccines need two shots and boosters: partly because the second response is faster and bigger, and a population's immune share must be kept above the threshold continuously. {#ch8.c3}

Put together, the message is this: a vaccine does not kill the virus. It *teaches* the immune system, so you start the real race earlier; and when enough people have learned the lesson, the virus *cannot be passed on*, and those who have not learned it are protected too. {#ch8.sum .sum tag=div}

This page explains mechanisms only. For your own or your family's vaccination, check your local immunization program or ask a doctor. Related pages on this site: <a href="../body-in-balance/#ch9">How the Body Keeps Things Steady</a> (grid simulation of herd immunity), <a href="../public-health/#step0">Public Health</a> (R₀ and transmission curves), <a href="../../../probability/everyday/numbers-lie/#c6">Every Number Was True, and the Conclusion Was Still Wrong</a> (base rates and relative risk), <a href="../../../probability/inference/bayes-diagnostics/">Bayes Diagnostics · What Does a Positive Mean?</a> (what a positive test result means). For how many deaths linked to antibiotic resistance childhood vaccines could prevent, see [[how-bacteria-beat-antibiotics#ch8|How Antibiotic Resistance Works, chapter 8]]. {#ch8.links style="margin-top:2em"}
:::

::: prose footer
How Vaccines Protect You and the People Around You · <a href="../../../">knowledge.integ.life</a><br>Models in this essay: clonal expansion of B cells; a differential-equation model of memory cells and antibodies (illustrative, not fitted to any vaccine); the race between virus and immune response; relative risk and confidence intervals on the log risk ratio for two-group trials (Katz method); base rates; an SIR model with an imperfect vaccine and its final-size equation; and the effective reproduction number when protection wanes exponentially. All are simplified teaching models.<br>Sources for the real numbers: OpenStax Microbiology, section 18.4 (primary and secondary immune responses); Vidarsson et al. 2014, Frontiers in Immunology (IgG half-life about 21 days); Polack et al. 2020, New England Journal of Medicine (Pfizer–BioNTech COVID-19 vaccine trial); Feikin et al. 2022, The Lancet (decline in COVID-19 vaccine protection over time); Guerra et al. 2017, The Lancet Infectious Diseases (measles R₀); US CDC (measles vaccine efficacy about 93% for one dose and about 97% for two doses); Plans-Rubió 2022, Vaccines (coverage needed = threshold ÷ efficacy); Fine et al. 2011, Clinical Infectious Diseases (what herd immunity means). {#footer .wrap tag=div}
:::

::: strings
cv.days: days
cv.daysAfter: Days after meeting the virus
cv.amount: Relative amount (log)
unit.double: every {v} hours
unit.dayN: Day {v}
unit.days: {v} days
unit.never: Not detectable
unit.weeks: {v} weeks ({d} days)
unit.months: {v} months
unit.month: {v} month
unit.arrow: {a} → {b}
unit.pair: {a} / {b}
unit.daysPair: {a} / {b} days
unit.daysArrow: {a} → {b} days
unit.range: {a} – {b}
unit.people: {v} people
unit.person: {v} person
fmt.pct: {v}%
fmt.sci: {m} × 10{e}
:::
