---
lang: en
title: Why Do We Have Leap Years? How Solar and Lunar Calendars Work · A Hands-on Essay
desc: A year is 365.2422 days, so calendars add leap days or leap months. See how the Gregorian, Islamic, Hebrew and Chinese calendars and the 24 solar terms work.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
none: none
u.years: {v} years
u.days: {v} days
u.hours: {v} hours
u.deg: {v}°
u.date: {d} {m} {y}
u.md: {d} {m}
u.leap: leap {m}
u.lunar: day {d} of {m}, Chinese year {y}
u.and: " and "
u.sep: ", "
mon.1: January
mon.2: February
mon.3: March
mon.4: April
mon.5: May
mon.6: June
mon.7: July
mon.8: August
mon.9: September
mon.10: October
mon.11: November
mon.12: December
wd.0: Sunday
wd.1: Monday
wd.2: Tuesday
wd.3: Wednesday
wd.4: Thursday
wd.5: Friday
wd.6: Saturday
lm.1: month 1
lm.2: month 2
lm.3: month 3
lm.4: month 4
lm.5: month 5
lm.6: month 6
lm.7: month 7
lm.8: month 8
lm.9: month 9
lm.10: month 10
lm.11: month 11
lm.12: month 12
ld.1: 1
ld.2: 2
ld.3: 3
ld.4: 4
ld.5: 5
ld.6: 6
ld.7: 7
ld.8: 8
ld.9: 9
ld.10: 10
ld.11: 11
ld.12: 12
ld.13: 13
ld.14: 14
ld.15: 15
ld.16: 16
ld.17: 17
ld.18: 18
ld.19: 19
ld.20: 20
ld.21: 21
ld.22: 22
ld.23: 23
ld.24: 24
ld.25: 25
ld.26: 26
ld.27: 27
ld.28: 28
ld.29: 29
ld.30: 30
term.0: Spring Equinox
term.15: Clear and Bright
term.30: Grain Rain
term.45: Start of Summer
term.60: Grain Buds
term.75: Grain in Ear
term.90: Summer Solstice
term.105: Minor Heat
term.120: Major Heat
term.135: Start of Autumn
term.150: End of Heat
term.165: White Dew
term.180: Autumn Equinox
term.195: Cold Dew
term.210: Frost’s Descent
term.225: Start of Winter
term.240: Minor Snow
term.255: Major Snow
term.270: Winter Solstice
term.285: Minor Cold
term.300: Major Cold
term.315: Start of Spring
term.330: Rain Water
term.345: Insects Awaken
:::

# Why Do We Have Leap Years? How Solar and Lunar Calendars Work {#hero}

::: strings
kicker: Earth & Space · Astronomy · A hands-on essay
:::

A year is not a whole number of days, and neither is a month.<br>So how does any calendar work? {.sub}

**We have leap years because the seasons take about 365.2422 days to come round, and a calendar can only count whole days.** The spare quarter of a day is saved up and paid out as 29 February, almost every four years. The Moon makes a second problem. Twelve cycles of its phases take only about 354 days, some 11 days less than a year. Calendars answer in three ways. A solar calendar, like the Gregorian one, keeps the seasons and lets go of the Moon. A lunar calendar, like the Islamic one, keeps the Moon and lets its months travel through the seasons. A lunisolar calendar, like the Chinese and Hebrew ones, keeps both, and pays with a leap month every two or three years. Chapters 1 to 4 follow the leap day from Rome to 1582 and after. Chapters 5 and 6 look at the Islamic and Hebrew calendars. Chapters 7 to 9 work through the Chinese calendar: its months, the 24 solar terms and the leap month. Chapter 10 covers what is still unsettled, and Chapter 11 is a converter you can use. {.lead}

This essay was written by an AI. Dates, rules and years were checked against the sources listed at the end while writing. The models are computed live by code on this page. The Chinese calendar conversion was compared day by day with the tables published by the Hong Kong Observatory, from 1929 to 2100, in Beijing time. Three things are worth having first: the Earth [[day-night-rotation#step2|turns once and gives us day and night]], the Moon [[moon-phases#step2|runs through its phases in about 29.5 days]], and the seasons come from [[seasons-orbit#step1|a tilted axis]]. {.note}

## Why do we have leap years? Because a year has almost a quarter of a day left over {#ch1}

::: strings
toc: Why do we have leap years?
:::

The seasons take 365.2422 days to come round. A calendar can only use whole days, so the leftover is saved until it makes one more day. {.law}

Suppose your bus fare is 3.24 a day but you can only pay in whole coins. You pay 3 each time, and the debt grows. After a few days you have to hand over an extra coin. A leap year does the same thing, except that the debt is time.

A day here is the time from one moment when the Sun is highest to the next. A year is one full round of the seasons: from one spring equinox to the next, 365.2422 days on average. The extra 0.2422 of a day is about {=ch1.h} hours and {=ch1.m} minutes. If every year had 365 days, the equinox would come almost 6 hours later by the calendar after one year, and almost a day later after four. After a century it would be {=ch1.none} days late.

::: diagram dg-quarter keys=dg.quarter
cap: Fig. 1  Four years’ leftovers laid end to end fall just short of a whole day. The horizontal scale is true.
aria: Four rows of bars. Each year adds 0.2422 of a day after the last one. Together they almost fill one day but leave a small gap.
y1: Year 1
y2: Year 2
y3: Year 3
y4: Year 4
sum: Four years: 0.9688 of a day
day: one whole day →
:::

One extra day every four years makes the average year 365.25 days. That is close, but slightly too much, because four leftovers do not quite fill a day. The excess grows to a full day in about {=ch1.j} years. So there are two patches: a year divisible by 100 gets no leap day, unless it is also divisible by 400. That gives {=ch1.l400} leap years in every 400, and an average year of 365.2425 days. This is why 1900 was not a leap year and 2000 was.

::: lab ch1-model
model.title: Change the leap year rule and see how far the seasons slip
model.how: Start with “every 4 years” and drag to 4,000 years. Then switch to today’s rule. On the green dashed line, seasons and calendar agree exactly.
rule.lbl: Rule
rule.none: never
rule.four: every 4 years
rule.hundred: skip centuries
rule.full: keep every 400th (today)
ctl.n: Years gone by
cv.aria: Line chart. Across: years. Up: how many days later or earlier the same season falls by the calendar
cv.x: years
cv.y: days late (minus = early)
read.y: average year (days)
read.l: leap days added
read.e: the equinox has moved
read.p: one day off after about
say.ok: After {n} years the equinox has moved by only <em>{d} days</em> in the calendar. The seasons have stayed put.
say.late: After {n} years the equinox comes <em>{d} days later</em> in the calendar. The calendar runs too fast and the seasons fall behind.
say.early: After {n} years the equinox comes <em>{d} days earlier</em> in the calendar. Too many leap days have made the calendar slow.
:::

Look at the saw teeth: the debt grows in ordinary years and is paid back when a leap day arrives. No leap year rule can make a single year fit. It can only make the long-run average fit. In mathematical terms, a simple fraction is standing in for a number that never comes out even.

The model takes the year as 365.2422 days for ever. In fact the day and the year both change very slowly, as Chapter 10 explains. The average time from spring equinox to spring equinox also differs by about half a minute from the time between winter solstices, and that is ignored here. {.take}

## Why don’t 12 lunar months make a year? {#ch2}

::: strings
toc: Why don’t 12 months make a year?
:::

The Moon’s phases repeat in about 29.53 days, and twelve rounds fall about 11 days short of a year. A calendar can follow the Sun, follow the Moon, or follow both at a price. {.law}

Imagine counting birthdays by the Moon: you turn a year older every twelve full Moons. In the first year your birthday comes 11 days early. After three years it is more than a month early. After about seventeen years a summer birthday has moved into winter.

The sum is 12 × 29.5306 = {=ch2.y12} days, which is {=ch2.gap} days less than 365.2422. Turn it round, and a year holds {=ch2.ratio} months, which is not a whole number either. Day, month and year come from three separate motions: the Earth spinning, the Moon going round the Earth until it catches up with the Sun’s direction, and the Earth going round the Sun. Nothing forces them into a neat ratio.

::: diagram dg-three keys=dg.three
cap: Fig. 2  Three solutions. None of them is the correct one. They protect different things.
aria: Three rows. The solar calendar has a Sun, the lunar calendar a crescent, and the lunisolar calendar both, each with what it keeps and what it gives up.
sun: Solar (Gregorian)
sun1: Keeps: dates of the seasons
sun2: Gives up: phases of the Moon
moon: Lunar (Islamic)
moon1: Keeps: months that follow the Moon
moon2: Gives up: a fixed season
both: Lunisolar (Chinese, Hebrew)
both1: Keeps: the Moon and the seasons
both2: Price: some years have 13 months
:::

The Gregorian calendar still has “months”, but they no longer follow the Moon. They are simply twelve slices of the year, 28 to 31 days long, and a full Moon can fall on any date.

To keep both Moon and seasons, a calendar has to add a whole month now and then. How often? The model below turns the question round and looks for a number of years that holds almost exactly a whole number of months.

::: lab ch2-model
model.title: How many years hold a whole number of months?
model.how: Drag the number of years and look for the short green bars. The shorter the bar, the better Moon and Sun line up again.
ctl.n: Years
cv.aria: Bar chart. Across: 1 to 40 years. Up: the mismatch in days between the nearest whole number of months and that many years
cv.x: years
cv.y: months minus years (days)
read.x: months in this time
read.m: nearest whole number
read.l: leap months needed
read.e: still off by
say.best: {n} years and {m} months differ by only <em>{e}</em>. On the same date after that long, the Moon looks almost the same.
say.good: {n} years and {m} months differ by <em>{e}</em>. Usable, but the error adds up fast.
say.bad: {n} years and {m} months differ by <em>{e}</em>. They do not line up.
:::

Up to 40 years, the best fit is 19 years: 235 months come within about {=ch2.e19} hours of them. Nineteen years of 12 months would have only 228, so 7 more are needed. This pattern of 7 leap months in 19 years returns in Chapters 6 and 9.

The figure 29.53 days is an average. The Moon’s orbit is not a circle, and the time from one new Moon to the next varies by many hours. In Chapter 7 this gives the Chinese calendar several long months in a row. {.take}

## Why is September the ninth month? How the months got their names {#ch3}

::: strings
toc: How did the months get their names?
:::

Our calendar comes from Rome, where the count once began in March. That is why a month named “seventh” now stands ninth. {.law}

In Latin, *septem* is seven, *octo* eight, *novem* nine and *decem* ten. Yet September to December are months 9 to 12. Nobody miscounted. The start of the year moved.

According to the Romans’ own tradition, their first calendar began in March and had only ten months, with the winter left uncounted. January and February were added later. From 153 BC newly elected consuls took office on 1 January, and the year came to be counted from there. The names stayed.

::: diagram dg-roman keys=dg.roman
cap: Fig. 3  The number inside each name and the month’s place today are two apart. July and August were once “fifth” and “sixth”.
aria: A table of six Latin month names. The numbers in the names run from 5 to 10, and their places today from 7 to 12.
h1: Latin name
h2: It means
h3: Place today
n1: The two in blue were renamed:
n2: for Julius (July) and Augustus
:::

A year in the Roman Republic had 355 days, and the priests were supposed to insert an extra month from time to time. Because people decided, it was often forgotten, and sometimes bent to lengthen or shorten a term of office. By the time Julius Caesar held power, the calendar was about three months away from the seasons. In 46 BC he put the missing days back, and that year lasted 445 days. From 45 BC Rome used a solar calendar with a leap day every fourth year: the **Julian calendar**.

It went wrong at first. The priests counted both ends of the interval and added a leap day every third year. Augustus later had leap days suspended until the surplus was used up, and the calendar ran properly from about AD 8. In 44 BC, the year Caesar was killed, his birth month, Quinctilis, was renamed Julius. In 8 BC Sextilis became Augustus.

You may have heard that Augustus stole a day from February because his month had only 30. The story does not hold up. August already had 31 days from Caesar’s reform, when it was still called Sextilis. The tale is usually traced to Sacrobosco, a scholar of the thirteenth century. February was short already: it had 28 days in the older calendar.

What we know of the first ten-month calendar comes from Roman authors writing much later. No calendar from that time survives, so treat it as tradition. {.take}

## What happened to the ten lost days of 1582? {#ch4}

::: strings
toc: What happened to the lost days?
:::

The Julian year was about 11 minutes too long. The reform of 1582 did two things: it dropped the ten days that had piled up, and it left out three leap days in every 400 years. {.law}

If a watch gains one second a day, you hardly care. If it has been running for more than a thousand years, you need to do two things: set the hands back, and slow the movement down a little. The Gregorian calendar did both.

The reason was Easter. The church’s rule takes 21 March as the equinox. Easter is the first Sunday after the first church full Moon that falls on or after that date, and both equinox and full Moon come from tables, not from the sky. In the twelve and a half centuries since the Council of Nicaea in 325, the Julian calendar had built up {=ch4.drift} days of error. The real equinox had slipped back to about 11 March.

In February 1582 Pope Gregory XIII issued the bull *Inter gravissimas*. Ten days were removed from October that year: the day after 4 October was 15 October. From then on, only one century year in four would be a leap year. That is the full rule from Chapter 1, and it needs roughly three thousand years to go wrong by a day.

::: diagram dg-oct keys=dg.oct
cap: Fig. 4  October 1582 in Italy, Spain and some other places. The dates jump, but the week does not break: the 4th was a Thursday and the 15th a Friday.
aria: A calendar page for October 1582 with only the 1st to the 4th and the 15th to the 31st. The days of the week run on without a gap.
t: October 1582
w0: Su
w1: Mo
w2: Tu
w3: We
w4: Th
w5: Fr
w6: Sa
n: No 5th to 14th
:::

Other places changed at other times. The later the change, the more days had to go, because 1700, 1800 and 1900 were still leap years in the Julian calendar. Britain dropped 11 days in 1752 and Russia 13 in 1918. China took the Gregorian calendar as its official one in 1912, while people went on using the traditional calendar for festivals.

::: diagram dg-adopt keys=dg.adopt
cap: Fig. 5  When some places adopted the Gregorian calendar, with time drawn to scale. China had used its own lunisolar calendar, so there were no days to drop.
aria: Timeline: Italy and others in 1582, Britain in 1752, China in 1912, Russia in 1918, Greece in 1923.
it: 1582 Italy and others, −10 days
uk: 1752 Britain, −11 days
cn: 1912 China, official use
ru: 1918 Russia, −13 days
gr: 1923 Greece, −13 days
:::

So when you read history, check which calendar a date belongs to. Russia’s October Revolution took place on 25 October 1917 in the Julian calendar, which was already 7 November in the Gregorian one.

It is often said that crowds in England rioted in 1752, shouting “Give us our eleven days” because they thought their lives had been shortened. The historian Robert Poole looked into it, and no record of such riots from the time has turned up. The story rests mainly on a painting by Hogarth from 1755, which shows the slogan on a placard, and on a satirical journal. The real trouble was money: how to count rents, wages and taxes. The Treasury moved its payment days eleven days later so that each term kept its full length, and that is why the British tax year still ends on 5 April.

The Gregorian calendar is neither the only good solution nor the most exact. Its strength is that the rule is short and needs no observation, so anyone can work out dates centuries ahead. Many Eastern churches still calculate Easter by Julian methods. {.take}

## Why does Ramadan move about 11 days earlier each year? {#ch5}

::: strings
toc: Why does Ramadan move each year?
:::

The Islamic calendar has twelve months every year, each following the Moon, and no leap month. Its year is about 354 days long, so Ramadan slowly travels through all four seasons. {.law}

In 2026 Ramadan began in the middle of February. Ten years later it will fall in autumn. Someone who lives to old age will have fasted in every season, through long summer days and short winter ones. And no part of the world always gets the longest days, because the month moves on.

This is not a mistake but a choice. The Qur’an gives the number of months as twelve (9:36). The next verse condemns shifting the sacred months about, and many scholars take it to rule out leap months. Once the Moon is kept, the seasons are let go. The gap of {=ch2.gap} days a year carries a month right round the seasons in about {=ch5.round} solar years.

A day in the Islamic calendar begins at sunset. By tradition a new month begins when the thin young crescent is seen in the evening. Note that this is not the same as the astronomer’s new Moon. At that moment the Moon lies in the Sun’s direction and cannot be seen at all. It usually takes about another day before anyone can spot it.

::: diagram dg-cres keys=dg.cres
cap: Fig. 6  Why you have to wait for the second evening. Left: the Moon is too close to the Sun and sets with it. Right: the Moon has moved away and shows as a thin crescent after sunset. Schematic, not to scale.
aria: Two sunset scenes. Left: the Sun has just set and the Moon is by the horizon too, out of sight. Right: a thin crescent hangs in the sky after sunset.
a: Evening of new Moon
a2: nothing to see
b: The next evening
b2: perhaps a crescent
:::

Whether it can be seen depends on the weather, the place, how far the Moon has moved from the Sun, and the observer. So people may not know until the evening of the 29th whether a month will have 29 days or 30, and places can differ. In 2026 Saudi Arabia, the United Arab Emirates and others began Ramadan on 18 February. Egypt, Turkey, Pakistan and others began on 19 February. Nobody had made an error. Communities use different methods: some rely on local sighting, some accept witnesses from elsewhere, and some calculate.

When dates are needed in advance, people use a calculated calendar. An old method is the **tabular calendar**: odd months have 30 days, even months 29, and in 11 years out of every 30 the last month gets an extra day. Its average month fits the Moon very well, but a particular month can be a day or two away from the date that is announced. Saudi Arabia’s Umm al-Qura calendar is calculated for Mecca, and the authorities can still adjust Ramadan and other religious months after reports of a sighting.

The model in Chapter 6 uses the tabular calendar, only to show how the year moves through the seasons. It cannot tell you when Ramadan begins where you live. For that, follow your local religious authority. For when and where the major world religions began, see [[how-religions-spread#ch2|Major World Religions, chapter 2]]. {.take}

## How does the Hebrew calendar keep Passover in spring? {#ch6}

::: strings
toc: How does the Hebrew calendar work?
:::

The Hebrew calendar takes its months from the Moon and adds 7 leap months in a fixed cycle of 19 years, which keeps Passover in the northern spring. {.law}

Passover belongs to the month of Nisan and to spring. With no leap months it would slide into winter within a few years. So months have to be added.

In early times a month began when witnesses reported the new crescent and a religious court declared it. Later the calendar was calculated. Tradition credits Hillel II, in the fourth century, with the fixed rules, although how they took shape is not fully known. They have two layers:

- **Leap years are fixed.** In every 19 years, years 3, 6, 8, 11, 14, 17 and 19 have a second month of Adar and 13 months in all. {#b1}
- **New Year’s Day follows an average Moon.** Months are added up at 29 days, 12 hours and 793 “parts” each, with 1,080 parts to the hour, to find the average new Moon that opens the year. If it falls at noon or later, New Year’s Day moves to the next day. Nor may New Year’s Day be a Sunday, Wednesday or Friday. Wednesday or Friday would put Yom Kippur right beside the Sabbath, and Sunday would put the seventh day of Sukkot on it. Two rarer rules prevent years of a forbidden length. {#b2}
- **The other months have set lengths.** Counting from Tishri, the month New Year’s Day opens, only the second and third months can gain or lose a day. So a year has 353, 354 or 355 days, or 383, 384 or 385. {#b3}

::: diagram dg-nine keys=dg.nine
cap: Fig. 7  The 19-year Hebrew cycle. Top left in each box: which year it is. Bottom right: how many months it has.
aria: Nineteen boxes in four rows. Years 3, 6, 8, 11, 14, 17 and 19 have 13 months and the rest have 12.
a: Violet: 7 leap years of 13 months
b: The other 12 years have 12 months
:::

Seven in nineteen was not the discovery of one people. The Babylonians were using it regularly by about the fifth century BC. The Greeks called it the **Metonic cycle**, after Meton, an astronomer of 432 BC. China used it too, under the name *zhang*. In the model of Chapter 2 it appeared by itself: anyone who counts Moon and Sun carefully runs into 19.

::: lab ch6-model
model.title: Three new years on one solar year
model.how: Each dot is one new year. Drag the year and see which colour keeps sliding and which only jumps about inside a narrow band.
ctl.y: Gregorian year
cv.aria: Scatter chart. Across: the 12 Gregorian months. Down: 41 years. Dots in three colours mark the new years of three calendars
cv.x: Gregorian month
cv.zh: Chinese New Year
cv.heb: Rosh Hashanah
cv.isl: Islamic New Year
read.z: Chinese New Year
read.h: 1 Tishri (Hebrew)
read.i: 1 Muharram (tabular)
say: From {a} to {b}, Chinese New Year stays within a band of <em>{z} days</em> and Rosh Hashanah within <em>{h} days</em>. The Islamic New Year visits the whole year.
:::

The green dots slide steadily, which is the choice described in Chapter 5. Gold and violet take two or three steps and jump back one: years of twelve months pull them early, and a leap month pushes them back.

On average a Hebrew year is {=ch6.year} days, slightly longer than the solar year, by about one day in {=ch6.per} years. Its festivals are drifting very slowly towards summer. A fixed cycle is easy to work out, but it cannot correct itself. The Chinese calendar went another way. It does not follow a cycle by heart; it looks at the Sun and Moon again every year.

Days in the Hebrew and Islamic calendars begin in the evening. The chart marks the Gregorian date of the daylight part, and the festival itself starts at sunset the day before. The Hebrew dates come from the rules coded on this page and were checked against a separate program for 1929 to 2100. {.take}

## Is the Chinese calendar a lunar calendar? How its months begin {#ch7}

::: strings
toc: How do Chinese months begin?
:::

The day on which the new Moon happens, by Beijing time, is day 1 of a Chinese month. The month lasts until the next such day. {.law}

The Chinese calendar is often called lunar, as if it followed only the Moon. It is lunisolar: the months follow the Moon and the year follows the Sun. Its rules are now written down in a national standard, GB/T 33661-2017, drafted by the Purple Mountain Observatory of the Chinese Academy of Sciences. This chapter takes the Moon’s part first.

The **new Moon** in the astronomer’s sense is the moment when Moon and Sun lie in the same direction in the sky (the same ecliptic longitude, a term Chapter 8 explains). The Moon’s [[moon-phases#step0|lit half then faces away from us]], and we cannot see it. It is a single instant, the same for the whole world. But a calendar needs a day, so it must say whose clock counts. The Chinese calendar uses Beijing time, eight hours ahead of UTC, with days that begin at midnight.

Then the rule is simple. If the new Moon falls at any time in that day, at dawn or late at night, the whole day is day 1.

::: diagram dg-night keys=dg.night
cap: Fig. 8  The new Moon of February 2007. Clocks one hour apart gave it different dates, so Vietnam celebrated the new year a day before China. The horizontal scale is true, and the red line is midnight.
aria: Two strips of time with midnight as a line down the middle. The same new Moon falls after midnight on the 18th in Beijing and before midnight on the 17th in Vietnam.
t: One instant, two dates
cn: Beijing time, 00:14
vn: Vietnam time, 23:14
d17: 17 Feb
d18: 18 Feb
mid: midnight
:::

**Long and short months are not arranged in advance.** New Moons are 29.53 days apart on average, which comes to 29 or 30 calendar days. A month of 30 is called long and one of 29 short. Because the Moon moves sometimes faster and sometimes slower, the two do not always alternate. From October 1990 to February 1991 there were four long months in a row. Whether a month has a day 30 must be calculated, and the same month may have one this year and not the next.

**The Moon is not always fullest on day 15.** Day 1 is set by the new Moon, but the full Moon has to wait for another half circuit, and that half can be longer or shorter. One count of the full Moons from 1984 to 2049 found day 16 the most common, then day 15, with some on days 14 and 17.

Beijing standard time has been used for this only since 1929. Older official calendars used Beijing’s local time, about 14 minutes behind, so a few of their months differ by a day. That is why the converter here starts in 1929. {.take}

## What are the 24 solar terms? Marks on the Sun’s path {#ch8}

::: strings
toc: What are the 24 solar terms?
g.0: day and night about equal
g.15: skies clear, land bright
g.30: rain feeds the grain
g.45: summer begins
g.60: wheat grains fill out
g.75: harvest wheat, plant rice
g.90: longest day in the north
g.105: heat begins
g.120: about the hottest time
g.135: autumn begins
g.150: heat fades
g.165: dew at night
g.180: day and night about equal
g.195: the dew turns cold
g.210: first frosts
g.225: winter begins
g.240: snow begins
g.255: more snow
g.270: shortest day in the north
g.285: cold begins
g.300: about the coldest time
g.315: spring begins
g.330: rain begins
g.345: thunder wakes sleeping insects
:::

The solar terms have nothing to do with the Moon. Divide the Sun’s yearly path round the sky into 24 parts of 15 degrees. Each time the Sun reaches a mark, a solar term begins. {.law}

The Qingming festival, on the term Clear and Bright, almost always falls on 4 or 5 April. In the Chinese calendar it can be in month 2 or month 3. The reason is simple. The solar terms belong to the Sun, and so does the Gregorian calendar, so the two agree.

As the Earth goes round the Sun, we see the Sun move slowly against the stars and complete one circle a year. That circle is the **ecliptic**. An angle along it, the **ecliptic longitude**, says where the Sun is. The spring equinox is 0°, the summer solstice 90°, the autumn equinox 180° and the winter solstice 270°. Put a mark every 15° and you have 24. The page on [[seasons-orbit#step1|the seasons]] shows why 90° means summer in the north.

::: lab ch8-model
model.title: Which solar term has the Sun reached?
model.how: Drag the date and watch the Sun move round the ring. Then look at the dots below: the number of days from each term to the next.
ctl.d: Day of the year
ctl.y: Year
cv.aria: Above, a ring with 24 marks and the Sun on it. Below, 24 dots for the number of days between one solar term and the next, from 14.7 to 15.7
cv.d0: 0°
cv.d90: 90°
cv.d180: 180°
cv.d270: 270°
cv.x: month in which the term begins
cv.y: days until the next term
read.l: Sun’s longitude (noon)
read.a: current term
read.b: next term
read.g: length of this step
say.on: {da} is <em>{a}</em>. Days until {b} ({db}): {d}.
say.in: We are in <em>{a}</em>, which began on {da}. Days until {b} ({db}): {d}.
say.hko: The Hong Kong Observatory’s table has <em>{d}</em>.
say.doubt: {a} comes within two minutes of midnight (calculated here as {da}). Published calendars may differ by a day.
:::

The dots do not lie on a straight line. In winter the Sun needs only {=ch8.min} days for a step, and in summer {=ch8.max}. The Earth’s orbit is slightly squashed. We are nearest the Sun in early January, and [[gravity-orbits#step3|nearer means faster]]. The difference looks small, but all the odd cases in Chapter 9 depend on it.

The 24 terms come in two kinds, one after the other. The 12 whose longitude is a multiple of 30° are the **major terms**, *zhongqi* in Chinese: Rain Water, Spring Equinox, Grain Rain and so on. The 12 between them are the **minor terms**. Remember the major ones, because they decide the leap month.

::: html dg-terms
ch8.tb.cap: The 24 solar terms. The dates are the earliest and latest in 1929 to 2100, written month/day, Beijing time. Major terms are in gold.
ch8.tb.n: Solar term
ch8.tb.g: Roughly
ch8.tb.l: Longitude
ch8.tb.d: Dates
:::

The solar terms began in the Yellow River region, and their names describe the weather and farm work there. In 2016 UNESCO added them to its list of intangible cultural heritage. In subtropical Guangzhou you will usually see no snow at Major Snow, and in the southern hemisphere the “Winter Solstice” is the longest day. The terms mark the Sun’s position, not the local forecast.

Before 1645 Chinese calendars simply divided the year into 24 equal lengths of time, about 15.2 days each. The reform of 1645 switched to the Sun’s true position, as in the model above. In older records a term can be a little over two days away from where today’s method puts it. The direction of the Earth’s axis slowly turns as well; see [[what-causes-ice-ages#ch3|What Caused the Ice Ages?, chapter 3]]. {.take}

## How is the Chinese leap month chosen? {#ch9}

::: strings
toc: How is the leap month chosen?
:::

Start with the month that holds one winter solstice and count up to, but not including, the month that holds the next. If there are 13 months, one is a leap month: the first that contains no major solar term. {.law}

The Chinese year 2025 had two sixth months. Someone born in the second, the leap sixth month, will wait many years to meet it again. Who chose the sixth? Nobody. The positions of the Sun and Moon did.

Picture two rows of fence posts with different spacing. One row is the major terms, 30.44 days apart on average. The other is the new Moons, 29.53 days apart. The spacing of the terms is wider, so each month the term falls almost a day later in the month. In the end it slips past the last day, and one month is left with no major term at all.

::: diagram dg-leap keys=dg.leap
cap: Fig. 9  The leap sixth month of 2025. Dots are major terms, and dates are written month/day. The term comes later in each month, until the month starting on 25 July has none: Major Heat is over and End of Heat has not come.
aria: Five bars for months 5, 6, leap 6, 7 and 8. The bar for leap month 6 has no dot.
h1: Month and its day 1
h2: Major term
m5: Mo. 5
m6: Mo. 6
l6: Leap 6
m7: Mo. 7
m8: Mo. 8
no: none
:::

The national standard can be followed in four steps:

- **Find the solstice.** The month containing the winter solstice is month 11. {#b1}
- **Count.** How many months are there from this month 11 up to the next one? {#b2}
- **Twelve: add nothing,** even if one of them has no major term. {#b3}
- **Thirteen: one is a leap month.** It is the first with no major term, and it takes the number of the month before it. The second month after month 11, not counting a leap month, is month 1, and Chinese New Year is its first day. {#b4}

::: lab ch9-model
model.title: Find the leap month yourself
model.how: Each row is a Chinese month and each dot a major term, with the winter solstice in gold. The last row is the next month 11 and is not counted. Look at 2025 first, then 2033 and 2034. Then switch the rule to “no major term = leap” and see where it goes wrong.
rule.lbl: Rule
rule.std: national standard
rule.naive: no major term = leap
ctl.y: Count up to the solstice of
span: {a}–{b}
cv.aria: Thirteen or fourteen rows, one for each Chinese month. Dots show on which day of the month the major term falls. Months without one are marked in red
cv.month: Month
cv.track: day 1 → end
cv.mid: Term
cv.no: none
cv.leapq: leap?
read.n: months between solstices
read.e: months with no major term
read.l: leap month
say.leap: There are {n} months, so one is a leap month. The only one with no major term starts on {d}. It is <em>{l}</em>.
say.first: There are {n} months, so one is a leap month. {e} have no major term, and only the first counts: <em>{l}</em>, starting on {d}.
say.none: There are only {n} months and each has a major term. <em>No leap month.</em>
say.fake: There are only {n} months, so none is added. The one starting on {x} has no major term, but it is <em>not a leap month</em>.
say.hko: <em>Note:</em> the month starting here on {d} starts on {a} in the Hong Kong Observatory’s table. Its new Moon falls within two minutes of midnight.
say.doubt: <em>Note:</em> the new Moon of {d} falls within two minutes of midnight, so the official calendar may differ by a day.
say.wrong: The short rule fails here. Months between the solstices: {n}. Months with no major term: {e} (starting on {x}). <em>Calling every such month a leap month gives too many.</em>
:::

**Why does 2033 have a leap month 11?** In winter the Sun moves fast, and two major terms can be only about 29.4 days apart, less than a month. One month can then hold two of them, and another is left with none. Between August 2033 and March 2034 three months have no major term: month 8, leap month 11, and month 1 of the next year.

::: diagram dg-y33 keys=dg.y33
cap: Fig. 10  Autumn 2033 to spring 2034. Months 11 and 12 each hold two major terms, and three months hold none. Only the one with a red background is a leap month. Dates are month/day.
aria: Nine bars from month 7 to month 2 of the next year. Month 8, leap month 11 and month 1 have no dot. Months 11 and 12 have two each.
h1: Month and its day 1
h2: Major terms
m7: Mo. 7
m8: Mo. 8
m9: Mo. 9
m10: Mo. 10
m11: Mo. 11
l11: Leap 11
m12: Mo. 12
m1: Mo. 1
m2: Mo. 2
no: none
:::

Anyone who remembers only “no major term means leap” would turn month 8 into a leap month 7, and the winter solstice would no longer fall in month 11. Follow the four steps instead. Between the solstices of 2032 and 2033 there are only 12 months, so nothing can be added. The next stretch has 13, and the first month without a major term comes right after month 11. So it is **leap month 11**. Until the early 1990s Chinese calendars had this year wrong, and it was then corrected. It will be the first leap month 11 since the switch to the true Sun in 1645.

Leap months are not spread evenly. In summer the Sun moves slowly, the major terms are further apart, and a month is more easily left empty. From 1929 to 2100, leap months 4, 5 and 6 occur {=ch9.summer} times in all, leap months 9, 10 and 11 just {=ch9.winter} each, and leap months 1 and 12 never.

Seven leap months in 19 years is a result here, not a rule. The 172 Chinese years from 1929 to 2100 hold {=ch9.leaps} leap months, almost exactly that ratio, but which year and which month must be worked out afresh each time. {.take}

## What is still unsettled? Leap seconds, far-off dates and a shared Islamic calendar {#ch10}

::: strings
toc: What is still unsettled?
:::

The rules can be written down exactly, but the sky does not deal in whole numbers and the Earth does not spin evenly. So some dates far ahead cannot be fixed today. {.law}

### Settled {#h.est .sub3}

- **Leap seconds are ending.** In October 2026 the 28th General Conference on Weights and Measures decided that Coordinated Universal Time will run without breaks from 20 May 2027, and that it may differ from the Earth’s rotation by up to 3,600 seconds. No leap second should be needed for several centuries. Beijing time is Coordinated Universal Time plus 8 hours, so it too becomes a clock that no longer waits for the Earth. For how a second is defined now, see [[why-an-hour-has-sixty-minutes#ch10|Why Are There 60 Minutes in an Hour?, chapter 10]]. {#e1}
- **The Chinese calendar has a national standard.** It took effect in 2017 and was confirmed after a review in 2023. When a date depends on it, the time of a new Moon or solar term must be calculated to one second. {#e2}

### Not yet possible to fix {#h.open .sub3}

- **New Moons close to midnight.** In September 2057, September 2089 and August 2097 a new Moon falls within two minutes of midnight. The Hong Kong Observatory warns beside its tables that these months may be a day out. For 2057 and 2097 its tables are one day earlier than this page. Recomputed with the ephemeris of NASA’s Jet Propulsion Laboratory, and with no more leap seconds in Beijing time, the two new Moons come 44 seconds and 1 minute 49 seconds after midnight, which agrees with this page. Other calendar programs disagree among themselves. The official calendar issued for the year will decide. {#o1}
- **The length of the day.** The Earth’s spin is slowing very gradually, mainly because of [[what-causes-tides#ch9|friction from the tides]], with irregular changes on top. So “a day in three thousand years” in Chapter 4 is an estimate that assumes a constant day and year. It is not a prediction. {#o2}
- **One Islamic calendar for everyone.** In 2016 an international congress in Istanbul backed a single global calendar. In 2026 countries still began Ramadan on different days. Astronomy is only part of the question. The rest is who has the authority to declare a month, and whether the crescent must be seen. {#o3}

From 2017 on, this page holds the difference between clock time and uniform time at 69.184 seconds. That matches the notes of the standard’s drafters, who leave out leap seconds not yet announced. If the rules change again, the dates close to midnight will have to be recalculated. {.take}

## How do I find my Chinese calendar birthday? A converter {#ch11}

::: strings
toc: How do I find my lunar birthday?
:::

Convert your date of birth to the Chinese calendar, then look for the same month and day each year. Leap months and day 30 need a decision of their own. {.law}

::: lab ch11-model
model.title: Gregorian to Chinese date converter, 1929 to 2100
model.how: Change any box above or below and the other side follows. Then drag the year to see when that Chinese birthday falls in the Gregorian calendar.
f.g: Gregorian date
f.l: Chinese date
f.y: Year
f.m: Month
f.d: Day
f.leap: leap month
ctl.y: Birthday in the year
read.g: Gregorian
read.w: Weekday, Chinese month
read.l: Chinese calendar
read.b: Birthday that year
long: long month (30)
short: short month (29)
say.plain: {a} is <em>{l}</em>. The same day of {m} in Chinese year {y} is <em>{b}</em>.
say.leap: {a} is <em>{l}</em>. Chinese year {y} has no {m}, so the same day of {n} is used: <em>{b}</em>.
say.thirty: {a} is <em>{l}</em>. In Chinese year {y}, {n} has only 29 days, so <em>there is no day 30</em>.
say.badg: There is no such date in the Gregorian calendar. Check the month and day.
say.badl: That Chinese month has no such day in this year.
say.noleap: That month has no leap month in this year.
say.range: Out of range. This converter covers 1 January 1929 to 31 December 2100.
say.late: {a} is <em>{l}</em>. In Chinese year {y} that day already falls in 2101, <em>outside the range checked here</em>.
leapyes: Chinese year {y} has a {m}.
leapno: Chinese year {y} has no leap month.
alt.date: <em>Note: there are two answers here.</em> In the Hong Kong Observatory’s table, {a} is <em>{l}</em>.
alt.back: There, {l} falls on <em>{a}</em>.
alt.b: <em>Note:</em> in the Hong Kong Observatory’s table this birthday in Chinese year {y} is <em>{b}</em>, a day away from the answer here.
alt.bonly: <em>Note:</em> in the Hong Kong Observatory’s table that month of Chinese year {y} does have a day 30, and this birthday is <em>{b}</em>.
alt.nob: <em>Note:</em> in the Hong Kong Observatory’s table that month of Chinese year {y} has only 29 days, so there is no day 30.
alt.only: <em>Note:</em> in the Hong Kong Observatory’s table this day does exist: it is <em>{a}</em>.
alt.why: The reason is a new Moon within two minutes of midnight. Follow the official calendar issued for that year.
doubt: <em>Note:</em> a new Moon that sets one of these months falls within two minutes of midnight, so the official calendar may differ by a day.
:::

{.qs}
- **The two years do not start together.** If you were born in January or February, your Chinese year may be one less. On 1 January 2026, for example, it was still month 11 of Chinese year 2025. {#q1}
- **Born in a leap month?** The same leap month may not return for many years. Families differ on which day to keep in between. The converter uses the ordinary month of the same number, which is only one choice. {#q2}
- **Born on day 30?** In years when that month is short, there is no day 30. Whether you celebrate a day earlier or later is up to you. {#q3}
- **Your 19th birthdays often meet.** For births from 1929 to 2081, the Gregorian and Chinese birthdays 19 years later fall on the same day in {=ch11.same}% of cases, and within one day in {=ch11.near}%. The reason is the 19 years of Chapter 2. {#q4}
- **Dates close to midnight.** The converter will warn you, and where the Hong Kong Observatory’s table differs it gives both answers. For warnings after 2026, trust the official calendar published for that year. {#q5}
- **Ramadan, Passover and other holy days.** Ask your local religious authority or community. Do not use the models on this page. {#q6}

How the check came out: every day from 1929 to 2100 was compared with the Hong Kong Observatory’s tables. All agree except for one month start in 2057 and one in 2097, each a day apart. One solar term differs, the spring equinox of 2084, which falls less than a minute from midnight. Major Cold in 1979 works out at about 6 seconds before midnight with a high-precision ephemeris, but calendars at the time printed the next day, and this page follows them. For dates before 1929, use a historical table. {#p.check}

In one sentence: days, months and years do not divide evenly, so every calendar is a choice. The Gregorian keeps the Sun, the Islamic keeps the Moon, and the Chinese and Hebrew keep both and pay with a leap month. {#sum .sum}

::: footer
**Sources.** Chinese calendar rules: national standard GB/T 33661-2017 (registry page of the National Public Service Platform for Standards Information; the official full text was not read; the clauses come from two accounts that agree, the Purple Mountain Observatory’s explanatory notes, read in a reprint, and ytliu0.github.io/ChineseCalendar); H. Aslaksen, “The Mathematics of the Chinese Calendar” (2010). Tables: Hong Kong Observatory, Gregorian-Lunar Calendar Conversion Tables and remarks, downloaded 23 December 2026, data from the Hong Kong Observatory and DATA.GOV.HK. Solar terms: Hong Kong Observatory; UNESCO intangible heritage list (2016). Leap years, calendars, Easter, crescent visibility, Moon phases and seasons: US Naval Observatory. The reform: *Inter gravissimas* (1582) in English translation; C. Tøndering’s calendar pages; Wikipedia on the Julian calendar and on the British Act of 1750, which cites R. Poole, *Past & Present* 149 (1995). Roman calendar: Encyclopaedia Romana, University of Chicago. Islamic calendar: R. H. van Gent (Utrecht University); Qur’an 9:36–37; Al Jazeera, 18 February 2026; news reports of the 2016 Istanbul congress. Hebrew calendar: Jewish Virtual Library; C. Tøndering. Babylonian calendar: Livius.org. Vietnamese new year: Hồ Ngọc Đức. Leap seconds: BIPM, Resolution 5 of the 28th CGPM.

**Models.** Chapters 1 and 2: mean tropical year 365.2422 days, mean synodic month 29.530589 days. Chapter 6: tabular Islamic calendar with 11 leap years in 30, and the fixed Hebrew rules. Chapters 7 to 11: the Sun from the leading terms of VSOP87 with precession, nutation and aberration; new Moons from J. Meeus, *Astronomical Algorithms*, chapter 49. The correction for the Earth’s rotation uses the polynomials of Espenak and Meeus before 1972 and the table of leap seconds after. Compared one by one with the DE440 ephemeris of the Jet Propulsion Laboratory for 1929 to 2100, new Moons are at most 17 seconds off and solar terms at most 55 seconds, and every one falls on the same day (Major Cold 1979 is then moved to match the printed calendars).

Written by Claude Code (claude-opus-5-6), with values checked against the sources above while writing. Independently reviewed and corrected by a separate Claude Code agent that took no part in the writing. For official dates, use the official calendars.
:::
