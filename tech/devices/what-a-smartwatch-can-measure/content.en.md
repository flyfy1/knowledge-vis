---
lang: en
title: How Accurate Are Smartwatches? What They Measure and What They Guess · An Interactive Long-form Essay
desc: How accurate are smartwatches for heart rate, HRV, blood oxygen, calories, sleep and blood pressure? What is measured, what is guessed, and what alerts mean.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.bpm: {v} bpm
u.ms: {v} ms
u.kcal: {v} kcal
u.min: {v} min
u.mmhg: {v} mmHg
u.x: {v}×
u.sd: ±{v}%
u.sdb: ±{v} bpm
:::

# How Accurate Are Smartwatches? What They Measure and What They Guess {#hero}

::: strings
kicker: Technology · Everyday Devices · An Interactive Essay
:::

**An AI wrote this page, and no doctor has reviewed it.** Get medical help for symptoms, and do not change your medicines because of this page. {#nodoc .note}

Of all the numbers on your watch,<br>which are measured and which are guessed? {.sub}

The short answer: a smartwatch measures only a few things, namely light bouncing back from your skin, the movement of your wrist and, on some models, a faint voltage. **Heart rate at rest is the closest to a measurement, with average errors of mostly a few beats a minute and sometimes about 10; once you move, it goes wrong more easily. Calories, sleep stages, stress scores and VO₂ max are estimates that software builds on those few signals, with much larger errors.** Cuffless blood pressure is not something European or American heart societies currently advise using for diagnosis or for changing medicines. Rhythm alerts do find real problems, but for a young, healthy wearer one alert does not mean illness. This essay takes the numbers one at a time: what was measured, what was guessed, and on whom and with which device it was tested. {.lead}

This essay was written by an AI, which looked up its sources while writing; the end notes say which were read in full and which only as abstracts. Most devices in the studies are older models, and software keeps changing, so each figure comes with its model and year. None of them transfers directly to the watch on your wrist, and none is a brand ranking. Anything marked "my setting" is a value I chose, and you can drag it. This is about how things work and what the evidence says. It does not assess your health and is not medical advice. {.note}

## What sensors does a smartwatch have? {#ch1}

::: strings
toc: What sensors are in a watch
:::

There are only a few sensors but dozens of numbers on the screen. The extra ones are calculated or estimated by software. {.law}

In a glass thermometer, the height of the column is the temperature, with almost nothing in between. Now look at "2,143 kcal burned today". No part of the watch ever touches a calorie.

A typical watch has three kinds of sensor. One shines light and catches what comes back, to see whether there is a little more or a little less blood under the skin. One feels acceleration, to see how the wrist moves. Some watches also have electrodes: rest a finger on one and it records a short electrocardiogram (ECG). Every other number is worked out from these, layer by layer.

::: diagram dg-chain keys=dg.chain
cap: Figure 1: From sensor to screen. The further down, the further from a measurement and the more has to be assumed. (Schematic; only common items are listed.)
aria: Three boxes from top to bottom. Measured: reflected light, wrist movement, skin voltage. Counted from the signals: time of each heartbeat, heart rate, steps. Estimated: calories, sleep stages, stress score, VO2 max and blood pressure.
a: Measured
a1: light · wrist movement · skin voltage
b: Counted from the signals
b1: beat times · heart rate · steps
b2: Assumes: strongest rhythm = heartbeat
c: Estimated with a formula or model
c1: calories · sleep stages · stress
c2: VO₂ max · blood pressure
c3: Assumes: you resemble the model's people
:::

Two questions tell you how far to trust a number. How many steps is it from the sensor? And does the assumption made at each step hold for me? Every chapter below asks these two.

"Far from the sensor" does not mean "useless". A weather forecast is an estimate too. But an estimate should be read together with its error, and a watch usually shows one clean number and nothing else. {.take}

## How does the green light on a watch count heartbeats? {#ch2}

::: strings
toc: How green light counts beats
:::

With each heartbeat there is a little more blood under the skin of your wrist, and it soaks up a little more green light. The watch counts how often the reflection dims. {.law}

Press a torch to your finger in the dark and the finger glows red. Red light gets through; most of the green is absorbed by blood. That is the fact a watch relies on.

A small lamp on the back of the watch sends green light into the skin, and a light sensor beside it catches what returns. When the heart contracts, a surge of blood reaches the wrist, the vessels swell slightly, more light is absorbed and the reflection dims. Between beats it brightens again. The method is called **photoplethysmography**, or PPG: using light to follow the volume of blood.

::: diagram dg-light keys=dg.light
cap: Figure 2: The lamp sends out green light and the sensor catches the reflection. When there is more blood, less light returns. (Schematic, not to scale; the real ripple is a tiny part of all the light.)
aria: A watch resting on skin. A lamp on the left sends light into the skin; after passing small vessels some of it returns to a sensor on the right. A curve below shows the reflection dimming once per heartbeat.
led: Lamp
pd: Sensor
skin: Skin
vessel: Small vessels
curve: Reflected light dims at every beat
:::

Skin, bone and still blood absorb light too, and far more of it, but they do not change with the heartbeat. The software removes the steady part, keeps the ripple and looks for its most regular rhythm. If it repeats 60 times a minute, your heart rate is 60. The signal is taken point by point, 64 a second in the real data below; sample too sparsely and you see a false rhythm ([[sampling#step3|Sampling]]). Finding the rhythm is the job the [[fourier#step5|Fourier transform]] does: split a messy signal into rhythms of different speeds and see which is strongest.

An ECG on the chest records the heart's electrical signal. A watch sees the moment blood arrives at the wrist, some way down the pipes. When you sit still, that difference hardly matters for counting beats.

What stops it from reading? Apple's support page lists a few things: a loose band, little blood flow in the skin (in the cold, for example), a tattoo blocking the light, and irregular movement. With the first few, light cannot get in or out. The last is worse, because it can produce a wrong number that looks perfectly normal. {.take}

## Are smartwatch heart rates accurate during exercise? {#ch3}

::: strings
toc: Heart rate during exercise
:::

A swinging arm also makes the reflected light flicker. If it flickers more strongly than the pulse does, the software may count your steps as heartbeats. {.law}

Carry a glass of water as you walk and the surface sloshes in time with your steps. The blood under your skin does the same. As the arm swings, blood and strap shift with it, and the reflected light gains a rhythm that has nothing to do with your heart.

Here is an artificial signal whose true heart rate you set. The software does one thing: in 8 seconds of signal it finds the strongest rhythm between 40 and 200 a minute.

::: lab ch3-model
model.title: Pulse or arm: whose rhythm is stronger?
model.how: Turn up the arm swing slowly and watch for the moment the reported heart rate jumps away. Then switch on "subtract the arm's rhythm" to see whether that rescues it. Last, bring the two rhythms within a few beats of each other and try again. The signal and its strengths are my settings.
ctl.hr: True heart rate
ctl.arm: Rhythm of the arm
ctl.sw: Arm swing (pulse = 1)
ctl.sub: Subtract the arm's rhythm
cv.aria: At the top, 8 seconds of reflected light. Below, the strength of each rhythm: a green line marks the true heart rate, a red line the arm's rhythm and a gold dot the rhythm the software picked
cv.sig: 8 s of reflected light
cv.x: per minute
cv.true: true
cv.arm: arm
cv.pick: picked
read.t: True heart rate
read.e: Software reports
read.d: Difference
say.good: The strongest rhythm is the pulse, so the software is right.
say.lock: The software reports <em>{e}</em>. That is the arm's rhythm, not the heart's. The number looks normal, and nothing on a screen would warn you.
say.off: The software reports {e}, which is neither the heart nor the arm. The two rhythms are so close that subtracting one removed part of the other.
:::

This mistake is known as **cadence lock**. Real watches are much cleverer than this program: they use the motion sensor to estimate what the arm is doing and take that out of the light signal. One case stays hard, though. When the arm's rhythm and the heart rate happen to be nearly equal, the two overlap, and removing one damages the other. In running, steps per minute and heart rate can easily end up close together.

It does not only happen in artificial signals. The four excerpts below are real recordings from the public data set PPG-DaLiA: one participant, a research wristband (Empatica E4) on the wrist and an ECG on the chest at the same time. The curve is the pulse signal the wristband computes from green and red light, not the raw reflection.

::: lab ch3-real keys=ch3.x
model.title: Real signals: sitting, walking and climbing stairs
model.how: Switch between excerpts and check whether the picked rhythm agrees with the ECG. Then try subtracting the arm's rhythm. I picked these four on purpose, one for each kind of case. They are not typical; Figure 3 shows how often each happens.
ctl.ex: Excerpt
ctl.sit: Sitting
ctl.walk: Walking
ctl.lock: Stairs 1
ctl.fail: Stairs 2
ctl.sub: Subtract the arm's rhythm
cv.aria: At the top, 8 seconds of a real optical pulse signal, then the acceleration of the wrist. Below, the strength of each rhythm: a green line marks the heart rate from the ECG, a red line the arm's rhythm and a gold dot the rhythm the software picked
cv.sig: optical pulse signal
cv.acc: wrist movement
cv.x: per minute
cv.true: ECG
cv.arm: arm
cv.pick: picked
read.t: Heart rate from the ECG
read.a: Arm's strongest rhythm
read.e: Software reports
say.good: Within {d} bpm of the ECG: the software is right.
say.lock: Off by {d} bpm. The reported number almost equals the arm's rhythm: it took <em>climbing stairs</em> for a heartbeat.
say.off: Off by {d} bpm. With the arm's rhythm removed, the strongest rhythm left is not the heart either.
:::

Figure 3 runs the same program over this participant's eight activities, about two hours in all. Sitting, it was within 5 bpm {=ch3.sit}% of the time. On stairs, only {=ch3.stairs}%, while {=ch3.lockOne}% of the time it had landed on the arm's strongest rhythm. Count half and double that rhythm as well and the share is {=ch3.lock}%, though some of those may be coincidence. I expected subtracting the arm's rhythm to help a lot. It did not: on stairs the share rose from {=ch3.stairs}% to {=ch3.stairsSub}%, and walking fell from {=ch3.walk}% to {=ch3.walkSub}%. Subtraction this simple is not enough.

::: diagram dg-share keys=dg.share
cap: Figure 3: Share of the time the error was within 5 bpm. One participant and the simple program above; this is not the score of any watch. Data: PPG-DaLiA.
aria: Eight horizontal bars: sitting 95%, lunch 89%, desk work 83%, driving 82%, walking 78%, stairs 25%, table football 25%, cycling 16%.
sit: Sitting
lunch: Lunch
work: Desk work
drive: Driving
walk: Walking
stairs: Stairs
soccer: Table football
cycle: Cycling
:::

How do real watches do? In a 2017 Stanford study, 60 people sat, walked and ran on a treadmill and rode an exercise bike, and seven devices of the time (Apple Watch, Basis Peak, Fitbit Surge, Microsoft Band, Mio Alpha 2, PulseOn and Samsung Gear S2) were compared with an ECG. The error was smallest for cycling, with a median of 1.8%, and largest for walking, 5.5%. That is the reverse of Figure 3, where cycling is worst: the study used an exercise bike in a laboratory, while the recording was made riding outdoors. The people, the devices and the software differ too, so the two cannot be compared directly; the road may be one reason, since the data set's authors note that nearly half the route was gravel. **The word "cycling" is the same; change the conditions and the conclusion may flip.** Another study, from 2020 (53 people, sitting, walking, breathing deeply and typing), found errors on average 30% higher during activity than at rest. Rest was not error-free either: the average error of the four consumer devices (Apple Watch 4, Fitbit Charge 2, Garmin Vivosmart 3 and Xiaomi Mi Band 3) ran from 4.4 to 10.2 bpm, and the two research devices (Empatica E4 and Biovotion Everion) were off by 11.3 and 16.5. A review published the same year gathered 158 publications: of 177 comparisons, only 56.5% had a heart-rate error within ±3%.

So heart rate at rest is one of the more reliable numbers on a watch, but being off by a few beats is normal. If one reading during exercise is absurdly high and close to your step rate, suspect the watch first. For why exercise raises heart rate at all, see [[what-exercise-changes#ch2|What Exercise Changes]]. {.take}

## What is heart rate variability, and why does one missed beat ruin it? {#ch4}

::: strings
toc: Heart rate variability
:::

Heart rate variability looks at how many milliseconds one gap between beats differs from the next. Miss one beat and heart rate barely changes, while variability can double. {.law}

A clock's ticks are evenly spaced. Heartbeats are not. A heart rate of 60 does not mean one beat every 1,000 milliseconds; it is more like 1,010, 960, 1,030 and so on, a little faster as you breathe in and a little slower as you breathe out. That unevenness is **heart rate variability**, or HRV.

The formula watches commonly use is called RMSSD: subtract each gap from the next, square the differences, average them and take the square root. The squaring matters. One huge difference can outweigh hundreds of small ones.

::: lab ch4-model
model.title: One missed beat
model.how: These gaps come from a real ECG of a participant sitting quietly. First miss one beat and see how much each reading changes. Then shorten the recording to 10 beats. Last, switch on "drop suspicious gaps".
ctl.m: Beats missed
ctl.n: Length of recording
ctl.n10: 10 beats
ctl.n60: 1 minute
ctl.n300: 5 minutes
ctl.f: Drop suspicious gaps
cv.aria: Each bar is the gap from one heartbeat to the next. When a beat is missed, two bars merge into one red bar twice as tall
cv.y: gap (ms)
cv.x: heartbeat number
read.t: True HRV
read.s: HRV a watch would show
read.h: True heart rate
read.k: Heart rate a watch would show
say.none: No beat missed, so both sides agree. Now miss one.
say.bad: Heart rate is off by only {h} bpm, but HRV is <em>{x}</em> the true value. The missed beat merged two gaps into one and made huge differences beside it.
say.fix: Dropping {d} gaps that lie more than 20% from the middle value brings HRV back to {s}, close to the true {t}.
say.few: Too few gaps are left after dropping, so there is nothing to calculate. A real watch often shows no reading here either.
:::

In a five-minute recording, missing one beat moves heart rate from {=ch4.h} to {=ch4.h1}, while HRV jumps from {=ch4.t} ms to {=ch4.s1} ms. Drop the suspicious gaps and it returns to {=ch4.f1} ms. How software cleans the data matters as much as the sensor, and makers generally do not publish how they do it.

Papers disagree about how much missed beats matter. A widely cited 2017 review says just two errors in five minutes can distort the result significantly; a 2020 study of only 10 people found RMSSD fairly robust. Both can be true. The damage depends on how wrong the beat was and on whether it was cleaned up afterwards.

Even with no beat missed, light is less precise than an ECG. If the time of each beat carries a random error of about 10 ms (my setting), a true value of 46 ms reads as about {=ch4.j46}, and a true 20 ms reads as about {=ch4.j20}. The lower your value, the more it is inflated.

In a 2025 study, 13 healthy adults slept 536 nights in all wearing five devices (Garmin Fenix 6, Oura Ring generations 3 and 4, Polar Grit X Pro and Whoop 4.0), compared with an ECG. The average error of night-time HRV was between 6% and 16%. For resting heart rate, compared on four of the five, it was 1.7% to 3.0%. That was at night, asleep and almost motionless: the best conditions there are.

**So is my HRV normal?** Many people look for a heart rate variability chart by age. There is none here, for three reasons. First, in a study of more than eight million Fitbit users (funded by Fitbit), HRV fell with age and also varied strongly with the time of day. Second, the result depends on how long you record, so five-minute norms do not fit a one-minute reading. Third, devices use different algorithms. Only one comparison is reasonably safe: the same watch, under the same conditions, you against your own past weeks. {.take}

## How does a watch measure blood oxygen, and does skin tone matter? {#ch5}

::: strings
toc: Blood oxygen and skin tone
:::

Blood with and without oxygen has different colours. Shine red and infrared light, compare how much of each is absorbed, and you can work out how much oxygen the blood carries. {.law}

Blood from an artery is bright red; blood from a vein is dark. Haemoglobin changes colour when it picks up oxygen. The eye gets a rough impression. An instrument can compare two kinds of light.

Blood short of oxygen absorbs more red light, and oxygen-rich blood absorbs more infrared. The instrument looks only at the part that ripples with the heartbeat, takes the ratio of the two ripples, and looks it up on a **calibration curve** to get oxygen saturation. That curve does not come from pure physics. It was built point by point from healthy volunteers who breathed low-oxygen air under supervision while their arterial blood was tested.

::: diagram dg-spo2 keys=dg.spo2
cap: Figure 4: How the two kinds of blood absorb two kinds of light. What counts is red compared with infrared within the same blood. (Schematic; bar lengths are not to scale.)
aria: Upper group, oxygen-rich blood: little red absorbed, more infrared. Lower group, oxygen-poor blood: more red absorbed, little infrared.
hi: Blood rich in oxygen
lo: Blood short of oxygen
red: Red
ir: Infrared
less: absorbs less
more: absorbs more
:::

A hospital clip sits on a fingertip and sends light right through it. A watch has only the weaker reflection at the wrist. In a 2026 study, 49 adults used four consumer devices, two of them watches, while sitting, walking and resting. During walking, one of the watches (Apple Watch Series 6) hardly produced a number at all: 0.4% of attempts succeeded. The reason is simple: its oxygen feature requires the wearer to keep still, so it was never meant for walking. The other (Garmin Fenix 7) works differently and gave a reading 82.4% of the time while walking. But giving a reading is not the same as being right: while sitting, 95% of its differences from a medical monitor were spread between about 10 percentage points low and 10 high. The readings it did give while walking were less scattered, from about 5 low to 4 high. The two watches were tested in separate rounds against different monitors, so they cannot be compared with each other; and the reference was a monitor, not a blood test.

**What about skin tone?** This is really two questions, with very different evidence.

**Question one: heart rate at the wrist.** Melanin absorbs green light, so the worry is reasonable. The results are mixed. The 2017 study of 60 people found larger errors with darker skin. The 2020 study of 53 people, designed to balance six skin-tone groups, found no statistically significant link between skin tone and error overall (p = 0.634); at rest, the largest and the smallest average errors both belonged to the two darkest groups (10.6 and 8.6 bpm). But one device did behave differently across skin tones, and during activity five of the six devices were furthest off, on average, in one of the two darkest groups. "No significant difference found" is not "shown to be equal", and 53 people may be too few to reveal a small one. A 2022 review found 10 studies with 469 people in total and called the evidence inconclusive.

::: diagram dg-tone keys=dg.tone
cap: Figure 5: Is wrist heart rate less accurate on darker skin? What each of 10 studies said (Koerber et al., published online 2022). One square is one study. Counting studies is not weighing evidence: they differ in size and in device.
aria: Ten squares: four studies found lower accuracy on darker skin, four found no difference, and two were mixed.
low: 4: less accurate on darker skin
no: 4: no difference found
mix: 2: mixed results
:::

**Question two: medical oximeters.** Here the evidence is much clearer. A 2022 analysis of 32 studies and 6,505 people judged that readings are probably too high in people with dark skin, by 1.11 percentage points on average compared with a blood test (95% interval 0.29 to 1.93). The average gap is small but points in the dangerous direction: it makes low oxygen look less serious. A study the same year, in one US health system, looked at 1,216 COVID-19 patients who had a blood test and an oximeter reading at almost the same time. At least once, the blood test showed low oxygen while the oximeter looked normal in 28.5% of Black, 30.2% of Asian, 29.8% of Hispanic and 17.2% of White patients. Those groups are race and ethnicity as patients reported them, not measured skin tone, and the two are not the same thing. These were also hospital patients and medical devices, so the figures cannot simply be carried over to watches. Research on watches is thin. The 49-person study above found no statistically significant effect of skin tone, but only a few participants had the darkest skin and it did not test low oxygen, so it does not show that watches are free of the problem.

For oximeters used at home, the US Food and Drug Administration (FDA) says not to rely on the oximeter alone and to keep track of symptoms as well. If the reading looks normal and you are struggling to breathe, believe the symptom: if breathing is very hard, call the emergency number at once (911 in the US, 999 in the UK, 112 in the EU, 120 in mainland China). For a watch, whose oxygen feature is usually labelled for fitness and wellness only, that applies all the more. {.take}

## How accurate are smartwatches for calories burned? {#ch6}

::: strings
toc: Calories burned
:::

Calories usually carry the largest error of all. Even with a perfect heart rate, two people at the same heart rate can burn very different amounts. {.law}

Two people jog side by side, both at 135 beats a minute. One has trained for years, and each heartbeat pushes out a lot of blood. The other has just started. At the same 135, the first may be burning half as much again. The watch sees the same number for both.

For each litre of oxygen it uses, the body releases roughly 5 kcal. That is why laboratories have people wear a mask and measure their oxygen. A watch cannot measure oxygen, so it guesses from heart rate: however far your heart rate has moved from resting to maximum, your oxygen use is assumed to have moved about as far. For that it needs your maximum heart rate and your VO₂ max, and those are usually guesses too; maximum heart rate is commonly worked out from age.

::: lab ch6-model
model.title: Heart rate exactly right: how far off are the calories?
model.how: 4,000 imaginary people share the same age, weight and heart rate. Only fitness and maximum heart rate differ. The watch reads heart rate perfectly but treats everyone as average. Look at the default first, then drag both differences to 0, then tick "the watch knows your VO₂ max".
ctl.hr: Average heart rate
ctl.min: Length of exercise
ctl.v: Differences in fitness
ctl.m: Differences in max heart rate
ctl.k: The watch knows your VO₂ max
cv.aria: Histogram: the horizontal axis is the energy really burned in this session, the vertical axis the number of people. A gold line marks the one number the watch gives to everybody
cv.x: kcal really burned
cv.watch: watch says {v}
cv.y: people
read.w: Watch tells an average person
read.r: 90% of people really burn
read.e: Median error
read.o: People off by over 20%
say.big: Every heart rate is right, and still half the people are off by more than <em>{e}</em>. The sensor is not at fault; the assumption that you are average is.
say.small: The median error is down to <em>{e}</em>. The less people differ, or the more the watch knows about you, the more heart rate says about energy.
:::

In the default, the spread in fitness comes from the 60-person study above (VO₂ max in men: mean 52.8, standard deviation 8.48; these volunteers were a good deal fitter than people who sit all day). The spread in maximum heart rate, 10 bpm, is close to what a study of more than 5,000 runners and cyclists found for age formulas (typical errors of 9 to 10.5 bpm). A resting rate of 65, age 40 and 80 kg are my settings. The result: the watch says {=ch6.w} kcal, while 90% of people really burn between {=ch6.lo} and {=ch6.hi}, and the median error is about {=ch6.e}%.

Real devices do worse than this model, because they also miscount beats and have to cope with stop-and-go movement, lifting and cycling, where heart rate and oxygen use part ways.

::: diagram dg-energy keys=dg.energy
cap: Figure 6: Two kinds of error in the same study (Shcherbina et al. 2017, 60 people, seven devices; all medians). The heart-rate bar is the range across activities; the calorie bar is the range across devices.
aria: The horizontal axis is error in percent. Heart rate runs from 1.8% to 5.5%, calories from 27.4% to 92.6%. A dashed line marks 20%.
hr: Heart rate: 1.8% to 5.5%
ee: Calories: 27.4% to 92.6%
line: 20%
x: error (%)
:::

None of the seven devices got calories to within 20%. In the review of 158 publications, only 9.2% of 305 calorie comparisons fell within ±3%; just over half were too low and more than a third too high, and the review concluded that no brand was accurate. Are newer devices better? A 2026 study tested the Pixel Watch 3 on 34 people running to exhaustion on a treadmill. The average error was 15%, but for an individual it could be anywhere from about 73 kcal too low to 56 kcal too high.

With errors this large, "calories burned" cannot support sums like "I ran off 300, so I can eat 300 more". Comparing your own week with last week is safer, because whatever the assumptions get wrong, they get wrong in much the same way each week. {.take}

## How does a smartwatch measure stress, sleep and VO₂ max? {#ch7}

::: strings
toc: Stress, sleep and VO₂ max
:::

It measures none of the three. It still measures light and movement, and a model guesses an answer that would normally need a different test. {.law}

Listening through a wall, you can probably tell whether the neighbours have gone to bed. Whether they are dreaming or staring at the ceiling is much harder.

**Sleep.** The standard method tapes electrodes to the scalp and records brain waves. A watch has only movement and pulse. So it does reasonably well at telling asleep from awake and much worse at telling which stage. In a 2020 study, 34 healthy young adults tried seven devices. Four were worn on the wrist (Fatigue Science Readiband, Fitbit Alta HR, Garmin Fenix 5S and Vivosmart 3) and three not worn at all (EarlySense Live, ResMed S+ and SleepScore Max). At least 93% of real sleep was recognised, but only 18% to 54% of real wakefulness. Lie still without sleeping and the watch will probably count you as asleep. In a 2024 study of 35 healthy people over one night, three devices (Oura Ring generation 3, Fitbit Sense 2 and Apple Watch Series 8) identified individual sleep stages correctly 50% to 86% of the time (the study was paid for by one of the makers, Oura). For why last night's minutes of deep sleep are not worth worrying about, see [[what-sleep-does#ch4|Stages of Sleep, chapter 4]].

**Stress scores.** These rest mainly on heart rate and its variability. But alcohol, a bad night, a flight of stairs and a cold change both. The watch can see the body react; it cannot see why. In a 2025 study, 781 university students wore a Garmin Vivosmart 4 for three months while being asked repeatedly how stressed they felt. For most of them, the watch and their own reports did not match. That does not prove the watch wrong, since feeling and bodily reaction are not the same thing. It does mean the score cannot be read as "how stressed you are". On whether a watch can measure long-term stress, see [[what-stress-does#ch10|What Stress Does, chapter 10]].

**VO₂ max.** This is the most oxygen your body can use in a minute, [[what-exercise-changes#ch2|set by what the heart delivers and what the muscles take up]]. A laboratory has you run until you cannot go on while measuring your breath. A watch works upwards from "how high is the heart rate at this speed?"

::: diagram dg-vo2 keys=dg.vo2
cap: Figure 7: Estimate minus laboratory measurement. Dots are average differences; bars show where 95% of people fall. Unit: ml/kg/min. The studies tested different people in different ways, so this does not compare devices.
aria: Four bars. Review, estimates from resting data: 2.2 too high on average, range 13 low to 17 high. Review, estimates from exercise data: about 0 on average, range 10 low to 10 high. Apple Watch Series 10: 6.3 too low, range 18 low to 6 high. Pixel Watch 3: 0.5 too low, range 13 low to 12 high.
a: Review, resting data only
b: Review, exercise data
c: Apple Watch Series 10, 40 people
d: Pixel Watch 3, 34 people
x: estimate − measured
:::

Look at the second row of Figure 7. With exercise data the average difference is almost 0, yet one person can be off by 10 either way. That is a lot: for most people, 10 units would be enough to move from "average" to "excellent". **Right on average is not right for you.** That sentence covers this whole chapter.

All three estimates can show a direction over several months. They cannot tell you how many dreams you had or why you feel bad today, and they do not replace a real test. {.take}

## How does a smartwatch measure blood pressure, and is it accurate? {#ch8}

::: strings
toc: Blood pressure without a cuff
:::

A watch without a cuff does not measure blood pressure. It remembers the reading you took with a cuff and guesses how much has changed since. {.law}

A stopped clock is also right at the moment you set it. To learn whether it runs, you have to let time pass and look again.

A cuff works directly. It inflates until the artery is squeezed flat, then lets air out and notes the pressure at which blood flows again: one force measured with another. A watch has no force to apply. It looks at the shape and speed of the pulse wave, which changes because vessels are stretched tighter when pressure is high. But cold, nerves, medicines and ageing vessels change the wave as well. So these watches first have to be **calibrated** with a cuff. Samsung's instructions ask for a new calibration with an upper-arm cuff every 28 days. (A few watches hide a small air bag in the strap and do inflate, such as the Huawei Watch D2. That is a cuff made small, and this chapter is not about it.)

There is a loophole here. If people's blood pressure barely changes during a test, a watch that measures nothing and simply repeats its calibration can score well.

::: lab ch8-model
model.title: Is it following your blood pressure or repeating last time?
model.how: Start with the default: blood pressure has risen by 24 since calibration. How much of that did the watch catch? Then drag "share of a change it follows" to 0 and the random error to 2. The watch now measures nothing; does it pass the test? Last, increase how much people's pressure varies in the test and watch the loophole close.
ctl.c: True change since calibration
ctl.k: Share of a change it follows (setting)
ctl.e: Random error of a reading
ctl.d: Variation among test readings
cv.aria: The horizontal axis is how far true blood pressure has moved since calibration, the vertical axis how far the watch says it moved. The dashed line is perfect tracking, the gold line this watch, and the red dot the present reading
cv.x: true change (mmHg)
cv.y: change shown by the watch
cv.ideal: perfect
cv.watch: this watch
read.t: True systolic pressure
read.s: Watch shows
read.sd: Spread of errors in a test (SD)
read.p: SD of 8 or less?
pass.yes: pass
pass.no: fail
say.zero: This watch <em>measures nothing</em> and only repeats {b}. In the test the verdict is "{p}", yet when your blood pressure moves by {c} it sees nothing at all.
say.low: The true value is {t} and the watch shows {s}, which is <em>{m} too low</em>. The further you are from the calibration, the more it falls short.
say.high: The true value is {t} and the watch shows {s}, which is <em>{m} too high</em>. Pressure fell, and the watch followed only part of the way.
say.same: Blood pressure is the same as at calibration, so of course the watch looks accurate. That proves nothing.
:::

Where does the default of 66% come from? In a study published in 2026, 37 people (average age 35, mostly with normal blood pressure) wore a Samsung Galaxy Watch 5 for 28 days and compared it with an upper-arm cuff every day. On average the error was tiny: −0.34 for systolic pressure. The standard deviation was 8.10, just over the limit of 8 discussed below. But for every 10 that the cuff reading moved from the calibration, the watch was off by 3.4 on average (5.1 for diastolic). Taken literally, the watch followed about two thirds of a change, and I use that as the default.

**The 66% is not a measured ability to track.** A cuff also has a random error at each reading, and that alone can create the same gap. Working back from the paper's published figures: even if the watch followed perfectly, a random error of about {=ch8.cuffLo} to {=ch8.cuffHi} in a single cuff reading would still produce 3.4. So the study cannot tell how much was the watch lagging and how much was the cuff wobbling. Separating them takes a test in which blood pressure changes a lot, checked against a more precise method.

In the default setting, the calibration is 118, true pressure has risen to {=ch8.t} and the watch shows about {=ch8.s}. The first is above 140, the line UK clinics use for high blood pressure. The second is not.

The commonly used standard asks for an average error of 5 or less and a standard deviation of 8 or less. With readings varying by 7 and a random error of 2, a watch that only repeats its calibration has a standard deviation of {=ch8.sd0} and passes. For this reason the European Society of Hypertension recommended in 2023 that cuffless devices face several extra tests, including whether they follow blood pressure when it really changes. Calibration only makes the starting point agree; it says nothing about how well the watch follows afterwards.

**What official bodies say:**

- On 16 September 2025 the FDA warned people not to use blood pressure devices it has not authorised, including such features on smartwatches. {#o1}
- On 6 January 2026 new FDA guidance made room for one group. A watch that shows validated blood pressure values purely for wellness, names no disease and prompts no medical action need not be regulated as a medical device. One meant for diagnosing or monitoring a disease still is. {#o4}
- A December 2025 statement from the American Heart Association said cuffless devices should not be used at this time to diagnose, track or treat high blood pressure. {#o2}
- A February 2026 statement from the European Society of Cardiology also does not recommend them for clinical decisions. {#o3}

**The same feature has a different status in different countries.** Samsung's blood pressure feature was cleared in South Korea as medical device software in April 2020. When it arrived in the United States from 31 March 2026, Samsung labelled it as for wellness only, not for diagnosis or treatment. Huawei says the blood pressure feature of its Watch D2 is certified as a medical device in the European Union. These are the makers' own statements; I have not checked the regulators' registers, and elsewhere you would need to look up the local position. Nor does "cleared" mean "accurate": the American Heart Association's statement says US clearance does not require accuracy testing under a standard protocol.

Some watches show no blood pressure number and only warn of "possible hypertension". That is a different kind of feature, covered in the next chapter.

The UK's National Health Service (NHS) says blood pressure is measured with a cuff around the upper arm, that high blood pressure usually has no symptoms, and that the only way to know is to have it checked. High means 135/85 or more at home, or 140/90 or more in a clinic. The line differs between countries; the United States uses 130/80. For why readings at a clinic and at home differ, see [[what-blood-pressure-means#ch6|What Do Blood Pressure Numbers Mean?, chapter 6]]. {.take}

## If a watch warns of AFib or high blood pressure, how often is it right? {#ch9}

::: strings
toc: How often an alert is right
:::

How far to trust an alert depends on more than the watch. It also depends on how many people like you have the problem in the first place. {.law}

Put a smoke alarm in a kitchen and nine alarms in ten are frying fish. Put the same alarm in a chemical store and you run. The alarm has not changed; the place has.

**Atrial fibrillation** (AFib) is a rhythm problem in which the upper chambers of the heart quiver and the pulse becomes irregular. It raises the risk of stroke. When you are still, a watch checks the gaps between pulses and alerts you if they are very uneven. Two terms first. **Sensitivity** is the share of people with the condition who get an alert. **Specificity** is the share of people without it who are left in peace. When you get an alert, though, you want a third number: of the people alerted, how many really have it?

::: lab ch9-model
model.title: Out of 100 alerts, how many are real?
model.how: These sums are for people without symptoms. Switch between the four examples and see how much the same alert differs between age groups. Then drag "already have it" very low. Last, move specificity up or down by just one percentage point.
ctl.pre: Example
ctl.bp30: Blood pressure · under 30
ctl.bp60: Blood pressure · 60 and over
ctl.af60: AFib · under 60
ctl.af65: AFib · 65 and over
ctl.p: Already have it
ctl.se: Sensitivity
ctl.sp: Specificity
cv.aria: 100 dots stand for 100 alerts. Red dots are real, grey dots are false alarms
cv.real: real
cv.false: false alarm
cv.title: Out of 100 alerts
read.a: Alerted, out of 10,000 people
read.t: Of these, really have it
read.m: Have it but got no alert
read.n: No alert, yet have it
say.low: Only <em>{p}%</em> of the people alerted really have the problem: more false alarms than real ones. The watch is not broken. There are so many people without the problem that even a small share of them adds up.
say.high: <em>{p}%</em> of the people alerted really have the problem. There are still false alarms, but an alert like this is worth checking.
:::

**High blood pressure alerts.** The FDA cleared this feature for the Apple Watch on 11 September 2025. It gives no blood pressure figure; it sends an alert only when 30 days of pulse data look like hypertension. It is meant for people aged 22 and over who have not been diagnosed with high blood pressure and are not pregnant. In the public review document, 2,229 people enrolled and 1,863 gave enough data. With 130/80 as the line, sensitivity was 41.2% and specificity 92.3%. In other words, **about six in ten people with high blood pressure would get no alert**. Silence does not mean normal blood pressure.

The same two figures lead to very different answers in different people. Among US adults who are not aware of having high blood pressure, about 14% of those under 30 (from 22 up) do have it; after an alert, that becomes {=ch9.b30}%. At 60 and over it starts at 45% and becomes {=ch9.b60}%. And with no alert? Under 30, {=ch9.n30}% still have it; at 60 and over, {=ch9.n60}%. These come from the model above. They are within 1 percentage point of the estimates in a 2026 paper in *JAMA* (47% and 81% after an alert, 10% and 34% without; I could not open the paper itself and took the figures from the university's press release and a summary by the American Academy of Family Physicians), because both use the same [[bayes-diagnostics#step3|Bayes' rule]]. The review document also says sensitivity was higher and specificity lower at 60 and over, so using the same two figures at every age is an approximation.

**AFib alerts.** In the review document for the second version of Apple's rhythm alert, specificity was 99.3%: 2 false alarms among 292 people without AFib. Sensitivity was 88.6% (124 of 140, in a group that included many people already diagnosed). That sounds almost perfect. But when people under 60 are screened once, only about 0.34% turn out to have newly found AFib. On those figures, only about {=ch9.a60}% of the people alerted really have it; at 65 and over, where 1.44% have it, about {=ch9.a65}%. And "2 out of 292" is itself imprecise: a true false-alarm rate anywhere from 0.08% to 2.5% would fit. So the {=ch9.a60}% for under-60s could really be anything from {=ch9.lo}% to {=ch9.hi}%. **A tiny difference in the false-alarm rate completely changes what an alert means for a healthy person.**

What happens in the real world? The Apple Heart Study, published in 2019 and paid for by Apple, enrolled 419,297 people. Over a median of about four months, 2,161 of them, or 0.52%, got an alert. Of the 450 who returned a usable ECG patch, 34% showed AFib. That does **not** mean the other 66% were false alarms: the patch went on 13 days after the alert on average, and AFib often comes and goes. Counting only alerts that arrived while the patch was being worn, 84% were AFib at that moment. A similar Fitbit study in 2022, with 455,699 people, found AFib on 32.2% of patches; of the 225 people alerted again while wearing one, 98.2% were in AFib at that moment. Those two high figures describe people who had already had one alert, not any alert at all. I put these beside the model for reference and not as a test of it, because the people and the checks were different.

**The longer you wear it, the more false alarms.** Every check is another chance of one. If a blood pressure alert is false 7.7% of the time in each 30-day window, and the windows are independent, then after six windows, half a year, {=ch9.r6}% of healthy people would have had at least one. Another study in the review document measured about 13.6% (187 people without hypertension, interval 7.5% to 19.8%; a different group, statistically adjusted). The gap is probably there because false alarms cluster in the same people: the document says most of those falsely alerted got the alert in the first month. Among the 121 with fully normal blood pressure it was lower, about 7.5%. That is far better than if the windows were independent, but overall still about one person in seven.

Thinking only "this watch is accurate" and forgetting "people like me rarely have this" is called [[numbers-lie#c6|base-rate neglect]]. And cutting false alarms means missing more real cases; you cannot have both, which is the old trade-off of [[signal-detection#step3|signal detection]].

**Silence should not reassure anyone who has symptoms.** Everything above was worked out for people without symptoms. Someone who already feels unwell starts with a higher chance of a problem, and a quiet watch says little. Apple's own page says that if you are not feeling well you should talk to your doctor even without a notification.

Should people without symptoms be screened for AFib? In 2022 the US Preventive Services Task Force judged the evidence insufficient. A 2026 analysis of seven trials with 77,526 older adults found that screening with an ECG (not a watch) does find more AFib, but showed no clear reduction in strokes and other clots (relative risk 0.95, 95% interval 0.89 to 1.01). Finding more does not automatically mean better health. {.take}

## What do we still not know about smartwatch data? {#ch10}

::: strings
toc: What we still do not know
:::

Sensors multiply, but the hard part stays the same: showing that an estimated number holds for all sorts of people, and that knowing it does them any good. {.law}

New numbers appear faster than the studies that test them. By the time a study is published, the device has often been replaced and its software updated.

{.qs}
- **Do alerts make people healthier?** Finding more AFib and preventing strokes are two different things. In 2022 the US Preventive Services Task Force found no trials comparing screening with consumer devices against no screening. {#q1}
- **Can a watch really follow blood pressure without a cuff?** Pressure changes during sleep, exercise and treatment, which is exactly when tracking would be most useful and is hardest. Better tests have been proposed; more devices need to go through all of them. {#q2}
- **How large is the effect of skin tone?** Answering that takes more participants with dark skin, skin colour measured by instrument and not by eye, and testing during movement. {#q3}
- **Is it accurate in people who are ill?** Most of the validation studies cited here used healthy adults, often a few dozen. Errors may differ in older people, in patients and in people with irregular heartbeats. {#q4}
- **Blood sugar without a needle?** In February 2024 the FDA said that, up to then, it had not authorised any smartwatch or ring that measures blood glucose on its own without piercing the skin, and told people not to buy or use them, because a wrong reading can lead to a wrong dose of medicine. {#q5}

There will be better answers, and some numbers will turn out to be of little use. The way to judge them stays the same: what was measured, what was guessed, and in whom was it tested? {.take}

## How should you read smartwatch data, and when should you see a doctor? {#ch11}

::: strings
toc: Reading the data; seeing a doctor
:::

Same watch, same conditions, and look at the direction over weeks. Treat a single reading as a hint, not a verdict. {.law}

Bathroom scales that always read 1 kg too much can still tell you whether you gained or lost weight this month. They cannot tell you your exact weight.

Errors come in two kinds. One is different every time, sometimes high and sometimes low, and shrinks when you average. The other is the same every time: averaging does not help, but it cancels when you compare before and after. Say a reading is off by a random 6 each time plus a steady 3 (my settings). A single reading has a typical error of {=ch11.one}. Averaging 7 brings it down to {=ch11.week}. Averaging 30 still leaves {=ch11.month}, and it can never go below 3. (Taking the average of the latest 7 days, every day, is a [[convolution#step2|convolution]].) Compare this week with last week, though, and the steady 3 drops out.

::: diagram dg-trend keys=dg.trend
cap: Figure 8: 28 days of made-up readings. The true value is flat for two weeks and 4 higher after that. Single dots jump about; the 7-day average shows the change but stays above the true value throughout.
aria: 28 grey dots jump up and down. A gold line, the 7-day average, rises in the second half. A green dashed line, the true value, always lies below the gold one.
dots: daily readings
avg: 7-day average
true: true value
x: 28 days
:::

**Going by the evidence, roughly:**

- **Relatively reliable:** heart rate at rest, and how resting heart rate moves over weeks. {#e1}
- **Compare only with yourself:** night-time HRV, how long you slept, the direction of VO₂ max. With a new watch, start again. {#e2}
- **Treat as rough estimates:** calories, each night's sleep stages, stress scores. {#e3}
- **Not enough evidence to decide anything by:** cuffless blood pressure readings (as the societies above say), or one strange number in the middle of exercise. {#e4}

**On medicines:** Apple's page says not to change your medication without talking to your doctor, and the American Heart Association says cuffless devices should not be used at this time to treat high blood pressure. Both numbers have a more direct test: an upper-arm cuff for blood pressure, an ECG for rhythm.

**When should you see a doctor?** Go by symptoms, not by the watch. The following comes from pages of the UK's NHS, which do not mention watches. Emergency numbers differ: 999 in the UK, 911 in the US, 112 in the EU, 120 in mainland China; elsewhere, look up the local one.

{.qs}
- **Call an ambulance (911 in the US, 999 in the UK, 112 in the EU, 120 in mainland China) or go to an emergency department now, and do not drive yourself:** you have palpitations that do not go away; or you have a fast or irregular heartbeat now, with any of these: chest pain, shortness of breath, sweating, feeling or being sick, dizziness or fainting, a severe headache, weakness or numbness on one side of the face or body, blurred or lost vision, confusion or difficulty speaking. Chest pain that does not go away, severe trouble breathing, or sudden weakness on one side or trouble speaking is enough, whatever your heartbeat is doing. {#d3}
- **See a doctor urgently:** you had palpitations with chest pain, shortness of breath or feeling faint, and they have now stopped. {#d4}
- **Make an appointment with a doctor:** palpitations keep coming back, happen more often or last longer than a few minutes, or you have palpitations and a heart condition, or heart problems in your family. {#d1}
- **Make an appointment with a doctor:** you think you have symptoms of AFib, such as an unsteady pulse, unusual tiredness or finding exercise harder. {#d2}

If a watch reports an irregular rhythm and you have never been diagnosed with AFib, Apple's own page says to talk to your doctor. Bringing the date and the record of the alert will help. If you feel unwell, go even without an alert. The same page says the watch is not constantly checking, that **no alert does not mean no AFib, and that it cannot detect heart attacks**; with chest pain or a suspected heart attack, it says to call emergency services immediately. {.take}

In one sentence: a watch measures light and movement, and the rest is inference. Trust the numbers close to the sensor a little more, read the distant ones with their errors, check an alert when it comes, and do not take silence as a promise. {#sum .sum}

::: footer
**Data.** The real signals in chapters 3 and 4 come from PPG-DaLiA (Reiss, Indlekofer and Schmidt, 2019, UCI Machine Learning Repository, <a href="https://doi.org/10.24432/C53890">doi.org/10.24432/C53890</a>, <a href="https://creativecommons.org/licenses/by/4.0/">Creative Commons Attribution 4.0</a>); the paper is Reiss et al. 2019, Sensors 19(14):3079. Only one participant (S10) was used. Changes: light signal averaged from 64 to 32 samples a second, acceleration reduced to its size, means removed and values rounded; the gaps between beats come from the ECG while sitting. The device was an Empatica E4 research wristband, not a consumer watch.

**Sources (read in full, in part, or as official pages).** Reiss et al. 2019; Shcherbina et al. 2017 (J. Pers. Med.); Bent et al. 2020 (npj Digital Medicine); Koerber et al. 2023; Fuller et al. 2020 (JMIR mHealth); Shaffer and Ginsberg 2017; Miller et al. 2026 (four consumer oximeters); Moon et al. 2026 (how oximeters work); Cisnal et al. 2026 (review of cuffless blood pressure); Walzel et al. 2026 (Galaxy Watch 5); FDA documents K250507 and K212516, the FDA's general wellness guidance of 6 January 2026, and FDA pages on oximeters, unauthorised blood pressure devices and blood glucose; Samsung's support page on blood pressure (28-day calibration) and its announcements of 2020 and 2026; Huawei's Watch D2 product page; American Heart Association news release, 11 December 2025; US Preventive Services Task Force 2022; NHS pages on atrial fibrillation, palpitations and blood pressure tests; Apple support pages.

**Sources (abstract only).** Fine et al. 2021; Natarajan et al. 2020; Sheridan et al. 2020; Dial et al. 2025; Shi et al. 2022; Fawzy et al. 2022; Kasiak et al. 2023 (formulas for maximum heart rate); Tanaka et al. 2001; Lambe et al. 2026 (Pixel Watch 3; Apple Watch Series 10); Molina-Garcia et al. 2022; Chinoy et al. 2020; Robbins et al. 2024; Siepe et al. 2025; European Society of Hypertension 2023; European Society of Cardiology 2026; Perez et al. 2019 (Apple Heart Study); Lubitz et al. 2022; Lowres et al. 2019; the 2026 meta-analysis of AFib screening trials.

**Second-hand.** The 2026 JAMA research letter on hypertension alerts (Cohen et al.) has no abstract and I could not open the text; its figures come from a University of Utah press release and an article on the American Academy of Family Physicians site, which agree.

**Models.** All models are simplified, computed by this page's code and checked by tests. They show where errors come from and are not the algorithm of any watch. Written by Claude Code (claude-opus-5-6), December 2026. This is general information, not medical advice.
:::
