---
lang: en
title: Why Weight Is Hard to Lose · a hands-on long read
desc: Eat 500 kcal a day less and your weight does not keep falling. Why not? Starting from how energy balance is kept in a human body, the essay looks at what is wrong with "7,700 kcal per kilogram", how the body economises, how appetite pushes back, the set point and settling point debate, the low-fat versus low-carb trials, the ward trial of ultra-processed food, why exercise weighs less for weight than for health, and which part of the loop GLP-1 drugs change and what happens when they stop. Five hands-on models, a ledger of which claims held up, then the frontier and how to read a piece of weight-loss advice.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.kg: {v} kg
u.kcal: {v} kcal
u.kcald: {v} kcal/day
u.kcalkg: {v} kcal/day per kg
u.mo: {v} months
u.wk: week {v}
u.wks: {v} weeks
u.yr: {v} years
na: —
:::

# Why Weight Is Hard to Lose {#hero}

::: strings
kicker: Health & the body · Body · a hands-on long read
:::

Eat 500 kcal a day less, <br>and why doesn't your weight keep falling? {.sub}

**An AI wrote this page, and no doctor has reviewed it.** Get medical help for symptoms, and do not change your medicines because of this page. {#nodoc .note}

Many people know the pattern. You decide to eat a little less every day, and the first month is a pleasant surprise; the second and third months are slower; by six months the scale has almost stopped, even though you are eating as little as at the start. A year or two later most of what came off is back. The arithmetic passed around online says a kilogram of fat holds about 7,700 kcal, so 500 kcal a day less should take off more than twenty kilograms in a year. Why is reality so far from that? **Is it a lack of willpower, or was the sum wrong to begin with? What does the body actually do while you lose weight, and why is keeping it off harder than taking it off?** Chapter 1 shows how energy balance is kept in a human body. Chapter 2 uses a model of body-weight dynamics to show what is wrong with "7,700 kcal per kilogram". Chapter 3 is about metabolic adaptation, and the study of *The Biggest Loser* contestants six years on. Chapter 4 is about appetite feedback: leptin, ghrelin and the hypothalamus. Chapter 5 takes up the set point and settling point debate, along with genes, environment and the ward trial of ultra-processed food. Chapter 6 asks what the randomised trials of low-fat and low-carb diets found. Chapter 7 explains why exercise counts for little on the scale and a great deal for health. Chapter 8 is about which link GLP-1 drugs change and what happens when people stop. Chapter 9 is about keeping weight off, with a ledger of which claims held up. Chapter 10 is the frontier, and chapter 11 shows how to read a piece of weight-loss advice. {.lead}

This essay was written by an AI. Every model is a scaled-down toy: the numbers are computed by the code on this page, the parameters are taken from published models and trials where possible, and the last paragraph of each chapter says what the model leaves out. The study figures are written from the author's memory; those marked "about" should be checked against the original papers, and BRIEF.md lists the items to verify. This page explains mechanisms and evidence. It is not personal medical advice: decisions about weight, diet and medicines belong with a doctor or a registered dietitian. It helps to know beforehand where a stock with an inflow and an outflow comes to rest ([[body-in-balance#ch1|chapter 1 of How the Body Keeps Things Steady, the leaky bucket]]) and how negative feedback pulls a quantity back to a target ([[body-in-balance#ch4|chapter 4 of the same essay, on blood glucose]]). What exercise itself changes in the body is covered in another long essay on this site, What Exercise Changes in the Body; randomised trials and confounding are in [[how-we-know-what-causes-what#ch2|How We Know What Causes What]]. Those are only linked here, not retold. {.note}

## How energy balance is kept in a human body {#ch1}

::: strings
toc: How the energy books are kept
:::

Energy that is eaten has only three places to go: it is burned, stored, or lost in the stool (a small share). A change in weight is the "stored" line. But how much the body burns each day itself depends on body weight and on how much is eaten, so the two sides of the ledger are not independent. {.law}

Conservation of energy holds for people as for everything else; nobody disputes that ([[thermodynamics#step1|the first law of thermodynamics]]). The dispute is about the bookkeeping. Start with the spending side, which splits into three parts.

**Resting metabolism** is what it costs, lying still, to keep the heart beating, the lungs breathing, the body warm and the brain and other organs running. It is usually 60 to 70 per cent of a day's total. It is set mainly by body size and composition: the liver, brain, heart and kidneys use the most energy per kilogram, muscle less, and fat tissue very little. The **thermic effect of food** is the energy spent digesting, absorbing and storing food, about a tenth of what is eaten, higher for protein than for fat or sugar. The rest is **activity**: deliberate exercise, plus standing, walking, housework and fidgeting. That last part has a name of its own, non-exercise activity thermogenesis, and it can differ between people by several hundred kilocalories a day.

Take a concrete person: a man of 40, 1.75 m tall, weighing 90 kg. The widely used Mifflin equation puts his resting metabolism at about {=ch1.rmr} kcal a day; with an activity factor of 1.6 ("lightly active") his total is about {=ch1.ei0} kcal, of which resting metabolism is {=ch1.rmrPct}%, digestion about {=ch1.tef} kcal and activity about {=ch1.act} kcal. Estimated from his body mass index, his body fat is about {=ch1.fat}%, some {=ch1.fatKg} kg of fat. As long as he eats around {=ch1.ei0} kcal a day, his weight stays put. All of these are estimates: people of the same weight can differ in resting metabolism by one or two hundred kilocalories, and in activity by more.

::: diagram dg-ledger keys=dg.ledger
cap: Figure 1. How a 40-year-old 90 kg man spends his roughly 2,900 kcal a day: resting metabolism is the largest part, digestion about a tenth, the rest activity. The bars are drawn from the page model's numbers on one scale.
aria: Horizontal bar: one bar for the day's total, split into three segments; resting metabolism, about 1,800 kcal, is the longest, digestion, about 290 kcal, the shortest, activity, about 790 kcal, in between
rmr: Resting
tef: Digestion
act: Activity
v1: about 1,800
v2: about 290
v3: about 790
tot: About 2,900 kcal in a day
:::

Now the storage side. The body keeps energy in three places, and they hold very different amounts per kilogram. Pure fat holds about 9 kcal per gram, some 9,400 kcal per kilogram. Fat tissue contains water and cells as well as fat, about 7,700 kcal per kilogram, and that is where "7,700 kcal per kilogram" comes from (in the English-speaking world, "3,500 kcal per pound", put together by the American physician Max Wishnofsky in 1958). Muscle, organs and the rest of the fat-free tissue are mostly water and hold only about 1,800 kcal per kilogram. The liver and muscles also store a few hundred grams of glycogen, and each gram is bound to roughly three grams of water, so the first kilogram or two that comes off in the first days of a diet is largely glycogen and water, at about 1,000 kcal per kilogram.

::: diagram dg-tissue keys=dg.tissue
cap: Figure 2. How many kilocalories a kilogram of each tissue is worth. The same kilogram lost as fat or as glycogen and water differs ninefold on the books. Bar lengths follow the numbers shown.
aria: Horizontal bar chart: pure fat about 9,400 kcal per kg, fat tissue about 7,700, fat-free tissue about 1,800, glycogen with its bound water about 1,000
fat: Pure fat
adi: Fat tissue
lean: Lean tissue
gly: Glycogen+water
v1: 9,400
v2: 7,700
v3: 1,800
v4: ~1,000
unit: kcal per kg
:::

That brings out the first fact that is easy to miss: **what is lost is not all fat**. When you eat less, the body also uses up some fat-free tissue, and how much depends on how much fat you had. The American nutrition scientist Gilbert Forbes pulled together a large body of data in the 1980s and found that the more fat a person has, the larger the share of fat in what they lose; lean people lose more muscle and water. The models below use Forbes's curve.

The second fact matters more: **spending is not a fixed number**. When the body gets lighter, resting metabolism falls (there is less body to keep running), the cost of moving falls (there is less body to carry), and eating less cuts the cost of digestion. All three are predictable and need no mysterious "slowed metabolism". The gap opened by "500 kcal a day less" is eaten away by them, bit by bit. The next chapter works out how fast.

The numbers in this chapter are estimates for an average person. The Mifflin equation is often off by a tenth for an individual; the activity factor is a guess; body fat inferred from height and weight has a large error. Food is not fully absorbed in the gut either: nuts and high-fibre foods deliver less than the label says. Add these errors up and "I counted carefully and still didn't lose" becomes an everyday event. {.take}

## What is wrong with "7,700 kcal per kilogram" {#ch2}

::: strings
toc: What's wrong with 7,700 kcal per kg
:::

Eating less does not make weight fall in a straight line forever. It approaches a new balance ever more slowly: the lighter body spends less, the gap narrows and finally closes. The question is not "how much less do I eat" but "where is the new balance, and how long does it take to get there". {.law}

"500 kcal a day less, 3,500 a week, 23.7 kg in a year" rests on a hidden assumption: that the gap stays at 500 forever. In fact it is 500 only on the first day. Kevin Hall, a mathematician at the US National Institutes of Health, has built mathematical models of human energy metabolism since the 2000s; in 2011 he published a simplified adult version in *The Lancet* and turned it into a body-weight planner anyone can use online. His model splits the body into fat and fat-free tissue, updates both each day from the energy balance, and recomputes spending as the body changes. The model below follows the structure of Hall's, with the parameter values the author remembers from his papers.

Take the 90 kg man from chapter 1 and let him eat 500 kcal a day less, from one day on, for good. The straight-line rule says he should be {=ch2.y1line} kg lighter after a year, {=ch2.y3line} kg after three, and down to bones after thirty. The model says: about {=ch2.y1} kg lighter after a year, about {=ch2.y3} kg after three, and settling about {=ch2.eq} kg below where he started, with half of the way covered in roughly {=ch2.half} months. The first year delivers only about {=ch2.y1ratio}% of what the straight line promised, and the gap widens from there.

::: lab ch2-model
model.title: Eat a little less (or more) each day: where does weight go?
model.how: The first slider sets how many kcal a day below or above the old intake you eat (negative is less); the second sets the starting weight. The gold curve is the two-compartment model, the red dashed line is "one kilogram per 7,700 kcal". The axis runs for four years.
ctl.cut: Eat less (−) or more (+) each day
ctl.bw: Starting weight
cv.aria: Weight change over four years: the gold curve flattens, the red dashed line is straight
cv.x: years
cv.y: weight change (kg)
cv.model: model
cv.line: 7,700 kcal per kg
cv.eq: final balance
read.y1: After a year (model)
read.line: After a year (straight line)
read.eq: In the end
read.half: Half the way takes
read.slope: Per kg, each day
say.loss: Eating {d} kcal a day less, you are about <em>{y1} kg</em> lighter after a year; the straight line says {ln} kg. Weight settles about {eq} kg down, half of it in {h} months; each kilogram lost lowers daily spending by about {s} kcal.
say.gain: Eating {d} kcal a day more, you are about <em>{y1} kg</em> heavier after a year and about {eq} kg heavier in the end. Gain stops by itself too: the heavier the body, the more it costs to keep.
say.zero: Eat as much as you spend, and weight does not change.
:::

The most useful number in the model is "kilocalories a day per kilogram". By default, the final loss multiplied by about {=ch2.slope} kcal equals exactly the 500 kcal a day not eaten; the smaller the cut, the closer this number gets to 22 (100 kcal a day less ends about {=ch2.eq100} kg down, {=ch2.slope100} kcal per kilogram). Hall summed it up in an easy rule of thumb: **every 10 kcal a day less, kept up, eventually takes off about a pound, half of it in about a year and nearly all of it in about three**. In metric, about 22 kcal a day per kilogram. Drag the model to 1,000 kcal a day less: weight ends about {=ch2.eq1000} kg down, about {=ch2.slope1000} kcal per kilogram, a little more than for small cuts because a large loss takes a different share of fat-free tissue.

Why does weight approach a balance instead of falling for ever? It is the [[body-in-balance#ch1|leaky bucket]] again: the fuller the bucket, the faster it leaks; turn down the inflow and the level falls to where inflow equals leak. Body weight is the water, daily spending the leak, and the leak is roughly proportional to body size. The difference is that the human bucket has a very long time constant: each kilogram stores about 7,700 kcal yet changes daily spending by only twenty-odd kilocalories, and the ratio of the two is about a year. That is why changes in weight are counted in months and years, not weeks.

The model also clears up a common misreading: **a plateau does not have to mean a "broken metabolism"**. In the model a plateau appears without any adaptation at all: the gap is eaten away by the lighter body, and the curve flattens of its own accord. In the real world plateaus tend to arrive earlier than in the model, around the sixth month; chapter 4 explains that with appetite feedback.

In the first weeks the model actually understates the drop: over four weeks it gives only about {=ch2.wk4} kg against the straight line's {=ch2.wk4line} kg, while real people often lose a kilogram or two in the first week or two. The difference is glycogen and water. When you start eating less, and especially less carbohydrate, glycogen is drawn down first and the water bound to it makes the scale fall fast, but that runs out quickly. By default about {=ch2.fatShare}% of the weight lost in the first year is fat; the rest is fat-free tissue.

Chapter 9 of What Exercise Changes in the Body, another long essay on this site, uses a one-compartment simplification of this model to ask how much a year of weekly running takes off. The two-compartment model here also splits fat from fat-free tissue, so the balance point and the time constant shift with how much is lost. {#p.sib}

The model leaves a good deal out. It has no glycogen and water, so the first weeks fall too slowly; its "adaptive thermogenesis" is a single small term tied to the change in intake (chapter 3); it assumes activity stays the same and the diet is followed perfectly. The last is the largest omission: real people rarely eat the same amount less for years on end, and appetite is the subject of chapter 4. {.take}

## Metabolic adaptation: the body economises {#ch3}

::: strings
toc: Metabolic adaptation
:::

After weight loss, the body's spending falls a little further than "this much less tissue" can explain. The extra fall is called metabolic adaptation or adaptive thermogenesis. It is real, but studies disagree widely on how large it is and how long it lasts. {.law}

The first experiment to show it clearly could never be run today. In 1944 and 1945 the physiologist Ancel Keys at the University of Minnesota recruited 36 young conscientious objectors. They ate normally for three months, then for 24 weeks ate only about 1,600 kcal a day, to inform famine relief after the war. On average the volunteers lost about a quarter of their body weight. They became apathetic, irritable and obsessed with food; some collected recipes, some stretched a meal to two hours. Their basal metabolism fell by nearly 40 per cent, far more than their weight. When food returned, many could not stop eating, and as the weight came back their fat overshot its old level.

Those conditions were extreme: very little food, and men who were lean to start with. Half a century later, Rudolph Leibel, Michael Rosenbaum and Jules Hirsch at the Rockefeller University in New York published a more careful study in the *New England Journal of Medicine* in 1995. Volunteers in a metabolic ward lost or gained a tenth of their weight, were held steady at the new weight, and then had their spending measured. Those 10 per cent lighter spent clearly less per day than their new body composition predicted, on the order of a few hundred kilocalories; those 10 per cent heavier spent more. The body seemed to "resist" a change in weight in both directions, but the resistance was stronger and longer-lasting on the side of loss.

So, by the model of chapter 2, how far does spending fall after a diet, and where does the fall come from? The model below uses the same two-compartment model: the man from chapter 1 eats 800 kcal a day less for 26 weeks, then takes one of two paths, back to his old intake or on to the "maintenance intake of the new weight".

::: lab ch3-model
model.title: After a diet: where did the spending go, and what happens next?
model.how: Set how much less is eaten each day, for how many weeks, and the size of adaptive thermogenesis (a share of the change in intake; Hall's model uses 0.14). After the diet, choose the old intake or the maintenance intake of the new weight. The curve is the change in weight; the readouts show, on the last day of the diet, how much less is spent each day than at the start and where it comes from.
ctl.cut: Eat less each day
ctl.wk: For how many weeks
ctl.bat: Size of adaptive thermogenesis
opt.old: Back to the old intake
opt.new: Eat the new maintenance
cv.aria: Weight change over two and a half years: it falls during the diet, then either climbs back or holds
cv.x: weeks
cv.y: weight change (kg)
cv.diet: diet
cv.after: diet ends
read.lost: Lighter at the end of the diet
read.tissue: Less tissue
read.move: Lighter body, cheaper moving
read.tef: Less food, cheaper digestion
read.adapt: Adaptive thermogenesis
read.keep: To hold the new weight, eat less by
say.old: After {w} weeks you are <em>{l} kg</em> lighter. You now spend {tot} kcal a day less than at the start, {ad} of it adaptive thermogenesis. Back on the old intake, about {r} of the loss returns within a year.
say.new: After {w} weeks you are <em>{l} kg</em> lighter. To keep it, you must eat about {k} kcal a day less than before from now on: not a diet but the new normal. In the model the weight then stays put.
:::

By default, after 26 weeks the man is about {=ch3.lost} kg lighter, about {=ch3.lean}% of it fat-free tissue. He now spends about {=ch3.total} kcal a day less than at the start. Broken down: less tissue cuts resting metabolism by about {=ch3.tissue} kcal; a lighter body saves about {=ch3.move} kcal of moving; eating less saves about {=ch3.tef} kcal of digestion; and the remaining {=ch3.adapt} kcal or so is the model's adaptive thermogenesis. In other words, by week 26 only about half of the original 800 kcal gap is left. Drag adaptive thermogenesis to 0 and the same diet takes off a little more, about {=ch3.lost0} kg: adaptation is real, but in this model it is not the main act, and the three "predictable" falls together are much larger.

What happens after the diet matters more. Back on the old intake, about {=ch3.reg1}% of the loss is back within a year, and it keeps coming. This is not the body "taking revenge"; the balance point of chapter 2 has simply moved back: eat what you used to eat, and you return to what you used to weigh. To hold the new weight, he must eat about {=ch3.keep} kcal a day less than before, about {=ch3.keepKg} kcal per kilogram lost, and keep doing so. Many people treat a diet as a project with an end. The model says that after the end, "maintenance" is a permanent, if smaller, eating-less.

### The Biggest Loser, six years on {#h.bl .sub3}

In 2016 Erin Fothergill, Kevin Hall and colleagues published a follow-up in the journal *Obesity* that dismayed many readers. They followed 14 contestants from one season of the American television show *The Biggest Loser*. On the show, over about 30 weeks of heavy exercise and strict dieting, contestants who started at about {=pub.bw0} kg lost about {=pub.lost30} kg on average. Six years later they had regained most of it, ending about {=pub.net6y} kg below their starting weight. The key numbers were resting metabolism: at the end of the competition it was about {=pub.drop30} kcal a day below the start, and six years later, rather than recovering, it was about {=pub.drop6y} kcal a day below. After removing what the change in body composition could explain, the "adaptation" was about {=pub.ma30} kcal a day at the end of the competition and about {=pub.ma6y} kcal six years later.

The study set off several arguments. First, with only 14 people and an extreme way of losing weight, does it say anything about ordinary dieters? Second, and surprisingly, the contestants who kept off more weight at six years had more adaptation, not less; some read this as an ongoing response to being held at a lower weight rather than a broken metabolism. Hall himself later offered another explanation: the contestants kept up very high levels of exercise, and under the constrained energy expenditure hypothesis (chapter 7) the body may save the difference at rest. Third, researchers such as Catia Martins's group in Norway found that adaptive thermogenesis is much smaller, sometimes undetectable, once energy balance is restored, and that measuring during an energy deficit inflates it. The safest summary today: metabolic adaptation exists, typically tens to one or two hundred kilocalories a day, with large differences between people; after extreme weight loss it may be larger and more persistent, but the evidence for that is thin.

In this model adaptive thermogenesis is tied only to "how much less than before is eaten": it vanishes as soon as the old intake returns, so it cannot reproduce the several hundred kilocalories still present in the Biggest Loser contestants six years on. The model also lumps muscle with organs (organs spend far more per kilogram), has no hormones, and leaves out the unprompted drop in activity that many people show after losing weight; all of these would make the real fall larger than the model's. {.take}

## Appetite feedback: leptin, ghrelin and the hypothalamus {#ch4}

::: strings
toc: Appetite feedback
:::

When weight falls, the body does not only save on the spending side; it also pushes on the intake side: hunger grows and fullness comes later. By the best current estimate, the push from appetite is several times larger than the fall in spending, and it is the main driver of plateaus and regain. {.law}

### A fat mouse and a hormone {#h.leptin .sub3}

In 1950, researchers at the Jackson Laboratory in Maine noticed unusually fat animals in a litter of mice; the cause turned out to be a recessive mutation, named ob (for obese). In the 1970s Douglas Coleman at the same laboratory ran a famous set of "parabiosis" experiments, joining the blood circulation of two mice. Joined to a normal mouse, an ob mouse ate less and slimmed, so what it lacked was some signal in the blood. When another fat strain, db, was joined to a normal mouse, the normal mouse nearly starved to death: the db mouse did not lack the signal but could not receive it, and its excess signal told the normal partner it was overfed.

In 1994 Jeffrey Friedman's group at the Rockefeller University found the ob gene. The protein it encodes is secreted by fat cells and was named **leptin** (from the Greek for thin). The more fat, the more leptin in the blood; injected into ob mice, it made them eat less and lose a great deal of weight. For a while it looked like the key to treating obesity.

It was not. The very few people born without leptin (first reported in Britain in 1997, in children of a consanguineous family) are ravenous from infancy and severely obese, and leptin injections transform their appetite and weight, which proves that leptin matters in humans too. But most people with obesity do not lack leptin; they have plenty, and extra injections do little. That led to a view now widely accepted: **leptin is mainly a famine alarm, not an obesity alarm**. When leptin falls, the brain reacts strongly: hunger, energy saving, and down-regulated reproductive and thyroid function. When leptin rises, the brain barely responds. In the 2000s Rosenbaum and Leibel ran a small experiment: giving people who had lost weight low doses of leptin, enough to restore their pre-loss level, partly reversed the metabolic adaptation of chapter 3 and some of the changes in appetite.

### Ghrelin, gut signals and the hypothalamus {#h.ghrelin .sub3}

In 1999 Japanese researchers isolated another hormone from the stomach and named it **ghrelin**. It rises before meals and falls after them, one of the few hormones that make you hungry. In 2002 David Cummings and colleagues reported in the *New England Journal of Medicine* that people who had lost weight by dieting had higher ghrelin across the day, as if the body were urging them to eat the weight back.

After a meal the gut releases a set of "I'm full" signals: cholecystokinin, peptide YY, and the star of chapter 8, **GLP-1** (glucagon-like peptide 1). Some of the message travels by the vagus nerve, some by the blood, to the brainstem and the hypothalamus.

These signals converge on the arcuate nucleus at the base of the hypothalamus. There, two groups of neurons work in opposite directions: one expresses POMC (pro-opiomelanocortin) and, when active, makes you eat less; the other expresses AgRP and neuropeptide Y and, when active, makes you eat more. The POMC signal is passed on through a receptor called MC4R. Defects in the MC4R gene are the most common known single-gene cause of obesity, yet even they account for only a small share of people with obesity.

::: diagram dg-loop keys=dg.loop
cap: Figure 3. The appetite feedback loop of body weight (simplified): fat tissue releases leptin, the stomach ghrelin, the gut GLP-1 and other fullness signals; the signals converge on the brainstem and hypothalamus, which set appetite and spending; what is eaten in turn changes how much fat there is. Schematic, not to scale.
aria: Schematic: the brain at the top, with the hypothalamus and brainstem; fat tissue at lower left, with an arrow labelled leptin pointing to the hypothalamus; the stomach at lower centre, with an arrow labelled ghrelin; the gut at lower right, with an arrow labelled GLP-1 and other fullness signals; the hypothalamus sends arrows to appetite and spending, which feed back to body fat, closing a loop
brain: Hypothalamus, brainstem
fat: Fat tissue
stomach: Stomach
gut: Gut
lep: leptin
ghr: ghrelin
glp: GLP-1 etc.
eat: appetite ↑↓
spend: spending ↑↓
store: body stores
:::

In 2011 Priya Sumithran and colleagues in Melbourne published a follow-up in the *New England Journal of Medicine*: 50 people with overweight or obesity lost a little over a tenth of their weight on a very-low-energy diet; a year later their leptin was still low, ghrelin high, several fullness hormones low, and they reported more hunger. The hunger after weight loss is not a passing phase; it lasts at least a year.

### How big is the push? {#h.size .sub3}

The most direct estimate comes from an ingenious analysis. A class of diabetes drugs (SGLT2 inhibitors) makes people pass a few hundred kilocalories of sugar a day in their urine: a hidden energy deficit the patients do not notice. In 2016 Polidori, Hall and colleagues analysed the long-term trials of one such drug with Hall's model and inferred that **for every kilogram lost, appetite (intake) rises by about {=pub.polidori} kcal a day above where it was**, more than three times the fall on the spending side (twenty to thirty kilocalories per kilogram). The estimate comes from people with diabetes and rests on several assumptions, but its size is widely cited.

Add this push to the model of chapter 2: intake = old intake + the deliberate cut + appetite push, where the push catches up, with a lag of about two weeks, to "kilograms below the starting weight × k kcal per kilogram".

::: lab ch4-model
model.title: Add appetite feedback: the resolve to eat less, and the body's push back
model.how: The first slider is the deliberate cut (−) or excess (+); the second is the strength of the push, k (how many more kcal a day you want to eat per kilogram lost; Polidori's estimate of about 100 is the default). The three buttons pick the shape of the feedback: pushing back both ways (set point), only when lighter (defended range), or not at all (settling point). Gold is weight with feedback; the grey dashed line is the model of chapter 2 without it.
ctl.eff: Deliberately eat less (−) or more (+)
ctl.k: Strength of the push k
opt.sym: Push back both ways
opt.asym: Defend only the low side
opt.none: No push back
cv.aria: Weight change over three years: gold with appetite feedback, grey dashed without
cv.x: years
cv.y: weight change (kg)
cv.fb: with feedback
cv.nofb: no feedback
read.m6: After six months
read.end: After three years
read.app: Extra appetite at three years
read.cancel: Resolve cancelled
say.loss: Cutting {e} kcal a day on purpose, you are {m6} kg lighter at six months and then barely move: <em>{end} kg</em> at three years. By then appetite is {a} kcal a day higher, cancelling {c} of the resolve. Without feedback you would be {n} kg lighter at three years.
say.gain: Eating {e} kcal a day more, you are <em>{end} kg</em> heavier at three years; without feedback, {n} kg.
say.zero: With no deliberate change in eating, weight stays the same.
:::

By default (800 kcal a day less on purpose, k = {=ch4.k}), the man is about {=ch4.m6} kg lighter at six months and about {=ch4.end} kg at three years: a flat line almost from the sixth month on. Appetite is then about {=ch4.app} kcal a day higher, cancelling about {=ch4.cancel}% of the resolve. The same resolve without the appetite push would have taken off about {=ch4.none} kg in three years.

That matches the shape seen in the clinic: in nearly every lifestyle weight-loss trial, weight bottoms out at around six months and then drifts back up. The drift used to be put down to "people stop sticking to it". The model offers another reading: under appetite feedback, **weight stops at about six months even if the resolve does not weaken at all**; to go lower, the resolve has to keep growing, and ever-growing resolve is itself hard to sustain. The two explanations do not exclude each other, and the truth probably involves both.

Drag k to 0 and you are back at the model of chapter 2; drag it higher and the plateau comes sooner and higher up. This parameter is the most uncertain number in the chapter: it may differ widely between people and between ways of losing weight, and Polidori's figure is only an average.

The model leaves out the psychological and social side of hunger (stress, sleep, the food around you, habits), makes the push a straight line, and assumes it depends only on "how far below the starting weight", not on whether fat or muscle was lost or for how long. Nor does the "deliberate cut" tire over time, which is a different source of plateaus. {.take}

## Set point or settling point: genes, environment and ultra-processed food {#ch5}

::: strings
toc: Set point or settling point
:::

Does the body defend a weight the way a thermostat defends a temperature? The evidence says: hard in the direction of loss, loosely in the direction of gain. So weight behaves less like a fixed target and more like a quantity pushed around by the environment, with a guard rail on one side only. {.law}

The idea of a **set point** is old. In 1953 the British physiologist Gordon Kennedy proposed the "lipostatic" hypothesis: the body senses how much fat it stores and adjusts eating to match, as a thermostat holds temperature ([[body-in-balance#ch5|the set point of body temperature in fever]] is the clearest case of such a mechanism). The discovery of leptin seemed to confirm the loop. But the idea has an obvious problem: if weight were defended by a set point, why did obesity rates double in many countries within a few decades? Among American adults obesity rose from a little over one in ten in the early 1960s to over four in ten by the late 2010s, while people's genes barely changed.

The other view is the **settling point**: weight has no defended target; it settles wherever intake equals spending, as in the model of chapter 2, and when the environment changes (food that is easier to get, tastier and cheaper, less activity) the balance point moves with it. In 2011 John Speakman in Britain proposed a compromise, the "dual intervention point" model: the body guards only the two ends, pushing back hard when too thin (the risk of famine) and weakly when too fat (the risk of predators, long since faded in human history), with weight drifting with the environment between the two.

::: diagram dg-modes keys=dg.modes
cap: Figure 4. How the body "pushes back" against a change in weight under the three views. Horizontal: how much lighter or heavier than before; vertical: the combined push of appetite and spending. Set point: the same push both ways. Settling point: only the small, passive push from spending. Dual intervention point or defended range: a strong push when lighter, a weak one when heavier. Schematic, not to scale.
aria: Schematic: the horizontal axis is the change in weight, lighter to the left and heavier to the right; three lines: the set point is a steep line through the origin, the settling point a shallow line, the defended range steep on the left and shallow on the right
x: change in weight
y: push back
lighter: lighter
heavier: heavier
sym: set point
none: settling point
asym: defended range
:::

The model of chapter 4 can compare the three views directly. Turn the deliberate cut into eating 300 kcal a day **more** (an extra snack and a sweet drink within reach, say) and look at three years on: pushing back both ways, weight is up only about {=ch5.sym} kg; defending only the low side, about {=ch5.asym} kg; with no push back at all, about {=ch5.none} kg. "Defend only the low side" comes out close to no feedback when gaining, and identical to "push back both ways" when losing. In other words, **a body guarded on one side barely resists gain and resists loss hard**. That is exactly the asymmetry many people feel.

Is gain really almost unresisted? Overfeeding experiments say: there is resistance, but it varies. In 1990 Claude Bouchard and colleagues at Laval University in Canada reported in the *New England Journal of Medicine* that 12 pairs of identical male twins, overfed by 1,000 kcal a day on six days a week for about 100 days, gained anywhere from about 4 to 13 kg, while gains within a pair were much more alike. In 1999 James Levine and colleagues at the Mayo Clinic overfed 16 volunteers by 1,000 kcal a day for 8 weeks and found that those who gained least had spontaneously moved more, mainly through standing and walking about, non-exercise activity; some added several hundred kilocalories a day this way, some almost none.

### Genes and environment {#h.genes .sub3}

Twin and adoption studies agree that a sizeable share of the differences in adult body mass index can be attributed to genetic differences, most estimates falling between 40 and 70 per cent. That does not mean "fatness is inborn": heritability describes where differences within a group in one environment come from, and says nothing about what happens to the average when the environment changes. The FTO variant found in 2007 was the first common obesity-related variant to be confirmed repeatedly; people carrying two copies of the risk version weigh on average only about three kilograms more. Today more than a thousand associated sites are known, each with a tiny effect. Added up into a polygenic score, a 2019 study (published in *Cell*) reported that the top tenth weighed about 13 kg more on average than the bottom tenth, yet its predictions for an individual remain weak. A good summary is: **genes decide how sensitive each person is to a given environment, and the environment decides whether that sensitivity shows**. Many of the known risk genes act in the brain, and many of them relate to appetite rather than to spending.

### The ward trial of ultra-processed food {#h.upf .sub3}

What in the environment is doing the pushing, then? There are many candidates: portion sizes, prices, advertising, sleep, sitting. The one tested directly in a randomised trial is **ultra-processed food**. In 2019 Hall's group published a metabolic-ward trial in *Cell Metabolism*: 20 adults lived at the NIH Clinical Center and ate an ultra-processed diet for two weeks and an unprocessed diet for two weeks, in random order. The two diets offered roughly matched calories, sugar, fat, fibre and salt, and people could eat as much as they liked. On the ultra-processed diet each person ate about {=ch5.upf} kcal a day more on average and gained about {=pub.upfGain} kg in the two weeks; on the unprocessed diet they lost about {=pub.upfLoss} kg. On the ultra-processed diet people ate faster.

::: diagram dg-ward keys=dg.ward
cap: Figure 5. Design and result of the ultra-processed food ward trial (Hall and colleagues, 2019): 20 people, two weeks on each diet in random order, eating freely. On the ultra-processed diet they ate about 500 kcal a day more and gained about 0.9 kg; on the unprocessed diet they lost about 0.9 kg. Bar heights follow these averages.
aria: Schematic: on the left, a timeline of two two-week blocks, ultra-processed and unprocessed, in random order; on the right, two bars: weight up about 0.9 kg on the ultra-processed diet, down about 0.9 kg on the unprocessed diet
upf: Ultra-proc.
min: Unproc.
wk: 2 weeks each, random
eat: ~500 kcal/day more
up: +0.9 kg
down: −0.9 kg
:::

Put {=ch5.upf} kcal a day more into the model of chapter 2 and it gives about {=ch5.upf14} kg after two weeks, close to the 0.9 kg measured; eating like that for a year with no appetite push back would add about {=ch5.upfY1} kg. That is an exaggerated extrapolation, of course: two weeks on a ward are not a year of life. But it shows one thing: **without changing anyone's willpower, changing only the form of the food changes how much people eat on average**. Which feature does it (energy density, eating speed, flavour combinations, protein share) is still being studied, and the "ultra-processed" category itself is disputed: it puts bread and yoghurt in the same bin as crisps and fizzy drinks.

The model draws all three views as straight lines, whereas the real push back may change with how large and how long-lasting the change is; for example, whether the defended position moves after a new weight has been held for years has no reliable answer yet. Genes, environment and feedback also interact: the same environmental push has different effects on people of different sensitivity, which is just what the twin overfeeding experiment saw. For the exact meaning of heritability, see [[how-genes-become-traits#ch7|How Genes Become Traits, chapter 7]]. {.take}

## Low-fat versus low-carb: what the randomised trials found {#ch6}

::: strings
toc: Low-fat vs low-carb trials
:::

In rigorous randomised trials, low-fat and low-carbohydrate diets give almost the same average loss after a year, usually less than a kilogram apart, while people within one diet differ by twenty or thirty kilograms. What best predicts the result is whether a person can keep eating less for a long time, not which kind of diet it is. {.law}

The argument over "which diet is best for weight loss" has run for half a century. The low-carb side's central argument is the **carbohydrate–insulin model**: carbohydrate raises insulin, insulin locks energy into fat cells, so too little energy is left in the blood, and people get hungry and spend less; eating less carbohydrate breaks the cycle and loses more fat on the same calories. The low-fat side holds that fat packs more calories per gram and is easy to overeat, so cutting fat is the easier way to cut total calories.

### Direct tests on a ward {#h.ward .sub3}

Hall's group has tested this twice directly in a metabolic ward. In 2015 (*Cell Metabolism*), 19 people with obesity each spent two 6-day stints on the ward: once with 800 kcal of carbohydrate cut from their diet, once with 800 kcal of fat cut. Cutting carbohydrate clearly lowered insulin and raised fat burning, yet by the precisely measured energy balance, cutting fat removed slightly more body fat per day. In 2016 (*American Journal of Clinical Nutrition*), 17 overweight men ate a high-carbohydrate diet and then a ketogenic diet with the same calories; spending rose by only about fifty-odd kilocalories a day, and body fat came off more slowly in the first weeks. Both studies were short and small, but neither saw the large advantage the carbohydrate–insulin model predicts. Another ward study in 2021 (*Nature Medicine*) found that, eating freely, people ate several hundred kilocalories a day less on a low-fat plant-based diet than on a ketogenic one.

Supporters of the carbohydrate–insulin model, such as David Ludwig and Cara Ebbeling, replied that the studies were too short, since adapting to ketosis takes weeks; in a 2018 trial (*BMJ*) they reported that people who kept to a low-carb diet after losing weight spent about two hundred kilocalories a day more than a high-carb group, though the way that result was analysed was in turn challenged by Hall and others. The debate is not fully over, but its strong version, "low-carb takes off far more fat on the same calories", is now hard to sustain.

### DIETFITS: 609 people, one year {#h.dietfits .sub3}

The most cited long-term comparison in free-living people is the DIETFITS trial from Christopher Gardner's group at Stanford, published in *JAMA* in 2018. {=pub.dfn} adults with overweight were randomised to "healthy low-fat" or "healthy low-carb"; both groups were taught to eat whole foods and less processed food and sugar, but were given no calorie target. After a year the low-fat group had lost about {=pub.lf} kg on average and the low-carb group about {=pub.lc} kg, a difference that was not statistically significant. The researchers also tested, in advance, two popular "personalised" hypotheses: whether a certain combination of genes, or how much insulin a person secretes, predicts who does better on which diet. Neither did. The most striking thing in the paper is a figure: each person's change in weight in each group, from about 30 kg lost to about 10 kg gained, with the two groups' spreads almost perfectly overlapping.

Many pooled analyses reach similar conclusions. A 2014 network meta-analysis in *JAMA* compared a range of named diets (Atkins, the Zone and others) and found small differences between them at a year. Intermittent fasting is no different: in 2022 a trial in Guangzhou, China (published in the *New England Journal of Medicine*) compared time-restricted eating plus calorie restriction with calorie restriction alone, and after a year the two groups had lost similar amounts.

Trials like these have a few traps. The model below simulates a two-arm trial: each person's true change in weight after a year scatters at random around their arm's average, and the chance of dropping out depends on how much they lost: those who lose less are more likely to leave.

::: lab ch6-model
model.title: Run a two-arm diet trial: true effect, dropout and chance
model.how: Set the number of people per arm, the true average difference between the arms (0 means the two diets are equally good), and how strongly dropping out is tied to the result. Each dot is one person's true change in weight after a year; hollow dots are people who dropped out. "Run again" draws a new set of volunteers.
ctl.n: People per arm
ctl.diff: True difference between arms
ctl.bias: Those who lose less drop out more
btn.run: Run again
cv.aria: Two rows of dots: the top row is the low-fat arm, the bottom row the low-carb arm; the horizontal axis is the change in weight over a year; hollow dots are dropouts; vertical lines mark each arm's averages
cv.x: change in weight over a year (kg)
cv.lf: low-fat
cv.lc: low-carb
read.truth: True average, everyone
read.comp: Completers only
read.bocf: Dropouts counted as unchanged
read.diff: Difference between arms (95% interval)
read.drop: Dropped out
say.ns: This time the arms differ by <em>{d} kg</em>, 95% interval {lo} to {hi}, which includes 0: the trial cannot tell the diets apart. Counting only completers would overstate the average loss as {c} kg.
say.sig: This time the arms differ by <em>{d} kg</em>, 95% interval {lo} to {hi}, which excludes 0. Counting only completers would overstate the average loss as {c} kg.
:::

The defaults roughly follow the scale of DIETFITS: {=ch6.n} people per arm, two diets with exactly the same true effect, and individual results scattered about {=ch6.sd} kg (standard deviation) around the average. In this run the true average loss over everyone is about {=ch6.truth} kg; {=ch6.drop}% of people drop out; counting only completers gives an average loss of {=ch6.comp} kg, too high; counting every dropout as unchanged gives {=ch6.bocf} kg, too low. The difference between the arms is {=ch6.d} kg, with a 95% interval from {=ch6.lo} to {=ch6.hi}, which includes 0.

The model shows three things. First, **even with a few hundred people per arm, the difference is pinned down only to about a kilogram**; a thirty-person trial reporting "diet A beat diet B by 3 kg" is most likely chance (drag the group size down to 30 and press "Run again" a few times). Second, **reporting only completers makes every diet look better**, one reason why numbers in advertisements and small studies look better than those of large trials; proper trials analyse by "intention to treat", counting everyone randomised and filling in missing data more cautiously. Third, **the spread within an arm is more than ten times the difference between arms**: "this diet worked wonders for my friend" and "the two diets are equal on average" can both be true.

One more trap is not drawn in the model: people tend to sign up for weight-loss programmes when their weight is at a high point and they most want to change, while weight itself fluctuates from day to day and week to week, so the next measurement is likely to be a little lower even if nothing is done. That is [[numbers-lie#c1|regression to the mean]]. A randomised trial with a control group subtracts it, along with placebo effects; a single-group before-and-after comparison cannot.

The model assumes each person's result is normally distributed and that dropping out depends only on the result itself; in real trials, dropping out also depends on side effects, life events and disappointment with one's arm, some of which push the other way. It also does not separate "what the diet does" from "how well people stick to the diet they were given", and in free-living trials the second is usually what decides the outcome. {.take}

## Exercise: a lot for health, a little for weight {#ch7}

::: strings
toc: How much exercise counts for weight
:::

Exercise alone usually takes off only a few kilograms, less than the energy it burns would suggest: one session does not burn much, and the body makes up part of it by eating more and spending less elsewhere. Exercise's real strengths are helping people keep lost weight off, and improving health beyond the scale. {.law}

The arithmetic of exercise and weight is done in chapter 9 of What Exercise Changes in the Body on this site: running a kilometre costs about as many kilocalories as you weigh in kilograms, so a 70 kg person running 5 km burns about 350 kcal, less than a full meal; with the gradual approach to balance of chapter 2, running a dozen or so kilometres a week takes off two or three kilograms in a year. That sum is not repeated here; this chapter adds two things that one does not go into: the body making up the difference elsewhere, and what exercise does for keeping weight off.

### Constrained energy expenditure {#h.pontzer .sub3}

In 2012 the American anthropologist Herman Pontzer and colleagues published a measurement that surprised many. They used doubly labelled water (you drink water carrying stable isotopes, and the rate at which the isotopes leave in the urine gives total energy spending over a few weeks) to measure the Hadza, hunter-gatherers in Tanzania. The Hadza walk a lot, dig tubers and hunt, and are far more active than city office workers; yet after adjusting for body size and composition, their daily spending was similar to that of Western city dwellers. In 2016 Pontzer and colleagues pooled more than three hundred adults from five countries and found that total spending rises with activity at first and then levels off above moderate activity. They proposed **constrained energy expenditure**: the body has a capped total energy budget, and when activity rises it saves elsewhere, for example on parts of immune and inflammatory activity, reproductive hormones and the stress response.

::: diagram dg-constrained keys=dg.constrained
cap: Figure 6. How daily total spending changes with activity under two views. The additive model: every extra bit of activity adds the same to the total. The constrained model (Pontzer and colleagues, 2016): above moderate activity the total levels off, and part of the extra activity is offset by savings elsewhere. Schematic, not to scale.
aria: Schematic: the horizontal axis is activity, the vertical axis daily total spending; one straight line rises all the way, labelled additive model; one curve rises and then levels off, labelled constrained model
x: activity
y: daily total spending
add: additive
con: constrained
gap: saved back
:::

The hypothesis is contested: which bodily processes do the compensating, at what level of activity it begins, and whether it differs between people are all unsettled. In 2021 Vincent Careau and colleagues analysed doubly labelled water data from more than a thousand people in *Current Biology* and estimated that on average about {=pub.careau}% of the energy spent in activity is offset by a fall in basal metabolism, more in people with more body fat. Put that into the model of chapter 2: exercising off an extra {=ch7.ex} kcal a day, with {=pub.careau}% offset, leaves {=ch7.net} kcal, about {=ch7.y1} kg lighter after a year and about {=ch7.eq} kg in the end. That is before counting any extra eating after exercise.

Randomised trials say much the same. Trials of exercise alone, without deliberate dieting, usually find a few kilograms lost over months to a year, with large differences between people: on the same programme some lose ten kilograms, some almost nothing, a few gain. In one American trial in the Midwest, young adults with overweight exercised under supervision five times a week, burning 400 or 600 kcal a session, for ten months; the two groups lost about 4 to 5 kg. That is the result of a large dose of exercise, well carried out.

### Where exercise cannot be replaced {#h.keep .sub3}

Exercise does more for keeping weight off than for taking it off. Since the 1990s the US National Weight Control Registry has collected people who lost at least about 14 kg and kept it off for at least a year; most report about an hour a day of moderate activity. These are self-selected observational data and cannot prove cause and effect, but they point the same way as some trials: people who exercise more after losing weight regain less. One possible explanation is that exercise makes appetite regulation more sensitive, so intake and spending match more easily; another is that exercise helps preserve muscle.

The health gains of exercise are, to a large degree, independent of weight. People who exercise regularly improve their blood pressure, blood sugar, blood lipids, liver fat and fitness even if their weight does not change, and their risk of death is lower (how far the dose curve of exercise and lifespan should be discounted is discussed in chapter 8 of What Exercise Changes in the Body). So "exercise doesn't take off much weight" should not be read as "exercise is useless" but as: **judge exercise by the scale and you will underrate it**.

The model of chapter 2 treats exercise as a fixed extra cost multiplied by an average compensation share; real compensation may grow over time and differ between people, and how much more is eaten after exercise depends on the kind, the intensity and the person. Doubly labelled water measures an average over weeks and cannot see changes within a day. {.take}

## Which link GLP-1 drugs change {#ch8}

::: strings
toc: Which link GLP-1 drugs change
:::

GLP-1 drugs do not get around conservation of energy; they change the appetite loop of chapter 4, making people eat less and feel full sooner. When the drug stops, the loop goes back to what it was, and most of the weight returns within a year or two. {.law}

GLP-1 is a hormone the gut releases after eating. It stimulates insulin, slows stomach emptying and brings on fullness. The body's own GLP-1 is broken down in the blood within minutes and is useless as a medicine. The breakthrough came from an unexpected animal: the saliva of the Gila monster, a venomous lizard of the American Southwest, contains a molecule similar to GLP-1 that resists breakdown, and exenatide, developed from it, reached the market as a diabetes drug in 2005. Novo Nordisk then modified GLP-1 so that it binds to albumin and stays in the blood for a long time: first liraglutide, injected daily, then **semaglutide**, injected weekly, with a half-life of about a week. Eli Lilly's **tirzepatide** activates the receptors for both GLP-1 and another gut hormone, GIP.

The weight loss from these drugs comes mainly from the brain: the brainstem and hypothalamus both carry GLP-1 receptors, and the drugs make meals smaller and thoughts of food less insistent. Slower stomach emptying is more noticeable early in treatment. Their effect on the spending side is small. In the language of chapter 4, the drug amounts to a lasting push to "eat less" on the appetite loop, or to moving the weight the body defends down by some distance.

### The numbers from the trials {#h.trials .sub3}

The STEP 1 trial, published in the *New England Journal of Medicine* in 2021, gave about two thousand adults with overweight or obesity but no diabetes weekly injections of semaglutide 2.4 mg or placebo, along with lifestyle counselling. After 68 weeks the drug group had lost about {=pub.s1}% of body weight on average, the placebo group about {=pub.s1p}%. In the 2022 SURMOUNT-1 trial, the three doses of tirzepatide gave average losses of about {=pub.t5}%, {=pub.t10}% and {=pub.t15}% at 72 weeks, against about {=pub.tp}% on placebo. For comparison, the diet trials of chapter 6 usually average about 5% at a year.

What happens after stopping? Two trials were designed to answer that. In STEP 4 (2021, *JAMA*) everyone first took semaglutide for 20 weeks and lost about {=pub.s4run}% on average; then half were randomised to continue and half to switch to placebo. By week 68 those who continued had lost a further {=pub.s4c}% or so, and those on placebo had regained about {=pub.s4s}% (both percentages relative to weight at week 20). SURMOUNT-4 (2024, *JAMA*) did the same for tirzepatide: 36 weeks on the drug, about {=pub.m4run}% lost on average; then, by week 88, those who continued lost about {=pub.m4c}% more and those switched to placebo regained about {=pub.m4s}%. The extension of STEP 1 showed that a year after stopping, participants had regained about {=pub.s1xr} percentage points of the roughly {=pub.s1x}% they had lost, about {=ch8.pubReg}% of it.

::: diagram dg-withdraw keys=dg.withdraw
cap: Figure 7. Design of the withdrawal trials (STEP 4 and SURMOUNT-4): everyone takes the drug for a while (the run-in), then they are randomised into two groups: one continues the drug, the other switches to an identical-looking placebo, and neither knows which group they are in. Schematic, not to scale.
aria: Schematic: one timeline; the first part is labelled everyone on the drug; at the point of randomisation it forks: the upper branch is labelled continue the drug, weight keeps falling; the lower branch is labelled switch to placebo, weight comes back
all: Everyone on the drug (run-in)
rand: randomised
cont: continue the drug
pbo: switch to placebo
down: keeps falling
up: comes back
:::

The model below applies the appetite feedback model of chapter 4 to a 105 kg woman of 46 (close to the average participant in these trials). The drug lowers intake by D kcal times the current dose fraction (following the labelled dose-escalation schedule, with an effect that saturates as the dose rises), and after the last dose the effect fades with the drug's half-life. The two parameters, D and the strength of the appetite push k, are fitted only to the two averages of the arm that kept taking the drug (at the end of the run-in and at the end of the trial); the arm switched to placebo is left out of the fit and kept as a test.

::: lab ch8-model
model.title: A GLP-1 trial curve: on the drug, off it, and regain (approximate)
model.how: Pick a drug and drag "stop in week". The gold curve stays on the drug, the red curve stops in the chosen week; the circles are the published trial averages (gold: kept on the drug; red: switched to placebo). The third slider assumes some eating-less habit is kept after stopping. Numbers are approximations converted from the papers' averages, not a prediction for anyone.
opt.sema: Semaglutide (STEP 4)
opt.tirz: Tirzepatide (SURMOUNT-4)
ctl.stop: Stop in week
ctl.keep: Eating-less kept after stopping
cv.aria: Percentage change in weight over two years and more: gold stays on the drug, red stops in some week and climbs back; circles are the published trial averages
cv.x: weeks
cv.y: weight change (%)
cv.on: stay on the drug
cv.off: stop
cv.pub: trial average
read.D: Fitted drug effect D
read.k: Fitted push back k
read.off: Model: stopped arm at trial end
read.pub: Trial: stopped arm
read.reg: Regained a year after stopping
read.need: Lasting cut needed to match the trial
say.main: Stopping in week {s}, you are {a}% lighter; a year later the model has regained <em>{r}</em> of the loss. At the end of the trial the model's stopped arm is at {m}%; the trial reported {p}%.
say.late: Stopping in week {s}, you are {a}% lighter; the model's run does not reach a full year after stopping.
:::

Two things in the fit are worth a look. First, the fitted strength of the appetite push is about {=ch8.k} kcal per kilogram for semaglutide and about {=ch8.tk} for tirzepatide, the same order as the roughly 100 kcal Polidori inferred from a different drug: both on-drug curves flatten within about a year, and the same feedback explains that without assuming the drug stops working. The model's drug effect D is about {=ch8.D} kcal a day (about {=ch8.tD} kcal for tirzepatide); once the dose is fully escalated, intake is about {=ch8.cut} kcal a day below the start, and by week 68, because of the appetite push, only about {=ch8.cutEnd} kcal below. That fits the experience of "eating very little and no longer losing": the drug keeps pushing, and so does the body.

Second, the model is **too pessimistic** about the stopped arm. For semaglutide, it puts the stopped arm at about {=ch8.off}% at week 68, nearly everything regained, while the trial reported about {=ch8.pubOff}%; for tirzepatide, the model gives about {=ch8.toff}% and the trial about {=ch8.tpubOff}%. To match the trials, the model needs people to keep a habit of eating about {=ch8.keep} kcal a day less after stopping (about {=ch8.tkeep} kcal for tirzepatide), or an appetite push that is weaker or slower after the drug than during it. Stopping at week 68, the model regains about {=ch8.reg68}% within a year, where the STEP 1 extension measured about {=ch8.pubReg}%. The model gets the direction (most comes back) but not the size (not all of it, not that fast); and at the end of the trials the stopped arms were still gaining, so where they will finally settle is beyond the follow-up so far.

Beyond weight, the drugs have produced other evidence. The 2023 SELECT trial (*New England Journal of Medicine*), in more than seventeen thousand people with overweight or obesity and heart disease but no diabetes, found that semaglutide cut major cardiovascular events by about a fifth: over about 40 months on average, from 8.0 to 6.5 people in every 100. Side effects made 16.6 in 100 stop the drug, against 8.2 on placebo. Common side effects are nausea, vomiting, diarrhoea and constipation, mostly during dose escalation; a sizeable share of the weight lost is fat-free tissue, with estimates varying between studies.

**If you take one of these drugs and have severe stomach pain that does not go away, and may spread to the back, get medical help urgently: it may be pancreatitis.** The UK medicines regulator (MHRA) says these drugs should not be taken during pregnancy. If you think you may be pregnant while taking one, tell a doctor straight away. If you plan a pregnancy, the drug has to be stopped beforehand, semaglutide at least two months before; ask a doctor how. Taken with insulin or a sulfonylurea, these drugs raise the risk of low blood sugar, and a doctor may need to adjust the doses. Whether to take such a drug, which one and for how long is a decision to make with a doctor in the light of one's own situation; this essay gives no advice on medicines.

The model reduces the drug to a cut in intake, makes the dose–effect relation a curve that saturates with dose (its parameter chosen for the model), and leaves out stomach emptying, dose reductions and stopping because of side effects, and the lifestyle counselling in the trials. It fits two parameters to two averages, so the fit itself has no error to speak of; the only test is the stopped arm, and that is exactly where it predicts poorly. {.take}

## Keeping it off, and which claims held up {#ch9}

::: strings
toc: Keeping it off, and the ledger
:::

The hard part is not losing but keeping: keeping weight off means eating somewhat less than before for good, against an appetite push that does not go away. Plenty of people manage it, but they usually treat maintenance as something that needs long-term effort, not as the relaxation after the diet. {.law}

The long-term numbers are not encouraging. Several pooled analyses found that most people in lifestyle weight-loss programmes regain most of what they lost within three to five years. But "most" is not "all". In the American Look AHEAD trial, more than five thousand people with overweight and type 2 diabetes received an intensive lifestyle intervention; after 8 years the intensive group was still about 5% lighter than at the start on average, and about half had kept off at least 5%. For many people a lasting 5 to 10 per cent is enough to improve blood sugar, blood pressure and sleep apnoea.

Chapter 3 worked out that each kilogram kept off means eating twenty-odd kilocalories a day less than before; chapter 4 added an appetite push of about a hundred kilocalories per kilogram to stand up to (if Polidori's estimate applies). Both lead to one conclusion: **maintenance is not a return to the old life but a different one**. The habits common among people who keep weight off in studies (mostly observational, so cause and effect are uncertain) include weighing themselves regularly, plenty of everyday activity, a fairly steady eating pattern, and adjusting early, when a kilogram or two comes back, rather than waiting until a lot has. For people with a very high body mass index for whom lifestyle change has not worked, bariatric surgery and medicines are options with long-term evidence; a Swedish study that followed surgical patients for twenty years found their weight still clearly below that of controls. These need to be weighed up with a doctor.

### Which claims held up {#h.ledger .sub3}

Here are the popular claims this essay has touched on, sorted into three groups by the evidence. The ledger is this essay's summary; the reasons are in the chapters named.

::: diagram dg-claims keys=dg.claims place=wide
cap: Figure 8. Where common claims about weight loss stand against the evidence (as of 2026; this essay's summary). "Held up" means backed by randomised trials or a large body of consistent evidence; "shrunk or conditional" means right in direction but smaller than claimed, or true only under some conditions; "did not hold" means contradicted by direct evidence.
aria: Three lists. Held up: weight loss hits a plateau; appetite rises after weight loss; different diets have similar average effects; GLP-1 drugs give large losses and most is regained after stopping. Shrunk or conditional: metabolic adaptation; weight loss from exercise; ultra-processed food makes people eat more. Did not hold: 500 kcal a day less takes off 23 kg a year; low-carb loses far more fat on the same calories; choosing a diet by genes
h1: Held up
h2: Shrunk, or conditional
h3: Did not hold
a1: Loss hits a plateau near six months
a2: Appetite rises after loss, and stays up
a3: Diets give similar average losses
a4: GLP-1 drugs: big loss, most back off them
b1: Metabolic adaptation (real, often small)
b2: Losing weight by exercise (a few kg)
b3: Ultra-processed food: more eaten (short run)
c1: 7,700 kcal per kg, in a straight line
c2: Same calories, low-carb loses far more fat
c3: Picking a diet by genes or insulin
:::

- **Held up**: weight loss hits a plateau (both the chapter 2 and chapter 4 models produce one, and countless trials see it); appetite rises after weight loss and stays up for at least a year (Sumithran's follow-up, Polidori's estimate); in free-living people, low-fat, low-carb, intermittent fasting and other diets give similar average results (DIETFITS and several pooled analyses); GLP-1 drugs bring large losses, and most people regain after stopping (the STEP and SURMOUNT trials). {#l1}
- **Shrunk or conditional**: metabolic adaptation exists, but is typically tens to one or two hundred kilocalories a day; the large, lasting adaptation of the Biggest Loser study comes from an extreme situation and a small sample. Exercise alone usually takes off only a few kilograms, but exercise matters for keeping weight off and for health. Ultra-processed diets make people eat more, but the ward evidence comes from two-week trials, and the long-term effect and the features responsible are still being studied. {#l2}
- **Did not hold**: the straight-line "one kilogram per 7,700 kcal" (chapter 2); the strong version of "low-carb takes off far more fat on the same calories" (the ward trials); choosing a diet by gene combination or insulin secretion (DIETFITS's pre-planned tests). {#l3}

Every line in the ledger is a conclusion about an average person. The differences between individuals (the scatter of chapter 6) are bigger than any of them, and that is the single most important thing to remember when reading any evidence about weight loss. {.take}

## Where the frontier is {#ch10}

::: strings
toc: Where the frontier is
:::

The open questions cluster in three places: stronger drugs and their long-term consequences; why the body defends a lower limit, and whether that limit can be moved; and how to redefine the role of "lifestyle" in the age of drugs. {.law}

Each item below carries a date and a source, sorted into three kinds: established results, methods or results that have been demonstrated, and claims by one side or matters still in dispute. This chapter is written from the author's memory; check details against the originals. As of 2026 the field is moving fast.

### Established {#h.est .sub3}

- Dynamic models of energy balance: Hall and colleagues' 2011 model and its "10 kcal a day per pound" rule of thumb have been tested in several ward and free-living studies and are now the standard tool for estimating the time course of weight change (chapter 2). {#e1}
- The weight loss from GLP-1 drugs, and the regain after stopping, have been confirmed in several large randomised trials (the STEP series from 2021 and the SURMOUNT series from 2022); semaglutide's reduction of cardiovascular events in people with obesity and heart disease was confirmed by the SELECT trial in 2023 (chapter 8). {#e2}
- Single-gene obesity (leptin deficiency, defects in the MC4R pathway and others) is real but rare; setmelanotide, a drug acting on the MC4R pathway, was approved in the United States in 2020 for certain rare genetic forms of obesity (chapter 4). {#e3}

### Demonstrated {#h.demo .sub3}

- **Triple agonists and combinations**: retatrutide, which acts on the GLP-1, GIP and glucagon receptors, gave an average loss of about a quarter of body weight at 48 weeks on its highest dose in a phase 2 trial published in the *New England Journal of Medicine* in 2023; a combination of semaglutide with the amylin analogue cagrilintide gave a loss of about a fifth in a phase 3 trial reported in 2025. Long-term safety and the full phase 3 picture are still accumulating. {#d1}
- **Oral small-molecule drugs**: a GLP-1 receptor agonist that is not a peptide and can be taken as a pill reported phase 3 results in 2025, with less weight loss than injected tirzepatide, but cheaper and easier to make. {#d2}
- **Longer trials of food processing**: a 2025 crossover trial in Britain (published in *Nature Medicine*) had adults eat, for eight weeks each, minimally processed and ultra-processed diets that both met dietary guidelines; weight fell more on the minimally processed diet, though it fell on both. This carries the ward result of chapter 5 into free-living life, with a modest effect. {#d3}

### Claimed by one side, or disputed {#h.claim .sub3}

- **How long metabolic adaptation lasts**: the Biggest Loser follow-up says it can last six years; other studies say it is much smaller once energy balance is restored. Measurement methods, when the measurements are taken and how extreme the sample is are at the heart of the dispute (chapter 3). {#c1}
- **Whether the "lower limit" of weight resets**: some argue that holding a new weight for a long time (say three to five years or more) leads the body to accept it; others that the defence hardly loosens. No reliable human data can answer this yet (chapter 5). {#c2}
- **Muscle in the age of drugs**: a relatively high share of the weight lost on GLP-1 drugs is fat-free tissue, and researchers advise pairing treatment with strength training and enough protein; that is sound in mechanism, but long-term randomised comparisons are still accumulating. Whether treatment must be lifelong, and the risks of long-term use, are also still being studied. {#c3}
- **The carbohydrate–insulin model**: its supporters hold that a long-term low-carb diet raises spending and reduces hunger; Hall's ward trials did not see large effects. The two sides were still arguing in the journals in the 2020s (chapter 6). {#c4}

## In closing: reading a piece of weight-loss advice {#ch11}

::: strings
toc: Reading weight-loss advice
:::

When you come across a piece of weight-loss advice, whether an advertisement, a friend's experience, a short video or a new study, you can put five questions to it with the models in this essay. What follows is a way of thinking, not a prescription. {.law}

{.qs}
- **Is the promised speed plausible?** If it promises a straight-line fall at "one kilogram per 7,700 kcal", or many kilograms in a few weeks, think of chapter 2: the real curve keeps flattening, and a fast drop in the first weeks is mostly glycogen and water. A rough sum with "about 22 kcal a day per kilogram, half of it in about a year" comes closer to reality than any straight line. {#q1}
- **Does it account for maintenance?** If a plan tells you only how to lose and not how to eat once you stop, then by the model of chapter 3, going back to the old way of eating brings back the old weight. Ask: how much less than before will I need to eat afterwards, each day? Can I eat like that for good? {#q2}
- **What does its evidence compare?** A randomised controlled trial, or a before-and-after comparison, or personal stories? Only those who finished, or everyone who signed up? How many people, for how long? The model of chapter 6 shows that with a few dozen people over a few months, a 3 kg difference may well be chance. {#q3}
- **Does it sell a small difference as "the one key"?** Low-carb or low-fat, when you eat, whether you eat breakfast: in randomised trials the average differences are small. The real variable is what you can keep up. A way of eating you enjoy and can keep for life is worth more than an "optimal" one you can keep for three months. {#q4}
- **Does it deal with appetite?** By chapter 4, hunger after weight loss is physiological, not a flaw of character. A good plan meets it head on: more protein and fibre, enough sleep, keeping energy-dense food out of easy reach, and medicines under a doctor's guidance when appropriate, rather than only demanding "self-control". {#q5}

When to see a professional: your weight changes noticeably without any deliberate change in eating; you have diabetes, high blood pressure, fatty liver, sleep apnoea or another related condition; you are considering weight-loss medicines or surgery; or food and weight have become a source of anxiety that affects your life. If you are pregnant, breastfeeding, under 18 or have had an eating disorder, do not try to lose weight from this essay; ask a doctor first. Being afraid to eat, or vomiting or taking laxatives to control weight, can be an eating disorder: a serious illness that can be treated, and early help works best. A doctor or registered dietitian can advise on your particular situation. {#p.doctor}

In one sentence: weight is hard to lose not because conservation of energy fails, but because both sides of the ledger move; losing weight moves the balance point down, and keeping it off means holding a new balance, for good, in a body that pushes back. {#sum .sum}

::: footer
**Sources.** Written from the author's memory; the full list and what was checked are in BRIEF.md: Hall and colleagues' 2011 *Lancet* model of body-weight dynamics; Wishnofsky's 1958 "3,500 kcal" estimate; the Mifflin–St Jeor resting metabolism equation (1990); Deurenberg and colleagues' 1991 body-fat equation; Forbes's work on the fat-free share of weight change; Keys and colleagues' Minnesota Starvation Experiment (published 1950); Leibel, Rosenbaum and Hirsch 1995; Fothergill and colleagues' 2016 Biggest Loser follow-up; Coleman's parabiosis experiments; the discovery of leptin by Friedman's laboratory (first author Zhang) in 1994; Montague and colleagues 1997 and Farooqi and colleagues 1999 on congenital leptin deficiency; the discovery of ghrelin by Kojima and colleagues in 1999; Cummings and colleagues 2002; Sumithran and colleagues 2011; Polidori and colleagues 2016; Kennedy's 1953 lipostatic hypothesis; Speakman's 2011 dual intervention point model; Bouchard and colleagues' 1990 twin overfeeding experiment; Levine and colleagues' 1999 study of non-exercise activity thermogenesis; Khera and colleagues' 2019 polygenic score study; Hall and colleagues' ward trials of 2015, 2016, 2019 and 2021; Ebbeling and colleagues 2018; Gardner and colleagues' DIETFITS (2018); Johnston and colleagues' 2014 network meta-analysis; Liu and colleagues' 2022 time-restricted eating trial; Pontzer and colleagues 2012 and 2016; Careau and colleagues 2021; Donnelly and colleagues' 2013 Midwest Exercise Trial; STEP 1 (Wilding and colleagues, 2021) and its extension (2022), STEP 4 (Rubino and colleagues, 2021), SURMOUNT-1 (Jastreboff and colleagues, 2022), SURMOUNT-4 (Aronne and colleagues, 2024), SELECT (Lincoff and colleagues, 2023); the Look AHEAD Research Group's 8-year results (2014); the Swedish Obese Subjects study.

**Models.** The body-weight model of chapters 2 and 3 follows the structure of Hall's 2011 two-compartment model: fat 9,440 kcal/kg, fat-free tissue 1,816 kcal/kg; resting metabolism 3.2 kcal/day per kg of fat and 22 per kg of fat-free tissue; tissue synthesis costs of 180 and 230 kcal/kg; thermic effect of food 10%; adaptive thermogenesis 14% of the change in intake with a 7-day lag; the fat-free share follows Forbes's curve; integrated day by day. The starting person is set with the Mifflin and Deurenberg equations. Chapters 4 and 5 add an appetite push with a 14-day lag, 100 kcal/day per kg by default. Chapter 6 is a simulated trial with a random seed. Chapter 8 adds to the chapter 4 model a drug effect that follows the dose-escalation schedule and fades after stopping with the drug's half-life (semaglutide 7 days, tirzepatide 5 days); the drug effect D and the push k are fitted to the two averages of the arm that stayed on the drug. Every parameter is chosen for the model unless a source is named. This essay was written by Claude (Anthropic's AI) and has not yet been reviewed by a person; it explains mechanisms and evidence and is not personal medical advice.
:::
