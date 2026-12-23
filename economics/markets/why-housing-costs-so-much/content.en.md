---
lang: en
title: Why Housing Costs So Much: Land, Supply, Rates and Credit · A Hands-On Essay
desc: Building a home costs about the same everywhere, so why do homes cost four times income in some cities and twenty times in others? Starting from "house price = land + construction": in a monocentric city, land is dearer the closer it is to the centre; supply elasticity decides whether the same demand shock becomes more homes or higher prices; the user cost of housing ties prices to rents; interest rates and down payments cap what buyers can bid; population and urbanisation decide how much must be built each year; and housing as collateral lets prices and credit push each other. Six hands-on models, ending with the new evidence on zoning, rent control and house-price paths since 2020.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.wan: ¥{v}
u.mn: ¥{v} million
u.yuan: ¥{v}
u.km: {v} km
u.x: {v}×
u.yr: {v} yr
u.yrs: {v} years of income
u.hh: {v} million households
u.dens: {v} households/km²
u.ykm: ¥{v} per km per year
u.m2: {v} m²
u.mm2: {v} million m²
:::

# Why Housing Costs So Much {#hero}

::: strings
kicker: Economics · Markets · A hands-on essay
:::

Building a home costs about the same everywhere,<br>so why do homes cost four times income in some cities and twenty times in others? {.sub}

The same reinforced concrete, the same hundred square metres: in a small town it sells for four or five years of a family's income; in the centre of a big city it takes ten to twenty years. Where does the gap go? This essay answers one question in eight chapters: **what determines the price of a home, and why does it vary so much from place to place?** Chapter 1 splits the price into construction and land, and shows why land value follows distance from the city centre. Chapter 2 looks at supply: when demand rises, some cities get more homes and others get higher prices. Chapter 3 puts buying and renting side by side and works out what it costs each year to live in your own home. Chapter 4 shows how interest rates and down payments cap what buyers can bid. Chapter 5 shows how population and urbanisation decide how many homes must be built each year. Chapter 6 shows how a house serving as collateral lets prices and credit push each other. Chapter 7 is the frontier: new evidence on zoning and rent control, and house-price paths since 2020. Chapter 8 gives you five questions to use when reading any house-price news. {.lead}

This essay was written by AI. Every model is a scaled-down toy: the cities, populations and prices are integers chosen to make the mechanisms visible, and correspond to no real city; real figures are labelled with their sources and dates. Zoning, rent control and China's property sector are contested, so this essay sets out models and evidence and does not take sides. **This is about mechanisms, not advice on buying, selling or borrowing, and it does not predict house prices anywhere.** {.note}

## House price = land + construction {#ch1}

::: strings
toc: House price = land + construction
:::

A home's price splits into two parts: the money to build the house, and the money for the land beneath it. Construction costs differ little from one place to another within a country; land can differ by tens of times. Land is expensive because people will pay to live close to things. {.law}

Two developers building the same block in two cities pay about the same for steel, concrete, lifts and labour, yet the selling prices can differ several-fold. The difference is in the land, not the building. Economic historians have stitched together house-price series for 14 advanced economies going back to 1870. Adjusted for inflation, prices were roughly flat for the first eighty years and rose steadily only from the mid-twentieth century; about 80% of that rise came from land values rather than from homes becoming more expensive (Knoll, Schularick and Steger, 2017). So to ask why homes are expensive, first ask: **why is land expensive?**

A plot of land has no use in itself; what gives it value is its location. The simplest answer comes from an old urban-economics model, the **monocentric city model** (Alonso 1964, Muth 1969, Mills 1967). Suppose all jobs are in the centre and every household commutes. Each kilometre further out adds a year's commuting cost in money and time. If people at the centre and at the edge are equally satisfied, then central housing must cost more by exactly the commuting cost saved. This land-price curve, which falls with distance from the centre, is called the **bid-rent curve**.

::: diagram dg-city keys=dg.city
cap: Figure 1. A monocentric city: jobs are in the centre, commutes get longer farther out, and land prices fall until at the edge they reach farmland prices. Schematic, not to scale.
aria: Schematic: a set of concentric rings with the job district at the centre, and a land-price curve falling from the centre to the farmland price at the city's edge
cbd: Jobs
ring: Housing
farm: Farmland
edge: City edge
up: Land price
x: Distance from centre →
f: Commuting cost saved = extra land price paid
:::

In the city below, every household has a home of the same size; residential land holds {=ch1.D} households per square kilometre (roughly the density of a mid-rise estate), and 30% of the city's land is used for housing. A home costs ¥{=ch1.C} to build; a homestead plot at the edge is worth ¥{=ch1.A}; household income is ¥{=ch1.y} a year. Each year's land rent is [[why-one-rate-moves-everything#ch1|discounted]] into a land price at a 4% annual return (chapter 3 explains where that number comes from).

::: lab ch1-model
model.title: More people and dearer commuting make central land worth more
model.how: Drag the number of households, the commuting cost and the number of households each square kilometre can hold. Watch the gold land-price curve fall with distance, and read the price-to-income ratio at the centre and the citywide average.
ctl.N: Households
ctl.t: Commuting cost
ctl.D: Housing density
cv.aria: Curve of house price against distance from the city centre: construction cost sits below, land value above, and land value falls to farmland prices at the city edge
cv.x: Distance from centre (km)
cv.y: Price per home (¥10k)
cv.build: Construction cost
cv.land: Land value
cv.edge: City edge
read.edge: City radius
read.pc: Central house price
read.rc: Central price-to-income ratio
read.ra: Citywide average price-to-income ratio
read.sh: Land share of the central price
say.main: City radius {edge}: a person living at the centre saves {rent} a year in commuting, which at 4% is capitalised into land value and puts a central home at {pc}, or <em>{rc}</em> annual income; the citywide average is {ra}.
:::

The default city has {=ch1.N} million households and a radius of {=ch1.edge} km. A person living at the centre pays ¥{=ch1.rent} less a year in commuting than one at the edge; capitalised into land, that puts a central home at ¥{=ch1.pc} million, or {=ch1.rc} times annual income, of which land makes up {=ch1.shc}%. The citywide average home costs ¥{=ch1.pa} million, or {=ch1.ra} times income. A small city of {=ch1.N50} million households, with a radius of {=ch1.edge50} km, has a central price-to-income ratio of only {=ch1.rc50}; a big city of {=ch1.N1000} million households sees its centre rise to ¥{=ch1.pc1000} million, or {=ch1.rc1000} times income. Construction cost is the same in every case; all the change is in land.

There is one more knob worth remembering: **density**. Cutting the number of homes each square kilometre can hold from 10,000 to 5,000 forces the same people to spread out. The city radius grows from {=ch1.edge} km to {=ch1.edge5k} km, and the central price-to-income ratio rises from {=ch1.rc} to {=ch1.rc5k} times. In reality, how high and how densely one may build is often set by planning rules rather than by technology; chapter 2 returns to this. Put {=ch1.N1000} million households, 5,000 households per square kilometre and a commuting cost of ¥3,000 per kilometre per year together, and the central price-to-income ratio is {=ch1.rc20} times, the citywide average {=ch1.ra20}. So the "twenty times" of the opening question can come from city size, commuting costs and sparse building alone.

Who receives this model's land rent? In most countries, the landowner. In China, urban land is owned by the state: local governments sell decades-long use rights to developers in a lump sum (70 years for residential land), and the proceeds go into the local government fund budget. This is what is commonly called **land-sale finance**: under this system, the land rent that the model assigns to a "landlord" becomes local government revenue through land sales, which can pay for roads and metro lines. How much of local budgets this makes up varies from place to place; chapter 7 gives the national total. Economists have noted since Ricardo that land rent is income from scarce location, earned by the owner without any effort; [[scarcity-moves#c9|"income flows to the scarce side"]] is about exactly this. Because the supply of land does not shrink when it is taxed, a tax on land value distorts almost no decision: the tax comes out of the land price once and for all; see [[where-taxes-fall#ch10|*Where Taxes and Price Caps Really Fall*, ch. 10]].

This model has one centre, one kind of house and one kind of household; commuting cost rises in a straight line with distance; and land is valued by discounting at a fixed rate of return. Real cities have many centres, school districts, metro stations and river views, and rich and poor value commuting time differently. The model shows only one thing: **land value is what people pay for location, and the bigger the city, the dearer the commute and the fewer the homes that can be built, the more that payment grows.** For why people will pay to be in a big city, see [[why-cities-grow#ch3|Why Do Cities Grow, and Why Do Traffic Jams Happen for No Reason?, chapter 3]]. {.take}

## Can supply keep up? {#ch2}

::: strings
toc: Can supply keep up?
:::

How far prices rise when more people want to live in a city depends on how many new homes can be built. Where building can keep up, extra demand mostly becomes homes; where it cannot, extra demand mostly becomes higher prices. {.law}

Two cities receive the same batch of new jobs, and the same thirty percent more people want to move in. One city is flat on every side, and planning allows building outwards and upwards; developers see that prices are above construction cost and start work at once. The other is bounded by sea on one side and mountains on the other; the remaining land is capped in height and density, and approvals take years. A year later the first city has many new homes and prices have barely moved; the second has built only a few more homes, and its prices have jumped.

The number that measures how much can be built is called **housing supply elasticity**: if prices rise 1%, the number of homes rises by a few percent. Together with demand, it determines whether a demand shock ends up as more quantity or as higher price. This is the same arithmetic that decides how a tax's burden is shared: a shock that hits both sides falls mostly on whichever side cannot move, see [[where-taxes-fall#ch2|*Where Taxes and Price Caps Really Fall*, ch. 2]]; the supply and demand curves themselves are in [[supply-demand#step0|Supply & Demand]].

::: diagram dg-kink keys=dg.kink
cap: Figure 2. The housing supply curve has a kink: above construction cost, more can be built as prices rise; below it, homes do not disappear, so the curve becomes vertical. Demand rises and falls therefore have asymmetric effects. Schematic, not to scale.
aria: Schematic: a kinked supply curve that slopes up to the right above the kink and is vertical below it; two demand curves shift to the right and to the left
p: Price
q: Quantity of housing
cost: Construction cost line
s: Supply
d0: Original demand
up: Demand rises
dn: Demand falls
note: Built homes cannot be unbuilt
:::

Homes are also durable. When demand rises, more can be built. When demand falls, homes already built do not vanish, so at the existing stock the supply curve becomes a vertical line. A fall in demand of the same size therefore shows up as a fall in price in every city, however fast it built before (Glaeser and Gyourko, 2005).

::: lab ch2-model
model.title: The same demand shock hits two cities
model.how: Drag the demand shock (positive means more people want to move in) and the supply elasticity of the constrained city. The loose city's supply elasticity is fixed at 4, both cities' demand elasticities are 0.7, and both start at a price of 100 (construction cost plus one plot of raw land). Watch how many homes each city adds and how much its prices rise.
ctl.s: Demand shock
ctl.es: Supply elasticity of the constrained city
cv.aria: Two supply-and-demand diagrams: left, a city with loose supply; right, a constrained city; each has a kinked supply curve, the original demand curve and the shifted demand curve
cv.loose: Loose city
cv.tight: Constrained city
cv.q: Quantity
cv.p: Price
read.lp: Loose-city house price
read.lq: Loose-city housing stock
read.tp: Constrained-city house price
read.tq: Constrained-city housing stock
read.tb: Homes built per 100 units of new demand in the constrained city
say.up: Demand up {s}: the loose city builds {lb} homes, and its price rises only {lp}; the constrained city builds only {tb} homes, and its price rises <em>{tp}</em>.
say.down: Demand down {s}: neither city loses a single home, and prices fall <em>{tp}</em> in both. Building faster does not help.
say.zero: No change in demand: both cities stay at the original price and quantity.
:::

By default demand rises 30%. The loose city's price rises only {=ch2.lp}% and its housing stock grows {=ch2.lq}%: for every 100 units of new demand it builds {=ch2.lb} homes. The constrained city (supply elasticity 0.4) sees its price rise {=ch2.tp}%, its stock grow only {=ch2.tq}%, and builds just {=ch2.tb} homes per 100 units of new demand. The part of the price above construction cost is what would-be buyers shut out of the market are willing to pay. If the demand shock is pushed to −20%, prices fall {=ch2.down}% in both cities, and the housing stock stays the same.

Why are supply conditions different? Saiz (2010) estimated supply elasticities for each US metropolitan area and split the causes into two kinds: geography, meaning how much land is water or has slopes steeper than 15% and cannot be built on; and regulation, which he measured with the Wharton Residential Land Use Regulatory Index. Coastal metros walled in by sea and mountains and heavily regulated have the lowest elasticities; cities on the southern US plains are several times higher. Glaeser, Gyourko and Saks (2005) offered a more intuitive measure: **how far a home's price exceeds "construction cost plus a plot of raw land"**. This gap is small in most US cities and large in a few, such as Manhattan; they called it a regulatory "tax". Glaeser and Gyourko (2018) are cautious in their conclusion: the evidence suggests that in these places the costs of regulation often exceed the external costs that new building would impose, but this is not settled.

Zoning rules do address real problems: tall buildings block neighbours' sunlight, more people mean roads jam and schools overflow, and factories should not sit next to homes. These are [[externalities#step3|externalities]]: one person's decision imposes costs on others. The dispute is over how far to go. The stricter the rules, the lower the supply elasticity and the lower the density in chapter 1's model, and the more the same demand turns into price rather than homes. Which side bears the larger cost is an empirical question; chapter 7 looks at the cleanest recent evidence.

The model's supply and demand elasticities are fixed numbers; the shock arrives all at once, with no years of construction lag and no speculative demand from expectations that prices will keep rising (chapter 6). Real supply elasticity changes with the price level: when prices are far above construction cost, a lot gets built; near construction cost, almost nothing is. {.take}

## Buying vs renting: user cost and the price-to-rent ratio {#ch3}

::: strings
toc: Buying vs renting
:::

Living in your own home also carries a "rent", paid to yourself: the interest the money tied up in the house could have earned, property tax, maintenance and depreciation, the risk that prices swing, minus expected price gains. In equilibrium, the ratio of house price to rent equals the inverse of this **user cost**. {.law}

Two people live in the same complex in identical flats. One pays ¥{=ch3.rent} a year in rent. The other spent ¥{=ch3.price} to buy the flat and so seems to pay no rent. But that ¥{=ch3.price} could have earned interest if saved or lent; the flat needs repairs and ages; some places charge an annual property tax; and prices may rise or fall. Adding these up gives what living in your own home really costs each year: the **user cost of housing** (Poterba, 1984).

::: diagram dg-usercost keys=dg.usercost
cap: Figure 3. Living in your own home also carries a yearly "rent": the interest on the money, tax, maintenance and depreciation, and risk, minus expected price gains. Divide this sum by the house price to get the user-cost rate. The numbers match the model's defaults below.
aria: Schematic: a stacked bar showing interest, property tax, maintenance and depreciation, and risk premium; on the right, expected price gains are subtracted, and what remains is the user cost
r: Interest 4%
tax: Property tax 0.5%
keep: Maintenance and depreciation 2%
risk: Risk 1.5%
g: − Expected price gain 2%
u: = User cost 6%
f: House price × user-cost rate ≈ one year's rent
:::

If buying and renting are equally good in other respects, people will shift between them until "one year's rent" roughly equals "house price × user-cost rate". So **house price ÷ annual rent = 1 ÷ user-cost rate**. This ratio, house price divided by annual rent, is the **price-to-rent ratio**; its inverse is the rent yield. It is the housing equivalent of a price-earnings ratio: a house is a stream of rent you do not have to pay, a stock is a stream of dividends. Both can be valued by [[what-a-stock-is-worth#ch3|discounting cash flows]] and read backwards with the [[what-a-stock-is-worth#ch4|price-earnings ratio]].

::: lab ch3-model
model.title: User cost sets the equilibrium price-to-rent ratio
model.how: Drag the interest rate, property tax, maintenance and depreciation, the risk premium and expected price growth, and watch the gold line: the lower the user cost, the higher the house price relative to rent. Then drag the observed price-to-rent ratio to read how fast prices would have to rise each year, on expectations alone, for that ratio to match the user cost.
ctl.r: Interest rate (cost of funds)
ctl.tax: Property tax
ctl.keep: Maintenance and depreciation
ctl.risk: Risk premium
ctl.g: Expected price growth per year
ctl.obs: Observed price-to-rent ratio
cv.aria: Price-to-rent ratio against expected annual price growth: a horizontal line for the observed ratio, and its intersection with the curve marks the expected price growth needed
cv.x: Expected price growth per year (%)
cv.y: House price ÷ annual rent
cv.obs: Observed ratio
cv.need: Required expected growth
read.u: User-cost rate
read.pr: Equilibrium price-to-rent ratio
read.y: Observed rent yield
read.need: To match, prices must rise each year by
read.l1: Cut the rate by 1 point, the ratio rises
say.ok: User cost {u}, so the equilibrium house price is {pr} times annual rent. The observed ratio is {obs} times (rent yield {y}); to match the user cost, prices would have to rise by <em>{need}</em> a year.
say.inf: Expected price growth is now at least as large as all holding costs: by this formula the house price can be any multiple of rent. This is exactly where the formula breaks down and a bubble can sustain itself.
:::

By default, with interest at 4%, property tax 0.5%, maintenance and depreciation 2% and a risk premium of 1.5%, minus expected price growth of 2% a year, the user cost is {=ch3.u}% and the equilibrium house price is {=ch3.pr} times annual rent. If the price you observe is 50 times annual rent, meaning a rent yield of only {=ch3.y}%, the model reverses the question: to make that price consistent with the user cost, holders would need to believe prices will rise {=ch3.gneed}% a year. This does not show that the price is wrong; it shows what expectations it implies. Whether those expectations are right, the model cannot say.

This formula has a dangerous property: **the lower the user cost, the more sensitive the house price is to it.** At a user cost of 6%, cutting the rate by one point raises the equilibrium price-to-rent ratio by {=ch3.l1}%; at a user cost of just 4%, the same one-point cut raises the ratio by {=ch3.l1low}%. Himmelberg, Mayer and Sinai (2005) use this to warn that a high price-to-rent ratio in a low-rate period is not necessarily a bubble, but it is far more fragile to changes in rates and expectations. The logic is the same as why long-duration bonds and growth stocks fear rate rises; see [[why-one-rate-moves-everything#ch8|*Why One Central-Bank Rate Moves the Price of Everything*, ch. 8]]. When expected price growth is large enough to eat all the holding costs, the formula gives infinity: as long as prices keep rising, the rising price itself sustains them. This is the entry point to [[why-markets-go-mad#ch2|bubbles]].

Rents also enter the price index. Statistical agencies measuring the price of housing as a consumption good cannot use house prices directly, because buying a home is half buying an asset. The US CPI uses **owners' equivalent rent**: what you would receive by renting out your own home. See [[how-an-economy-is-measured#ch3|*How an Economy Is Measured*, ch. 3]]. So when house prices boom, the housing component of CPI may rise only slowly.

The model treats buying and renting as the same home, equally pleasant to live in. In reality they differ: you can renovate your own home freely and are not at risk of eviction, while a rented home can be left at any time. Many countries give tax breaks for owner-occupied housing: in the US, mortgage interest is deductible and the imputed rent of an owner-occupied home is not taxed as income. Poterba's 1984 paper is about how inflation and these tax rules pushed down the user cost. This chapter explains only the link between price and rent; it does not answer who should buy and who should rent. {.take}

## How interest rates and credit push house prices {#ch4}

::: strings
toc: Rates and credit push prices
:::

Most people borrow to buy a home, so what buyers can pay is often determined not by what the house is worth, but by how much the bank will lend and how much the buyer has saved for a down payment. Whichever of these two lines is reached first sets the ceiling on prices. {.law}

Two earlier essays on this site cover the direct effect of interest rates. For the same monthly payment on a 30-year mortgage, a rise in rates from 2.65% to 7.79% cuts the loan you can borrow by about 44%; see [[why-one-rate-moves-everything#ch8|*Why One Central-Bank Rate Moves the Price of Everything*, ch. 8]]. How the monthly payment is calculated, why most of it goes to interest in the early years, and how repayments change when a floating rate resets: see [[where-a-mortgage-payment-goes#ch2|the payment formula]], [[where-a-mortgage-payment-goes#ch3|the repayment schedule]] and [[where-a-mortgage-payment-goes#ch6|floating rates]]. This chapter adds the second line: **the down payment**.

::: diagram dg-afford keys=dg.afford
cap: Figure 4. A buyer's bid has two ceilings: monthly payments cannot exceed a set share of income, and the down payment cannot exceed savings. The lower line is the one that counts. Schematic, not to scale.
aria: Schematic: the horizontal axis is the mortgage rate; a payment-cap curve falls as rates fall, a horizontal down-payment cap line runs across, and the lower of the two is drawn in bold
x: Mortgage rate →
y: Affordable house price (multiple of annual income)
pay: Payment cap
down: Down-payment cap
bind: Effective cap
f: At low rates, the down payment usually binds first
:::

Suppose a bank requires monthly payments of no more than 30% of pre-tax income, lends up to 70% of the price over 30 years, and a household has saved the equivalent of two years' income. All figures are expressed as multiples of annual income, so the result holds at any income level.

::: lab ch4-model
model.title: Payments or down payment: which one stops you first
model.how: The horizontal axis is the mortgage rate. The gold line is the highest price the monthly payment allows (all savings go to the down payment, plus the largest loan the payment can carry); the teal line is the highest price the down payment allows (savings exactly meet the minimum down payment). The lower line is the one that counts. Drag the rate, the loan-to-value ratio, the payment-to-income cap and savings, then set a price-to-income ratio to read the monthly payment it needs and the years of saving the down payment requires.
ctl.r: Mortgage rate
ctl.ltv: Maximum loan as share of price
ctl.phi: Payment cap as share of income
ctl.S: Savings (multiples of annual income)
ctl.pti: Price-to-income ratio
cv.aria: Highest affordable price against mortgage rate: a falling payment-cap curve, a horizontal down-payment cap line, and a point marking the current rate
cv.x: Mortgage rate (%)
cv.y: House price ÷ annual income
cv.pay: Payment cap
cv.down: Down-payment cap
cv.pti: Your price-to-income ratio
read.max: Highest affordable (price-to-income ratio)
read.bind: Binding constraint
read.share: Share of income this price needs in payments
read.down: Down payment this price needs
bind.pay: Payments
bind.down: Down payment
say.pay: At a {r} rate, <em>payments</em> bind first: you can afford up to {max} times annual income. Cutting rates lifts this line directly.
say.down: At a {r} rate, the <em>down payment</em> binds first: you can afford up to {max} times annual income. Cutting rates further does not help unless banks lend more, or you can find more cash.
:::

At the default rate of 4%, the payment cap allows a price of {=ch4.pay4} times annual income, but the down-payment cap allows only {=ch4.down4} times: **the down payment is what binds**. Raise the rate to 7% and the payment line falls to {=ch4.pay7} times, so payments bind. Cut it to 2% and the payment line rises to {=ch4.pay2} times, but the down-payment line is still {=ch4.down4} times, so cutting rates further does nothing to the highest affordable price. Conversely, loosening the loan-to-value ratio from 70% to 85% doubles the down-payment line, and at 4% payments become the binding constraint, with a maximum of {=ch4.ltv85} times. In a city where homes cost 10 times income, with a 70% loan-to-value ratio, at a 4% rate the monthly payment takes {=ch4.share}% of income and the down payment needs {=ch4.dy} years of income; at 7% the payment takes {=ch4.share7}%.

If most buyers bid according to what they can borrow, house prices follow credit conditions: interest rates, loan-to-value ratios, down-payment requirements and debt-service ratio caps. Loosen any one of them and it tends first to show up as higher prices rather than more homes, especially in cities that cannot build, like those in chapter 2. Favara and Imbs (2015) used a natural experiment: US states that allowed banks to open branches across state lines at different times. After deregulation, mortgage lending rose and house prices followed, rising more where supply elasticity was low. There is also evidence in the other direction: Glaeser, Gottlieb and Gyourko (2010) estimate that falling real interest rates explain only about a fifth of US house-price growth over 1996–2006. For how rates travel from the central bank to mortgages, see [[where-money-comes-from#ch8|interest-rate transmission]]; for the anchor of long-term rates, see [[why-one-rate-moves-everything#ch6|the Taylor rule and the natural rate]].

Banks do not lend without limit, and they do not screen borrowers by rate alone: down-payment ratios and debt-service ratio caps are a form of rationing; see [[when-buyers-cant-see-quality#ch8|*When Buyers Can't See Quality*, ch. 8, on credit rationing]]. Many central banks and regulators treat loan-to-value and debt-service caps as **macroprudential** tools, tightening when house prices rise fast and loosening when they fall; chapter 6 explains why.

The household in the model has one income and one set of savings; the interest rate is fixed over 30 years; and the bank applies the two caps strictly. Real buyers get help from their parents, can sell an old home, see their rates reset, and find that inflation eases their real burden year by year; see [[where-a-mortgage-payment-goes#ch8|*Where Does Your Mortgage Payment Actually Go?*, ch. 8]]. What the model shows is this: **where supply cannot keep up, a large part of the money from looser credit turns into higher prices.** {.take}

## Population and structure: where demand comes from {#ch5}

::: strings
toc: Population and structure
:::

How many homes must be built each year depends not on how many people there are, but on how much the needed floor space changes each year: people moving into cities, the extra space each person wants, and the replacement of old homes. Once the catch-up is complete, the number of homes to be built each year drops sharply, even if the population does not fall. {.law}

A country's housing stock is like a reservoir. Inflow is the new homes built each year; outflow is homes demolished, aged out or no longer fit to live in. The water level people "need" is the product of three numbers: population, the share living in cities, and floor space per person. When the first two rise, the level must climb, and each year a great deal must flow in; once the level nears the top, inflow need only replace outflow.

::: diagram dg-flow keys=dg.flow
cap: Figure 5. Housing is a stock: floor space needed = population × urbanisation rate × floor space per person. Homes to build each year = the increase in floor space needed + replacement of old homes. Schematic, not to scale.
aria: Schematic: three boxes multiply to give the floor space needed; a reservoir represents the housing stock, with new homes flowing in from above and old homes flowing out below
pop: Population
urb: Urbanisation rate
area: Area per person
need: Floor space needed
stock: Housing stock
build: New homes each year
old: Demolition and ageing
f: Rising level needs big inflow; at the top, only replacement
:::

The model is an imaginary country of 100 million people. At the start 55% live in cities, averaging 28 square metres per urban resident. Over time urbanisation moves towards 75% and floor space per person moves towards 40 square metres, each closing 6% of its remaining gap a year; population shrinks 0.2% a year; and 1.5% of old homes need replacing each year. It does not correspond to any real country's data.

::: lab ch5-model
model.title: Once the catch-up is complete, how many homes are built each year
model.how: Drag the end-point urbanisation rate, the end-point floor space per person, the population growth rate and the rate of replacing old homes. The gold bars are new homes built because more floor space is needed; the teal bars replace old homes. Read the construction in year 20 and year 40 as a share of year 1.
ctl.U: End-point urbanisation rate
ctl.F: End-point floor space per person
ctl.n: Population growth per year
ctl.d: Replacement rate for old homes
cv.aria: Bar chart: new floor space built each year over 40 years, split into space for growing needs and replacement of old homes, falling over time
cv.x: Year
cv.y: New homes per year (million m²)
cv.grow: Growing need
cv.repl: Replacing old homes
read.b1: New building in year 1
read.r20: Year 20 as a share of year 1
read.r40: Year 40 as a share of year 1
read.rs: Share of replacement in year 20
say.main: Year 1 needs {b1} built; by year 20 it has fallen to <em>{r20}</em> of that, and by year 40 it is {r40}. Population change is only one cause; the main driver is the catch-up, step by step, reaching its end.
:::

By default, the homes to be built in year 20 are only {=ch5.r20}% of year 1's, and {=ch5.r40}% in year 40; by year 20, {=ch5.repl20}% of new construction is merely replacing old homes. Population has not collapsed; it falls only 0.2% a year. Push population growth down to −1% a year and year-20 construction drops to {=ch5.r20n}% of year 1. What really determines construction volume is when the **catch-up** of urbanisation and floor space per person ends.

So population and housing must be considered on two levels. **Prices** follow where people want to live: a city that attracts people can see its prices rise even while the national population shrinks (chapters 1 and 2). **Construction volume** follows changes in the needed stock, and it is highly sensitive to how close urbanisation and floor space per person are to saturation. For how a country's working-age population peaking affects growth, see [[why-some-countries-got-rich#ch8|*Why Some Countries Got Rich*, ch. 8]]. Rogoff and Yang (2021) use this line of reasoning to argue that China's floor space per person is already close to that of some wealthy economies, and that housing construction may have peaked.

Population models have also famously gone wrong. Mankiw and Weil (1989), basing their forecast on the low birth rates after the baby boom, predicted that US real house prices would fall about 47% by 2007. The opposite happened: US real house prices rose considerably after that. Their demographic arithmetic was not wrong; they erred in treating house prices as a function of population alone, leaving out land and supply from chapters 1 and 2, and credit from chapter 4. {.take}

## A house is both a home and an asset {#ch6}

::: strings
toc: Home and asset
:::

A house is most families' largest asset and the collateral for their largest loan. When prices rise, more can be borrowed and more can be spent on homes, which pushes prices up further; when prices fall, the loop reverses. Collateral pushes prices further from their fundamentals than they would otherwise go. {.law}

On a household's balance sheet, the house is on the left and the mortgage on the right; the difference is the household's net worth. If the house is worth ¥{=ch6.price} and the mortgage is ¥{=ch6.debt}, net worth is ¥{=ch6.eq0}; a 20% fall in prices leaves net worth at ¥{=ch6.eq1}, a loss of {=ch6.lost}%. This is [[why-banks-run#ch2|leverage]]: borrowing magnifies how a change in asset prices affects one's own funds. Over the long run, housing has been an asset with returns comparable to equities and much smaller swings: Jordà and colleagues (2019), using data for 16 countries over 1870–2015, find that the real annual return on housing is about the same as on equities, but far less volatile. That makes it a natural candidate for collateral.

::: diagram dg-loop keys=dg.loop
cap: Figure 6. The collateral loop: higher prices make the same home support more borrowing, which funds more demand for homes and pushes prices higher still. The reverse holds too. Schematic.
aria: Schematic: four boxes form a loop: rising house prices, collateral becomes more valuable, borrowing capacity grows, demand for homes increases, which returns to rising prices
p: Rising house prices
c: Collateral worth more
l: More borrowing capacity
d: Stronger home demand
f: The higher the loan-to-value ratio, the faster the loop turns
:::

The model below writes the loop as one line: each year's deviation of the house price = fundamental shock + loop strength × last year's deviation. Loop strength equals the loan-to-value ratio multiplied by the share of new borrowing capacity that turns into money for buying homes (default 0.8). The fundamental shock (for example, income from a batch of new jobs) lasts 5 years and then disappears.

::: lab ch6-model
model.title: The higher the loan-to-value ratio, the harder prices overshoot
model.how: Drag the size and duration of the shock, the loan-to-value ratio and the strength of the loop. The gold line is the house price; the dashed line is the price if there were fundamentals only, with no loop. Then see how much down payment remains after 15 years for someone who bought at the peak with the maximum loan-to-value ratio.
ctl.s: Fundamental shock
ctl.H: Shock lasts
ctl.ltv: Loan-to-value ratio
ctl.th: Share of borrowing capacity spent on homes
cv.aria: Deviation of house prices from the starting level over 15 years: a gold line with the loop, and a dashed line with fundamentals only; the gold line rises higher
cv.x: Year
cv.y: Deviation of house price (%)
cv.loop: With collateral loop
cv.base: Fundamentals only
cv.peak: Peak
read.m: Loop strength
read.mult: Amplification multiple
read.peak: Maximum rise
read.keep: Down payment left for those who bought at the peak
say.keep: The loop amplifies a {s} shock to a maximum <em>{peak}</em>. Someone who bought at the peak with a {ltv} loan-to-value ratio keeps {keep} of their down payment once the shock has gone.
say.under: The loop amplifies a {s} shock to a maximum <em>{peak}</em>. Someone who bought at the peak with a {ltv} loan-to-value ratio, once the shock has gone, finds the house no longer covers the loan: the whole down payment is lost, and they owe {neg} more than the house is worth.
:::

By default the loop strength is {=ch6.m}, and the long-run amplification is 1 ÷ (1 − {=ch6.m}) = {=ch6.mult} times: a fundamental shock that raises prices 10% for 5 years is pushed by the loop to a maximum of {=ch6.peak}% above the start (not the full {=ch6.mult} times, because the loop takes several years to build). Once the shock passes, prices return close to the starting level, and someone who bought at the peak with a 70% loan has only {=ch6.keep}% of their down payment left. Raise the loan-to-value ratio to 90% and the loop strength becomes {=ch6.m90}, amplifying {=ch6.mult90} times, with a maximum rise of {=ch6.peak90}%; buyers at the peak lose their whole down payment, and the house is not enough to repay the loan. This is called **negative equity**.

This is the essence of a [[how-a-crisis-spreads#ch8|credit cycle]]: in booms, collateral is valuable, borrowing is easy, and the borrowed money pushes up collateral prices; at a turn, the same loop runs in reverse. In *House of Debt* (2014), Mian and Sufi use US county data to show that after 2006 the places where prices fell most and household debt was highest saw the sharpest consumption declines, the mechanism behind a [[why-recessions-happen#ch6|balance-sheet recession]]. Jordà, Schularick and Taylor (2016), covering 17 countries over more than a century, find that in the second half of the twentieth century the share of mortgages in bank lending rose sharply, and recessions after mortgage-fuelled booms tended to be deeper and longer. Mortgages can also be bundled and sold on, lengthening the chain; see [[how-a-crisis-spreads#ch9|securitisation and shadow banking]].

The same loop can operate on government balance sheets. This essay describes only the mechanism and does not estimate its size: as chapter 1 noted, China's local governments depend on land sales for revenue, and land can also serve as collateral for borrowing by local government financing platforms. In this mechanism, when land values are high, land-sale revenue is large, collateral is valuable and borrowing capacity is large; when land values fall, land-sale revenue shrinks, collateral loses value, and debt-service pressure rises. Chapter 7 gives the official data on the land-sale revenue side.

The model is linear, with constant loop strength, and has no defaults, no bank tightening and no policy response. Real loops are often stronger on the way down: when prices fall, banks tighten loan-to-value limits and more owners rush to sell, so declines outpace rises. Regulators tighten loan-to-value caps in booms precisely to keep loop strength down. For how house prices move the wealth gap, see [[why-the-rich-get-richer#ch10|Wealth Inequality and the Gini Coefficient, chapter 10]]. {.take}

## Where the frontier lies (December 2026) {#ch7}

::: strings
toc: Where the frontier lies
:::

The mechanisms of the first six chapters show up in the big housing markets since 2020: during the low-rate period, house prices rose almost everywhere; after rates rose again, real house prices in advanced economies flattened, while China's property sector has been in sustained adjustment since 2021. Research at the frontier focuses on two questions: how many more homes zoning reform actually delivers, and who benefits from rent control in the long run. {.law}

The material is split into three groups: things that have happened and can be checked, which are data; results from putting real readings into this essay's toy models; and judgements from researchers and institutions. Items marked "Reported" rely on sources we could not open at the time of writing: their content comes from news reports or secondary summaries of official data. Figures from different countries use different definitions (nominal or real, new or existing homes) and cannot be compared directly.

### Established: data and rules {#h.est .sub3}

- <span class="tag h">Established</span> **China's real-estate development investment has fallen for several years running.** National Bureau of Statistics: in 2025, national real-estate development investment was ¥{=ch7.inv25} billion, down 17.2% on a comparable basis from the year before; floor space of new commercial homes sold was {=ch7.area25} million square metres, down 8.7%; sales value was ¥{=ch7.val25} billion, down 12.6% (released 19 January 2026). In January–October 2026, real-estate development investment was ¥{=ch7.inv26} billion, down 21.6% year on year; floor space of new commercial homes sold was {=ch7.area26} million square metres, down 13.7% (released 16 November 2026). {#e1}
- <span class="tag r">Reported</span> **China's land-sale revenue has roughly halved.** According to news reports of Ministry of Finance annual fiscal data, national revenue from the sale of state-owned land-use rights was ¥{=ch7.land21} billion in 2021, ¥{=ch7.land24} billion in 2024 and ¥{=ch7.land25} billion in 2025, down 14.7% on the year before (for the 2025 figure, see the China News Service report of 30 January 2026). {#e2}
- <span class="tag h">Established</span> **Global house prices have levelled off, while China's are still falling.** Bank for International Settlements (BIS) residential property price review of 27 August 2026 (Q1 2026 data): real house prices in advanced economies fell 0.2% year on year, the first decline since Q3 2024; global real house prices fell 1.2% year on year and remain about 20% above their level after the global financial crisis; China's real house prices fell about 7% year on year and are about 15% below their post-crisis level. {#e3}
- <span class="tag h">Established</span> **US house prices are well up, and mortgage rates are high.** The S&P Cotality Case-Shiller US National Home Price Index stood at 336.74 for August 2026 (not seasonally adjusted), up 2.1% year on year (released 27 October 2026). Freddie Mac's weekly survey put the 30-year fixed mortgage rate at 7.21% on 25 November 2026, against 6.23% a year earlier. {#e4}
- <span class="tag r">Reported</span> **China's easing package of September 2024.** At the State Council Information Office press conference on 24 September 2024, People's Bank of China Governor Pan Gongsheng announced that commercial banks would be guided to lower existing mortgage rates to near the rates on new loans, an expected average cut of about 0.5 percentage points, benefiting about {=ch7.hh} million households. Nationally, the minimum down payment for commercial personal housing loans was unified at 15%, and second homes no longer face a 25% minimum (reported by Xinhua the same day). {#e5}
- <span class="tag h">Established</span> **A clean piece of evidence on rent control.** Diamond, McQuade and Qian (2019, *American Economic Review* 109(9)) exploit San Francisco's 1994 extension of rent control to small multifamily buildings built before 1980, comparing buildings just covered with those just outside. Landlords under control cut their supply of rental housing by 15% (converting units to owner-occupancy, selling or redeveloping); covered tenants were more likely to stay put. The authors conclude that this supply reduction very likely pushed up citywide rents in the long run. The short-run transfer effects of rent control are in [[where-taxes-fall#ch8|*Where Taxes and Price Caps Really Fall*, ch. 8]]; the long-run supply response is in its [[where-taxes-fall#ch9|ch. 9]]. {#e6}
- <span class="tag r">Reported</span> **Berlin's rent cap was struck down by the constitutional court.** The Berlin state parliament passed the Berlin Rent Cap Act (Mietendeckel) on 30 January 2020; it took effect on 23 February 2020, freezing rents and setting caps. Germany's Federal Constitutional Court ruled on 25 March 2021, published on 15 April 2021, that rent regulation falls within federal legislative competence, so the state law was void. Over the year and more that it operated, its effects on rents and on listings were a natural experiment that researchers are comparing. {#e7}
- <span class="tag r">Reported</span> **California opens density near transit.** California's SB 79 was signed on 10 October 2025 and takes effect on 1 July 2026: it allows higher-density multifamily housing within half a mile of major transit stops, and local plans may not use lower density to block it. Its effects will take several years to show. {#e8}

### Demonstrated: putting readings into this essay's models {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **How much rising rates cut the equilibrium price-to-rent ratio.** Using the chapter 3 model and replacing its rate of 6.23% with 7.21% (Freddie Mac's readings a year ago and now), other inputs at default, the user cost rises from {=ch7.u0}% to {=ch7.u1}%, and the equilibrium price-to-rent ratio falls from {=ch7.pr0} times to {=ch7.pr1} times, a drop of {=ch7.prd}%. Real house prices did not fall this much over the year. One reason is the limitation of chapter 3: not all buyers reprice on current rates, and owners holding low-rate legacy mortgages are reluctant to sell. {#d1}
- <span class="tag m">Demonstrated</span> **Who benefits from lower down payments.** Using the chapter 4 model, with a rate of 3% and a payment cap of 30%: cutting the minimum down payment from 25% to 15% lifts the affordable price, for a household with savings of one year's income, from {=ch7.s1a} times annual income to {=ch7.s1b} times, with the down payment still the binding line. For a household with two years' savings, the affordable price stays at {=ch7.s2} times, because payments were already the binding constraint. Loosening the down payment helps people who have income but no savings. This is only a toy model; the 3% rate is an assumption. {#d2}
- <span class="tag m">Demonstrated</span> **The arithmetic of the two series.** The US national house price index rose about {=ch7.cs}% in nominal terms, from 212.43 in January 2020 (the first published value; as reported, taken from a search summary of the press release, the original was not opened) to 336.74 in August 2026. China's land-sale revenue fell about {=ch7.land}% from 2021 to 2025. The former is partly the result of low rates (chapter 4) and supply constraints (chapter 2); the latter is the reverse of the loop in chapter 6. These two sentences are mechanistic parallels, not an estimate of causes by this essay. {#d3}

### Judgements and disputes {#h.claim .sub3}

- <span class="tag l">Contested</span> **Has China's housing construction already peaked?** Rogoff and Yang (2021) argue that China's floor space per person is already close to that of some wealthy economies; with urbanisation slowing and population peaking, housing construction will stay well below its peak for a long time. The toy model in chapter 5 shows the structure of this argument. The counter-argument is that cities differ greatly, large cities still attract migrants, and renovation of old housing is also a source of demand. The 2025–2026 data point in their direction, but neither the size nor the bottom of the decline is settled. {#c1}
- <span class="tag l">Contested</span> **How much could zoning reform lower prices?** Advocates of liberalisation cite Auckland: the 2016 Auckland Unitary Plan relaxed density limits on about three-quarters of residential land, and Greenaway-McGrevy and Phillips (2023) estimate that the extra permits attributable to it over the next five years came to about 5% of the city's housing stock, roughly doubling the rate of new permits (permits are not completions; figures as reported in the paper's abstract). Others point out that new supply takes many years to affect prices and is concentrated near the liberalised sites, and that the reform itself may raise prices on the plots that are allowed to densify first. The common ground of these studies is that supply elasticity can be changed by policy, but by how much and how fast varies from place to place. {#c2}
- <span class="tag l">Contested</span> **Is rent control worth it?** Supporters emphasise the stability and bargaining power it gives tenants already living under it, which the San Francisco research confirms; opponents stress the long-run reduction in supply and the distortion in allocation. Both sides have evidence; the disagreement is over how much weight to give each effect. That is a value judgement, not something a model can settle. {#c3}

All the figures in this chapter are the most recent available as of 2 December 2026; sources are listed at the end of the page. "Demonstrated" means only that a reading has been placed in this essay's toy models: it is not a forecast, and it makes no judgement about house prices in any place. {.take}

## Five questions to ask when reading a house-price story {#ch8}

::: strings
toc: Five questions to ask
:::

Whether a house-price figure is high or low depends on how much of its value is land, whether supply can keep up, how it compares with rent, and how much borrowing is propping it up. {.law}

{.qs}
- **Is the cost in the house or in the land?** Construction costs are similar within a country; the price gap is almost all in land, which is what people pay for location (chapter 1). {#q1}
- **Can this city build?** The same demand turns into homes where supply elasticity is high and into prices where it is low; when demand falls, building faster does not help (chapter 2). {#q2}
- **How many times rent is the price?** Work backwards from the user cost to see how much prices would need to rise each year to justify this ratio; the lower the user cost, the more prices respond to rates and expectations (chapter 3). {#q3}
- **Is the monthly payment or the down payment the limit?** Cutting rates lifts only the payment line; when the down payment binds, the loan-to-value ratio is what matters (chapter 4). {#q4}
- **How much is borrowed against it?** The higher the loan-to-value ratio, the stronger the collateral loop, which amplifies prices on the way up and does more damage on the way down (chapter 6). {#q5}

Back to the opening question: building a home costs about the same everywhere, yet the price-to-income ratio can differ fivefold, because the gap is almost all in land. Land follows location, rising with population and with commuting costs; how high it can rise depends on whether the city can still build more; its ratio to rent is set by the user cost, and is higher the lower rates are; buyers' bids are capped by monthly payments and down payments, and loosening credit pushes them up; construction volume follows population and the catch-up of urbanisation; and the collateral loop amplifies all of this on the way up and on the way down. {#sum .sum}

::: footer
**Sources.** Theory: Alonso, *Location and Land Use* (Harvard University Press, 1964); Muth, *Cities and Housing* (University of Chicago Press, 1969); Mills (1967), *American Economic Review* 57(2), the monocentric city; Poterba (1984), *Quarterly Journal of Economics* 99(4), the user cost of housing; Himmelberg, Mayer and Sinai (2005), *Journal of Economic Perspectives* 19(4), assessing high house prices; Glaeser and Gyourko (2005), *Journal of Political Economy* 113(2), urban decline and durable housing; Glaeser, Gyourko and Saks (2005), *Journal of Law and Economics* 48(2), why Manhattan is so expensive; Glaeser and Gyourko (2018), *Journal of Economic Perspectives* 32(1), the economic implications of housing supply; Saiz (2010), *Quarterly Journal of Economics* 125(3), the geographic determinants of housing supply; Glaeser, Gottlieb and Gyourko (2010), NBER Working Paper 16230, can cheap credit explain the housing boom; Favara and Imbs (2015), *American Economic Review* 105(3), credit supply and house prices; Mankiw and Weil (1989), *Regional Science and Urban Economics* 19(2), the baby boom, the baby bust and the housing market (the 47% forecast figure appears in the headline of a 1991 comment by Hendershott in the same journal); Knoll, Schularick and Steger (2017), *American Economic Review* 107(2), global house prices 1870–2012; Jordà, Knoll, Kuvshinov, Schularick and Taylor (2019), *Quarterly Journal of Economics* 134(3), The Rate of Return on Everything; Jordà, Schularick and Taylor (2016), *Economic Policy* 31(85), "The Great Mortgaging"; Mian and Sufi, *House of Debt* (University of Chicago Press, 2014); Rogoff and Yang (2021), *China &amp; World Economy* 29(1), has China's housing construction peaked?; Diamond, McQuade and Qian (2019), *American Economic Review* 109(9), rent control in San Francisco; Greenaway-McGrevy and Phillips (2023), *Journal of Urban Economics* 136, upzoning and housing construction in Auckland. Frontier: National Bureau of Statistics, national real-estate market overview for 2025 (19 January 2026) and for January–October 2026 (16 November 2026); Ministry of Finance annual fiscal data (as reported by China News Service and others, 30 January 2026); Bank for International Settlements, residential property price statistics review (27 August 2026); S&P Cotality Case-Shiller index press release (27 October 2026); Freddie Mac weekly mortgage rate survey (25 November 2026); Xinhua report on the State Council Information Office press conference of 24 September 2024; German Federal Constitutional Court, 2 BvF 1/20 (25 March 2021, published 15 April 2021, as reported); California SB 79 (signed 10 October 2025, as reported). Items marked "Reported" in the text were not opened in original form at the time of writing. {#sources}

**Models.** Chapter 1 is a simplified monocentric city: all households are identical, homes are the same size, the number of households per square kilometre of residential land is fixed, land rent equals the commuting cost saved, and it is discounted at 4% into a land price. Chapter 2 uses constant-elasticity supply and demand, with supply becoming vertical below the starting price. Chapter 3 is the user-cost formula. Chapter 4 is the two borrowing limits on a 30-year level-payment mortgage. Chapter 5 is a stock-and-flow model of an imaginary country. Chapter 6 is a linear collateral loop. All are in models.js; every number on the page is recomputed from the model by tests/models.cjs. This essay was written by AI (Claude). It is not advice on buying, borrowing or investing, and it does not predict house prices anywhere. {#models}
:::
