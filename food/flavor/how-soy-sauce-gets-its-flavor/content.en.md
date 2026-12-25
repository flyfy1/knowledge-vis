---
lang: en
---

::: strings
doc.title: How Soy Sauce Is Made: Koji, Fermentation and Flavor
doc.desc: Soybeans, wheat, salt and water are each bland, pale and odourless, yet half a year together turns them into soy sauce. Three stages: two or three days of koji to grow the enzymes, months in brine as lactic bacteria hand over to yeast, and a final heating. Six models you can push, plus what the amino-acid nitrogen number on the label grades and how much sodium is in a spoonful.
nav.back: ← Knowledge index
nav.lang: Language
:::

::: prose hero
Food and flavour · where taste comes from · a long essay you can play with {#hero.kicker .kicker tag=div i18n=text}
:::

# How Soy Sauce Gets Its Flavor {#hero.title}

::: prose hero-2
Soybeans, wheat, salt and water are each bland, odourless and pale on their own.<br>Left together for half a year, why do they become soy sauce that is savoury, fragrant and dark brown? {#hero.sub .sub}

There is a second question too: why do things sold under the same name, “soy sauce”, take half a year in some cases and only a few days in others? Below, the whole process is first laid out on one timeline, then taken apart one stage at a time: how the mould is grown, why wheat is added, how two microbes hand over the work in the brine, where the colour comes from, and what the number on the bottle measures. **Each model corresponds to a published result**, and the figures used come from the studies and standards listed at the foot of the page. {#hero.lead .lead}

An AI wrote this page. The models are small-scale simplifications made to see the mechanisms clearly. **Wherever a value is marked as a “tuned parameter”, it was chosen to fit the measured results, not measured directly**; the text says how far the conclusions move when it is halved or doubled. Where the page discusses sodium and standards, it covers only mechanisms and the rules, and **is not dietary advice**; it does not rank one soy sauce above another. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
toc.ch1: A timeline
toc.ch2: Koji: growing a batch of enzymes
toc.ch3: Why wheat is added
toc.ch4: The hand-over in the brine
toc.ch5: Why soy sauce is dark
toc.ch6: Where the aroma comes from
toc.ch7: The number on the bottle
toc.ch8: Half a year versus a few days
toc.ch9: Salt
toc.ch10: What is still unclear
:::

## Four ingredients, three kinds of microbe, three stretches of time {#ch1.title}

::: prose ch1
Soy sauce passes through three stages: two or three days growing mould, several months letting bacteria and yeast take turns in the brine, and finally a heating of a few dozen minutes. Each stage is driven by something different, and the times differ by a factor of more than a thousand. {#ch1.law .law}

Methods differ a great deal from place to place, but the skeleton is the same. (What follows describes the koikuchi method used in Japan, whose figures are the most complete; the Chinese method is discussed in Chapters 3 and 8.) **Stage 1, koji making.** Steamed soybeans and roasted, crushed wheat are mixed with spores of <i>Aspergillus oryzae</i> (or <i>Aspergillus sojae</i>) and incubated at about 30 °C for two or three days. **Stage 2, moromi.** The mould-covered “koji” is tipped into strong brine, about 22–23% salt, and left for 6–8 months. **Stage 3, pressing and heating.** The liquid is pressed out, heated and bottled. {#ch1.p1}

Different organisms do the work at each stage. The koji mould is alive only in the first stage; once it enters the brine it dies quickly, leaving behind the enzymes it made. In the second stage, a salt-tolerant lactic acid bacterium comes first, then a salt-tolerant yeast. In the third stage there are no organisms at all, only chemical reactions. Each point on the timeline below is calculated by the models in the later chapters. {#ch1.p2}
:::

::: prose ch1-2
### From koji making to bottling (logarithmic timeline) {#ch1.model.title}

Each step on the horizontal axis is a tenfold increase in time. The points are not drawn by hand: the time for the mould to reach 90% comes from the model in Chapter 2, the pH falling to 5 and the yeast taking over come from the model in Chapter 4, and the heating time comes from the review by Devanthi and Gkatzionis. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Logarithmic timeline: koji making takes about thirty hours; in the moromi the pH falls to 5 around day 13, yeast takes over around day 30, pressing comes at 180 days, and heating lasts 30 minutes
ch1.read.koji: Koji making: the mould reaches 90% (Chapter 2, 4 cm koji bed)
ch1.read.ph: Moromi pH falls to 5.0 (Chapter 4)
ch1.read.yeast: Yeast reaches half its maximum (Chapter 4)
ch1.read.heat: After pressing, heating (70–80 °C)
:::

::: prose ch1-3
Why divide it into three stages rather than letting one microbe do everything from start to finish? Because they need conflicting conditions: the koji mould needs air and high moisture and cannot tolerate salt; lactic acid bacteria tolerate salt but dislike acid; yeast in strong brine grows well only when the brine is somewhat acidic. Each stage prepares the conditions for the next. This is the “hand-over” of Chapter 4. {#ch1.p3}

What the model cannot capture: real moromi also contains other bacteria and yeasts (for example a later-appearing Candida, mentioned in Chapter 6), and the temperature often changes with the seasons. The points on the timeline are calculated under one fixed set of conditions, so they do not describe every soy sauce. {#ch1.limit .take}
:::

::: strings
ch1.tick.10min: 10 min
ch1.tick.1h: 1 hour
ch1.tick.1d: 1 day
ch1.tick.10d: 10 days
ch1.tick.100d: 100 days
ch1.unit.h: {v} hours
ch1.unit.d: Day {v}
ch1.unit.min: {v} minutes
ch1.say: In the same bottle, the fastest step is counted in minutes (heating for {heat} minutes), and the slowest in months. Yeast does not take over until around day {dY}, because it has to wait for the lactic acid bacteria to pull the pH down first.
ch1.cv.koji: Koji making
ch1.cv.moromi: Moromi
ch1.cv.heat: Heating
ch1.cv.k90: Mould at 90%
ch1.cv.ph5: pH 5
ch1.cv.y: Yeast takes over
:::

## Koji making: growing a batch of enzymes {#ch2.title}

::: prose ch2
The mould is not grown to stay in the soy sauce. It is grown so that within two or three days it makes enzymes that cut protein and starch. The faster it grows, the more heat it generates itself, and above 40 °C that heat becomes a problem. {#ch2.law .law}

The protein in soybeans and the starch in wheat are both large molecules. They have no taste and cannot feed the microbes that come later, so they must first be cut up. The way protein is cut (random chain breaking, with endopeptidases and exopeptidases working together) was covered in <a href="../why-fermented-tofu-tastes-good/#ch1">chapters 1 and 2 of the fermented tofu essay</a>; here we cover only the new point: **where the enzymes come from**. The answer is that a layer of mould is first grown on the solid material. Over two or three days the koji mould covers the soybeans and wheat while secreting protease, amylase and glutaminase. The koji is then tipped into strong brine. The mould dies quickly, but the enzymes remain and go on cutting slowly over the following months. {#ch2.p1}

The trouble is heat. When the mould is growing fastest, the koji bed behaves like an electric blanket. The commonly cited figures are: the optimum temperature for <i>Aspergillus oryzae</i> is about 32–36 °C, and above 45–47 °C it stops growing (I found these figures only in secondary sources, not in an original measurement, and they vary between strains). Experience in making rice koji and miso koji is that heat starts about 10 hours after inoculation and rises quickly around 16 hours, so the bed must be turned or ventilated before it reaches 40 °C. The same review notes that lower temperatures (30 °C and below) favour protease production, higher temperatures (35–38 °C) favour amylase production, and above 40 °C protease yield does not rise. So temperature decides not only whether the mould grows, but also which enzymes it makes. {#ch2.p2}
:::

::: prose ch2-2
### Heat in one koji bed {#ch2.model.title}

Model: the mould grows along an S-shaped (logistic) curve, with its growth rate varying with temperature according to the cardinal temperature model (Rosso 1993), with an optimum of 34 °C and a maximum of 46 °C. The heat released by growth warms the bed, and heat escapes from the surface at a rate inversely proportional to the square of the bed's thickness. Turning the koji brings the temperature back to room temperature. **Tuned parameters**: the growth rate, the heat output and the heat-loss coefficient, chosen so that a 4 cm tray at 30 °C peaks just below 40 °C and completes growth in about a day and a half. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Curves of koji bed temperature and mould growth against time
ch2.leg.t: Bed temperature
ch2.leg.g: Mould growth (0–1)
ch2.leg.40: 40 °C
ch2.ctl.depth: Bed depth
ch2.ctl.air: Room temperature
ch2.ctl.turn: Turning
ch2.turn.0: No turning
ch2.turn.8: Every 8 hours
ch2.turn.4: Every 4 hours
ch2.turn.2: Every 2 hours
ch2.read.peak: Highest bed temperature
ch2.read.over: Time above 40 °C (protease yield does not rise)
ch2.read.t90: Mould reaches 90%
ch2.read.cut: Thickest bed that stays below 40 °C without turning (at this room temperature)
:::

::: prose ch2-3
At the default room temperature of 30 °C, the model gives: a 4 cm tray without turning reaches only 39.5 °C; a 10 cm bed without turning rises to about 44.9 °C, spends about 39 hours above 40 °C, and the mould reaches 90% only at hour 54 (for the 4 cm tray it is hour 31). With the same 10 cm bed turned every 4 hours, only about 3.9 hours are spent above 40 °C. **The thickest bed that stays below 40 °C without turning is about 4.2 cm.** This is not a test of the model: the tuning target was a 4 cm tray peaking just under 40 °C, so the figure largely reads that setting back. The review describes traditional shallow trays of 3–5 cm, and in practice even those are turned. {#ch2.p3}

This 4.2 cm figure rests on three tuned parameters and on the secondary-source cardinal temperatures. Halving or doubling the growth rate, the heat output or the heat-loss coefficient, one at a time, moves it between about 2.9 and 6.5 cm; taking the optimum anywhere in 32–36 °C or the maximum anywhere in 45–47 °C moves it only between about 4.0 and 4.5 cm. The conclusion that “the thicker the bed, the hotter it gets, and beyond a certain thickness it exceeds 40 °C without turning” does not change, because heat escapes more slowly as the square of the thickness increases, while heat generation grows only in proportion to thickness. Thick koji beds in factories are aerated by blowing air from below; the model does not include this. {#ch2.p4}

What the model cannot capture: the moisture of the koji. During koji making the water activity of the koji falls to about 0.90, close to the lower limit for mould growth, and the moisture that gives the best enzyme production is slightly lower than the moisture that gives the best growth. The model also does not distinguish between different enzymes, using “time above 40 °C” as a stand-in. {#ch2.limit .take}
:::

::: strings
ch2.unit.c: {v} °C
ch2.unit.h: {v} hours
ch2.unit.cm: {v} cm
ch2.unit.none: not reached within 60 hours
ch2.unit.never: not even the thinnest
ch2.cv.x: Hours
ch2.cv.t: Temperature °C
ch2.say.cool: A {d} cm bed at a room temperature of {a} °C: peaks at {p} °C, never above 40 °C; the heat escapes from the surface of the thin bed. The mould reaches 90% at hour {t}.
ch2.say.hot: A {d} cm bed at {a} °C, not turned: rises to {p} °C and spends {h} hours above 40 °C. Close to the peak temperature the mould slows down on its own, so it does not burn out, but this is exactly the period when it should be making protease.
ch2.say.hotTurn: A {d} cm bed at {a} °C, turned on schedule: peaks at {p} °C, time above 40 °C cut to {h} hours, and the mould reaches 90% at hour {t}.
ch2.say.stall: A {d} cm bed at {a} °C: the bed heats to {p} °C and stalls near the mould's maximum temperature, spending {h} hours above 40 °C, and the mould does not reach 90% within 60 hours.
:::

## Why wheat is added {#ch3.title}

::: prose ch3
Soybeans mainly supply protein; wheat mainly supplies starch. Starch is cut into sugars, which feed the lactic acid bacteria and yeast later on and are one of the two ingredients of the browning reaction. The ratio of soybean to wheat decides how much material is available at every later stage. {#ch3.law .law}

Fermented tofu (sufu) uses only tofu, with no starch. Soy sauce adds wheat, and therefore sugar. The ratios vary widely from place to place: Japanese koikuchi is roughly half soybean and half wheat; Chinese methods are based on soybeans, commonly 80:20 or 70:30; Japanese tamari uses no wheat or only a little (less than a tenth); and shiro (white soy sauce) reverses the balance, with wheat predominating. The wheat is roasted at 160–180 °C before being crushed. {#ch3.p1}
:::

::: prose ch3-2
### The soybean-to-wheat ratio {#ch3.model.title}

Model: mass balance. Using the US Department of Agriculture's food composition data, each 100 g of raw soybeans contains 36.5 g of protein and 20.9 g of available carbohydrate (total carbohydrate minus dietary fibre); hard red winter wheat contains 12.6 g and 59.0 g respectively. The values are added in proportion. **One assumption**: the sugar available to microbes in the brine is proportional to the available carbohydrate in the raw materials, with koikuchi (half and half) set to 1. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: As the soybean share changes, the protein and available carbohydrate content per 100 g of raw material
ch3.leg.p: Protein
ch3.leg.c: Available carbohydrate
ch3.ctl.s: Soybean share of raw material
ch3.read.p: Protein g per 100 g of raw material
ch3.read.c: Available carbohydrate g per 100 g
ch3.read.r: Sugar : protein
ch3.read.s: Available sugar (koikuchi = 1), used in Chapter 4
:::

::: prose ch3-3
On this mass balance, with soybeans alone the sugar is only 0.52 times that of koikuchi; 80:20 gives 0.71 times, and 70:30 gives 0.81 times. Protein moves the other way: all-soybean material has 36.5 g per 100 g of raw material, and the half-and-half mix has 24.6 g. The Japanese standard's total nitrogen requirements also follow the raw materials: the top grade of tamari must contain at least 1.60 g of total nitrogen per 100 mL, koikuchi 1.50 g, and shiro, which is wheat-dominated, only 0.40–0.80 g. {#ch3.p2}

The sugar goes to three places: lactic acid bacteria turn it into lactic acid, yeast turns it into alcohol and aroma compounds, and what is left combines with amino acids to form brown compounds. One review cites the observation that Chinese-style soy sauces, with less wheat and less sugar, rely less on yeast fermentation. Chapter 4 uses the “available sugar” calculated here as an input. Wheat brings something else as well: its lignin contains phenolic compounds, which a late-appearing yeast converts into 4-ethylguaiacol, with smoky and clove notes (Chapter 6). {#ch3.p3}

What the model cannot capture: the koji mould itself consumes some of the sugar (which is why the lower amylase activity of <i>Aspergillus sojae</i> can be an advantage); a good deal of soybean “carbohydrate” is oligosaccharides rather than starch; and different varieties have different compositions. The assumption that “available sugar is proportional to available carbohydrate” is a simplification. {#ch3.limit .take}
:::

::: strings
ch3.cv.x: Soybean share of raw material
ch3.cv.y: g per 100 g of raw material
ch3.style.tamari: tamari
ch3.style.cn80: 80:20
ch3.style.cn70: 70:30
ch3.style.koiku: koikuchi
ch3.say: Soybeans {s}, wheat {w}: each 100 g of raw material contains {p} g of protein and {c} g of available carbohydrate, and the sugar available to the brine microbes is {r} times that of koikuchi.
ch3.say.allsoy: All soybean: protein {p} g, available carbohydrate only {c} g, sugar {r} times that of koikuchi. Too much nitrogen and too little sugar, so the yeast in Chapter 4 will not have enough to eat.
ch3.say.allwheat: All wheat: protein only {p} g, carbohydrate {c} g, sugar {r} times that of koikuchi. Too much sugar and too little nitrogen.
:::

## The hand-over in the brine {#ch4.title}

::: prose ch4
In strong brine, salt-tolerant lactic acid bacteria grow first and produce acid, pulling the pH from about 6 down below 5. Salt-tolerant yeast can grow in strong brine only when it is somewhat acidic, so it takes over the baton, producing alcohol and aroma. If there is too much salt, the first runner cannot run; if it is too cold, the whole relay drags on for more than half a year. {#ch4.law .law}

After the koji is tipped into the brine, the koji mould soon dies. Only a few species that tolerate strong brine survive. **The first runner** is <i>Tetragenococcus halophilus</i>, a lactic acid bacterium: it grows best at 5–10% salt and is much slowed when salt exceeds 15%; it prefers near-neutral to slightly alkaline conditions, best around pH 7, and stops growing at pH 5.0. It converts sugar into lactic acid and citric acid into acetic acid, so the pH of the moromi falls from 6–7. **The second runner** is <i>Zygosaccharomyces rouxii</i>: it can grow over a wide pH range on its own, but at 18% salt the range in which it can grow narrows to about pH 4.0–5.0; above pH 5.5 it can no longer withstand the salt. So it has to wait. {#ch4.p1}
:::

::: prose ch4-2
### The relay between two microbes {#ch4.model.title}

Model: the two populations each grow along an S-shaped curve, with growth rate = maximum rate × temperature factor × pH factor × salt factor × sugar factor (the “gamma concept” of Zwietering et al. 1992). The pH factor uses the cardinal pH model (Rosso 1995): for the lactic acid bacteria the values are 5.0 / 7.0 / 9.5; for the yeast in brines above 18% salt they are 3.5 / 4.5 / 5.5. The salt factor for the lactic acid bacteria is zero at a water activity of 0.83 (at 23% salt it does not grow, and the measured water activity is 0.83). Acid production follows the Luedeking–Piret equation; alcohol production is by the yeast, and both consume sugar. **Tuned parameters**: the lactic acid bacteria's rate, starting population and acid yield, and its minimum temperature, were obtained by grid-search fitting to measured pH values for two laboratory moromi batches in Zhou et al. 2019. The fit used only the 30 °C points from day 10 to day 90 and the 15 °C points on days 10 and 20, where the root-mean-square error is 0.08 pH units; against all 14 points of the two series in the paper's table (adding day 5 of both and days 30–90 at 15 °C) it is 0.15. All the measured points are drawn on the chart. Salt is a percentage by mass, and water activity is that of a pure sodium chloride solution. The yeast's rate and alcohol yield were set so that koikuchi moromi ends with about 3% alcohol (the literature gives 2–4%). {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Moromi pH, lactic acid bacteria, yeast and alcohol against days
ch4.leg.ph: pH
ch4.leg.zhou: Zhou 2019 laboratory moromi (shown when salt and raw material are at their defaults and the temperature is 30 °C or 15 °C; hollow points were not used in the fit)
ch4.model.aria2: Relative numbers of lactic acid bacteria and yeast, and alcohol concentration, against days
ch4.leg.lab: Lactic acid bacteria
ch4.leg.yeast: Yeast
ch4.leg.e: Alcohol
ch4.ctl.w: Salt in the moromi liquid
ch4.ctl.T: Temperature
ch4.ctl.s: Soybean share of raw material (Chapter 3)
ch4.btn.replay: Replay 180 days
ch4.read.day: Day
ch4.read.ph: pH
ch4.read.e: Alcohol (% by volume)
ch4.read.d5: Day the pH falls to 5.0
ch4.read.dY: Day the yeast reaches half its maximum
ch4.read.aw: Water activity of the brine (<a href="../why-fermented-tofu-tastes-good/#ch4">how it is calculated</a>)
:::

::: prose ch4-3
With the default conditions (17% salt in the liquid, 30 °C, koikuchi raw materials), the model gives: pH falls to about 5.5 around day 6, to 5.0 around day 13, and then levels off at about 4.7; yeast reaches the halfway point around day 30, and alcohol at 180 days is about 3.2%. The 30 °C laboratory batch measured 4.70 (day 45) and 4.65 (days 60 and 90). **How the relay fails in the model** (these are model outputs, not predictions for real breweries): push the salt above about 20.6%, and the lactic acid bacteria cannot grow, the pH does not fall, and the yeast does not get going within 180 days. This line sits almost exactly at the salt level, about 20.8%, at which pure brine has a water activity of 0.83. It is set by one measured limit (laboratory medium, pH 7) and barely moves with the tuned parameters; but real moromi also contains sugars and amino acids, which lower the water activity below that of pure brine at the same salt level, so the real failure point may be lower. Lower the temperature below about 11.6 °C and the relay cannot finish within 180 days either; at 15 °C the yeast reaches the halfway point only around day 82. This temperature is the least reliable figure: the measured 15 °C moromi had already fallen to pH 4.66 by day 60, while the model stays at about 4.87, so the model makes acid too slowly in the cold and its failure temperature may be too high. With soybeans alone, there is less sugar, and the final alcohol is only about 1.3%. {#ch4.p2}

Which numbers rest on tuned parameters? Halving or doubling the lactic acid bacteria's rate, its acid yield and the yeast's rate, one at a time: “pH falls to 5.0” moves between about day 8 and day 25, and “yeast reaches the halfway point” between about day 19 and day 52; the salt level at which the relay fails moves only between about 20.4% and 20.7%. The failure temperature is the most sensitive: halving or doubling the minimum temperature moves it between about 9.8 and 15.1 °C. The final alcohol figure is tuned to the literature's 2–4%, so “3.2%” is not in itself a conclusion of the model; what the model can conclude is the ratio. With soybeans alone, the alcohol is about 0.41 times that of koikuchi. Halving or doubling the sugar-consumption coefficient for alcohol production keeps this ratio between 0.41 and 0.43, and halving or doubling the sugar-consumption coefficient for acid production moves it between 0.25 and 0.47. {#ch4.p3}

This has the same shape as <a href="../../../biology/ecology/population-ecology/">“succession”</a> in population ecology: the species that arrives first changes the environment (here, the pH), allowing later species to grow, while itself being pushed out as a result. The lactic acid bacteria stop once the pH falls below 5, just as the yeast gets going. Some factories deliberately inoculate the lactic acid bacteria first and the yeast a few days later; one study delayed the yeast inoculation to day 14 and obtained more HEMF (a furanone with a caramel-like aroma). In a sourdough starter the two grow side by side instead; see <a href="../../cooking/how-bread-rises/#ch6">How Dough Becomes Bread, chapter 6</a>. {#ch4.p4}

What the model cannot capture: the moromi also contains acetic acid, and 0.5% acetic acid in 18% salt noticeably inhibits the yeast; the model uses pH alone as a stand-in for the effect of acids. The yeast's pH range at medium salt levels is a linear interpolation between the two end points and has not been measured. The fit used two laboratory batches from one paper, which does not give their salt concentration (the factory Cantonese moromi in the same paper used brine of about 18%, per 100 mL), so the pH curve for Japanese koikuchi may differ; and in the first few days the model's pH falls faster than measured (still 6.02 on day 5). {#ch4.limit .take}
:::

::: strings
ch4.unit.day: Day {v}
ch4.unit.never: not within 180 days
ch4.cv.x: Days
ch4.cv.ph: pH
ch4.cv.pop: Relative number
ch4.cv.y55: pH 5.5: upper limit for yeast in strong brine
ch4.cv.y50: pH 5.0: lower limit for lactic acid bacteria
ch4.cv.y55s: pH 5.5 yeast limit
ch4.cv.y50s: pH 5.0 bacteria limit
ch4.say.run: Day {day}: pH {pH}, alcohol {e}.
ch4.say.ok: The relay succeeds. Salt {w}, {T} °C: pH falls to 5.0 on day {d5}, yeast reaches the halfway point on day {dY}, and alcohol is about {eEnd} at 180 days.
ch4.say.lowSalt: The relay is quick (pH reaches 5.0 on day {d5}, and yeast reaches the halfway point on day {dY}), but with only {w} salt and a water activity of {aw}, there is much less salt to hold back other bacteria. The model does not include this; see <a href="../why-fermented-tofu-tastes-good/#ch4">chapter 4 of the fermented tofu essay</a>.
ch4.say.late: The relay drags on: pH reaches 5.0 only on day {d5}, yeast does not reach the halfway point within 180 days, and alcohol is only {eEnd}.
ch4.say.slow: The first runner is too slow: pH does not fall to 5.0 within 180 days, yeast does not reach the halfway point, and alcohol is {eEnd}.
ch4.say.noLab: The relay fails. Salt {w}, water activity {aw}, below the lactic acid bacteria's lower limit of 0.83: they do not grow, the pH stays near 6, and the yeast, in brine this strong, never gets a suitable pH and never gets going.
:::

## Why soy sauce is dark {#ch5.title}

::: prose ch5
The colour comes mainly from the Maillard reaction between amino acids and sugars, which forms a class of brown macromolecules called melanoidins. It speeds up as the temperature rises, but by how much depends on a number that has not yet been measured accurately for soy sauce: the activation energy. With the activation energies measured in other systems, a 10 °C rise near room temperature might speed it up only about 1.3 times, or about 6.7 times. {#ch5.law .law}

Chapter 2 cut out the amino acids and Chapter 3 supplied the sugars; put together, they gradually turn brown. This is the Arrhenius relation covered on the <a href="../../../chemistry/reactions/activation-energy/">activation energy</a> page: the reaction rate changes exponentially with temperature, and the coefficient in the exponent is the activation energy, E<sub>a</sub>. The difficulty is that the Maillard reaction is not a single reaction but a large cascade, and activation energies measured in different systems differ widely: glucose with glycine at pH 5.5 is about 109 kJ/mol, casein with lactose about 125, and glucose with phenylalanine at pH 7 about 145; the colour of heated sugarcane juice, however, is only about 20. I have not found a value measured in soy sauce. {#ch5.p1}
:::

::: prose ch5-2
### The same colour change: how many days at 25 °C would it take? {#ch5.model.title}

Model: the Arrhenius equation k(T)/k(25 °C) = exp[−E<sub>a</sub>/R · (1/T − 1/298.15 K)]. Each situation is converted into “how many days at 25 °C would give the same amount of reaction”. The activation energy can be adjusted within the literature range of 20–145 kJ/mol; the default is 109. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Bar chart, on a logarithmic scale, of five situations converted into equivalent days at 25 °C
ch5.ctl.ea: Activation energy E<sub>a</sub>
ch5.read.heat: Time at 25 °C equal to 30 minutes at 80 °C
ch5.read.fridge: How much slower at 5 °C than at 25 °C
ch5.read.brew: Time at 25 °C equal to 180 days of moromi at 30 °C
:::

::: prose ch5-3
With an activation energy of 109 kJ/mol, 30 minutes at 80 °C is equivalent to about 19.6 days at 25 °C; at 20 it is equivalent to only about 1.8 hours; at 145, about 188 days. The fridge's slowdown is also sensitive to this number: from about 1.8 times to about 67 times (about 23.6 times at 109). **This is one reason why the question “should soy sauce be kept in the fridge?” cannot be answered cleanly: cold does slow the colour change, but by how much depends on a number that nobody has measured accurately for soy sauce.** {#ch5.p2}

Darkening after opening follows a second route: oxidation. A 1972 study found that soy sauce turns brown both when heated and when left standing in contact with air; shaking it to expose it fully to oxygen makes soy sauce brown, whereas a model system containing only sugar and amino acids does not; and the brown compounds formed by heating and by oxidation are not the same. So darkening after opening is not just a matter of “being kept a long time”; it also depends on how much air it has been exposed to. The Arrhenius equation describes only half of it. {#ch5.p3}

**Light and dark soy sauce.** These are names used in Guangdong and nearby areas; the national standard has no such categories. GB/T 18186 divides brewed soy sauce only by process, into high-salt liquid-state and low-salt solid-state fermentation. Colour depth can come from longer brewing and higher temperatures (Chapter 8), or from a different chemistry: if the ingredient list includes caramel colour, that part of the colour is produced by the sugar itself caramelising on heating, without any amino acids needed. {#ch5.p4}

What the model cannot capture: the colour change is not a first-order reaction; the formation of melanoidins has an induction period, and colour is not proportional to concentration. The model only answers “how long for the same amount of reaction”, and its activation energy comes from other food systems. {#ch5.limit .take}
:::

::: strings
ch5.case.brew: Moromi, 30 °C, 180 days
ch5.case.heat: Heating, 80 °C, 30 min
ch5.case.shelf: Opened, 25 °C, 30 days
ch5.case.warm: Summer, 35 °C, 30 days
ch5.case.fridge: Fridge, 5 °C, 30 days
ch5.cv.x: Equivalent days stored at 25 °C
ch5.unit.x: {v}×
ch5.unit.eq: {v} {u}
ch5.say: With an activation energy of {ea} kJ/mol: 30 minutes at 80 °C is equivalent to {heat} {u} at 25 °C, and the 5 °C of a fridge slows the same reaction by a factor of {f}.
:::

## Where the aroma comes from {#ch6.title}

::: prose ch6
Nearly 300 aroma compounds have been detected in soy sauce. The few that fermented tofu does not have come mainly from two places: the yeast stage in the brine, and the heating after pressing. {#ch6.law .law}

How to tell which molecules are actually noticeable (concentration divided by threshold, the “odour activity value”) was covered in <a href="../why-fermented-tofu-tastes-good/#ch5">chapter 5 of the fermented tofu essay</a>; it is not repeated here. Only the part specific to soy sauce is covered. Aroma reaches you through the nose and saltiness and umami through the tongue; the burn of chilli takes a third route, see <a href="../why-spicy-is-not-a-taste/#ch1">Why Spicy Is Not a Taste, chapter 1</a>. {#ch6.p1}

**The yeast stage.** <i>Zygosaccharomyces rouxii</i> produces alcohol (about 2–4% in koikuchi), and also HEMF (a furanone with sweet, caramel notes) and methionol (3-(methylthio)propanol, which smells of boiled potato). The later-appearing yeast <i>Candida versatilis</i> converts phenolic compounds from wheat lignin into 4-ethylguaiacol, which has smoky and clove notes. According to the relay model of Chapter 4, this stage truly begins only around day 30; with soybeans alone, sugar is scarce, and in the model the final alcohol is about 1.3%, against about 3.2% for koikuchi. Without the wheat, this stage is weak. {#ch6.p2}

**The heating stage.** The raw liquid, once pressed out, is heated, commonly at 70–80 °C for 30 minutes, to kill microbes, inactivate remaining enzymes and speed up reactions: pentoses undergo the Maillard reaction to form furanones such as HDMF and HEMF. By the Arrhenius model of Chapter 5, how long these 30 minutes are worth at 25 °C depends on the activation energy: about 19.6 days at 109 kJ/mol, and anywhere from about 1.8 hours to about 188 days across the literature range of 20–145. So a short heating may amount to a very long storage in terms of reaction, or it may not; how much it changes the aroma is just as uncertain. Heating also brings unwanted compounds: one study of Cantonese soy sauce found that 83.5% of the ethyl carbamate (formed when alcohol reacts with citrulline) in the finished product was formed in two steps, hot extraction and sterilisation. {#ch6.p3}

So the claim that “different soy sauces smell different” has at least three adjustable knobs: whether the wheat supplies the yeast with enough sugar (Chapter 3), whether the relay reaches the yeast stage (Chapter 4), and how hot and how long the heating is (Chapter 5). {#ch6.p4}

This chapter introduces no new model: I have not found data that give concentrations and thresholds for the many aroma compounds, and that also cover the whole brewing process. {#ch6.limit .take}
:::

## The number on the bottle: amino-acid nitrogen {#ch7.title}

::: prose ch7
The “amino-acid nitrogen” on the bottle measures how much alkali the free amino groups can neutralise. It counts the number of amino groups and does not ask where they came from: amino groups produced by brewing, added monosodium glutamate, and ammonium salts are all counted. {#ch7.law .law}

Under GB/T 18186, soy sauce made to that standard must state its amino-acid nitrogen content and quality grade on the label. The method is called formol titration: first titrate the sample with sodium hydroxide to pH 8.2, add formaldehyde, then titrate to pH 9.2; the alkali used in the second stage corresponds to the number of amino groups. Formaldehyde binds to the amino groups and releases the hydrogen ions that were hard to titrate directly, so that they fall into a range that ordinary titration can measure (for the principles of titration, see <a href="../../../chemistry/solutions/titration-curves/">Titration Curve Explained</a>). Most free amino acids contribute one amino group (lysine has a second one on its side chain), each peptide counts only the one at its free end (plus any lysine side chains), and ammonium ions also count. {#ch7.p1}

Grades follow GB/T 18186. **As of November 2026, the version in force is the 2000 edition**; the new GB/T 18186-2025, issued on 30 May 2025, takes effect on 1 December 2026. For high-salt liquid-state soy sauce, the new edition requires at least 0.80 g per 100 mL for special grade, 0.70 for grade 1, 0.55 for grade 2 and 0.40 for grade 3 (for low-salt solid-state soy sauce the figures are 0.80, 0.70, 0.60 and 0.40). Among the physical and chemical limits, the new edition's foreword lists a change only to ammonium, so the amino-acid nitrogen grades carry over from the old edition; the new edition caps ammonium at 28% of the amino-acid nitrogen, while the 2000 edition now in force is reported to allow 30% (I could not read the 2000 text itself). GB/T 18186 is a recommended standard: it applies to products that declare they follow it. The mandatory food safety standard GB 2717-2018 requires all soy sauce to contain at least 0.4 g. {#ch7.p2}
:::

::: prose ch7-2
### How the number on the label is added up {#ch7.model.title}

Model: stoichiometry. Monosodium glutamate monohydrate has a molar mass of 187.13 g/mol and contains one amino group, so each gram added contributes 14.007/187.13 ≈ 0.0749 g of titratable nitrogen (7.49%). The grade lines come from the high-salt liquid-state column of Table 2 of GB/T 18186-2025; the lowest, 0.40, is also the GB 2717-2018 minimum for all soy sauce. The green line marks the grade the reading has already reached. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Columns of brewed amino-acid nitrogen, glutamate contribution and ammonium salt stacked together, with national standard grade lines
ch7.cv.brew: Brewed
ch7.cv.msg: Monosodium glutamate
ch7.cv.nh4: Ammonium salts
ch7.ctl.brew: Amino-acid nitrogen from brewing
ch7.ctl.msg: Added monosodium glutamate
ch7.ctl.nh4: Nitrogen from ammonium salts
ch7.read.aan: Measured amino-acid nitrogen g/100 mL
ch7.read.grade: Grade under GB/T 18186 (high-salt liquid-state)
ch7.read.msg: Contribution of monosodium glutamate g/100 mL
ch7.read.nh4: Ammonium share of amino-acid nitrogen (new-edition limit 28%)
:::

::: prose ch7-3
On this arithmetic, raising a bottle from grade 3 (0.40) to special grade (0.80) takes about 5.34 g of monosodium glutamate per 100 mL; going from grade 1 (0.70) to special grade takes only about 1.34 g. This is only stoichiometry; it says nothing about whether any product does this. The number on the label says “how many free amino groups there are”, not “how they got there”, so the new edition of the standard, in force from 1 December 2026, adds two further rules: Clause 5.1.8 says that added MSG and food additives shall not affect the quality grade, and the same clause says that no acid-hydrolysed protein products, and no mother liquor from MSG crystallisation or other glutamate-containing waste liquid, shall be added (Chapter 8); Table 2 caps ammonium at 28% of the amino-acid nitrogen. {#ch7.p3}

Japan's JAS standard takes another route: it grades by total nitrogen, and in more finely divided grades. For koikuchi, the special, upper and standard grades require at least 1.50, 1.35 and 1.20 g of total nitrogen per 100 mL respectively; for tamari, 1.60, 1.40 and 1.20; for usukuchi, 1.15, 1.05 and 0.95. For these styles the top grade must be honjōzō, “fully brewed” by fermentation alone (saishikomi soy sauce is the exception: its top grade may also be mixed-brewed). The two countries' figures cannot be compared directly: one counts amino groups, the other counts all the nitrogen. In one laboratory study, the samples of high-salt liquid-state soy sauce had about 0.91 g/100 mL of amino-acid nitrogen, and low-salt solid-state about 0.48; this is one set of samples and does not represent all products. {#ch7.p4}

What the model cannot capture: how much of the brewed part is already glutamate (<a href="../why-fermented-tofu-tastes-good/#ch3">chapter 3 of the fermented tofu essay</a> explains that umami comes from it); proline is a secondary amine and counts only partly in formol titration. The model also does not predict the reading of any particular bottle. {#ch7.limit .take}
:::

::: strings
ch7.unit.gm: {v} g/100 mL
ch7.grade.0: special grade
ch7.grade.1: grade 1
ch7.grade.2: grade 2
ch7.grade.3: grade 3
ch7.grade.4: below grade 3
ch7.cv.y: g/100 mL
ch7.say: The reading is {a} g/100 mL, {g}.
ch7.say.msg: The reading is {a} g/100 mL, which puts it at {g}; of that, {m} comes from added monosodium glutamate, and without it the grade would be {g0}. The new edition of the standard, in force from 1 December 2026, states (in our translation) that added MSG and food additives “shall not affect the quality grade of soy sauce”.
ch7.say.nh4: Ammonium makes up {n}, above the 28% limit of the new edition (in force from 1 December 2026): formol titration counts ammonium ions just the same, which is why the standard caps ammonium as a share of amino-acid nitrogen.
ch7.say.low: The reading is {a} g/100 mL, below the GB 2717-2018 minimum of 0.4 for all soy sauce.
:::

## Half a year versus a few days {#ch8.title}

::: prose ch8
Every way of shortening the time works by skipping some earlier stage. Low-salt solid-state fermentation uses less salt and higher temperatures so that enzymes cut faster, but it shortens the microbial relay. Acid hydrolysis dispenses with enzymes and microbes altogether, using hydrochloric acid at high temperature to cut the protein in a few days, at the cost of forming chloropropanols. {#ch8.law .law}

First, use the relay model of Chapter 4 to answer the most direct question: if the moromi is pressed before it has finished, what is missing? {#ch8.p1}
:::

::: prose ch8-2
### Stopping the Chapter 4 relay on day N {#ch8.model.title}

This is the model of Chapter 4 with the default conditions (17% salt, 30 °C, koikuchi raw materials). The time is then converted into equivalent days at 25 °C using the Arrhenius model of Chapter 5 (109 kJ/mol). {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: pH and alcohol curves of the relay model, with a vertical line marking the day of pressing
ch8.ctl.day: Day of pressing
ch8.read.ph: pH at pressing
ch8.read.e: Alcohol at pressing
ch8.read.b: Browning so far, as days at 25 °C (Ea 109)
ch8.read.st: How far the relay has got
:::

::: prose ch8-3
**Three routes.** {#ch8.p2}
:::

::: strings
ch8.th.route: Method
ch8.th.time: How long
ch8.th.skip: What is skipped
ch8.th.rule: What the standard says
ch8.r.hs: High-salt liquid-state
ch8.r.hs.time: 3–6 months according to one review; Japanese koikuchi commonly 6–8 months (Chapter 1)
ch8.r.hs.skip: Nothing is skipped: the full sequence of Chapters 2 to 5
ch8.r.hs.rule: One of the two brewed categories in GB/T 18186
ch8.r.ls: Low-salt solid-state
ch8.r.ls.time: One study says high-salt liquid-state fermentation typically takes three times as long
ch8.r.ls.skip: Less salt and higher temperature let enzymes cut faster and colour deepen faster; the relay is compressed and the yeast stage is weak
ch8.r.ls.rule: The other category in GB/T 18186; its grade lines differ slightly (Chapter 7)
ch8.r.hvp: Acid-hydrolysed vegetable protein
ch8.r.hvp.time: A few days: 4–9 mol/L hydrochloric acid, 20–35 hours, sometimes above 100 °C, then neutralised with alkali
ch8.r.hvp.skip: Skips koji making and the whole relay: no enzymes, no lactic acid bacteria, no yeast
ch8.r.hvp.rule: Cannot be called soy sauce in China: the mandatory standard GB 2717-2018 (in force since 21 December 2019) defines soy sauce as made by microbial fermentation, and a 2021 notice from the State Administration for Market Regulation, as reprinted in the press, bars producing or selling products labelled “blended soy sauce” (peizhi jiangyou). Japan's JAS allows amino-acid liquid to be blended into soy sauce, but the top grade of koikuchi, usukuchi, tamari and shiro must be fully brewed
:::

::: prose ch8-4
**Chloropropanols.** When fat-containing raw materials are hydrolysed with hydrochloric acid at high temperature, the acid reacts with glycerol and lipids to form chloropropanols such as 3-chloro-1,2-propanediol (3-MCPD); together with levulinic acid, these are used as markers of acid hydrolysis. Table 12 of China's mandatory standard GB 2762-2025 (in force since 2 September 2026, replacing the 2022 edition) limits 3-MCPD to 0.4 mg per kg in seasonings other than solid ones and 1.0 mg per kg in solid seasonings, and these limits apply only to products with added acid-hydrolysed vegetable protein. As the next paragraph explains, such products can no longer be called soy sauce in China, so the limit concerns seasonings other than soy sauce. {#ch8.p3}

**What may be called soy sauce in China.** The mandatory food safety standard GB 2717-2018 (in force since 21 December 2019) defines soy sauce as a liquid seasoning made mainly from soybeans and/or defatted soybeans and wheat, wheat flour and/or bran by microbial fermentation. A notice issued by the State Administration for Market Regulation in June 2021 — I could not open the original on the regulator's site, so this follows the text reprinted by The Paper and Xinhua — cites GB 2717-2018 in requiring soy sauce to be made by a complete fermentation brewing process, forbids blending soy sauce from acid-hydrolysed vegetable protein seasoning liquid, and bars producers from making or selling products labelled “blended soy sauce”. In addition, Clause 5.1.8 of the recommended standard GB/T 18186-2025, which applies from 1 December 2026 to products that declare they follow it, says that no acid-hydrolysed protein products shall be added to soy sauce. So the “soy sauce made in a few days” of the second question in the opening may no longer be called soy sauce under current Chinese rules; this concerns the name and the label, not whether seasonings made with acid-hydrolysed vegetable protein may be sold. Japan's JAS 1703, by contrast, still counts the mixed-brewing (kongō jōzō) and blending (kongō) methods, which use amino-acid liquid, as soy sauce; only the top grade of koikuchi, usukuchi, tamari and shiro must be fully brewed. {#ch8.p4}

What the model cannot capture: the temperatures and times of low-salt solid-state fermentation vary greatly between producers. I have not found a typical value that can be cited directly, so it is not included in the model. How much faster it is than high-salt liquid-state fermentation rests only on one study's statement, as given in the table. {#ch8.limit .take}
:::

::: strings
ch8.st.early: Still in the lactic acid bacteria stage
ch8.st.mid: Yeast just getting going
ch8.st.late: Yeast stage more than half done
ch8.unit.d: {v} days
ch8.say.early: Pressed on day {day}: pH still at {pH}, the relay is still on its first runner, alcohol {e}, and the yeast stage has not started at all.
ch8.say.mid: Pressed on day {day}: pH {pH}, yeast just getting going (it reaches the halfway point only on day {dY}), and alcohol only {e}.
ch8.say.late: Pressed on day {day}: pH {pH}, alcohol {e}; the browning so far equals about {b} days at 25 °C (at an activation energy of 109 kJ/mol; Chapter 5 shows how uncertain this is).
:::

## Salt, but more than salt {#ch9.title}

::: prose ch9
The saltiness of soy sauce is part of how it is brewed: to stop anything other than the lactic acid bacteria and yeast from growing, the brine has to be very strong. Several Japanese soy sauces contain about 5.1–6.3 g of sodium per 100 g (about 3.3 g for the reduced-salt type), and usukuchi is in fact saltier than koikuchi. {#ch9.law .law}

Japanese koikuchi brine is about 22–23% salt when it goes into the tank, and the finished product contains about 17–18% salt (figures like these are usually per 100 mL; the food table below is per 100 g, where koikuchi has 14.5 g, mainly because soy sauce is denser than water). Why so salty? Using the same formula as in Chapter 4, pure brine at 17% by mass has a water activity of about 0.873, lower than the minimum needed for growth by most pathogens, though not all (for the minimum for each organism, see <a href="../why-fermented-tofu-tastes-good/#ch4">chapter 4 of the fermented tofu essay</a>). The model of Chapter 4 also shows the other side: with too much salt, even the needed lactic acid bacteria cannot grow. {#ch9.p1}
:::

::: prose ch9-2
### How much sodium is in a spoonful {#ch9.model.title}

Data: the Japanese Standard Tables of Food Composition (8th revised edition), 2023 supplement, sodium and salt-equivalent values per 100 g, scaled by weight. These are Japanese soy sauces; they do not stand for Chinese light or dark soy sauce or for any brand. Quantities are by mass, not volume, because I have not verified the density of soy sauce. {#ch9.model.how .how}
:::

::: strings
ch9.model.aria: Bar chart of sodium in the chosen amount of four Japanese soy sauces
ch9.ctl.style: Type
ch9.style.koiku: koikuchi
ch9.style.usu: usukuchi
ch9.style.tamari: tamari
ch9.style.gen: reduced-salt koikuchi
ch9.ctl.g: Amount used
ch9.read.na: Sodium
ch9.read.salt: Salt equivalent
ch9.read.per: Sodium per 100 g
:::

::: prose ch9-3
According to the table, sodium per 100 g is: koikuchi 5700 mg, usukuchi 6300, tamari 5100, reduced-salt koikuchi 3300. 15 g of koikuchi contains about 855 mg of sodium, and 15 g of usukuchi about 945 mg. **The “light” in usukuchi refers to colour, not to saltiness**: its salt equivalent is 16.0 g, higher than koikuchi's 14.5 g. In the US Department of Agriculture's data, one Japanese-style soy sauce has 5490 mg of sodium per 100 g, in the same range as the Japanese figures. {#ch9.p2}

It is often said that soy sauce does not taste as harsh as brine of the same strength, and the usual explanation is that acids, glutamate, sugars and aromas change how saltiness is perceived. Sensory studies on this point do not agree, and I have not verified any result that can be cited, so the page neither confirms the claim nor gives figures. One route to reduced-salt soy sauce is to brew at a lower salt level directly, but then a different means is needed to hold back spoilage microbes (one of the methods listed in a review is replacing part of the salt with potassium chloride; beyond about one-tenth of replacement, it begins to taste bitter). {#ch9.p3}

This chapter covers only content and mechanisms and is not dietary advice; for each brand's content, the nutrition information on the package takes precedence. {#ch9.limit .take}
:::

::: strings
ch9.unit.mg: {v} mg
ch9.unit.g: {v} g
ch9.cv.x: Sodium (mg)
ch9.say: {g} g of {s} soy sauce contains about {na} mg of sodium, equivalent to about {c} g of salt.
:::

## What is still unclear {#ch10.title}

::: prose ch10
The broad outline of soy sauce making is clear, but several key numbers have not been measured accurately, and these are exactly the places where the models in this essay depend most on tuned parameters. {#ch10.law .law}

- **The activation energy of soy sauce colour change.** Chapter 5 can only borrow 20–145 kJ/mol from other systems, and the conclusion shifts from “hours” to “months”. {#ch10.u1}
- **The pH range of yeast at medium salt levels.** The literature gives the two ends, at no salt and at 18% salt; the middle is this essay's linear interpolation, and the conclusion of Chapter 4 that the relay is “quick” at low salt depends on it. {#ch10.u2}
- **Which microbes actually do the work in traditional open-vessel brewing.** Microbial populations differ greatly between places and vats; this essay uses only two representatives. {#ch10.u3}
- **Kokumi (“richness”).** γ-glutamyl peptides bring a thick, long-lasting mouthfeel through the calcium-sensing receptor, and some of these peptides are more abundant in dark and higher-grade soy sauces; how much they contribute to the overall flavour is still under study. {#ch10.u4}
- **The parameters tuned on this page.** The growth rate, heat output and heat-loss coefficient in Chapter 2; the lactic acid bacteria's rate, acid yield, yeast rate, alcohol yield and minimum temperature in Chapter 4. The text gives the range over which the conclusions change when each is halved or doubled. {#ch10.u5}

### Three questions to ask next time you pick up a bottle of soy sauce {#ch10.use.title .sub3}

{.plain .qs}
1. **Does the raw material contain wheat, and how much?** More wheat means more sugar, so the yeast stage runs strongly, giving more alcohol and the aromas it brings (Chapters 3, 4 and 6). {#ch10.q1}
2. **What process and grade does the label state?** High-salt liquid-state or low-salt solid-state; amino-acid nitrogen counts all free amino groups, and under the new edition of the standard, in force from 1 December 2026, added MSG shall not affect the grade and ammonium has a cap (Chapters 7 and 8). {#ch10.q2}
3. **Where do you keep it once opened?** The colour change depends on temperature and air together; cold slows the reaction, but by how much depends on an activation energy that nobody has measured accurately for soy sauce (Chapter 5). {#ch10.q3}

Soy sauce is savoury, aromatic and dark because it is divided into three stages: *koji mould* makes, over two or three days, enzymes that cut protein and starch, and then dies; in strong brine, *lactic acid bacteria* first eat sugar and make acid to bring the pH down, and only then can *yeast* take over and make alcohol and aroma; the amino acids cut out and the sugar from the wheat then slowly turn brown through the *Maillard reaction*, and the final heating may push this step forward a great deal all at once (how far depends on the activation energy). A “soy sauce” made in a few days skips the enzymes and microbes and uses hydrochloric acid to cut the protein directly, which is why it is fast; under current Chinese rules it may no longer be called soy sauce. {#ch10.sum .sum tag=div}

Related pages: <a href="../why-fermented-tofu-tastes-good/">Why Fermented Tofu Tastes Good</a> · <a href="../../../biology/cells/enzymes/">Enzymes: How They Work, What Affects Them, Enzyme Units</a> · <a href="../../../biology/ecology/logistic-growth/">S-Shaped Growth Curve: Logistic vs Exponential (J-Curve)</a> · <a href="../../../biology/ecology/population-ecology/">Population Ecology · Growth Reshaped by Feedback</a> · <a href="../../../chemistry/reactions/activation-energy/">Activation Energy: Definition, Diagram and Arrhenius Equation</a> · <a href="../../../chemistry/reactions/reaction-rates/">Reaction Rates · Counting Successful Collisions</a> · <a href="../../../chemistry/solutions/ph-scale/">The pH Scale</a> · <a href="../../../chemistry/solutions/acid-base-equilibrium/">Acid–Base Equilibrium · Molecules Move Both Ways</a> · <a href="../../../chemistry/solutions/buffer-capacity/">Buffer Solutions: How They Work, pH Formula and Examples</a> · <a href="../../../chemistry/solutions/titration-curves/">Titration Curve Explained: Equivalence Point, pKa, Indicator</a> · <a href="../../../chemistry/solutions/dissolution-saturation/">Dissolution &amp; Saturation</a> {#ch10.links style="margin-top:2em"}
:::

::: prose footer
<p>**Main sources** (for the source of each figure and what was checked, see BRIEF.md in this directory): Ito &amp; Matsuyama, <i>J Fungi</i> 2021 (microbes and processes of Japanese soy sauce, PMC8399179); Devanthi &amp; Gkatzionis, <i>Food Res Int</i> 2019 (review of soy sauce fermentation); Justé et al., “Genus <i>Tetragenococcus</i>”; <i>J Fungi</i> 2021 review of miso and koji (PMC8307815); Membré et al., <i>Appl Environ Microbiol</i> 1999; Zhou et al., <i>Molecules</i> 2019 (Cantonese soy sauce, PMC6514843); Diez-Simon et al., <i>J Agric Food Chem</i> 2020 (PMC7581291); Zheng et al., <i>Foods</i> 2024 (PMC10969990); <i>Foods</i> 2025 review of the Maillard reaction (PMC12154226); Hashiba, <i>Agric Biol Chem</i> 1972; Rosso et al. 1993, 1995; Zwietering et al. 1992; Pitzer &amp; Mayorga 1973; US Department of Agriculture FoodData Central; Japanese Standard Tables of Food Composition (8th revised edition), 2023 supplement; GB/T 18186-2025, GB 2717-2018, GB 2762-2025, JAS 1703.</p><p>This page was written by an AI and is not dietary advice. <a href="../../../">Back to the knowledge index</a></p> {#footer .wrap tag=div}
:::

::: strings
list.sep: ", "
unit.d: days
unit.h: hours
unit.min: minutes
:::
