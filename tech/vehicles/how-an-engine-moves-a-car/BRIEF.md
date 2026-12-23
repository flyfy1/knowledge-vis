# BRIEF: how-an-engine-moves-a-car

Question: over the same 100 km, why does a petrol car need a gearbox and waste over 70% of its energy when an electric car does not?
Answer: an engine makes heat first and then takes work from it (ceiling, narrow speed range); a motor skips the heat. The electric advantage at the socket shrinks at a fossil power station and depends on the grid.

## Chapters
1 four strokes and the p–V loop · 2 compression ratio and ceiling (lab) · 3 torque and power (lab) · 4 gearbox (lab) · 5 motor (reuses lab 4) · 6 energy per 100 km (lab) · 7 braking and wind (reuses lab 6) · 8 well to wheel (lab) · 9 charging (lab, reuses the ch6 model) · 10 frontier, Dec 2026 · 11 reading a spec sheet.
Changes from T3: braking and air drag share chapter 7, which frees chapter 8 for well-to-wheel (needed for a fair comparison).

## For the registrar
- Titles follow the coordinator's keyword research. Chapter 5 explains motor torque in full, because "how electric motors work" has no essay of its own.
- `page.json` has no status; `tests/models.cjs` asserts that, so flip the check at registration.
- New subtopic `tech/vehicles` (zh 汽车, en Vehicles), stage senior.
- `why-planes-fly` was not registered in this clone when this was written, so it is not linked.
- The battery mechanism belongs to `why-batteries-hold-so-little#ch5`; chapter 9 links to it and does not remodel it. "Fast charging" aliases stay with that page.

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| carnot-cycle > otto-cycle-compression-ratio | foundation | ch2: the two ceilings reconciled |
| first-law-thermodynamics > otto-cycle-compression-ratio | foundation | ch1, ch2: work, heat, adiabatic compression |
| otto-cycle-compression-ratio > gearbox-torque-wheel-force | foundation | ch3, ch4: from pressure to torque to force at the wheel |
| lever-pulley > gearbox-torque-wheel-force | application | ch4: force traded for distance |
| magnetic-force > motor-torque-speed-curve | foundation | ch5: force on a wire, then torque |
| three-phase-power > motor-torque-speed-curve | application | ch5: three currents make a rotating field |
| electromagnetic-induction > motor-torque-speed-curve | foundation | ch5: back-EMF |
| gearbox-torque-wheel-force > motor-torque-speed-curve | contrast | ch4, ch5: eight gears against one ratio |
| mechanical-energy > car-energy-ledger | foundation | ch6: work and friction |
| electromagnetic-induction > regenerative-braking | application | ch7: Lenz's law slows the car |
| car-energy-ledger > well-to-wheel-emissions | foundation | ch8 |
| well-to-wheel-emissions > pigouvian-carbon-tax | application | ch8: what there is to price |
| cc-cv-fast-charging > car-powertrain-frontier-2026 | application | ch9, ch10: minutes-long charging |
| regenerative-braking > car-powertrain-frontier-2026 | application | ch10: engines built for hybrids |

### Pages that should link back here

- carnot-cycle (step 4) → #ch2
- electromagnetic-induction (step 1; step 2) → #ch5, #ch7
- magnetic-force (step 0) → #ch5
- mechanical-energy (step 5) → #ch7
- why-batteries-hold-so-little (ch5) → #ch9
- how-electricity-reaches-you (ch6) → #ch5

## Sources (opened 2026-12-23 unless noted)
Engine
- SAE 2019-01-0249, EPA: 13:1, 249 Nm @4,800, 151 kW @6,600, peak efficiency 39.8% https://www.epa.gov/sites/default/files/2020-08/documents/sae-2019-01-0249.pdf
- SAE 2020-01-1286, EPA, table 2: gear ratios, final drive https://www.epa.gov/sites/default/files/2020-05/documents/sae-2020-01-1286-benchmark-2018-toyota-camry-ub80e-eight-speed-auto-trans.pdf
- MIT 2.61 lecture 19 (friction, pumping, part load) https://www.ocw.mit.edu/courses/2-61-internal-combustion-engines-spring-2017/ad971a51c4a7f2db8a20f9570c870f0d_MIT2_61S17_lec19.pdf
- Knock limits compression ratio https://www.osti.gov/pages/servlets/purl/1659613
Motor
- ORNL 2013, 2012 LEAF: motor >97%, inverter >99% https://www.energy.gov/sites/prod/files/2014/03/f13/ape006_burress_2013_o.pdf
- 160 kW, 340 Nm, 0–100 km/h 6.9 s https://www.nissan.com.au/content/dam/Nissan/AU/Files/Brochures/Models/Specsheet/LEAF%20MY23%20Spec%20Sheet.pdf ; ratio 8.193 from the EPA test list
- Maximum speed 10,600 rpm is worked out from the published 157 km/h, the ratio and the tyre; published motor limits disagree (9,795 to 11,330 rpm) and are not used
- Field weakening: read through a page summary, https://www.mathworks.com/discovery/field-weakening-control.html
Energy
- EPA test car lists https://www.epa.gov/system/files/documents/2026-01/25-testcar-2026-01-21.xlsx and https://www.epa.gov/system/files/documents/2026-11/26-testcar-2026-11-24.xlsx (unadjusted laboratory results). The "MPG" column holds kWh per 100 miles for the small electric SUVs and MPGe for the LEAF. Settled by the reviewer: 3370.5 / fueleconomy.gov's unadjusted UCity and UHighway gives the SUV rows (Niro 183.0 and 146.6 → 18.4 and 23.0; Kona 17-inch 184.0 and 147.5 → 18.3 and 22.8; Kona 19-inch 171.6 and 142.0 → 19.6 and 23.7), and the LEAF's two tests average its 172.9 and 140.1 MPGe. This is a match between two EPA data sets; no EPA text describing the column was found. Data: https://www.fueleconomy.gov/feg/epadata/vehicles.csv.zip (archived December 2025).
- Traces https://www.epa.gov/sites/default/files/2015-10/uddscol.txt , https://www.epa.gov/sites/default/files/2015-10/hwycol.txt
- 1 US gallon = 33.705 kWh: 40 CFR 600.002
- Shares reaching the road, cold-weather auxiliaries: fueleconomy.gov atv.shtml, atv-hev.shtml, atv-ev.shtml, READ THROUGH web.archive.org snapshots of 2025-05-30 (site returned 503)
Well to wheel
- ICCT July 2025, tables 4, 5, 8, e-fuels, life-cycle results https://theicct.org/wp-content/uploads/2025/07/ID-392-%E2%80%93-Life-cycle-GHG_report_final.pdf
- Ember through OWID, 2025 https://ourworldindata.org/grapher/carbon-intensity-electricity (202 of 213 countries and territories are below 738 g/kWh)
- EIA 2025 heat rates, 7,535 and 10,040 Btu/kWh (HHV) https://www.eia.gov/electricity/annual/html/epa_08_02.html
- EPA 8,887 g CO2 per gallon (test cross-check) https://www.epa.gov/greenvehicles/greenhouse-gas-emissions-typical-passenger-vehicle
Charging
- Auto Express, ten cars, 5 Aug 2025 https://www.autoexpress.co.uk/features/367479/electric-car-charging-mega-test-do-evs-really-charge-quickly-they-say
Frontier
- Honda 45.2% https://global.honda/en/technical-review/PDF/027-2/027-2_11e.pdf ; Geely claim https://dieselnet.com/news/2026/04geely.php ; BYD claim https://carnewschina.com/2026/03/05/byd-unveils-blade-battery-2-0/ ; CATL, Toyota https://electrek.co/2026/10/28/catl-pushes-ahead-20-ah-solid-state-ev-batteries-500-wh-kg

## Illustrative or fitted, and said so on the page
- Ch2: fixed gas properties, 1,400 kJ/kg heat. Ch3: breathing and friction curves, shaped to hit the two published ratings.
- Ch4: car mass 1,700 kg, grip 0.5, shift 0.2 s, driveline 93% and 95%, 1,500 rpm floor.
- Ch6: powertrain lines set from three cars (one per type), checked on eight others (petrol −5 to +13%, hybrid −3 to +6%, electric −2 to +6%) and, on the page, on the 288 other configurations in `tests/epa-2025.json`.
- Ch9: power curve shape, 12 kW end point, 6 min per stop.

## Tests
`node tech/vehicles/how-an-engine-moves-a-car/tests/models.cjs` (loop area by quadrature, 0–100 by integrating over speed, held-out cars, hand WTW, charging sums, measured charging times).
`tests/browser.cjs` serves the clone on 18966, checks that it serves these files, then runs zh and en at 1280, 390 and 320 with reduced motion.

Diagrams come from `tools/diagrams.cjs` (page.json `generators`).

## Reviewer: check these first
- From general knowledge, no source opened: octane and knock, late intake closing, torque-converter role, two-speed electric cars, iron saturation, "peak torque only briefly", roof box and tyre pressure advice.
- (settled) The reading of the test-list "MPG" column for electric cars.
- ch5: field kept about 90 degrees ahead; ignores reluctance torque (said in the caption). The 8 cm rotor radius is illustrative.
- ch6: the hybrid line is capped at the petrol line at steady motorway speed (said in ch7).
- ch10: Geely and BYD figures are makers' claims only.

## Status 2026-12-23 (writer)
Draft complete, not registered, not independently reviewed.

## Independent cars (reviewer)
`tests/epa-2025.json`: every configuration in EPA's 2025 list with both a city and a highway result, minus the three that set the constants. Engines: Tier 2 petrol, no plug-ins, up to 200 hp and 4,000 lb. Electric: separate "Charge Depleting" city and highway rows, up to 5,250 lb; values above 60 are MPGe and are converted. Hybrid = named so, or city result above 0.85 of highway.
City and highway errors pooled, 10th to 90th percentile (worst underestimate): petrol 171 configurations, −11 to +4% (−22%); hybrid 37, −7 to +5% (−14%); electric 80, −9 to +6% (−28%, a robotaxi; largest overestimate +19%, a very small car). Petrol cars above 200 hp are underestimated by up to about half.

## Status 2026-12-23 (reviewer)
READY. Corrected: accuracy statement and its test; reluctance torque and other motor types (ch5); power-station efficiencies are full-load tests (EIA table 8.2); size of the heating-value mismatch (ch8); electric low-speed optimum (ch7); figures 4 and 5 were numbered out of order; dates and years; sources added for octane, roof boxes and tyre pressure (fueleconomy.gov octane.shtml, driveHabits.jsp, maintain.jsp, 2025 archive copies).
Still from general knowledge: late intake closing, torque-converter role, two-speed electric cars, iron saturation, reluctance torque raising the best angle, peak torque only briefly. Geely and BYD figures remain makers' claims; no published independent test report found.
Verified-By: Claude Code (claude-opus-5-6), separate review session; cold read zh and en, main sources reopened, energy model rerun on independent cars, model, browser and canvas checks

## Status 2026-12-23 (registrar)

Registered as tech/vehicles (new subtopic 汽车 / Vehicles), stage senior; the Chinese kicker now uses that name. All 14 proposed edges added after
checking each against its chapter (contrast becomes the atlas type connection). Back-links added on carnot-cycle (step 4), electromagnetic-induction
(steps 1 and 2), magnetic-force (step 0), mechanical-energy (step 5), why-batteries-hold-so-little (ch5) and how-electricity-reaches-you (ch6).
why-planes-fly is not linked: it covers lift, not engines.
