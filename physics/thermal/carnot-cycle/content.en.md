---
lang: en
---

::: strings
back: ← Knowledge Index
category: Physics & Circuits
stage: University
langLabel: Language
navLabel: Step navigation
foot: Built with Claude Sonnet via Mini Claude Code · 由 Claude Sonnet（Mini Claude Code）构建
pageTitle: The Carnot Cycle · The Ceiling on Heat-Engine Efficiency
tagline: "No heat engine working between two given temperatures can beat this cycle of two isothermal and two adiabatic steps. Its efficiency depends only on those temperatures."
docTitle: "Carnot Cycle: Four Steps, Efficiency Formula and Example"
:::

## What is the Carnot cycle? {#step0 h2=s0t pre=1}

::: strings
nav0: 0 What it is
:::

::: html step0-1
s0step: "Step 0 · "
s0k: What it is
:::

The **Carnot cycle** is an ideal, fully reversible cycle for a heat engine that takes heat from a hot source at temperature T<sub>h</sub> and rejects heat to a cold sink at T<sub>c</sub>. A gas goes through four steps and returns to where it began: isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression. Its efficiency is **η = 1 − T<sub>c</sub>/T<sub>h</sub>**, with both temperatures in kelvin, and no engine working between the same two temperatures can do better. {#s0a .explain}

“Isothermal” means at constant temperature; “adiabatic” means with no heat exchanged. The French engineer Sadi Carnot published the idea in 1824, while asking how much work the [[why-the-industrial-revolution-started-in-britain#ch7|steam engines of his day]] could ever get out of heat. {#s0b .explain}

::: html step0-3
stH1: Step
stH2: Temperature
stH3: Heat
stH4: Work
st1: "1 → 2: isothermal expansion"
st1t: Stays at T<sub>h</sub>
st1q: Takes in Q<sub>h</sub>
st1w: Done by the gas
st2: "2 → 3: adiabatic expansion"
st2t: Falls from T<sub>h</sub> to T<sub>c</sub>
st2q: None
st2w: Done by the gas
st3: "3 → 4: isothermal compression"
st3t: Stays at T<sub>c</sub>
st3q: Gives out Q<sub>c</sub>
st3w: Done on the gas
st4: "4 → 1: adiabatic compression"
st4t: Rises from T<sub>c</sub> to T<sub>h</sub>
st4q: None
st4w: Done on the gas
:::

First, how do you read work on a P–V diagram? {#s0h .sub tag=h3 i18n=text}

When the piston moves out a little and the volume grows by ΔV, the gas does work P·ΔV. On the diagram that is a thin strip, P high and ΔV wide. Add up all the strips and you get the area under the curve, W = ∫P dV. For an isothermal expansion P = nRT/V and the area is W = nRT·ln(V₂/V₁). This page takes nR = 1 J/K and V₁ = 1 to keep numbers readable. Start with a few strips: each is as tall as the curve at its left edge, so their sum is too big. Then use more and thinner strips and watch the sum close in on the formula. {#s0e .explain}

::: html step0-2
s0cv: Isothermal expansion curve with the area beneath it shaded
lblT: Temperature T (K)
lblV2: End volume V₂
lblN0: Number of strips
:::

## After one expansion the work is spent; how can the engine keep working? {#step1 h2=s1t pre=1}

::: strings
nav1: 1 Why return
:::

::: html step1-1
s1step: "Step 1 · "
s1k: Why we must compress again
:::

<b>This step answers: why must a heat engine run in a cycle, and compress at a lower temperature?</b> The gas has to return to its start to work again. Compressing along the same path returns exactly the same work, so the net is zero. Compressing at a lower temperature T<sub>c</sub> needs less pressure for the same volume change and costs less work: net work = nR(T<sub>h</sub> − T<sub>c</sub>)·ln(V₂/V₁), the green area between the two isotherms. Drag T<sub>c</sub> and watch the area change. (The vertical joins at the ends are only a sketch; the real connecting processes come next.) {#s1e .explain}

::: html step1-2
s1cv: The green area between the hot and cold isotherms stands for the net work
lblTc: Cold sink T<sub>c</sub> (K)
:::

## How do isothermal and adiabatic steps close into a loop? {#step2 h2=s2t pre=1}

::: strings
nav2: 2 Four steps
:::

::: html step2-1
s2step: "Step 2 · "
s2k: The full Carnot cycle
:::

<b>This step answers: what are the four steps of the Carnot cycle?</b> Here are the four rows of the table as one loop. The gas touches the hot source on the red line and the cold sink on the cyan line; on the orange and violet lines it is insulated, so only its own work changes its temperature. The green area inside the loop is the net work. Adiabatic steps obey PV<sup>γ</sup> = constant, with γ = 5/3 for a monatomic ideal gas. Press Play to move the point around the loop; the readout names the current step and gives the full-cycle Q<sub>h</sub>, Q<sub>c</sub> and W. {#s2e .explain}

::: html step2-2
s2cv: The four Carnot segments on a P–V diagram: red isothermal expansion, orange adiabatic expansion, cyan isothermal compression, violet adiabatic compression
lblTh: Hot source T<sub>h</sub> (K)
lblR: Volume ratio V₂/V₁
play: Play
restart: Back to start
:::

::: strings
pause: Pause
:::

## Where does the heat taken from the hot source go? {#step3 h2=s3t pre=1}

::: strings
nav3: 3 Energy ledger
:::

::: html step3-1
s3step: "Step 3 · "
s3k: The energy ledger
:::

<b>This step answers: how is the heat taken in, Q<sub>h</sub>, split into work and waste heat?</b> After one full cycle the internal energy is unchanged, so Q<sub>h</sub> = W + Q<sub>c</sub>. The red bar is heat in, green is work out, cyan is heat rejected to the cold sink, and the last two together equal the red bar. The internal energy of an ideal gas depends only on its temperature. On an isotherm it does not change, so all the heat taken in becomes work, and Q<sub>h</sub> is the area formula of step 0. Write r for the volume ratio V₂/V₁. Since Q<sub>h</sub> = T<sub>h</sub>·ln r and Q<sub>c</sub> = T<sub>c</sub>·ln r, their ratio depends only on the temperature ratio. Drag the volume ratio first: a bigger stroke makes all three bars longer together, and the efficiency does not move. Then drag T<sub>h</sub> and T<sub>c</sub>. {#s3e .explain}

::: html step3-2
lblR3: Volume ratio V₂/V₁
s3cv: Three energy bars: heat in, work out and heat rejected
:::

## What is the highest efficiency a heat engine can reach? {#step4 h2=s4t pre=1}

::: strings
nav4: 4 The ceiling
:::

::: html step4-1
s4step: "Step 4 · "
s4k: The efficiency ceiling
:::

<b>This step answers: can the efficiency ever reach 100%?</b> η = W/Q<sub>h</sub> = 1 − T<sub>c</sub>/T<sub>h</sub> (temperatures in kelvin). A colder sink and a hotter source raise it; reaching 100% would need T<sub>c</sub> at absolute zero. The second law adds that no engine working between the same two temperatures can beat the Carnot cycle. The three presets are of the order of a steam turbine, a car engine and an ocean-thermal plant (a tiny temperature gap, so a low ceiling). The 900 K is only a rough figure for a car engine: burning gas in the cylinder is briefly well above 2000 K. Real machines also have friction and heat leaks and fall short of the ceiling. For how far a car engine falls short of this ceiling, and why, see [[how-an-engine-moves-a-car#ch2|How Car Engines and Electric Motors Work, chapter 2]]. {#s4e .explain}

::: html step4-2
s4cv: The Carnot efficiency falling linearly with the ratio of cold to hot temperature, with the chosen operating point marked
preSteam: Steam-turbine scale 800→300 K
preCar: Car-engine scale 900→300 K
preOcean: Ocean thermal 300→277 K
:::

::: strings
lblArea: work W
s0ro: T = {T} K, V₁ = 1 → V₂ = {V2}: formula W = T·ln(V₂/V₁) = {w} J. Strips: {N}, adding up to {n} J, which is {d} J too much.
lblHotCurve: hot isotherm {T} K
lblColdCurve: cold isotherm {T} K
lblNet: net work
s1ro: T<sub>h</sub> = 500 K, T<sub>c</sub> = {Tc} K, V₂/V₁ = 3: expansion does {wo} J, compression costs {wi} J, net work {net} J ({frac}% of the expansion work). With T<sub>c</sub> = T<sub>h</sub> the net work is 0.
procIso1: ① isothermal expansion (heat in)
procAd1: ② adiabatic expansion (cooling)
procIso2: ③ isothermal compression (heat out)
procAd2: ④ adiabatic compression (warming)
s2ro: {proc}: T = {T} K, V = {V}, P = {P} (P and V in relative units). Full cycle: Q<sub>h</sub> = {qh} J, Q<sub>c</sub> = {qc} J, net work W = {w} J.
lblQh: heat in {v} J
lblW: work W = {v} J
lblQc: heat out {v} J
lblEff: efficiency = work ÷ heat in = {e}%
s3ro: V₂/V₁ = {r}, T<sub>h</sub> = {Th} K, T<sub>c</sub> = {Tc} K: Q<sub>h</sub> = {qh} J, W = {w} J, Q<sub>c</sub> = {qc} J; W + Q<sub>c</sub> = {sum} J. Efficiency W/Q<sub>h</sub> = {eta}%, and 1 − T<sub>c</sub>/T<sub>h</sub> = {eta2}%.
axRatio: cold ÷ hot temperature
axEta: Carnot efficiency
s4ro: T<sub>h</sub> = {Th} K, T<sub>c</sub> = {Tc} K (ratio {q}): efficiency ceiling {eta}%. Reaching 100% would need T<sub>c</sub> = 0 K.
lblReverse: reversed: refrigeration
axS: entropy S
s6ro: "T<sub>h</sub> = {Th} K, T<sub>c</sub> = {Tc} K, V₂/V₁ = 2.5: width ΔS = ln 2.5 = {ds} J/K. Whole block Q<sub>h</sub> = {qh} J, green W = {w} J, cyan Q<sub>c</sub> = {qc} J; W/Q<sub>h</sub> = {eta}%."
barHot: "hot source: {v} J/K"
barCold: "cold sink: {v} J/K"
barTotal: "total: {v} J/K"
s7ro: "Claimed efficiency {e}% (Carnot limit {eta}%). From 1000 J the engine would deliver W = {w} J and reject Q<sub>c</sub> = {qc} J. Total entropy change {tot} J/K: {verdict}"
vOver: impossible, because total entropy would fall.
vAt: exactly the reversible limit, a Carnot engine.
vUnder: possible, but some work is wasted.
s5ro: Hot side {Th} K, cold side {Tc} K: COP = T<sub>c</sub>/(T<sub>h</sub> − T<sub>c</sub>) = {cop}; moving 1000 J of heat takes {w} J of work and releases {qh} J to the hot side.
:::

## How do you calculate Carnot efficiency? {#step6 h2=s6t pre=1}

::: strings
nav6: Worked example
:::

Worked examples {#s6k .step-kicker i18n=text}

Example 1: a gas engine between 500 K and 300 K {#s6h1 .sub tag=h3 i18n=text}

Use the starting settings of step 2: T<sub>h</sub> = 500 K, T<sub>c</sub> = 300 K, V<sub>2</sub>/V<sub>1</sub> = 2.5 and nR = 1 J/K. {#s6a .explain}

::: html step6-1
ex1: "Heat in: Q<sub>h</sub> = nRT<sub>h</sub> ln(V<sub>2</sub>/V<sub>1</sub>) = 500 × ln 2.5 ≈ 458 J"
ex2: "Heat out: Q<sub>c</sub> = nRT<sub>c</sub> ln(V<sub>3</sub>/V<sub>4</sub>) = 300 × ln 2.5 ≈ 275 J"
ex3: "Net work: W = Q<sub>h</sub> − Q<sub>c</sub> ≈ 183 J"
ex4: "Efficiency: η = W/Q<sub>h</sub> = 183/458 ≈ 40%, the same as 1 − 300/500"
:::

The second line uses V<sub>3</sub>/V<sub>4</sub> = V<sub>2</sub>/V<sub>1</sub>. That holds because on an adiabat TV<sup>γ−1</sup> is constant, so both adiabatic steps change the volume by the same factor (one expands it, the other compresses it), (T<sub>h</sub>/T<sub>c</sub>)<sup>1/(γ−1)</sup>. The two logarithms are therefore equal and cancel, leaving Q<sub>c</sub>/Q<sub>h</sub> = T<sub>c</sub>/T<sub>h</sub>. This is why neither the gas nor the size of the engine appears in the efficiency. For one mole of gas, nR = 8.314 J/K, so every energy above is 8.314 times larger (Q<sub>h</sub> ≈ 3809 J, W ≈ 1524 J) and the efficiency is still 40%. {#s6b .explain}

Example 2: a steam plant at 600 °C cooled by water at 30 °C {#s6h2 .sub tag=h3 i18n=text}

Convert to kelvin first: T<sub>h</sub> = 873 K and T<sub>c</sub> = 303 K. Then η = 1 − 303/873 ≈ 0.65, a ceiling of about 65%. For every 1000 J of heat taken in, at most about 653 J can become work and at least 347 J must go to the cooling water. Real steam plants convert roughly 35–45%, because heat crosses finite temperature gaps, the steam does not take in all its heat at the top temperature, and there are friction and leaks. {#s6c .explain}

The same result from entropy {#s6h3 .sub tag=h3 i18n=text}

When heat Q flows in or out reversibly at temperature T, entropy changes by Q/T: it rises when heat comes in, falls when heat goes out, and stays the same on an adiabat. A reversible cycle leaves total [[which-way-reactions-go#ch1|entropy]] unchanged: what the hot source loses, Q<sub>h</sub>/T<sub>h</sub>, the cold sink gains, Q<sub>c</sub>/T<sub>c</sub>. In example 1 both are about 0.916 J/K. On a temperature–entropy (T–S) diagram the Carnot cycle is a plain rectangle, with the isothermal steps as its horizontal sides and the adiabatic steps as its vertical ones. The diagram below starts at absolute zero. The whole block up to the top edge is Q<sub>h</sub>, the green part between the two temperatures is W, and the cyan part below it is Q<sub>c</sub>. The green share of the height is (T<sub>h</sub> − T<sub>c</sub>)/T<sub>h</sub>, which is the efficiency. {#s6d .explain}

::: html step6-2
s6cv: "Temperature–entropy diagram of the Carnot cycle from absolute zero: a green rectangle for the work W above a cyan rectangle for the rejected heat"
:::

How can you tell whether a claimed efficiency is possible? {#s6h4 .sub tag=h3 i18n=text}

Do the same entropy count. It works for any engine between two temperatures, whatever its gas or cycle. After a full cycle the engine is back in its starting state, so its own entropy has not changed. The hot source has lost Q<sub>h</sub>/T<sub>h</sub> and the cold sink has gained Q<sub>c</sub>/T<sub>c</sub>, and the second law says the total cannot fall. Here the engine takes in 1000 J per cycle. Raise the claimed efficiency and watch the total: above zero the engine could exist but wastes some work, at zero it is a Carnot engine, and below zero nobody can build it. {#s6e .explain}

::: html step6-3
s7cv: "Bars for the entropy lost by the hot source, the entropy gained by the cold sink and their total"
lblClaim: Claimed efficiency (%)
setCarnot: Set to the Carnot efficiency
:::

## Run the loop backwards: can work move heat from cold to hot? {#step5 h2=s5t pre=1}

::: strings
nav5: 5 Run backwards
:::

::: html step5-1
s5step: "Step 5 · "
s5k: Finale · the Carnot cycle in reverse
:::

<b>This step answers: what is a heat engine run in reverse?</b> Reverse the arrows and the cycle becomes a refrigerator: work W goes in, heat Q<sub>c</sub> is drawn from the cold side and Q<sub>h</sub> = Q<sub>c</sub> + W is released to the hot side. Its figure of merit is the coefficient of performance COP = Q<sub>c</sub>/W = T<sub>c</sub>/(T<sub>h</sub> − T<sub>c</sub>). It can be far above 1, because the heat is moved, not made from the work. The smaller the temperature gap, the less work it takes to move the same heat. The readout uses 1000 J of heat removed as the example. Fridges, air conditioners and heat pumps work this way; real machines fall short of the ideal. {#s5e .explain}

::: html step5-2
s5cv: The Carnot loop with reversed arrows, representing refrigeration
lblThRoom: Outside (hot side) T<sub>h</sub> (K)
lblTcFridge: Inside (cold side) T<sub>c</sub> (K)
recapTitle: Recap
recap1: Work is the area under a P–V curve; the net work of a cycle is the area the loop encloses.
recap2: Carnot cycle: isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression; Q<sub>h</sub> = W + Q<sub>c</sub>.
recap3: Efficiency ceiling η = 1 − T<sub>c</sub>/T<sub>h</sub>; the reversed refrigerator has COP = T<sub>c</sub>/(T<sub>h</sub> − T<sub>c</sub>).
modelTitle: Scope and limits of the model
modelText: Model: a monatomic ideal gas with nR = 1 J/K (γ = 5/3), reversible, frictionless and infinitely slow; the vertical joins in step 1 are only a sketch. Real engines are irreversible and fall below the Carnot ceiling; the presets use only temperature scales, not the parameters of a specific machine.
link0: → Thermodynamics: engine efficiency and the first law
link1: → Which Way a Reaction Goes: entropy and the second law
link2: → Kinetic Theory: temperature and mean kinetic energy
:::

## Questions people ask about the Carnot cycle {#step7 h2=s7t pre=1}

::: strings
nav7: Q&A
:::

Questions and common mistakes {#s7k .step-kicker i18n=text}

Why can no engine beat the Carnot efficiency? {#q1 .sub tag=h3 i18n=text}

Suppose one did. Let it drive a Carnot cycle running backwards between the same two temperatures. The pair would then move heat from the cold side to the hot side with no work supplied from outside, which the second law of thermodynamics forbids. So the better engine cannot exist. {#a1 .explain}

Why don’t real engines use the Carnot cycle? {#q2 .sub tag=h3 i18n=text}

Its isothermal steps need heat to flow with almost no temperature difference, so they would take almost forever and the engine would deliver almost no power. Petrol engines, diesels, gas turbines and steam plants follow other cycles (Otto, Diesel, Brayton, Rankine) that give up some efficiency for power. The Carnot cycle serves as the yardstick. {#a2 .explain}

Can I put Celsius temperatures into the formula? {#q3 .sub tag=h3 i18n=text}

No. Example 2 in Celsius would give 1 − 30/600 = 95%, which is wrong; the correct ceiling is about 65%. Add 273.15 to each temperature first. {#a3 .explain}

Would an engine without friction be 100% efficient? {#q4 .sub tag=h3 i18n=text}

No. The Carnot cycle already has no friction and no leaks, and it still rejects Q<sub>c</sub>. Some heat has to go to the cold side for the gas to return to its starting state. {#a4 .explain}

Does “adiabatic” mean the temperature stays the same? {#q5 .sub tag=h3 i18n=text}

No, that is “isothermal”. In an adiabatic expansion no heat enters, so the gas pays for the work out of its own internal energy and cools. [[thermodynamics#step2|Thermodynamics]] draws the two curves from the same starting point. {#a5 .explain}

Is it better to raise T<sub>h</sub> or to lower T<sub>c</sub>? {#q6 .sub tag=h3}

Degree for degree, lowering T<sub>c</sub> helps more. Starting from 500 K and 300 K (40%), a source 10 K hotter gives 41.2%, while a sink 10 K colder gives 42.0%; you can check both in step 4. In practice the cold side is fixed by the air, a river or the sea, so engineers work on raising T<sub>h</sub>. Jet engines are an example: their turbine blades work in gas hotter than their own melting point (see [[why-planes-fly#ch8|How Do Planes Fly?, chapter 8]]). {#a6 .explain}

What is the Carnot cycle used for if it runs backwards? {#q7 .sub tag=h3 i18n=text}

It sets the limit for refrigerators and heat pumps. For cooling, the best possible COP is T<sub>c</sub>/(T<sub>h</sub> − T<sub>c</sub>), as in step 5; for heating it is T<sub>h</sub>/(T<sub>h</sub> − T<sub>c</sub>), always exactly 1 more, because the work you put in also ends up as heat on the hot side. [[how-a-heat-pump-moves-heat#ch3|How close real heat pumps get]] is worked out in a separate essay. {#a7 .explain}

Page complete. {#done .readout .success i18n=text}
