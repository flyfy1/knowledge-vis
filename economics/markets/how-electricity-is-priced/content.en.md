---
lang: en
title: How Electricity Is Priced: Marginal Pricing, Negative Prices and Storage · A Hands-on Essay
desc: The same kilowatt-hour can be worth less than nothing at noon and several times the usual price at dusk. How is a good that cannot be stored priced every few minutes? From a grid that must balance every second, through the merit order and marginal pricing, uniform price against pay-as-bid, near-vertical demand and scarcity prices, wind and sun pushing midday prices below zero, storage that buys low, sells high and flattens its own profit, the missing money and capacity payments, congestion and nodal prices, to why LCOE is not the value of a plant, and the data-centre load and market reforms of 2026. Nine models you can drag, nine diagrams.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.p: {v} yuan/MWh
u.gw: {v} GW
u.gwh: {v} GWh
u.x: {v}×
u.h: {v} h
u.kwyr: {v} yuan/kW·yr
u.wanh: {v} × 10,000 yuan/h
u.t: {v} yuan/t
u.yr: {v} yr
u.none: none
:::

# How Electricity Is Priced {#hero}

::: strings
kicker: Economics · Markets · A hands-on essay
:::

The same kilowatt-hour can be worth nothing at noon, or even cost you to take,<br>and several times the usual price at dusk. {.sub}

Electricity is a strange good. It is almost impossible to store, so production and consumption must match at every second. Its producers range from wind turbines and solar panels that burn no fuel to gas turbines that burn a lot of gas for every kilowatt-hour, a difference in cost of more than a hundredfold. Most of its buyers never see the real-time price. In Germany, Texas and several Chinese provinces, spot electricity markets set a price every fifteen minutes or even every five. So on a sunny spring noon the price can go negative, and generators pay users to take the power; the same day, when the sun sets, it jumps to the highest level of the day. This essay answers one question in twelve chapters and nine models you can drag: **for a good that cannot be stored, how is the price set every few minutes, and why does it jump like this?** {.lead}

The generators, load curves and costs in this essay are whole-number inputs to a toy power system, chosen to make the mechanisms visible. They do not match any real market's price levels. Real rules and figures are labelled with their market, date and source. The physical side of the grid, such as how frequency is held and why power travels at high voltage, is covered in another essay on this site, [[how-electricity-reaches-you|"Where the Power Comes From the Instant You Flip the Switch"]]; this essay covers only prices. Nothing here is investment or electricity-purchase advice. {.note}

## Balance Every Second {#ch1}

::: strings
toc: Balance every second
:::

The grid has no warehouse. Power produced and power used must be equal every second; if they drift apart, the frequency drifts too. So the electricity price has to answer not only "who sells?" but also "who sells in the next moment?" {.law}

You can put a barrel of oil or a tonne of coal in a warehouse and sell it months later. Electricity cannot be kept that way. A generator uses [[electromagnetic-induction#step1|electromagnetic induction]] to turn rotation into current; the current flows along the wires to users and is consumed almost at once. The big grid does have a small buffer: the rotors of all the synchronous generators carry a large amount of kinetic energy. When demand suddenly rises, the rotors slow a little, and the grid frequency (50 Hz in China and Europe) drops. Operators and automatic controls watch the frequency to decide whether to add output, a classic [[pid-control#step1|feedback control]] loop. These physical details are not the subject here, but they impose a hard constraint on price: **supply must chase demand at every moment.**

Two quantities need to be separated. **Power** is how much energy flows per second at a given instant, measured in kilowatts, megawatts and gigawatts (1 GW = 1 million kW); it is like how far the tap is open. **Energy** is power multiplied by time, measured in kilowatt-hours (the "units" on your bill) and megawatt-hours; it is like how much water has filled the bucket. [[power-converters#step0|Voltage, current and power]] shows the same thing on a single wire. Electricity prices are quoted per megawatt-hour (1 yuan/kWh = 1,000 yuan/MWh), the cost of building a plant is quoted per kilowatt, and a "shortage" means that at some instant the power is insufficient, not that the year's energy is short.

::: diagram dg-balance keys=dg.balance
cap: Figure 1. Load and generation over one day (schematic). The grey line is demand: low at night, rising in the morning, highest in the evening. Generators of different colours are stacked up and must exactly cover that line at every hour; if they fall short, load has to be shed, and if they overshoot, output has to be cut.
aria: Diagram: a rising and falling demand curve across the 24 hours of a day, with layers of generation in several colours stacked beneath it so they fill the area exactly
dem: Demand
base: Nuclear, hydro
coal: Coal
gas: Gas
vre: Wind and solar
h0: 0:00
h12: 12:00
h24: 24:00
note: At every moment: generation = demand
:::

So the power market is cut into many stages. Long-term contracts signed years ahead roughly set how much power will be needed. The day-ahead market schedules every hour (or quarter-hour) of tomorrow. The same-day real-time market corrects the plan every few minutes as actual conditions change. Last-second deviations are handled by automatic frequency control. The closer to "now", the fewer plants can still adjust and the more prices jump. The "price" in this essay means mainly the prices in the two **spot markets**, day-ahead and real-time. The price on a household bill is something else: it is set by government or bundled by retailers, and in many places it shields users from spot swings. The common **time-of-use tariff** (peak-valley pricing) is a rough copy of the spot curve: it divides the day into peak, flat and valley periods, each with a fixed price, so users roughly feel that some hours of the day are dearer than others. {.take}

## The Merit Order: Plants Queue by Marginal Cost {#ch2}

::: strings
toc: The merit order
:::

Line up all generators from cheapest to most expensive by what it costs to produce one more unit of power, and dispatch from the bottom until demand is met. The last plant dispatched sets the price at that moment, and its marginal cost is that price. {.law}

The extra cost a plant incurs to deliver one more megawatt-hour is its **marginal cost** (why the margin matters is explained in [[scarcity-moves#c2|the chapter on the margin in Scarcity Moves]]). Wind and solar cost almost nothing for one more unit of energy, so their marginal cost is close to zero. Hydro and nuclear are also low. Coal and gas burn fuel, and their marginal cost is roughly "fuel price ÷ generating efficiency". Efficiency matters because a heat engine can turn only part of its heat into work ([[carnot-cycle#step4|the Carnot cycle]]). In practice a coal plant turns about 40% of its fuel's heat into electricity, a combined-cycle gas turbine a little over 50%, and a simple-cycle gas turbine just over 30%.

The toy system in this essay has six classes of dispatchable plant: 6 GW of hydro, 8 GW of nuclear, 25 GW of newer coal, 15 GW of older coal, 12 GW of combined-cycle gas and 6 GW of simple-cycle gas (peakers), plus wind and solar whose output depends on the weather. With coal at 140 yuan per MWh of heat and gas at 300 yuan per MWh of heat, their average marginal costs are about {=ch2.mcHydro}, {=ch2.mcNuc}, {=ch2.mcCoalA}, {=ch2.mcCoalB}, {=ch2.mcCcgt} and {=ch2.mcOcgt} yuan/MWh. Within one class, plants differ in age and size, and so do their costs, so the model splits each class into ten smaller units with slightly different costs.

::: diagram dg-stack keys=dg.stack
cap: Figure 2. The merit order (schematic). The horizontal axis is cumulative generating capacity; the vertical axis is marginal cost. Plants form steps from cheapest to most expensive. The vertical line is demand at this moment; the step it crosses is the marginal plant, and that plant's cost is the price.
aria: A stepped supply curve running from left to right through wind and solar, hydro, nuclear, coal, gas and peaking gas, with a vertical demand line crossing the gas step
vre: Wind
hyd: Hydro
nuc: Nuc
coal: Coal
ccgt: Gas
ocgt: Peakers
dem: Demand
price: Price
x: Cumulative capacity →
y: Marginal cost
:::

::: lab ch2-model
model.title: Merit order: how demand, gas prices and wind and solar set the price
model.how: The default is evening demand of 65 GW, with only 6 GW of wind and solar and gas at 300. The steps are the plants in queue order, the white vertical line is demand, and the gold horizontal line is the clearing price. Drag demand to see it climb from coal to gas; double the gas price; then enlarge wind and solar and watch the whole row of steps shift right.
ctl.D: Demand
ctl.gas: Natural gas price (yuan/MWh of heat)
ctl.vre: Wind and solar output
ctl.carbon: Carbon price
cv.aria: Generating steps in merit order, a vertical demand line and a horizontal clearing-price line
cv.x: Cumulative capacity (GW) →
cv.y: yuan/MWh
leg.vre: Wind & solar
leg.hyd: Hydro, nuclear
leg.coal: Coal
leg.gas: Gas
read.P: Clearing price
read.marg: Marginal plant
read.pay: Users pay this hour
name.vre: Wind & solar
name.hydro: Hydro
name.nuclear: Nuclear
name.coalA: Newer coal
name.coalB: Older coal
name.ccgt: Combined-cycle gas
name.ocgt: Peaking gas
name.shed: Not enough, load shed
say.ok: With demand {D}, the last plant dispatched is <em>{marg}</em>, and the price is {P}; every plant online is paid this price.
say.shed: Demand {D} exceeds all available capacity of {cap}: the price hits its cap at {P}, and {shed} of demand has to be cut off.
:::

At the default evening hour, demand is 65 GW and wind and solar only 6 GW. The last plant dispatched is combined-cycle gas, and the price is {=ch2.P} yuan/MWh. Now double the gas price, from 300 to 600. In this hour gas generates only {=ch2.gasQ} GW, {=ch2.gasShare}% of the total, yet the price jumps to {=ch2.P600} yuan/MWh, up {=ch2.rise600}%. If demand is only 55 GW, the marginal plant is coal, and doubling the gas price has **no effect at all** on the price, which stays at {=ch2.P55} yuan/MWh.

That is the answer to "why does a rise in gas prices push up electricity prices as well?" The price follows the cost of the marginal plant, not the average cost. This is what happened in Europe in 2021–2022: gas was not a large share of generation, but in many hours it was the marginal plant, so the whole wholesale price followed gas.

Carbon prices enter the price the same way. Burning coal releases more CO₂ per unit of heat than burning gas, so a carbon price raises coal's costs more than gas's. This is one way of putting [[externalities#step3|externalities]] into the price. In the toy system, once the carbon price exceeds about {=ch2.swB} yuan/t, the average cost of combined-cycle gas falls below that of older coal; above about {=ch2.swA} yuan/t, it falls below that of newer coal, and the queue order changes. {.take}

## The Last Plant Sets the Price, and Everyone Is Paid It {#ch3}

::: strings
toc: Marginal pricing and rent
:::

Under a uniform clearing price, every plant is paid the marginal plant's price. The excess over its own cost is called **inframarginal rent**. It is not free money: in a market that sells only energy, it is the main source of the revenue with which nuclear, hydro and wind and solar recover their construction costs. {.law}

Each day the power exchange essentially runs a **uniform-price auction**. Each plant states how much it offers and at what price; the exchange adds the offers up from the cheapest, and the price at which they meet demand is what everyone is paid. Under competition, a plant's best bid is its own marginal cost. (The general logic of auctions is in [[auction-basics#step2|Auctions · Bidding and Telling the Truth]]; the wider design question is in [[mechanism-design|Mechanism Design & Auctions · How Bids Change Outcomes]].) If it bids too low, it may be forced to generate at a price below its cost; if it bids too high, it may be squeezed out and miss revenue it could have earned.

So something that many find uncomfortable happens: cheap nuclear, hydro, wind and solar are paid the gas price. In the default toy hour, users pay {=ch3.uni} million yuan in total, while the variable costs of all plants online, such as fuel, add up to only {=ch3.cost} million yuan. The rest, roughly half, is inframarginal rent. This is what [[supply-demand#step3|producer surplus]] looks like in the power market.

::: diagram dg-uniform keys=dg.uniform
cap: Figure 3. Two ways of paying (schematic). Left: uniform clearing price, where every plant online is paid the marginal plant's price; the area between the price line and each plant's cost is rent. Right: pay-as-bid, where each plant receives only its own bid. Once everyone knows the rules, though, the bids drift toward the clearing price they expect, and the outcome looks much like the left.
aria: Two stepped charts: on the left, one horizontal price line sits above all the steps; on the right, each step has been raised close to that line
left: Uniform clearing price
right: Pay-as-bid
rent: Rent
cost: Cost
price: Clearing price
guess: Bids chase the price
:::

Would switching to "each plant is paid only its own bid" (pay-as-bid) let users keep that half? Many people's first reaction is yes. The problem is that the bids are written by the plants themselves. Once the rule changes, nuclear will not bid 60 yuan. It will bid the clearing price it expects, less a margin, so that a bid guessed too high does not squeeze it out.

::: lab ch3-model
model.title: Uniform clearing price vs pay-as-bid: who gets how much
model.how: The bars are each class's inframarginal rent this hour (in 10,000 yuan). Compare the total bill users face under three rules: uniform clearing price; pay-as-bid with everyone bidding cost; and pay-as-bid with everyone bidding the expected clearing price less a margin. The default margin is 30 yuan/MWh.
ctl.D: Demand
ctl.m: Bid margin (yuan/MWh)
cv.aria: Bar chart of each class's inframarginal rent
cv.y: Rent (10,000 yuan/h)
read.uni: Uniform clearing price: users pay
read.cost: Pay-as-bid, everyone bids cost
read.pab: Pay-as-bid, everyone bids the expected price
say.ok: Under the uniform clearing price users pay {uni}; if everyone naively bids cost, pay-as-bid costs only {cost}. But once everyone learns to bid the expected clearing price less {m}, the bill returns to {pab}, a saving of just {save}.
:::

At the default margin of 30 yuan/MWh, the pay-as-bid bill is {=ch3.pab} million yuan, only {=ch3.save}% below the uniform price, not the half a naive calculation suggests. The smaller the margin (the more accurately people guess), the closer the two rules become.

The debate between the two rules is not settled, and the model shows what is at stake. Supporters of pay-as-bid say it strips away at least part of the rent and stops cheap plants from collecting a high price without lifting a finger. Opponents say it makes every plant **guess** the price. If it guesses wrong, a cheaper plant may bid too high, be replaced by a dearer one, and total system cost rises. Small plants, which lack the forecasting capacity of large firms, lose out more. (This is the line of argument in Kahn, Cramton, Porter and Tabors' analysis after the California electricity crisis, 2001.) Today most day-ahead markets in Europe and America use a uniform price; Britain's balancing mechanism and many ancillary-service markets use pay-as-bid. For what follows, one thing matters: **rent exists, and it is where low-marginal-cost plants recover their costs.** The negative prices and the "missing money" below both start from here. {.take}

## Demand Barely Moves, So a Small Gap Is a Big Price {#ch4}

::: strings
toc: Scarcity pricing
:::

Over minutes to hours, electricity use barely responds to price. When supply nears its limit, a little less power means the price must rise a lot to get enough people to use less. {.law}

Most people do not know the wholesale price at a given moment, and even if they did, they would not switch off the air conditioner because the price had doubled. In economic terms, the short-run [[supply-demand#step2|price elasticity]] of demand is very small. The elasticity ε means that a 1% change in price changes demand by ε%. Conversely, to cut demand by a given share, the price has to rise:

P₁/P₀ = (Q₁/Q₀)^(1/ε) {#eq .eq}

Suppose that at some moment the available power is 5% short of demand, and the price must cut demand by 5%. For an ordinary good with elasticity −1, the price need only rise to {=ch4.m1} times its original level; with elasticity −0.1, to {=ch4.m01} times; with −0.05, {=ch4.m005} times; with −0.02, {=ch4.m002} times. The closer elasticity is to zero, the steeper the price has to climb for the same gap.

::: lab ch4-model
model.title: The less flexible demand is, the more the price must rise for the same gap
model.how: The curve shows how many times the original price must rise as the shortfall grows from 0 to 20% (log scale). The dot is the shortfall you choose. The default elasticity is −0.1 and the shortfall 5%. Drag the elasticity to −0.02 to see the curve stand up.
ctl.eps: Short-run demand elasticity ε
ctl.short: Supply shortfall
cv.aria: Price multiple plotted against supply shortfall
cv.x: Supply shortfall →
cv.y: Price as a multiple of the original
read.mult: Price must rise to
read.eps: Elasticity
say.ok: Elasticity {eps}, shortfall {short}: the price must rise to <em>{mult}</em> times its original level for use to fall by this much.
:::

So the power price curve has a hockey-stick shape. Most of the time it is flat, set by the cost of coal or gas plants. In the few hours when demand approaches total available capacity, the price rises almost vertically. These high prices do two jobs. They tell every plant that can generate a little more that "generating more is worth the most now", and they tell every user who can use a little less that "using less is worth the most now" ([[scarcity-moves#c4|a price is a piece of information]]). They are also the main source of revenue for peaking plants, as chapter 8 shows.

The same shape makes market power dangerous. When demand barely moves and supply is near its ceiling, one large generator that takes a plant or two "into maintenance" can push the price sky-high. This is the same point as the [[why-a-few-firms-win#ch1|Lerner index]]: the less elastic demand is, the more room there is to mark prices up. Market regulators watch for this kind of withholding of capacity and set caps on spot prices. A price cap is itself a kind of [[where-taxes-fall#ch8|price ceiling]], and its cost is discussed in chapter 8. {.take}

## Wind and Sun: Zero Marginal Cost Flattens the Noon Price {#ch5}

::: strings
toc: Wind, solar and the duck curve
:::

Wind and solar have a near-zero marginal cost. When they arrive, the whole row of steps shifts right and the marginal plant becomes a cheaper one. Solar works only in daylight, so the midday price collapses while the evening price stays where it was. {.law}

The chapter 2 model looked at one hour. Now spread it over a day. The toy system's demand rises from 44 GW at night to 70 GW in the evening. Wind capacity is 20 GW and produces steadily at 30% of capacity all day. Solar capacity can be dragged, and it follows a clear-sky profile, peaking at noon and falling to zero at dawn and dusk. Each hour clears once, using the chapter 2 method.

::: diagram dg-duck keys=dg.duck
cap: Figure 4. The "duck curve" (schematic). The grey line is the day's demand. Subtracting wind and solar gives the "net load" that other plants must meet (the gold line). The more solar there is, the deeper the belly of the net-load curve sinks at noon, and the steeper it rises when the sun sets in the evening, giving a duck-shaped profile.
aria: Diagram: a gentle demand curve and a net-load curve that sinks deeply at noon and rises steeply in the evening
dem: Demand
net: Net load = demand − wind and solar
belly: Midday dip
neck: Evening ramp
h0: 0:00
h12: 12:00
h24: 24:00
:::

::: lab ch5-model
model.title: Electricity prices across a day: more solar, cheaper at noon
model.how: Bars are the hourly price. The gold line is net load (demand minus the wind and solar actually used), and grey is wind and solar that is curtailed. The default is 40 GW of solar and 30% wind output. Drag solar back to 0, then raise it step by step.
ctl.solar: Solar capacity
ctl.wind: Wind output (of 20 GW installed)
cv.aria: Bars of hourly prices across 24 hours, with a net-load curve
cv.x: Hour →
cv.y: yuan/MWh
leg.price: Price
leg.net: Net load (right axis, GW)
leg.curt: Curtailed wind and solar
read.noon: Price at 12:00
read.eve: Price at 19:00
read.avg: Daily average
read.curt: Curtailed over the day
say.ok: Solar {solar}: price at noon {noon}, in the evening {eve}, daily average {avg}.
say.curt: Solar {solar}: the noon price falls to {noon}, but the evening price is still {eve}. At noon, {curt} of wind and solar output has no buyer and must be curtailed.
:::

With no solar, the 12:00 price is {=ch5.noon0} yuan/MWh, the 19:00 price {=ch5.eve0}, and the daily average {=ch5.avg0}. With 40 GW of solar, for {=ch5.zeroH} hours at midday the price falls to near zero, and the daily average drops to {=ch5.avg40}. Yet the 19:00 price is still {=ch5.eve40}, not one yuan lower, because the sun has already set. At the midday peak, wind and solar produce more than demand minus the plants that must stay on, and {=ch5.curt40} GWh has to be curtailed over the day.

This is the "merit-order effect" of wind and solar. They do not directly lower the bid of the most expensive plant; they push demand to the left, so the marginal plant becomes a cheaper one. For users it is good news: the average price falls. For every generator it is bad news, wind and solar included, because they produce most when prices are lowest. That becomes a key problem in chapter 10.

Why wind and solar are so cheap at the margin, and are installed so fast, follows another regularity: the prices of PV modules and batteries fall steadily as cumulative output grows ([[why-some-countries-got-rich#ch7|Wright's law]], [[why-batteries-hold-so-little#ch8|the learning curve in battery prices]]). For why wind and solar replace coal and gas, see [[why-the-planet-warms|A Little CO₂ · Why the Planet Warms]] and [[climate-energy#step2|Climate Energy Ledger · How Sunlight Becomes Temperature]]. {.take}

## Negative Prices: Who Will Pay to Keep Generating {#ch6}

::: strings
toc: Negative prices
:::

A price below zero means that some plant still generating at this moment would rather pay than stop: stopping and restarting costs more, or every kilowatt-hour it produces still earns a subsidy from elsewhere. The depth of a negative price equals the cheapest cost of getting someone to stop. {.law}

With lots of solar, the price alone will only fall to zero. Zero-marginal-cost generators curtail themselves when the price is below zero, and the price stops at zero. To go below zero you need one of two things.

The first is **inflexibility**. Nuclear stations and many coal plants cannot stop at will. Stopping and restarting takes hours or even days, costs extra fuel, and wears parts through hot and cold cycles. For them, paying a little money for a few midday hours to keep running is cheaper than shutting down and restarting. In the toy model, nuclear is willing to keep generating down to −50 yuan/MWh, and a coal plant's "minimum stable output" block keeps running at any price above −100 yuan/MWh. The second is an **output-based subsidy**. If a wind farm receives S yuan from the government for each MWh it produces, then as long as the price stays above −S it will keep producing.

::: diagram dg-neg keys=dg.neg
cap: Figure 5. The midday supply steps (schematic). Steps below zero are plants willing to pay to generate. Subsidised wind and solar bid −subsidy; nuclear and the minimum output of coal that cannot easily stop bid −restart cost. Where demand meets a step below zero, the price is negative.
aria: Diagram: the leftmost steps of the supply stack sit below the zero line, and the demand line crosses one of them at a point below zero
zero: 0 yuan
sub: Subsidised wind and solar: −subsidy
nuc: Nuclear: cannot stop
coal: Coal minimum output: −restart cost
dem: Midday demand
price: Negative price
:::

::: lab ch6-model
model.title: When the price turns negative, and how far
model.how: The default is 50 GW of solar, zero subsidy and a 10 GW coal minimum stable output. First look at the midday price stuck at zero with much curtailment; then raise the output subsidy; then raise or lower the coal minimum output.
ctl.solar: Solar capacity
ctl.sub: Subsidy per MWh for wind and solar
ctl.must: Coal minimum stable output
cv.aria: Bars of the 24-hour price, with the part below the zero line in red
cv.x: Hour →
cv.y: yuan/MWh
read.hours: Hours with negative prices
read.min: Lowest price of the day
read.curt: Curtailed over the day
say.none: No negative prices: the midday low is {min}. Wind and solar switch themselves off at a zero price, so {curt} was curtailed.
say.neg: <em>{hours}</em> hours of the day have negative prices, with a low of {min}, and {curt} is curtailed.
:::

With 50 GW of solar and no subsidy, the midday price stops at {=ch6.min0} yuan/MWh, and {=ch6.curt0} GWh is curtailed over the day. With a subsidy of 50 yuan per MWh for wind and solar, {=ch6.h50} hours a day have negative prices, with a low of {=ch6.min50} yuan/MWh. Raise the subsidy to 150 yuan and the lowest price falls to {=ch6.min150} yuan/MWh. Now the price is set by the restart cost of the coal plant's minimum-output block, and curtailment falls to {=ch6.curt150} GWh: subsidised solar is willing to pay to generate, and it pushes out the nuclear and coal minimum output that bid higher in those hours.

Inflexibility works from the other side. With no subsidy, cutting the coal minimum output from 10 GW to zero brings curtailment down from {=ch6.curt0} to {=ch6.curtMr0} GWh; raising it to 20 GW pushes curtailment to {=ch6.curtMr20} GWh. The more plants that must stay on, the less room midday leaves for wind and solar.

So a negative price is not a sign that the market is "broken". It accurately reports a fact: at this moment one more unit of energy is a burden, and whoever can produce less or use more should be paid to do so. It also points to two things that can be changed: whether subsidies should be decoupled from the price (paid only when the price is positive, or paid per MW of capacity rather than per MWh), and whether old plants can be made more flexible. Much of the subsidy and market reform in Europe and China in recent years is aimed at these two things; see chapter 11. {.take}

## Storage: Buy Low, Sell High, and Flatten Your Own Spread {#ch7}

::: strings
toc: Storage arbitrage
:::

A battery charges when prices are low and discharges when they are high. Each cycle earns high price × efficiency minus low price. But as more batteries arrive, charging itself lifts the trough and discharging itself lowers the peak. The spread narrows, and the last battery earns almost nothing. {.law}

If energy can be stored, the price curve from chapter 5, collapsing at noon and steep in the evening, is a ready-made business: charge at near-zero prices at midday and sell in the evening. A battery bank has three parameters: **power** P (how much it can charge or discharge per hour), **capacity** E (how much it can hold at once; E/P is its "hours of storage"), and **round-trip efficiency** η (how many kWh come out for each kWh put in, roughly 80–90% for lithium batteries; why batteries lose energy and why each cycle has a cost is covered in [[why-batteries-hold-so-little#ch7|battery ageing]]). The daily arbitrage profit is

Profit = Σ (p_sell × η − p_buy) × q {#eq .eq}

where q is the energy in each charge-and-discharge pair. A pair of "charging hour, discharging hour" is worth doing whenever p_sell × η > p_buy.

::: diagram dg-arb keys=dg.arb
cap: Figure 6. Storage arbitrage (schematic). Charging at low midday prices (cyan arrows: charging is extra demand, lifting the trough) and discharging at high evening prices (red arrows: discharging is extra supply, lowering the peak). The gap between the two periods shrinks.
aria: Diagram: a price curve that is low at midday and high in the evening; charging arrows at midday lift the trough and discharging arrows in the evening cut the peak
before: Price without storage
after: Price with storage
charge: Midday charging: the trough is filled
discharge: Evening discharge: the peak is shaved
:::

::: lab ch7-model
model.title: The more storage, the less each kilowatt earns
model.how: Default: 40 GW of solar, 2-hour batteries and 85% round-trip efficiency. Top: the grey line is the price without storage, the bars are the price with storage, cyan is charging and red is discharging. Bottom: the average annual arbitrage revenue per kilowatt as total storage power goes from 0 to 30 GW. Drag total power to see the spread narrow.
ctl.P: Total storage power
ctl.H: Hours each battery bank can discharge
cv.aria: The day's prices with and without storage, and the hours of charging and discharging
cv2.aria: Curve of annual arbitrage revenue per kilowatt of storage falling as total storage grows
cv.x: Hour →
cv.y: yuan/MWh
cv2.x: Total storage power (GW) →
cv2.y: yuan/kW·yr
leg.before: Without storage
leg.after: With storage
leg.ch: Charging
leg.dis: Discharging
read.per: Annual earnings per kW
read.spread: Day's high minus low
read.out: Discharged per day
say.ok: {P} of storage in {H} batteries: average annual earnings of {per} per kW, and the daily spread narrows to {spread}.
say.zero: At this much storage the spread has already been squeezed to {spread}: one more battery bank would barely earn back its round-trip losses.
:::

The first small batch of batteries (0.5 GW) earns on average {=ch7.p05} yuan per kW a year on this day's price curve. With total storage at 10 GW, earnings fall to {=ch7.p10} yuan; at 20 GW, only {=ch7.p20} yuan; at 30 GW, {=ch7.p30} yuan. The gap between the day's highest and lowest prices narrows from {=ch7.s0} yuan/MWh to {=ch7.s30}. Beyond that point, charging lifts midday prices toward the cost of coal, discharging presses evening prices toward the same level, and what remains of the spread only covers the efficiency losses, so arbitrage stops.

The curve in the lower chart does not fall evenly. While there is little storage it declines slowly; somewhere in the low-to-mid teens of gigawatts it suddenly collapses. The cause is the toy system's supply steps: in the midday hours the price sits at zero or on hydro's near-zero cost, and the next step up is coal, with nothing in between. As long as some cheap midday hour is not yet full, new batteries charge there and earn almost the whole spread, so average revenue falls only slowly. Once every cheap midday hour is full, any further charging has to buy at the coal price, while evening discharge keeps pressing the peak down, so the spread and the revenue collapse together. A real market has many more plants and finer steps, so this cliff would be far gentler, but the direction is the same: the more storage, the less each kW earns.

That is the full answer to "how does storage make money": it earns the spread, and in doing so it erodes the spread. The first batteries earn the most. Later investors see revenue fall until the annual revenue per kilowatt just equals the annual cost of a battery bank. Real storage therefore rarely relies on one revenue stream: it sells frequency regulation, reserves and capacity at the same time, and it helps solar stations move midday power into the evening. The same business can be run by many small devices together. Home batteries, EV chargers and air conditioners that can be shifted slightly in time can be aggregated in software and dispatched on price as one unit, which looks to the market like a power station. This is a **virtual power plant**. It earns the same spread, and it erodes it too.

The model has limits. Prices for the day are known in advance, storage has perfect foresight, each day is at most one full cycle, and the order of charging and discharging is not strictly optimised (the day is treated as a repeating loop). The algorithm adds energy step by step as a greedy approximation, not an exact optimum. Before storage, electricity was almost the only bulk commodity that could not be "bought and held", so its forward price was not bound by [[a-fair-price-for-a-bet#ch1|the cost of carry]], and midday and evening, or winter and summer, could be entirely different prices. Generators and large users could only [[a-fair-price-for-a-bet#ch10|hedge]] with contracts. Storage brings a little "holding" back into the power market, and the ceiling on the spread now roughly follows the cost of storage. {.take}

## The Missing Money: Who Pays for a Plant That Runs Fifty Hours a Year {#ch8}

::: strings
toc: The missing money and capacity payments
:::

A peaking plant runs only in a few dozen of the tightest hours of the year, so all its fixed costs for the year must be recovered from those high prices. If the price cap is set below the price it needs to break even, no one will build it. The gap is called the "missing money", and a capacity payment is one way to fill it. {.law}

Chapter 4 said that in the hours when demand nears the supply limit the price spikes; chapter 3 said that rent pays for plants. Put them together and look at the most expensive plant: a peaking gas unit at the far right of the merit order that runs only at the tightest moments. When it runs, it sets the price itself and earns no rent; it makes a profit only when scarcity pushes the price above its cost. If a year has H such scarce hours, the price cap is P_cap and its marginal cost is c, then its annual gross margin per kilowatt is

Gross margin = H × (P_cap − c) {#eq .eq}

This money has to cover its fixed cost per kilowatt per year, F (the annuity on the construction investment, plus staff and maintenance). To break even, the price cap must be at least c + F/H.

::: diagram dg-missing keys=dg.missing
cap: Figure 7. A peaking plant's year (schematic). The horizontal axis runs over the 8,760 hours of a year, sorted from highest to lowest price. The plant earns a profit only in the leftmost few dozen hours. The grey block is its annual fixed cost, the gold block is the gross margin available under the price cap, and the difference between them is the missing money.
aria: Diagram: a price curve falling from left to right, with a small segment at the left above the peaker's cost; a gold block for the margin and a larger grey block for fixed cost beside it
curve: Price (sorted high to low)
cost: Peaker marginal cost
capl: Price cap
margin: Margin
fixed: Fixed cost
gap: Missing money
hours: 8,760 h →
:::

::: lab ch8-model
model.title: Price cap, scarce hours and the missing money
model.how: Default: a price cap of 1,500 yuan/MWh, 50 scarce hours a year, and a peaking plant fixed cost of 500 yuan/kW·yr (illustrative numbers). Gold bars are gross margin, grey bars are fixed cost, and red is the gap. Drag the cap to see how high it must be before the plant gets built.
ctl.cap: Spot price cap
ctl.H: Scarce hours per year
ctl.F: Peaking plant fixed cost
cv.aria: Bars comparing a peaking plant's annual gross margin with its fixed cost
cv.margin: Margin in scarce hours
cv.fixed: Fixed cost
cv.gap: Gap
read.margin: Annual margin
read.gap: Missing money
read.capStar: Cap needed to break even
say.gap: Cap {cap}, {H} scarce hours: it earns only {margin} a year, short by <em>{gap}</em>. To pay for itself on the spot price alone, the cap must reach {capStar}, or scarce hours must reach {hStar}.
say.ok: Cap {cap}, {H} scarce hours: it earns {margin} a year, enough to cover its fixed cost, so no extra capacity fee is needed.
:::

With the default numbers, the peaker's marginal cost is {=ch8.mc} yuan/MWh, and 50 scarce hours earn it only {=ch8.margin} yuan per kW a year, {=ch8.gap} yuan short of its 500 yuan fixed cost. To pay for itself on the spot price alone, the cap must be {=ch8.capStar} yuan/MWh, about twenty times a normal price. Or, at a 1,500 yuan cap, it needs {=ch8.hStar} scarce hours a year, which would mean frequent blackouts.

There is a dilemma here. If the cap is set high, the money to break even comes from those few dozen hours, at prices that are frightening and hard to predict. Politicians and users find that hard to accept, and investors worry the rules may change. If the cap is set low, as with any [[where-taxes-fall#ch8|price ceiling]], the shortage appears elsewhere; here, that means no one wants to build reserve plants. Economists call this gap the "missing money".

Places deal with it in roughly three ways. None is simply right or wrong; each just pays the bill in a different place:

- **Energy-only market with a high cap:** under the rules, prices rise automatically as shortage approaches. The Texas grid, ERCOT, is the best-known example; the specific figures are in chapter 11. {#w1}
- **Capacity market:** auctions held years ahead buy a promise to be available at a future time. Winning plants receive a capacity payment per kW and must be available when needed. PJM in the eastern United States and Britain use this approach. {#w2}
- **Capacity price:** the authority sets a fixed price per kW per year. China's capacity price for coal plants, in force from 2024, belongs to this type; see chapter 11. {#w3}

All three fill the red gap in this chapter's model from a different pocket. {.take}

## Wires: Location, Congestion and Nodal Prices {#ch9}

::: strings
toc: Congestion and nodal prices
:::

Electricity has to travel along wires, and wires have limited capacity. When the wires are not congested, there is one price across the grid. Once a line is jammed, its two ends become two markets: the cheap end cannot sell and the dear end cannot buy, and the difference in price is the line's **congestion rent**. {.law}

The models so far have assumed that all plants and users sit at one point. In a real grid, wind and coal are often in the north and west, while big users are in the east and south, with capacity-limited lines in between. The lines also lose power: the bigger the current, the more the conductor heats and the more is lost ([[ohms-law#step0|Ohm's law]], and [[simple-circuits#step3|simple circuits]]), so long-distance transmission uses high voltage and low current. The grid is a classic [[why-a-few-firms-win#ch2|natural monopoly]]: building two competing lines along the same route makes little sense, so transmission is usually a regulated utility, while generation and retail can compete.

::: diagram dg-wires keys=dg.wires
cap: Figure 8. Two nodes and one line (schematic). The north has wind and coal and little demand; the south has only gas and high demand. With the line unconstrained, cheap northern power flows south and both sides share one price. Once the line is jammed, the north is priced by its marginal plant and the south by gas.
aria: Diagram: a northern node with wind turbines and coal on the left, a southern node with gas and a city on the right, and a transmission line between them marked with its capacity limit
north: North
south: South
wind: Wind
coal: Coal
gas: Gas
load: Demand
line: Transmission line (limited capacity)
pN: Northern price
pS: Southern price
:::

::: lab ch9-model
model.title: Once a line is jammed, the same kilowatt-hour has two prices
model.how: The north uses 10 GW and has wind plus 20 GW of coal (cost 340). The south uses 40 GW and has only gas (cost 560). The default line capacity is 10 GW and northern wind 15 GW. Widen the line to 30, then raise wind to 30.
ctl.T: Line capacity
ctl.W: Northern wind output
cv.aria: Diagram of the two nodes' prices, generation and line flow
cv.north: North
cv.south: South
cv.flow: Flow
read.pN: Northern price
read.pS: Southern price
read.rent: Congestion rent
read.curt: Northern wind curtailed
say.free: The line is not jammed: the north sends {flow}, and both sides are at {pS}.
say.bind: The line is jammed at {flow}: the north is at {pN} and the south at {pS}; the line's congestion rent for the hour is {rent}.
say.curt: The line is jammed at {flow}: northern wind is more than can be sent out, so {curt} is curtailed; the northern price falls to {pN}, and the south is still at {pS}.
:::

With the default 10 GW line, the north can generate cheaply but can send only 10 GW out. The northern price is {=ch9.pN} yuan/MWh, set by its coal, and the southern price is {=ch9.pS} yuan/MWh, set by gas. The gap times 10 GW gives this line a congestion rent of {=ch9.rent} million yuan per hour. Compared with an unconstrained line, the system spends {=ch9.redis} million yuan more an hour, because southern gas runs to produce power that northern coal could have supplied. Raise northern wind to 30 GW and the north can neither use it nor send it out: {=ch9.curtW30} GW must be curtailed, and the northern price falls to {=ch9.pNW30} yuan/MWh. Widen the line to 30 GW and it is no longer jammed; both sides sit at {=ch9.pT30} yuan/MWh.

That is the idea of the **locational marginal price** (nodal price): the price at each node is what it costs the system to add one more megawatt there (Schweppe and colleagues, 1988; Hogan, 1992). PJM, ERCOT and California price by node. Germany as a whole is one price zone; when northern wind cannot reach the south, the system pays southern plants to generate more and northern plants to generate less afterwards ("redispatch"), and the bill is spread into grid charges. How China's provincial spot markets clear is set by each province's rules: some compute nodal prices, others use zones or one province-wide price. This essay has not checked them province by province.

A nodal price is a signal. It tells investors where new stations should be built and where grids should be expanded, and it tells energy-hungry data centres and electrolysers to locate where prices are low. Who receives the congestion rent, and how it is used to expand lines, is part of each region's regulatory rules. {.take}

## LCOE: Why Cost per Kilowatt-Hour Is Not a Plant's Value {#ch10}

::: strings
toc: LCOE and capture price
:::

The levelised cost of energy (LCOE) answers "on average, what does each kilowatt-hour cost this plant over its life?" The market, however, pays "what is the price at the times it generates?" The gap between the two decides whether a plant makes money, and the gap widens as more plants of the same kind are built. {.law}

A plant spends a large sum to build, then runs for decades, paying operating costs as it generates. To spread those costs over each kilowatt-hour, the money and the output in each year must be converted to today's value ([[why-one-rate-moves-everything#ch1|discounting]]):

LCOE = Σ cost_t/(1 + r)^t ÷ Σ output_t/(1 + r)^t {#eq .eq}

The numerator is the present value of all costs; the denominator is the present value of all output. Output is discounted too, because LCOE is defined as the constant price at which selling power exactly recovers all costs and earns a return of r. For the toy solar plant, the investment is 3,000 yuan per kW, operation and maintenance 45 yuan per kW a year, output 1,300 kWh per kW a year, and the life 25 years. At a 6% discount rate the LCOE is {=ch10.L6} yuan/MWh; at 3% it is {=ch10.L3}, and at 10% {=ch10.L10}. Solar's costs are almost all paid on day one, so it is especially sensitive to interest rates, much more so than gas plants, where fuel is the bigger share.

::: diagram dg-lcoe keys=dg.lcoe
cap: Figure 9. Cost and value are different things (schematic). The horizontal axis is solar's share of the system. The flat dashed line is solar's LCOE, which barely changes with share; the falling curve is solar's capture price, the market price weighted by its own output. Once the two lines cross, building one more solar plant no longer recovers its cost.
aria: Diagram: a horizontal dashed LCOE line and a capture-price curve falling from upper left to lower right, crossing in the middle
lcoe: Levelised cost of energy (LCOE)
capture: Capture price
share: Solar share →
cross: Beyond: no payback
:::

The market pays this plant the price **when it generates**. The average price weighted by a plant's output is called its **capture price**, and its ratio to the average price over the whole day is called the **value factor**. Chapter 5 showed that the more solar there is, the cheaper the midday price, and solar generates only at midday.

::: lab ch10-model
model.title: The more solar there is, the cheaper solar sells
model.how: The gold line is solar's capture price as its capacity grows (using one clear-sky day from the chapter 5 toy system). The dashed line is LCOE, and the dot is the capacity you choose. Default: 6% discount rate, 3,000 yuan per kW invested, 30 GW of solar.
ctl.r: Discount rate
ctl.capex: Investment per kW
ctl.solar: Solar capacity
cv.aria: Solar capture price falling as capacity grows, with a horizontal LCOE line
cv.x: Solar capacity (GW) →
cv.y: yuan/MWh
leg.cap: Capture price
leg.lcoe: LCOE
read.lcoe: LCOE
read.cap: Capture price
read.vf: Value factor
read.share: Solar share of energy
say.above: Solar {solar}: the capture price {cap} is above the LCOE of {lcoe}, so building one more still pays back.
say.below: Solar {solar}: the capture price {cap} is already below the LCOE of {lcoe}; building one more solar plant cannot recover its costs from selling power alone.
:::

In this toy system, at 20 GW of solar (generating {=ch10.sh20}% of the day's electricity) the capture price is {=ch10.c20} yuan/MWh and the value factor {=ch10.v20}. At 30 GW ({=ch10.sh30}%) it is {=ch10.c30} yuan/MWh, with a value factor of {=ch10.v30}. At 40 GW ({=ch10.sh40}%) it falls to {=ch10.c40} yuan/MWh, with a value factor of {=ch10.v40}, already below the LCOE of {=ch10.L6} yuan/MWh. The cost of solar has not changed; its value has.

So the two statements "solar's LCOE is now lower than coal's" and "solar plants are getting harder to make money from" can both be true. Comparing plants on LCOE alone misses three things: when a plant generates (the value of timing), where it generates (the locational value of chapter 9), and whether it can generate when needed (the capacity value of chapter 8). Joskow's 2011 paper and Hirth's 2013 study of the "market value" of European wind and solar are about exactly this. Storage, interregional transmission and flexible demand can all pull the falling capture price back up. {.take}

## Where the Frontier Is (December 2026) {#ch11}

::: strings
toc: Where the frontier is
:::

The mechanisms of the first ten chapters can be seen in three real places: the EU's integrated day-ahead market, of which Germany is part; ERCOT in Texas; and China's provincial spot markets, now being rolled out. The questions now cluster in three areas: how negative prices are growing and how the rules are changing; who pays for backup capacity; and how large the new load from data centres will be. {.law}

Below, the material is split into three groups: what has happened and can be checked, together with the rules in force; what happens when real readings are put into this essay's toy models; and forecasts and judgements from institutions. Each rule is labelled with its market and the date of the version, and is not extended to other markets. Two items in the first group are tagged "Reported": their original documents could not be opened at the time of writing, and their content comes from reliable secondary reports or official summaries.

### Established: what has happened, and the rules in force {#h.est .sub3}

- <span class="tag h">Established</span> **Germany's negative-price hours are rising.** From the Bundesnetzagentur's SMARD data: hours with negative day-ahead prices numbered 301 in 2023 (published 3 January 2024), 457 in 2024 and 573 in 2025, about 6.5% of the year (published 5 January 2026). {#e1}
- <span class="tag h">Established</span> **The European day-ahead market has price limits.** Annex I of ACER Decision No. 02/2026 sets the harmonised minimum clearing price of the Single Day-Ahead Coupling (SDAC) at −500 EUR/MWh and the maximum at +4,000 EUR/MWh; near the maximum, the cap can be raised automatically under the rules. How far negative prices can go is written into the rules. {#e2}
- <span class="tag h">Established</span> **Texas relies on the energy market alone, with a high cap.** Texas Administrative Code 16 TAC §25.509 (ERCOT's scarcity-pricing rule, as amended effective 20 December 2023) sets the system's high offer cap (HCAP) at 5,000 US dollars per MWh, which applies from the start of each year; if peakers' cumulative net margin in that year exceeds a set threshold, the rest of the year runs under a low cap of 2,000 US dollars per MWh. ERCOT has no capacity market; its reserve plants depend mainly on high prices in scarce hours, the first approach in chapter 8. {#e3}
- <span class="tag h">Established</span> **China's coal capacity price.** A notice from the National Development and Reform Commission (NDRC) and the National Energy Administration (NEA) on establishing a capacity price mechanism for coal power (Fagaijiage [2023] No. 1501, 8 November 2023) sets coal plants' fixed costs at a national standard of 330 yuan per kW per year. The share recovered through the capacity price in 2024–2025 is around 30% in most provinces and around 50% in some; from 2026 it rises to at least 50%. This is the third approach in chapter 8. {#e4}
- <span class="tag h">Established</span> **China's new energy enters the market.** A notice from the NDRC and NEA on deepening market-based pricing for new energy to promote high-quality development (Fagaijiage [2025] No. 136, 27 January 2025) provides that, in principle, all output from new-energy projects enters the power market, with on-grid prices formed by market trading. At the same time, a "sustainable-development price settlement mechanism" settles the difference outside the market against a "mechanism price". For projects commissioned before 1 June 2025, the mechanism price is no higher than the local coal benchmark price; for projects commissioned later, it is set each year by competitive bidding. The direction matches the point in chapter 6 about decoupling subsidy from price: wind and solar sell at market prices in the market, and the difference is settled outside it. {#e5}
- <span class="tag h">Established</span> **China's spot markets are to cover the whole country.** A notice from the NDRC General Office and the NEA General Office on comprehensively accelerating spot electricity market construction (Fagaiban Tigai [2025] No. 394, 16 April 2025) sets the target of near-complete coverage of spot markets by the end of 2025. It requires Hubei to enter formal operation by the end of June 2025 and Zhejiang by the end of 2025, with Anhui and Shaanxi to aim for the end of June 2026. The NDRC and NEA's *Guidelines for Market Construction in Regions with Continuous Spot Operation*, published in September 2025, stated that the spot markets of seven provinces and regions (Shanxi, Guangdong, Shandong, Gansu, Western Inner Mongolia, Hubei and Zhejiang) had entered formal operation. {#e6}
- <span class="tag r">Reported</span> **The EU's electricity market design reform.** EU Regulation (EU) 2024/1747 was adopted on 13 June 2024, published on 26 June 2024 and entered into force on 16 July 2024. According to the European Parliament's Legislative Observatory summary, it requires direct price support for new wind, solar, geothermal, run-of-river hydro and nuclear plants to take the form of a "two-way contract for difference": the generator pays back when the market price is above the agreed price, and is paid the gap when it is below. The rule applies only three years after the regulation enters into force; law-firm summaries give the start as contracts signed from 17 July 2027. The text of the regulation itself could not be opened at the time of writing. {#e7}
- <span class="tag h">Established</span> **Storage is growing fast.** The California Energy Commission reported on 7 August 2026 that the state's battery storage had reached 21,112 MW. Xinhua, on 30 July 2026, reported the National Energy Administration's *China New-Type Energy Storage Development Report (2026)*: at the end of 2025, China's new-type storage capacity was 136 GW. {#e8}
- <span class="tag r">Reported</span> **The eastern US capacity auction keeps hitting its cap.** PJM announced the results of the Base Residual Auction for delivery year 2027/28 on 17 December 2025: it cleared at the price cap approved by the Federal Energy Regulatory Commission, 333.44 US dollars per MW-day, and procurement fell about 6,500 to 6,600 MW short of the reliability requirement (reports use different bases; the American Public Power Association's report of 19 December 2025 gives 6,623 MW). This auction and the previous one were both subject to a temporary price floor and cap (Utility Dive, 18 December 2025). The next auction, for delivery year 2028/29, cleared in July 2026, again at the cap (325 US dollars per MW-day), about 6,800 MW short (POWER magazine, 17 July 2026). The PJM website could not be opened at the time of writing; these figures all come from trade-press reports. {#e9}

### Demonstrated: real readings put into this essay's model {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **A higher cap means fewer scarce hours are needed.** By the formula in chapter 8, the toy peaker (marginal cost {=ch8.mc} yuan, fixed cost 500 yuan per kW-year) needs {=ch8.hStar} scarce hours to break even at a 1,500 yuan cap. Raise the cap to 10,000 yuan and it needs only {=ch11.h10k} hours. A high cap with very few scarce hours is ERCOT's logic. This is an order of magnitude only, not ERCOT's actual costs. {#d1}
- <span class="tag m">Demonstrated</span> **Storage flattens the spread.** In the chapter 7 toy system, as storage grows from 0 to 20 GW, the gap between the day's highest and lowest prices narrows from {=ch7.s0} to {=ch7.s20} yuan/MWh, and the annual revenue per kW falls from {=ch7.p05} yuan for the first 0.5 GW to {=ch7.p20} yuan at 20 GW. California's 21 GW of batteries are doing this in reality; this essay has not checked how much their revenue has actually fallen. {#d2}

### Forecasts and judgements {#h.claim .sub3}

- <span class="tag l">Forecast (one source)</span> **Data-centre electricity use.** IEA, *Energy and AI* (2025): global data-centre electricity use was about 415 TWh in 2024, about 1.5% of global electricity, and in the base case reaches about 945 TWh by 2030. The IEA's 2026 *Key Questions on Energy and AI* updates the estimates to 485 TWh in 2025 and about 950 TWh in 2030 (about 3%). These are scenario projections, and estimates from different bodies differ widely. For prices, what matters is not total annual energy but **which node this load lands on and whether it can use less at tight times** (chapters 4 and 9). How high-consumption data centres are themselves supplied with power is covered in [[how-power-reaches-the-cpu#ch10|chapter 10 of How Power Reaches the CPU]]. {#c1}
- <span class="tag l">View (one side)</span> **What to do about negative prices.** One side holds that negative prices are a useful signal, and that more storage and flexible demand should respond to them. The other holds that they expose a flaw in subsidy design, and that subsidies should stop being paid at negative prices. The EU's two-way contracts for difference and China's "mechanism price" both change the relation between subsidies and market prices, and their effects will take years to show. This point is unresolved as of the time of writing. {#c2}

The figures in this chapter are the most recent available on 2 December 2026. Sources are listed in the footer. "Demonstrated" only means that a reading has been put into this essay's toy model. It is not a forecast, and it says nothing about any market's future prices. {.take}

## Five Questions to Ask When Someone Says Power Prices Will Rise or Fall {#ch12}

::: strings
toc: Five questions to ask
:::

Whether a power-price number is high or low depends on the time, the place and the rules by which it was set. {.law}

{.qs}
- **Which plant is marginal right now?** Fuel and carbon prices reach the price only when their plant is the marginal one (chapter 2). {#q1}
- **How far is it from the supply limit?** When demand barely moves, the last few percent of capacity decides whether the price spikes (chapters 4 and 8). {#q2}
- **When wind and solar are generating, who cannot stop, and who holds an output-based subsidy?** That decides whether the midday price sits at zero or falls below it (chapters 5 and 6). {#q3}
- **Are storage and wires enough?** They move midday power into the evening and northern power south, and they flatten the spreads too (chapters 7 and 9). {#q4}
- **Are you looking at cost or at value?** LCOE says what was spent; the capture price says what was earned. The two split apart as the share grows (chapter 10). {#q5}

Back to the opening question. A good that cannot be stored must have supply equal demand at every moment, so the exchange stacks plants by marginal cost and the last one sets everyone's price. Demand barely moves, so the price spikes when supply is tight and collapses when it is loose. Zero-marginal-cost wind and sun flatten the midday price, and inflexibility and subsidies push it below zero. Storage, wires and capacity mechanisms each act on the spreads from the direction of time, space and reserve, turning them into signals for investment and, bit by bit, wearing them down. {#sum .sum}

::: footer
**Sources.** Theory: Boiteux (1949), *Revue Générale de l'Électricité* 58, on peak-load pricing; Schweppe, Caramanis, Tabors and Bohn, *Spot Pricing of Electricity* (Kluwer, 1988); Hogan (1992), *Journal of Regulatory Economics* 4(3), on nodal prices and transmission rights; Stoft, *Power System Economics* (IEEE Press/Wiley, 2002); Kahn, Cramton, Porter and Tabors (2001), *The Electricity Journal* 14(6), on uniform price and pay-as-bid; Cramton and Stoft (2005), *The Electricity Journal* 18(7), on capacity markets; Joskow (2008), *Utilities Policy* 16(3), on capacity payments; Joskow (2011), *American Economic Review* 101(3), comparing the costs of intermittent and dispatchable generation; Hirth (2013), *Energy Economics* 38, on the market value of wind and solar; Sioshansi, Denholm, Jenkin and Weiss (2009), *Energy Economics* 31(2), on the value of storage arbitrage. Frontier: Bundesnetzagentur SMARD press releases (3 January 2024 and 5 January 2026); ACER Decision No. 02/2026, Annex I (SDAC price limits); Texas Administrative Code 16 TAC §25.509; NDRC and NEA Fagaijiage [2023] No. 1501 (8 November 2023) and [2025] No. 136 (27 January 2025); NDRC General Office and NEA General Office Fagaiban Tigai [2025] No. 394 (16 April 2025); NDRC and NEA, *Guidelines for Market Construction in Regions with Continuous Spot Operation* (September 2025); Regulation (EU) 2024/1747 and the European Parliament Legislative Observatory's summary of it; California Energy Commission press release (7 August 2026); Xinhua (30 July 2026) report on the *China New-Type Energy Storage Development Report (2026)*; Utility Dive (18 December 2025) and the American Public Power Association (19 December 2025) on the PJM 2027/28 capacity auction, and POWER magazine (17 July 2026) on the 2028/29 auction; IEA, *Energy and AI* (2025) and *Key Questions on Energy and AI* (2026). For the two items tagged "Reported" in the text, the original documents could not be opened at the time of writing.

**Model.** A toy power system: six classes of dispatchable plant, with thermal marginal costs computed as fuel price ÷ efficiency + carbon price × emission factor ÷ efficiency + variable O&M. Each class is split into ten units whose costs are spread evenly within ±8%. Demand does not respond to price in any hour; clearing is uniform. In chapter 3, "learned" pay-as-bid means each plant bids the higher of "uniform clearing price minus margin" and its own cost. Chapter 4 uses constant-elasticity demand; chapters 5–7 use one 24-hour clear-sky day, with storage by greedy approximation; chapter 8 is one peaking plant's annual account; chapter 9 is two nodes and one line; chapter 10 is the standard LCOE formula. All of it is in models.js, and every number on the page is recomputed from the model and pinned by tests/models.cjs. This essay was written by an AI (Claude) and is not investment advice.
:::
