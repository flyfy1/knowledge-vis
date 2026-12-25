---
lang: en
---

::: strings
doc.title: How the Body Keeps Things Steady · a long essay you can play with
doc.desc: Things keep going in and out, yet the body holds dozens of numbers within a narrow range. Nine models you can drag: a leaky bucket, half-life and plateaus, alcohol, blood glucose feedback, fever, the therapeutic window, the heart, antibiotics, and herd immunity.
nav.back: ← Knowledge index
nav.lang: Language
:::

::: prose hero
Biology · the body and drugs · a long essay you can play with {#hero.kicker .kicker tag=div i18n=text}
:::

# How the body keeps things steady {#hero.title}

::: prose hero-2
**This is popular science, not medical advice; an AI wrote it, and no doctor has checked it.** It explains how things work and cannot judge anyone's own case. {#hero.nodoc .note}

A meal, a drink, a pill, a fever,<br>and why the numbers in your body still stay put {#hero.sub .sub}

Your blood sugar, your body temperature, the salt and water in your blood: something is always coming in and something is always going out, and the amounts keep changing. Yet over a day these numbers only wobble within a narrow range. This essay asks one question: **how does the body manage it? When you push it, with a meal, a drink, a pill, or a fever, how does it respond?** Below are nine models, and each one can be dragged. By the end you will see that the answer uses only three things: intake equals output, the shape of the outflow, and a feedback loop that corrects errors. {#hero.lead .lead}

This page was written by an AI. The models are simplifications made to see one mechanism clearly, not measurements of the human body. **This page only explains mechanisms. It is not guidance for anyone's medication, treatment or drinking.** Real doses, courses and values vary from person to person and are for a doctor to set for the individual. The times and values the models produce (how long alcohol takes to fall to zero, when a dosing pattern crosses an upper limit) are properties of toy models, not predictions for anyone. The physiological figures in the text are typical values, given with their ranges, and their sources are listed at the bottom of the page. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: The leaky bucket
ch2.title: Half-life and plateaus
ch3.title: Alcohol: a bucket with a capped outlet
ch4.title: Blood glucose: a bucket that turns its own valve
ch5.title: Fever: the set point has been raised
ch6.title: The distance between effective and harmful
ch7.title: The heart's budget
ch8.title: Antibiotics: concentration selects the bacteria
ch9.title: Herd immunity: one threshold
ch10.title: Before you push it, ask three questions
:::

::: prose ch1
As long as the outflow is proportional to the amount stored, the stored amount will settle at a level of its own accord. {#ch1.law .law}

Pour water into a bucket with a hole in the bottom. The deeper the water, the greater the pressure at the hole, and the faster it leaks. At first more water flows in than leaks out, so the level rises. At some height, the amount leaking out equals the amount flowing in, and the level stops changing. Nobody is watching the level, and nothing says “stop here.” {#ch1.p1}

Many quantities in the body stabilize this way. Take a substance in the blood: the liver and kidneys clear a fixed fraction of it each minute. The more there is, the more gets cleared. That alone produces a “set point.” {#ch1.p2}
:::

::: prose ch1-2
### A leaking bucket {#ch1.model.title}

Drag the inflow and the hole size to see where the water level settles. Then press “Pour in 5 L” or “Scoop out 5 L” to push it, and watch how it comes back. The golden dashed line is the level where inflow and outflow balance. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Leaky bucket: on the left, the bucket and water flow; on the right, the water level over time
ch1.ctl.inflow: Inflow
ch1.ctl.hole: Hole size
ch1.btn.add: Pour in 5 L
ch1.btn.sub: Scoop out 5 L
ch1.read.level: Current level
ch1.read.in: Inflow per minute
ch1.read.out: Outflow per minute
ch1.read.half: Time to halve the gap to the balance point
:::

::: prose ch1-3
You should have noticed two things. First, the level settles at **inflow ÷ leak fraction**. By default, 2 L flows in per minute and 20% of the stored amount leaks out per minute, so it settles at 10 L. Raise the inflow from 1.5 to 3 and the balance level doubles from 7.5 L to 15 L. Second, after being pushed away, the level does not snap back at once. Instead, every fixed interval of time, the gap to the balance point halves. With the default settings, that interval is about 3.5 minutes. It depends only on the hole size, not on how far you pushed it. {#ch1.p3}

The time for the gap to halve is the **half-life** in the next chapter. The rule that the outflow is proportional to the amount stored is called **first-order kinetics**. It is the foundation of the whole essay: the drugs, alcohol, blood sugar and body temperature later on are all this same bucket with a little something added. {#ch1.p4}

This bucket has only one store and one outlet. A real body has many connected “buckets” (blood, tissue, fat), and some outlets are actively regulated, as chapters 4 and 5 will cover. The kidneys are one such outlet; for why they dump everything first and then take most of it back, see [[how-kidneys-clean-blood#ch1|How Do Kidneys Work?, chapter 1]]. {#ch1.limit .take}
:::

::: strings
ch1.cv.bucket: Bucket
ch1.cv.time: Time →
ch1.cv.level: Level (L)
ch1.unit.flow: {v} L/min
ch1.unit.hole: {v}% leaks per minute
ch1.unit.l: {v} L
ch1.unit.min: {v} min
ch1.say.up: The level is {gap} L below the balance point: more flows in than leaks out, so the level is rising, more slowly as it nears the balance point. Every {half} minutes, the gap halves.
ch1.say.down: The level is {gap} L above the balance point: more leaks out than flows in, so the level is falling. Every {half} minutes, the gap halves.
ch1.say.flat: The level holds at <em>{set} L</em>: {I} L flows in per minute, and exactly {I} L leaks out. Nothing dictates this number; it is simply inflow ÷ leak fraction = {I} ÷ {k}.
ch1.say.over: At the current inflow and hole size, the balance level is {set} L, higher than the bucket. The water will keep rising until it overflows.
:::

::: prose ch2
Taking the same dose on a schedule, the amount in the body climbs to a plateau. Reaching the plateau takes about five half-lives, no matter how big the dose is. {#ch2.law .law}

You swallow a pill. The drug is absorbed into the blood, and then the liver and kidneys clear it in proportion to how much is there. This is still the bucket from the last chapter, except that water no longer flows in continuously; it arrives in cups at set intervals. The time it takes for the amount of drug in the body to fall by half is called the **half-life**. {#ch2.p1}

If the next dose arrives before the previous one has fully cleared, the remainder stacks up. How much stacks up? Does it keep climbing forever? {#ch2.p2}
:::

::: prose ch2-2
### Taking a dose at intervals: how a drug builds up in the body {#ch2.model.title}

The curve starts with the first dose and runs for four days (96 hours). The vertical axis uses “the amount one dose adds to the body” as 1. Drag the half-life and the dosing interval, then try “One missed dose” and “Double dose after a miss”. The golden dashed lines mark the peak and trough of the final plateau for this schedule. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Amount of drug in the body over time with repeated doses
ch2.leg.level: Amount in body
ch2.leg.plateau: Plateau peak and trough
ch2.leg.dose: Dose times
ch2.ctl.half: Half-life
ch2.ctl.interval: Dosing interval
ch2.ctl.plan: Dosing pattern
ch2.plan.ok: On time
ch2.plan.miss: One missed dose
ch2.plan.double: Double dose after a miss
common.replay: Play again from the start
common.hours: {v} hours
common.min: {v} min
ch2.read.now: In the body now
ch2.read.halves: Half-lives elapsed
ch2.read.peak: Plateau peak
ch2.read.trough: Plateau trough
:::

::: prose ch2-3
The default half-life and interval are both 8 hours. Before each dose, the body still has half of the previous round left, so the level finally settles on a plateau with trough 1 and peak 2: each interval 1 dose comes in and 1 goes out, so inflow and outflow balance again. How long does it take to reach the plateau? Each half-life halves the remaining gap to the plateau; after five half-lives the gap is only 1/32, so about 97% has been reached. Stretch the half-life to 24 hours and the plateau is much higher, and it takes 120 hours (five days) to get there. So some drugs take several days to show their full effect, and it takes roughly as long after stopping for them to leave the body. {#ch2.p3}

Two rules common on drug labels make sense in terms of this model. “Every 8 hours” rather than “with each of three meals” keeps the intervals even, so the peaks and troughs do not spread too far apart: the longer the interval relative to the half-life, the bigger the gap between peak and trough. At an interval of 3 times the half-life, the peak is 8 times the trough. “Do not take a double dose to make up for a missed one”: with the model's default settings, if the dose at hour 48 is missed and two doses go in at the next time, the peak reaches 2.49, about 25% higher than any normal peak on the plateau. If dosing simply continues on schedule, the trough dips to 0.49 for a while and returns to the plateau after a few half-lives. A missed dose costs a stretch of low levels; a double dose costs one high peak. Which matters more depends on how wide that drug's “window” is; chapter 6 returns to this model. Drugs differ here, and each label says what applies to that drug. {#ch2.p4}

The model assumes the drug enters the blood entirely as soon as it is swallowed (real drugs take time to absorb, so the peaks are lower and rounder), and that a fixed fraction is cleared each hour. Liver and kidney function, age, and other drugs taken at the same time all change the half-life. For how long caffeine takes to halve in the body, and how much people differ, see [[how-coffee-and-tea-extract#ch9|How Coffee and Tea Give Up Their Flavour, chapter 9]]. {#ch2.limit .take}
:::

::: strings
ch2.cv.x: Hours
ch2.cv.y: Amount in body (doses)
ch2.unit.dose: {v} doses
ch2.say.climb: Still climbing. Using 1 − 2^(−time ÷ half-life), it has now reached <em>{pct}%</em> of the plateau. On this schedule, the plateau arrives after about {h} hours (five half-lives).
ch2.say.plateau: On the plateau: each interval 1 dose comes in and exactly 1 dose goes out. Plateau peak {peak} doses; the peak is {ratio} times the trough.
ch2.say.waitmiss: In this run, doses go in on time at first, then the one around hour 48 is skipped. Watch what the curve does next.
ch2.say.miss: After the skipped dose, the trough drops to <em>{low}</em> doses (the plateau trough is {tr}). With dosing back on schedule, it returns to the plateau after a few half-lives.
ch2.say.double: At the moment of the double dose, the peak reaches <em>{dp}</em> doses, {over}% higher than the normal plateau peak of {peak}.
ch2.say.doublelow: At the double dose, the peak reaches <em>{dp}</em> doses, still {under}% below the final plateau peak of {peak}: with these settings the level is still climbing towards the plateau, so the double dose does not yet stand out.
:::

::: prose ch3
When the enzymes that clear alcohol are saturated, the body can only handle a fixed amount per hour. There is no plateau then: drink faster than that and the concentration keeps rising. {#ch3.law .law}

Most alcohol is broken down in the liver by an enzyme, alcohol dehydrogenase. There is only so much of this enzyme, so even a little alcohol in the blood keeps it close to fully busy. A forensic toxicology review puts its half-saturation at a blood alcohol concentration of about 2–10 mg/100 mL, so after a drink or two it is close to saturated. For most people, then, the amount cleared per hour is roughly constant: typically about 15 mg/100 mL, with a normal range of about 10–35, and faster in long-term heavy drinkers. Why enzymes saturate can be explored on <a href="../../cells/enzymes/#step1">the Enzymes page</a>. {#ch3.p1}

Back to the bucket from chapter 1: the outflow of the hole no longer increases with the water level; instead it has a ceiling. What changes as a result? {#ch3.p2}
:::

::: prose ch3-2
### A few drinks, one every so often {#ch3.model.title}

Choose how many drinks and how often one is taken. In this model, each drink raises blood alcohol by 20 mg/100 mL (roughly what a 70 kg adult gets from 10 grams of pure alcohol; for illustration only). Watch the shape of the falling part and the time it takes to reach zero. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Blood alcohol concentration over time after drinking
ch3.ctl.n: Number of drinks
ch3.ctl.gap: Interval
ch3.read.peak: Peak concentration (mg/100 mL)
ch3.read.clear: Time to near zero in the model
ch3.read.rate: Fastest fall per hour (mg/100 mL)
ch3.read.pace: Drinking pace
:::

::: prose ch3-3
The falling part is almost a straight line: at 60, the concentration falls by about 13.8 per hour; at 20, by about 12.0. The concentration differs threefold, yet the falling speed differs only slightly. It bends noticeably only near zero, when the enzyme finally has spare capacity. This is called **zero-order kinetics**: the clearance rate is a constant, not a fraction of the amount stored. {#ch3.p3}

The straight line brings two results that are the opposite of the last chapter. First, each extra drink adds roughly a fixed extra stretch of time before it is cleared, in this model about 1.5 hours: at one drink per hour, 4 drinks take about 7.3 hours to clear, and 8 drinks take about 13.2 hours. Double the amount and the time nearly doubles, whereas for the drug in the last chapter, doubling the amount added only one half-life. Second, there is no plateau. The model's liver handles at most about 0.75 drinks per hour (15 ÷ 20); if drinking is faster than that, the concentration climbs steadily until the drinking stops. Try setting the interval to 15 minutes. Keep this “capped outlet” in mind: heat stroke in chapter 5 has the same structure. {#ch3.p4}

The model leaves out the details of absorption (an empty stomach and a full one differ a great deal) and the differences between people, so it cannot be used to work out when anyone will be sober, or whether anyone is fit to drive: the same drink can produce concentrations and clearance rates that differ by more than twofold between people. {#ch3.limit .take}
:::

::: strings
ch3.cv.x: Hours
ch3.cv.y: Blood alcohol mg/100 mL
ch3.unit.drinks: {v} drinks
ch3.unit.drink1: {v} drink
ch3.unit.gap: {v} min
ch3.unit.never: over {v} hours
ch3.unit.pace: {v} drinks/h (limit {m})
ch3.say.one: One drink: peak about {peak}, essentially back to zero after {clr} hours in this model. The falling part is almost a straight line.
ch3.say.slow: {pace} drinks per hour does not exceed the {m} drinks per hour the model's liver can handle, so the concentration does not keep rising: peak {peak}, back to zero in about {clr} hours in this model.
ch3.say.fast: {pace} drinks per hour exceeds the model liver's limit of {m}: while drinking continues, the concentration keeps rising, with no plateau. Peak {peak}, back to zero in about {clr} hours in this model.
:::

::: prose ch4
Negative feedback creates a correction for any deviation: if it is high, release more; if it is low, release less or add more. Feedback that is too weak lets the deviation last a long time; feedback that is too late and too strong overshoots. {#ch4.law .law}

When fasting, the blood glucose of a healthy adult is usually between 3.9 and 5.5 mmol/L (70–99 mg/dL); below 3.9 counts as low blood sugar. After a meal, sugar pours into the blood from the intestine. In an oral glucose tolerance test, the normal value two hours later is below 7.8 mmol/L (140 mg/dL). This drop is not something the bucket's hole does on its own; something is turning a valve. {#ch4.p1}

When blood glucose rises, the pancreas releases **insulin**, which tells muscle, fat and the liver to take sugar in, like opening the outlet wider. When blood glucose falls, the pancreas releases **glucagon**, which tells the liver to release stored sugar, like opening a second inlet. Push it down when it is high, push it up when it is low: this is called **negative feedback**. {#ch4.p2}
:::

::: prose ch4-2
### Five hours after a meal {#ch4.model.title}

The curve starts the moment you eat. Drag the strength and delay of the insulin response to see the peak blood glucose, the value two hours later, and the lowest point. The green band is the normal fasting range, the red dashed line is 7.8 mmol/L, and the purple line is the insulin signal (relative size only). {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Blood glucose and insulin signal over time after a meal
ch4.leg.g: Blood glucose
ch4.leg.i: Insulin signal (relative)
ch4.leg.band: Normal fasting 3.9–5.5
ch4.leg.line: 7.8 mmol/L
ch4.ctl.gain: Insulin response strength
ch4.ctl.delay: Response delay
ch4.ctl.meal: This meal
ch4.meal.s: Small
ch4.meal.m: Medium
ch4.meal.l: Large
ch4.ctl.glucagon: Glucagon active
ch4.btn.eat: Eat another meal
ch4.read.peak: Peak
ch4.read.at120: Two hours later
ch4.read.low: Lowest point
ch4.read.above: Time above 7.8
:::

::: prose ch4-3
With the default settings, blood glucose peaks at 7.7 around minute 27 and is back to 5.0 two hours later. Set the insulin response to 10% (as if the body secretes too little, or responds to it too weakly), and the peak rises to 8.8, still 7.6 two hours later, above 7.8 for about 90 minutes. In direction, these are the two typical features of diabetes: a high rise and a slow return. In size, this toy model is far milder: by the US CDC's criteria, a two-hour glucose tolerance value of 7.8–11.0 mmol/L (140–199 mg/dL) counts as prediabetes, and diabetes starts at 11.1 mmol/L (200 mg/dL). The model has only one “response strength” to turn, and even with the weakest response, the longest delay and a large meal its two-hour value only reaches about 9.1. It shows the mechanism, not diabetes itself. Now go the other way: set the response to 200% with a 40-minute delay. Insulin arrives late and hard, so blood glucose first surges to 9.0, then drops to 2.8, below 3.9. Turn off glucagon and run it again: the drop goes deeper and does not recover. {#ch4.p3}

This is the difficulty every feedback controller shares: **gain** (how strong the response is) and **delay** (how late it comes). Strengthen the response without shortening the delay, and the system overshoots. Engineers tuning PID controllers face the same problem; <a href="../../../engineering/control/pid-control/#step1">step 1 of the Feedback Control page</a> shows overshoot when the gain is too large. {#ch4.p4}

This is an illustrative model, similar in spirit to Bergman's “minimal model,” but its parameters are not fitted to any person. Real blood glucose control also involves gut hormones, sugar stored in the liver, exercise, and stress hormones. It cannot be used to judge whether anyone's blood glucose is normal; diagnosis relies on standardized tests. For how stress hormones are released and then switch themselves off, see <a href="../../../psychology/emotion/what-stress-does/#ch2">What Stress Does to Your Body and Brain, chapter 2</a>. For how long a meal takes to leave the stomach, and how soon its sugar reaches the blood, see [[how-digestion-works#ch5|How Does Digestion Work?, chapter 5]]. {#ch4.limit .take}
:::

::: strings
ch4.cv.x: Minutes
ch4.cv.y: Blood glucose mmol/L
ch4.unit.mmol: {v} mmol/L
ch4.say.running: Minute {t}: blood glucose {now} mmol/L.
ch4.say.ok: Peak {peak} (at minute {tp}), {a} two hours later, lowest {low}, never below 3.9. Negative feedback cleans up this meal neatly.
ch4.say.slow: The peak of {peak} (at minute {tp}) stays below 7.8, but two hours later it is still {a}, above the fasting range: a slow return.
ch4.say.brief: The peak of {peak} briefly exceeds 7.8; two hours later it is back to {a}, lowest {low}.
ch4.say.high: The response is too weak: peak {peak}, still {a} two hours later, above 7.8 for about {above} minutes.
ch4.say.dip: The response is too late and too strong: it first surges to {peak}, then drops to <em>{low}</em>, below 3.9. Glucagon pulls it back up.
ch4.say.dipnoglu: Without glucagon, the opposite-direction valve, the overshoot drops to <em>{low}</em> and is slow to recover.
:::

::: prose ch5
A fever is not a broken thermostat. The set point has been turned up, and the body is working with full effort to hold a new target. {#ch5.law .law}

The core body temperature of a person is about 37 °C, and it varies normally by about 0.5 °C over a day. A systematic review pooling 36 studies gives the range for oral temperature in healthy adults (mean ± 2 standard deviations) as 35.7–37.4 °C. Body temperature is maintained by two sets of responses: when cold, skin blood vessels constrict and muscles shiver, producing more heat and losing less; when hot, skin vessels dilate and you sweat, losing more heat. {#ch5.p1}

During an infection, signaling molecules released by immune cells cause the brain to make prostaglandin E2, which turns up the body's **set point** for temperature. From that moment, 37 °C feels “too cold” to the body. Most fever-reducing drugs act precisely by lowering prostaglandin E2, which moves the set point back down. For which cells send these signals and why, see <a href="../../../health/body/how-the-immune-system-decides/#ch7">How the Immune System Works: Telling Friend from Foe, chapter 7</a>. {#ch5.p2}
:::

::: prose ch5-2
### A temperature regulator {#ch5.model.title}

The model starts with a pyrogen having just moved the set point up to 39 °C. Watch the blue line (body temperature) chase the gold line (the set point); at the bottom, red shows the body producing heat and blue shows it losing heat. Then try ice packs, a fever-reducing drug, or raise the external heat load (for example, hot weather combined with hard exercise). {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Body temperature and set point over time, with heat production and heat loss intensity at the bottom
ch5.leg.t: Body temperature
ch5.leg.set: Set point
ch5.leg.heat: Heat production (shivering, vessels constricted)
ch5.leg.cool: Heat loss (sweating, vessels dilated)
ch5.btn.fever: Infection: pyrogen
ch5.btn.drug: Fever-reducing drug
ch5.btn.ice: Ice pack
ch5.ctl.load: External heat load
ch5.read.t: Body temperature
ch5.read.set: Set point
ch5.read.doing: The body is
ch5.read.feel: How you feel
:::

::: prose ch5-3
When body temperature is still at 38 °C and already counts as a fever, you feel cold and shiver, because the sensation follows “set point minus body temperature,” not body temperature itself. With an ice pack but no fever-reducing drug, the body fights back at full strength: in the model, heat production is maxed out and body temperature falls only to about 38.0 °C (without the ice pack it stays at 38.8 °C). Once a fever-reducing drug moves the set point back to 37 °C, body temperature ends up above the set point, so you sweat and feel hot; this is where “sweating through the fever breaking” comes from. {#ch5.p3}

Now look at the external heat load. Keep it at 6 or below, and sweating can still hold body temperature near 37.5 °C; set it to 8, and sweating is at its maximum, with body temperature rising to 39 °C before it stops; set it to 10, and it stops at 41 °C. The set point is still 37 °C at this point: the body is not “wanting” a fever, but the heat-loss outlet has hit its ceiling. This has the same structure as the liver in chapter 3: a capped outlet, and when inflow exceeds the cap, the balance point no longer stays where it was. This is called **hyperthermia** (for example, heat stroke), and it is different from fever. Mechanistically, lowering the set point does not help here, because the set point itself has not moved. {#ch5.p4}

**Heatstroke is an emergency.** The UK's National Health Service (NHS), on its <a href="https://www.nhs.uk/conditions/heat-exhaustion-heatstroke/" rel="noopener">page on heatstroke</a> (reviewed 28 May 2026), says to call 999 now for signs of it, including “still being unwell after 30 minutes of resting in a cool place, being cooled and drinking fluids”; “a very high temperature”; “hot skin that's not sweating”; “a fast heartbeat”; “fast breathing or shortness of breath”; “confusion and lack of coordination”; “a seizure or fit”; “loss of consciousness”. Emergency numbers: 911 in the US, 999 in the UK, 112 in the EU, 120 in mainland China. {#ch5.heat}

The model has only one “body temperature,” whereas a real body distinguishes core from skin. The “set point” is itself a simplification: some physiologists think body temperature is the result of several control loops each reaching their own balance, with no single set point. The speeds and limits in the model are illustrative only. {#ch5.limit .take}
:::

::: strings
ch5.cv.x: Time →
ch5.cv.y: Body temperature °C
ch5.unit.c: {v} °C
ch5.doing.heat: Producing heat {v}%
ch5.doing.cool: Losing heat {v}%
ch5.doing.rest: Barely working
ch5.feel.cold: Cold, wants a blanket
ch5.feel.hot: Hot, throws off covers
ch5.feel.ok: Fine
ch5.say.rising: Set point {set} °C, body temperature {T} °C: the body senses it is too cold, so it is shivering and constricting skin vessels to produce heat. The number on the thermometer is climbing, yet you feel cold.
ch5.say.cold: Set point {set} °C, body temperature {T} °C: the body is below its set point, so it shivers and narrows the skin vessels to make heat, and you feel cold.
ch5.say.falling: Body temperature {T} °C is above the set point {set} °C: the body is sweating and dilating skin vessels to lose heat, and you feel hot.
ch5.say.fever: Body temperature holds at {T} °C, with the set point at {set} °C. This is a held new target, not a loss of control.
ch5.say.normal: Body temperature {T} °C, set point {set} °C; the body is barely working.
ch5.say.icefight: The ice pack is taking heat away, and the body resists by ramping heat production to the maximum: body temperature drops only to {T} °C, the set point is still {set} °C, and you will shiver even harder.
ch5.say.maxed: Sweating is already at its maximum, yet body temperature {T} °C is still above the set point {set} °C: the heat-loss outlet has reached its ceiling. This is hyperthermia, not fever.
:::

::: prose ch6
For any drug, there is a span between the concentration that works and the concentration that causes harm. The aim of a dosing schedule is to keep the amount in the body inside that span. {#ch6.law .law}

At the same concentration, some people respond and some do not; at higher concentrations, some people begin to be harmed. Plot “at this concentration, what share of people show the effect and what share are harmed” and you get two S-shaped curves, called the **dose–response curves**. The span of concentrations between the two curves is the **therapeutic window**. {#ch6.p1}

The width of the window varies from drug to drug. For a drug with a wide window, a bit more or less makes little difference; for a drug with a narrow window, the dose requirements are strict, and sometimes blood levels must be measured. {#ch6.p2}
:::

::: prose ch6-2
### Same total for the day, split into different numbers of doses {#ch6.model.title}

The top chart shows two dose–response curves for an imaginary drug: the green band is the therapeutic window (lower edge: half of people respond; upper edge: 5% of people are harmed), and the golden vertical line is the current concentration in the body. The bottom chart uses the model from chapter 2: 3 doses per day, half-life 8 hours, run for six days. Choose how to split the day's doses, then drag “slower clearance,” for instance for someone with worsening liver or kidney function. The readings are taken on the last day. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria1: Dose–response curves for effect and harm, with the therapeutic window
ch6.model.aria2: Amount of drug in the body over six days, relative to the therapeutic window
ch6.leg.effect: People who respond
ch6.leg.harm: People who are harmed
ch6.leg.window: Therapeutic window
ch6.leg.level: Amount in body
ch6.ctl.split: Doses per day
ch6.split.1: 1 dose
ch6.split.2: 2 doses
ch6.split.3: 3 doses
ch6.split.4: 4 doses
ch6.ctl.slow: Slower clearance
ch6.read.in: In the window on the last day
ch6.read.below: Below window (not enough)
ch6.read.over: Above window (too much)
ch6.read.first: First crosses the upper edge
:::

::: prose ch6-3
Taking all 3 doses at once, once a day, pushes the peak to 3.4 and lets the trough fall to 0.4: on the last day, only about 53% of the time is inside the window, 30% is below it and 17% above it. Split the same total into three doses and the peak is 2.0 and the trough 1.0, inside the window all day. The total has not changed; what has changed is the distance between peak and trough. The ratio of the midpoints of the two imaginary curves (the midpoint of harm ÷ the midpoint of effect) is called the **therapeutic index**; here it is 5 ÷ 0.8 ≈ 6. {#ch6.p3}

Now push “slower clearance” to ×2 (the half-life becomes 16 hours), still three doses a day. The first day looks normal, but the upper edge is first crossed at hour 24, and afterward the plateau holds at 2.4–3.4, above the window all day. The same prescription means different things for someone who clears slowly: the drug builds up gradually over several days, and the problem appears later than the start of treatment. This is also the “five half-lives” from chapter 2: a longer half-life means a longer time to reach the plateau. {#ch6.p4}

The two curves are imaginary and serve only to show the shape; the curves for real drugs must be measured in clinical studies. The model's “effect” and “harm” depend only on the concentration at a given moment. It leaves out delayed effects, interactions between drugs, and the fact that much harm depends on the cumulative total rather than on any single moment's concentration. {#ch6.limit .take}
:::

::: strings
ch6.cv.x: Concentration (doses)
ch6.cv.y1: People showing a response
ch6.cv.x2: Days
ch6.cv.y2: Amount in body (doses)
ch6.unit.never: never crossed
ch6.unit.first: hour {v}
ch6.unit.first0: with the first dose
ch6.say.running: The curve is running; statistics for the last day will be given after six days.
ch6.say.inside: The last day stays inside the window the whole time: plateau peak {pk}, trough {tr}, both between {lo} and {hi}.
ch6.say.both: The peak {pk} rises above the upper edge {hi}, and the trough {tr} falls below the lower edge {lo}: within a day there are times of too much and times of too little.
ch6.say.over: The trough {tr} is within the window, but the peak {pk} exceeds the upper edge {hi}.
ch6.say.below: The peak {pk} is within the window, but the trough {tr} is below the lower edge {lo}: each day there is a stretch when there is not enough drug.
ch6.say.allover: With a half-life of {half} hours, even the plateau trough {tr} is above the upper edge {hi}: it is above the window all day.
ch6.say.late: The first crossing of the upper edge comes at hour {first}, and only after that does it settle on the plateau (peak {pk}, trough {tr}). When clearance is slower, the problem appears later than the start of dosing.
:::

::: prose ch7
To hold one quantity steady, another must change a lot. During exercise, what is held steady is the oxygen supply; heart rate is the quantity that gets adjusted. {#ch7.law .law}

The volume of blood the heart pumps per minute is called **cardiac output**. It equals heart rate multiplied by the volume pumped per beat (**stroke volume**). For a 70 kg adult at rest, stroke volume is about 70 mL (normal range 55–100), heart rate is 60–100 beats per minute, and cardiac output averages about 5 L/min (range 4–8). {#ch7.p1}

When you start exercising, your muscles need several times more oxygen. The body keeps the supply adequate, and to do so it adjusts two numbers: stroke volume rises, and heart rate speeds up. In a healthy young person exercising hard, cardiac output can reach about 19.5 L/min, 4–5 times the resting value. This has the same structure as blood glucose in chapter 4: one quantity held steady, one quantity adjusted, with a delay in between. {#ch7.p2}
:::

::: prose ch7-2
### Pushing up the exercise intensity {#ch7.model.title}

The top chart shows heart rate (gold) and the heart rate ceiling (red dashed line); the bottom chart shows cardiac output (blue) and the amount needed (grey dashed line). Drag the exercise intensity and watch heart rate catch up. Switch to “Trained”, then drag age upward. The numbers are illustrative; the shapes come from physiology textbooks. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Heart rate and cardiac output over time during exercise
ch7.leg.hr: Heart rate
ch7.leg.co: Cardiac output
ch7.leg.need: Amount needed
ch7.leg.max: Heart rate ceiling
ch7.ctl.level: Exercise intensity
ch7.ctl.age: Age
ch7.ctl.fit: Fitness
ch7.fit.untrained: Untrained
ch7.fit.trained: Trained
ch7.read.hr: Heart rate
ch7.read.sv: Stroke volume
ch7.read.co: Cardiac output / need
ch7.read.max: Heart rate ceiling
:::

::: prose ch7-3
The default is a 20-year-old who does not exercise regularly, jumping from rest straight to intensity level 6. Heart rate does not reach its target instantly; it takes tens of seconds to catch up with the roughly 131 bpm needed, and until it does, the blood delivered is less than the need. {#ch7.p3}

Switch to “Trained”: stroke volume is larger, so the same cardiac output needs fewer beats; resting heart rate drops from 71 to 56, and at intensity 6 from 131 to 100. The heart rate ceiling depends mainly on age; an analysis pooling 351 studies estimates it as 208 − 0.7 × age (more accurate than the common “220 − age”): about 194 at age 20 and about 166 at age 60. That is a population average; people of the same age differ considerably. Drag age to 60 and push the intensity to the maximum: an untrained person's cardiac output tops out at about 21.6 L/min against a need of 25, a shortfall of 3.4. At that point “holding steady” fails, and the only option is to lower the intensity. For how the extra blood is shared out to the muscles, see <a href="../blood-circulation/#step4">step 4 of the Blood Circulation page</a>; for how blood pressure follows from cardiac output and vascular resistance, see <a href="../blood-circulation/#step3">step 3</a>. {#ch7.p4}

The model has stroke volume rise linearly up to moderate intensity and then level off. It ignores the shorter filling time of the ventricles at very high heart rates, and it ignores blood pressure, the redistribution of blood, and the limits of the lungs. Stroke volume in trained people and the speed at which heart rate catches up are illustrative; in the model an untrained 20-year-old can pump up to about 25 L/min, more than the textbook's typical exercise value of about 19.5 L/min. For how the body keeps blood pressure in hand, see [[what-blood-pressure-means#ch3|What Do Blood Pressure Numbers Mean?, chapter 3]]. {#ch7.limit .take}
:::

::: strings
ch7.cv.hr: Heart rate bpm
ch7.cv.co: Cardiac output L/min
ch7.cv.x: Time →
ch7.unit.level: Level {v}
ch7.unit.age: {v} years old
ch7.unit.bpm: {v} bpm
ch7.unit.ml: {v} mL
ch7.unit.lmin: {v} / {need} L/min
ch7.say.lagup: Heart rate {hr}, still catching up. Until it does, the blood delivered is less than the {need} L/min needed.
ch7.say.lagdown: Intensity has dropped, and heart rate {hr} is falling back.
ch7.say.ok: Heart rate {hr} × stroke volume {sv} mL = {co} L/min, just meeting the need. There are {res} beats left before the heart rate ceiling of {hm}.
ch7.say.short: Heart rate has reached its ceiling of {hm}; cardiac output can reach at most {max} L/min, {short} L/min less than needed. Supply falls short, and this intensity cannot be sustained for long.
:::

::: prose ch8
Drug concentration does more than kill bacteria; it also selects among them. A concentration that falls between what sensitive and resistant bacteria can tolerate leaves the resistant ones behind. {#ch8.law .law}

A single infection can involve hundreds of millions of bacteria, and they are not all identical: now and then, one carries a mutation that makes the drug less effective. To suppress a given type of bacterium, the antibiotic concentration must reach at least its **minimum inhibitory concentration** (MIC). Resistant bacteria have a higher MIC. {#ch8.p1}

This creates a dangerous range of concentrations: higher than the MIC for sensitive bacteria, but lower than the MIC for resistant ones. Within this range, the drug kills off the sensitive bacteria and makes room for the resistant ones. Researchers call this the **mutant selection window**, and it has also been observed in infected rabbits. This is <a href="../../ecology/natural-selection/#step1">natural selection</a>, only much faster. {#ch8.p2}
:::

::: prose ch8-2
### One infection, two kinds of bacteria {#ch8.model.title}

The top chart shows the numbers of the two bacterial types (log scale, each gridline 10 times the last; pale gold background marks dosing days). The bottom chart shows drug concentration, using the chapter 2 model (one dose every 8 hours, half-life 4 hours). The purple band is the mutant selection window: the resistant bacteria's MIC is 8 times that of the sensitive ones. At the start, one resistant bacterium exists per million. Drag the dose and the course length. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Numbers of two bacterial types and drug concentration over time
ch8.leg.s: Sensitive bacteria
ch8.leg.r: Resistant bacteria
ch8.leg.c: Drug concentration
ch8.leg.win: Mutant selection window
ch8.ctl.dose: Dose
ch8.ctl.days: Course length
ch8.read.s: Sensitive bacteria now
ch8.read.r: Resistant bacteria now
ch8.read.win: Time in the window during dosing
ch8.read.clr: All cleared by
:::

::: prose ch8-3
By default, each dose is 4 times the MIC; with several doses stacked, the concentration swings between 1.3 and 5.3, staying in the window the whole time. Resistant bacteria overtake sensitive ones on day 1.3, sensitive bacteria disappear on day 3.3, and by the end the entire infection is resistant. The infection has not been cured; only the population of bacteria has changed. {#ch8.p3}

Raise each dose to 24 times the MIC (stacked peak about 32, trough about 8, with the trough just touching the upper edge of the window), and the concentration stays almost entirely above the window; both bacterial types decline together and are all cleared by day 3.3. 16 times is an intermediate case: the peak is above the window and the trough within it. Resistant bacteria gain the upper hand first, overtaking sensitive ones on day 2.6, but as long as dosing continues they are also cleared by day 6.4; if dosing stops on day 6 in this case, the survivors are exactly the resistant ones. But with 24 times per dose given for only 3 days, what regrows after stopping is sensitive bacteria, because the resistant ones were already wiped out first. In other words, in this model, whether stopping early tips things toward resistance depends on who is still alive at the moment of stopping, and that in turn depends on the concentration. {#ch8.p4}

What, then, about the rule to always finish the course? It is more contested than the usual telling suggests. <span class="tag h">Fairly confident</span> Holding the concentration for a long time between the levels that stop sensitive and resistant bacteria selects for resistant bacteria; the model above and animal experiments both support this. <span class="tag m">Contested</span> A 2017 analysis in the BMJ argued that there is little evidence that stopping early causes resistance, and that taking a drug for longer than needed exposes bacteria elsewhere in the body (which the model leaves out) for longer, which makes resistance more likely; its authors called for clinical trials to set the right length for each infection. Other doctors replied that the evidence for shorter courses is not yet sufficient. The debate is about how courses should be set in future, not about when a patient should stop; the US CDC's advice to the public is to take antibiotics exactly as prescribed and to ask a doctor or pharmacist when in doubt. <span class="tag l">This page does not answer</span> how long the course for a particular infection should be. That depends on where the infection is, the kind of bacteria and the patient, and it is for a doctor to decide case by case. {#ch8.p5}

The model has only one infection site and two kinds of bacteria. The immune system is simplified to a constant, with no normal flora elsewhere in the body and no transfer of resistance genes between bacteria. All parameters are imaginary, and the day counts serve only to compare sequence; they do not correspond to any real course. For what clinical trials have found about the length of a course, see [[how-bacteria-beat-antibiotics#ch7|How Antibiotic Resistance Works, chapter 7]]. {#ch8.limit .take}
:::

::: strings
ch8.cv.y1: Bacterial count 10ⁿ
ch8.cv.y2: Concentration (multiples of MIC)
ch8.cv.x: Days
ch8.unit.none: No dosing
ch8.unit.wan: {v} × 10⁴
ch8.unit.yi: {v} × 10⁸
ch8.unit.sci: {m} × 10{e}
ch8.unit.dose: MIC × {v}
ch8.unit.days: {v} days
ch8.unit.day1: {v} day
ch8.unit.clr: Day {v}
ch8.unit.noclr: Not cleared
ch8.say.running: Time is running. The top chart shows which bacteria rise and fall; the bottom chart shows where the concentration sits.
ch8.say.none: No dosing: the infection grows to its ceiling and stays there. In this model, the immune system cannot clear an infection that has already grown to its full extent.
ch8.say.cleared: Both types of bacteria are cleared by day {clr}. During dosing, the concentration spends only {win}% of the time inside the selection window.
ch8.say.resistant: The sensitive bacteria are wiped out and the resistant ones fill the space. During dosing, the concentration falls inside the selection window {win}% of the time. The infection has not been cured; it has been replaced by a resistant one.
ch8.say.relapseS: When dosing stops on day {days}, a few sensitive bacteria are still alive, and they regrow. The resistant bacteria were cleared by high concentrations, so what returns is sensitive bacteria.
ch8.say.mixed: When dosing stops, both types are still alive, and they regrow together.
:::

::: prose ch9
When each case passes the infection on to fewer than one person on average, the outbreak dies out on its own. If enough people are immune, that number can be pushed below 1. {#ch9.law .law}

Pull the camera back from one person to a group. The bucket from chapter 1 still applies here: a case recovering is “outflow,” and new cases they infect are “inflow.” The average number of people one case infects, when everyone is susceptible, is called **R₀**. It depends on how much contact there is and how likely each contact is to transmit the infection; <a href="../public-health/#step0">the Public Health page</a> covered this, and it is not repeated here. {#ch9.p1}

If some people are already immune, the virus that reaches them cannot pass on, and the number of people each case can actually infect becomes R₀ × (1 − the immune fraction). When this number falls below 1, each generation of cases is smaller than the last, and the outbreak dies out on its own. So an immune fraction above 1 − 1/R₀ is enough. {#ch9.p2}
:::

::: prose ch9-2
### 1200 people, three initial cases {#ch9.model.title}

Each dot is a person: grey is susceptible, green is immune, red is currently infectious, gold has recovered. One generation passes every 0.6 seconds. Drag R₀ and the immune fraction, and press “Re-seed with three cases” to try several times. The purple line in the lower chart is the theoretical curve for “how many people end up infected” at this R₀, the green dashed line is the threshold, and the red dot is the result of this run. {#ch9.model.how .how}
:::

::: strings
ch9.model.aria1: Grid of infection status for 1200 people
ch9.leg.s: Susceptible
ch9.leg.v: Immune
ch9.leg.i: Infectious
ch9.leg.r: Recovered
ch9.model.aria2: Theoretical curve of final infection share against immune share
ch9.ctl.r0: R₀
ch9.ctl.v: Immune share
ch9.btn.go: Re-seed with three cases
ch9.read.re: Average people each case actually infects
ch9.read.thr: Threshold 1 − 1/R₀
ch9.read.inf: Infected in this run
ch9.read.gen: Generations spread
:::

::: prose ch9-3
By default, R₀ is 3 and half of people are immune: each case actually infects 1.5 people, the outbreak sweeps through the population, and in theory about 29% of people end up infected. Push the immune share past 67% (1 − 1/3), and the curve drops to zero. This is not a gradual change: near the threshold, the same settings sometimes die out and sometimes flare up, depending on chance; farther from the threshold, the results become stable. {#ch9.p3}

The R₀ of measles is often cited as 12–18 (a systematic review found that the range for reliable estimates is even wider), which corresponds to a threshold of about 92–94%. That is why measles vaccination rates must be so high: a drop of a few percentage points can lead to an outbreak. {#ch9.p4}

The model assumes the population mixes uniformly, that everyone is equally easy to infect, and that immunity is complete and never wanes. Real populations are divided into households, schools and cities, so the local immune share can be far below the average, which means the coverage actually needed is often higher than the formula gives. {#ch9.limit .take}
:::

::: strings
ch9.cv.x: Immune share
ch9.cv.y: Finally infected
ch9.unit.people: {v} / {n} people
ch9.say.running: Spread in progress…
ch9.say.below: Each case actually infects {re} people, less than 1: each generation is smaller than the one before, and in this run only {inf} people were infected in total.
ch9.say.critical: Each case actually infects {re} people, right at the threshold: each generation is about as big as the last, and the chain breaks sooner or later by chance. In this run {inf} people were infected in total.
ch9.say.luck: Each case actually infects {re} people, more than 1, but in this run the chain happened to break before it spread: only {inf} people were infected. Try again a few times: in theory it would burn through about {fs}% of people.
ch9.say.above: Each case actually infects {re} people, more than 1: the outbreak has swept through the population, and in this run {pct}% of people were infected (theoretical value about {fs}%). To push it below 1, the immune share must exceed {thr}%.
:::

::: prose ch10
The body holds a quantity steady through intake equal to output, the shape of the outflow, and feedback that corrects errors. Understand those three, and you can predict what will happen when you push it. {#ch10.law .law}

Looking back, the nine models used only a few kinds of parts. When you meet a new situation, such as a new drug, a new drink, or an illness, you can work through three questions in order: {#ch10.p1}

{.plain .qs}
1. **How does it leave?** If clearance is proportional to the amount present (chapters 1 and 2), there is a plateau; reaching it takes about five half-lives, and doubling the dose doubles the plateau. If clearance has a ceiling (chapters 3 and 5), there is no plateau: whatever comes in above the ceiling keeps accumulating. {#ch10.q1}
2. **Who corrects, how fast, and how hard?** A quantity guarded by feedback (chapters 4, 5 and 7) is pulled back when pushed away. Feedback that is too weak lets the deviation persist for a long time; feedback that is too late and too strong overshoots. Fever is a reminder that the target being guarded can itself be moved. {#ch10.q2}
3. **Where is the window?** How far apart are the effective and harmful levels (chapter 6), and which concentration range selects for unwanted things (chapter 8)? Matters involving a group of people can also have a threshold (chapter 9). {#ch10.q3}

Armed with these three questions, you can now work out these things for yourself: {#ch10.p2}

- Why some drugs take several days to show their full effect, and several days to leave the body completely after stopping: both take about five half-lives. {#ch10.c1}
- Why the time it takes for alcohol to clear from the blood is almost proportional to how much was drunk, and why drinking too fast makes the concentration keep rising. {#ch10.c2}
- Why you shiver when a fever starts and sweat when it breaks, and why the high body temperature of heat stroke is a different thing from fever. {#ch10.c3}
- Why a single prescription can lead to too much drug in someone who clears it slowly, and why the problem can appear only after several days. {#ch10.c4}

Put together, it comes down to this: the body does not know what the “right value” is. It only manages *in* and *out*. The *shape of the outflow* determines whether there is a plateau, *feedback* determines how things return after being pushed away, and the *window* determines how much counts as just right. {#ch10.sum .sum tag=div}

Related pages on this site: <a href="../../cells/enzymes/#step1">Enzymes</a> (where the ceiling in chapter 3 comes from), <a href="../../../engineering/control/pid-control/#step1">Feedback Control</a> (gain and delay in chapter 4), <a href="../blood-circulation/#step4">Blood Circulation</a> (chapter 7), <a href="../public-health/#step0">Public Health</a> (R₀ in chapter 9). {#ch10.links style="margin-top:2em"}
:::

::: prose footer
How the body keeps things steady · <a href="../../../">knowledge.integ.life</a><br>Models in this essay: the one-compartment model with first-order kinetics and superposition of repeated doses; Michaelis–Menten elimination (alcohol); blood glucose negative feedback with delay (illustrative, in the spirit of Bergman's minimal model); proportional temperature regulation; Hill dose–response curves; cardiac output = heart rate × stroke volume; a two-bacteria selection model (mutant selection window); a Reed–Frost chain-binomial model. All are simplifications for teaching.<br>Sources for physiological figures: Jones 2010, Forensic Science International (alcohol elimination rate and Km); US CDC (blood glucose ranges); Geneva et al. 2019, Open Forum Infectious Diseases, and StatPearls, “Physiology of Fever” (body temperature); OpenStax, Anatomy and Physiology 2nd ed., section 19.4 (cardiac output, stroke volume, heart rate); Tanaka et al. 2001, Journal of the American College of Cardiology (maximum heart rate); Guerra et al. 2017, Lancet Infectious Diseases (measles R₀); Fine et al. 2011 (herd immunity threshold); Drlica and Zhao 2007, Cui et al. 2006 (mutant selection window); Llewelyn et al. 2017, BMJ (course-length debate). {#footer .wrap tag=div}
:::
