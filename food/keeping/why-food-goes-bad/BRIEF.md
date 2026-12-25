# Why food spoils: working brief

Slug `why-food-goes-bad`, directory `food/keeping/why-food-goes-bad/`. Brief R9 in `round-3/PLAN.md` (about line 519). **New subtopic `food/keeping`** (approved in the brief; the registrar adds it to `pages.config.js`).

**Question.** A fridge does not kill bacteria, so why does food last longer in one?

**Rules for this page (food safety first).**

- Spoilage and food poisoning are separated from the hero note onward, and again in chapter 1 and chapter 4. Senses are only ever offered for quality, never for safety, and only where an agency offers them (best before, UK).
- **No lab output, readout or sentence says that any particular food is safe.** The four labs compute spoilage growth for one organism group, a batch or a temperature history, never a verdict; the one lab that drew a growth boundary was removed on 2026-12-24 (see the last section). A test scans every `say.*`, `read.*`, `cv.*` and `model.title` string in both languages for verdict wording, and the browser test repeats the scan on the rendered sentence at the settings it visits.
- Every lab's limit line names an agency, a country and a date and ends on "when in doubt, throw it out" / 「拿不准就扔掉」; a test enforces all three for all four labs.
- No lab takes the reader's own food as input (no text or number fields; a test enforces this).
- Storage times, fridge and freezer temperatures, the two-hour rule, reheating, leftover rice, honey and infants, listeria in pregnancy and when to see a doctor come only from agency pages, each with agency, country and date, and differences between countries are stated as differences (CDC 3 days of diarrhoea against NHS 7 days; US refreezing against UK rules).
- No home-canning, bottling or sealed-fermentation recipe or procedure of any kind.
- Legal liability for spoiled food is out of scope (said in chapter 1).

## Owned here, linked elsewhere

- Owned: spoilage against pathogens; growth rate against temperature (the square-root model); hurdle preservation; freezing as a pause; the two kinds of date as each country defines them; time-temperature history; the frontier.
- Linked, not repeated: `enzymes#step1` (enzymic browning), `logistic-growth#step2` (the S-curve and stationary phase), `how-bacteria-beat-antibiotics#ch1` (the 20-minute doubling, bacteria against viruses), `activation-energy#step2` (Arrhenius, which the square-root model is contrasted with), `ph-scale#step1`, `why-fermented-tofu-tastes-good#ch4` (salt, water activity, the ICMSF minima; the 14% salt cross-check went with the chapter 5 lab on 2026-12-24, since the conversion it used is gone), `how-bread-rises#ch6` (sourdough: who wins at which temperature), `why-cooking-times-vary#ch9` (D and z values: the only hurdle that kills) and `#ch2` (why a big pot cools slowly), `how-a-heat-pump-moves-heat#ch2` (how the fridge moves heat out).

## Proposed edges (for the registrar)

| From | To | Type | Chapter |
|---|---|---|---|
| why-food-goes-bad | why-fermented-tofu-tastes-good | builds-on | ch5 |
| why-food-goes-bad | why-cooking-times-vary | builds-on | ch5, ch9 |
| why-food-goes-bad | logistic-growth | uses | ch2 |
| why-food-goes-bad | activation-energy | contrasts | ch3, ch10 |
| why-food-goes-bad | ph-scale | uses | ch5 |
| why-food-goes-bad | enzymes | uses | ch1 |
| why-food-goes-bad | how-bacteria-beat-antibiotics | relates | ch2 |
| why-food-goes-bad | how-bread-rises | relates | ch5 |
| why-food-goes-bad | how-a-heat-pump-moves-heat | relates | ch3, ch6 |

**Pages that should link back** (three to six): `why-cooking-times-vary` (ch9, after D and z values: what cold does instead of heat), `why-fermented-tofu-tastes-good` (ch4, salt and water activity → hurdles in general), `how-bread-rises` (ch6, starter safety → spoilage against pathogens), `how-a-heat-pump-moves-heat` (ch1 or ch2, the fridge → what the cold actually buys), `how-soy-sauce-gets-its-flavor` (fermentation as a hurdle), `logistic-growth` (a real population that stops at a ceiling).

## Sources, opened 23 and 24 December 2026

"text" = the page or the full text was read. "abs" = only the abstract. "relay" = a media relay of an agency warning, said so in the text. Dates are the page's own date or review date where it gives one.

| Claim | Source | Date | Read |
|---|---|---|---|
| Pathogens differ from spoilage bacteria; food can make you very sick without looking, smelling or tasting spoiled; 40 °F / 0 °F; 2-hour rule; doubling every 20 minutes | FDA, Refrigerator Thermometers — Cold Facts About Food Safety | content current 2024-03-05 | text |
| 1 hour above 90 °F; refreeze if below 40 °F; discard above 40 °F for 4 h or more; "if you're not sure how long the food has been warm, throw it out"; raw meat on the bottom shelf and Listeria | FDA, Are You Storing Food Safely? | current 2023-01-18 | text |
| Use-by date required on every container of infant formula | FDA, Questions and answers for consumers concerning infant formula | current 2023-05-17 | text |
| 2 h / 1 h above 90 °F; 40 °F and 0 °F; reheat to 165 °F | CDC, Four Steps to Food Safety | 2025-11-24 | text |
| Symptoms and when to see a provider; incubation times by organism | CDC, Symptoms of Food Poisoning | 2025-11-24 | text |
| "You cannot see, smell, or taste the toxin"; pressure canning for low-acid foods; no honey under 1 year; garlic in oil 4 days; "If in doubt, throw it out!" | CDC, Preventing Botulism | read 2026-12-23 | text |
| Botulism symptoms; "do not wait", go to the emergency room | CDC, Signs and Symptoms of Botulism | 2024-04-01 | text |
| Listeria in pregnancy: miscarriage, stillbirth, premature delivery; risk groups | CDC, Listeria symptoms / risk factors | 2025-02-03 | text |
| No growth below pH 4.6; low pH does not degrade preformed toxin; toxin destroyed above 85 °C for ≥5 min; infant botulism from swallowed spores, defences by about six months | WHO, Botulism (read in English and Chinese) | 2023-09-25 | text |
| Listeria grows at about 5 °C; pregnant women about 20× more likely; 20–30% fatality in invasive disease; incubation 1–2 weeks, up to 90 days | WHO, Listeriosis (Chinese page) | 2018-02-20 | text |
| Best before = quality, use by = safety; sight, taste and smell only for best before; freeze on or before the use-by date; cooked within 48 h; thawed within 24 h; reheat once | gov.uk, Understanding food labelling (FSA) | read 2026-12-23 | text |
| Fridge 0–5 °C, freezer about −18 °C; "a maximum of four hours" out during preparation; "eat leftovers within 48 hours or freeze them"; "A freezer acts as a pause button — food in a freezer won't go bad and most bacteria cannot grow in it"; freezer burn described as cold air drying food out, among the quality advice; 2–3 and 3–4 month quality guides | gov.uk, How to chill, freeze and defrost food safely (FSA) | published 2017-12-18, re-read 2026-12-24 | text |
| Rice: spores survive cooking; cool ideally within 1 h; fridge ≤24 h; reheat once, piping hot; toxin-bearing rice looks, smells and tastes normal | Food Standards Scotland, Rice | read 2026-12-23 | text |
| 111 and 999 thresholds; diarrhoea more than 7 days; do not drive yourself to A&E; honey under 12 months; listeriosis in pregnancy and foods to avoid | NHS: Food poisoning (2024-12-19), Botulism (2026-03-04), Listeriosis (2023-11-10) | as shown | text |
| EU definitions: "the date until which the food retains its specific properties when properly stored"; highly perishable → use by; the decision tree and "reasonably foreseeable" conditions | EFSA, Guidance on date marking and related food information (via PMC7709047) | 2020 | text, relevant parts |
| Spoilage level 10⁷ CFU/cm²; pseudomonads aerobic / lactic acid bacteria in vacuum; 5.0 against 3.7 log in 10 days at 4 °C; Table 42 (ComBase, 1–7 °C); worst-case assumptions pH 6.5, a_w 0.993 | EFSA BIOHAZ opinion on meat spoilage during transport and storage (via PMC11848000) | 2016 | text, tables |
| Published model parameters incl. non-proteolytic *C. botulinum* T_min 3 °C, pH_min 5.0, a_w,min 0.970; pH and a_w used for poultry and red meat; how freezing damages bacterial cells (extracellular ice cannot cross the membrane, dehydration and solute concentration at low freezing rates, internal ice at high rates, recrystallisation during thawing) | EFSA BIOHAZ opinion on frozen and thawed meat (via PMC12836380) | 2026 | text, tables |
| Square-root model √r = b(T − T₀); T₀ has no metabolic meaning; Arrhenius gives a curve | Ratkowsky, Olley, McMeekin, Ball, *J. Bacteriol.* | 1982 | abs |
| b = 0.022 (0.021–0.023), T_min = −6.18 °C; 25.2 / 9.3 / 4.8 days at 0 / 4 / 8 °C from 2 log CFU/cm²; almost no lag observed | Tsaloumi et al., *Poultry Science* (via PMC9264009) | 2022 | text, tables |
| Cardinal parameters for *L. monocytogenes* in ready-to-eat meat (μ_opt 1.126 /h, T_min −1.57 °C, pH_min 4.19, a_w,min 0.932); Le Marc interaction; bias 0.95, accuracy 1.50, 81% in the ASZ; lag accuracy 2.23; salt–a_w conversion; liquid-medium models are over-conservative | Gowda et al., *Foods* (via PMC11641168) | 2024 | text, tables |
| ψ ≥ 2 recommended for long shelf lives; pH_min as a function of temperature | Martinez-Rios et al. (via PMC6628878) | 2019 | text, parts |
| Time/temperature labels follow Arrhenius kinetics and approximate growth only over normal ranges; the universal indicator proposal, about 80 kJ/mol | McMeekin et al., *Emerg. Infect. Dis.* (via PMC2640082) | 1997 | text |
| GB 7718-2025: definition of 保质期; production date and end date in year-month-day; ≥6 months may show duration and end date; voluntary 消费保存期 as "the last date for consumption"; issued 2025-03-16, in force 2027-03-16; food past the date may not be produced or sold | GB 7718-2025 standard text, and the NHC / SAMR explanatory material | 2025-03-16 | text (standard PDF and explanatory material) |
| Administrative Measures for Food Labelling | Xinhua report | 2025-03-27 | news (the measures' own text was not opened; said in chapter 8) |
| AB 660: "BEST if Used by" / "USE by" from 2026-07-01, consumer-facing "sell by" prohibited; more than 50 date phrasings in the US | California CDFA, Food Date Labeling | read 2026-12-23 | text |
| Bongkrekic acid in wet rice noodles and rehydrated fungus; heat-stable; no antidote | Guangming Online relaying the Shenzhen food and drug safety office and the Guangdong market regulator | 2024-04-05 | relay (said in chapter 4) |
| 1.05 billion tonnes in 2022; 19% of food available to consumers; 631 / 290 / 131 Mt; 132 kg per capita; 288 datapoints in 102 countries, most growth from subnational studies, confidence ratings | UNEP Food Waste Index Report 2024 (official presentation deck on unstats.un.org); UN News 2024-03-27 for the ~13% lost earlier | 2024 | text (deck), news |

**Refused automated access and therefore not used**: USDA FSIS food product dating, foodsafety.gov storage charts, efsa.onlinelibrary.wiley.com (read via PMC instead), unep.org and wedocs.unep.org (read the presentation deck instead), cdc.gov via script (read via the fetch tool instead). The US federal position on dating is therefore stated only from FDA's own infant-formula page and California's CDFA page, and the text says the USDA page could not be opened. **No Chinese official consumer page on fridge temperatures or leftover times was found** (media only); chapter 6 says so.

## The models and their limits

1. **Growth against temperature (ch3)** — Tsaloumi et al. 2022 square-root model, b = 0.0223 (inside the published interval; reproduces the paper's 25.2 / 9.3 / 4.8 days to within 0.1 day), T_min = −6.18 °C, beside EFSA 2016 Table 42 drawn only over its own 1–7 °C. The two differ by a factor 2.3 at 4 °C and the lab says so. One spoilage group, aerobic, no lag, no pathogens.
2. **Hurdles (ch5)** — *no model.* The chapter runs on words and a schematic figure. An interactive *Listeria* growth boundary (Gowda et al. 2024 with the Le Marc interaction) stood here until 2026-12-24 and was removed: a blank "no growth" region reached water activities at which the page's own Figure 5 has *Listeria*, *Salmonella* and *C. botulinum* growing, and a lab that is safe only through its caveat text is one edit away from being unsafe. Gowda et al. is still quoted in the text and in the footer.
3. **One date for a batch (ch8)** — this page's own demonstration: normal distributions for initial counts and fridge temperature, exact share past 10⁷ by integration, checked against a seeded sample (agrees to about 0.1 pp at 20,000 packs). Not a shelf-life trial; EFSA 2020's actual procedure is quoted beside it.
4. **A day in the life (ch9)** — exact sum over constant-temperature stretches; order-independent, as the test checks. Trip temperatures and durations are this page's settings.
5. **The power cut (ch9b)** — Newton cooling in closed form with a closed-form growth integral along it, checked against numerical integration to 1e-4 relative. τ is this page's setting. Official limits (FDA four-hour rule, FSA 0–5 °C) sit beside it at every slider position.

Independent agreements worth noting: the seeded batch sample matches the integral; the closed-form outage integral matches numerical integration.

## What the reviewer should look at first

1. Every sentence that could be read as "this is still fine to eat" — hero note, chapter 1, chapter 4, the four `say.*` sets at their extremes, and chapter 11's list of actions. In particular the Chinese edition: 保质期 is defined as a quality period but is the only date Chinese packs carry, so chapter 8 and chapter 11 now say explicitly that the UK's "after best before, use your senses" does not transfer.
2. Chapter 8 against the sources: the EU quotation, the GB 7718-2025 wording and its 2027 date, and the claim that 保质期 is a quality period while use by is a safety date.
3. Chapter 4 and chapter 11: that each agency statement carries its agency, country and date, and that the UK/US differences are presented as differences and not merged.
4. Chapter 5 now has no lab: check that the prose carries the idea (hurdles multiply; the published boundaries are not recipes) and that nothing in it reads as a setting to copy.

## Status 2026-12-24 (writer)

Written, built and tested in a scratch clone of the registry repository, because the working copy's registry is older and does not yet know `how-bread-rises` or `how-bacteria-beat-antibiotics`; the built outputs (`index.html`, `copy.zh.js`, `copy.en.js`, `refs.json`) were copied back into the page directory. Checks, as printed:

- `node scripts/build-pages.cjs food/keeping/why-food-goes-bad` → `WARN …: draft: "why-food-goes-bad" is not registered (its page.json has no "status": "live")` and `built food/keeping/why-food-goes-bad: 405 keys/lang, 11 chapters, 10 refs, 0 backlinking pages, 12 related, 33 bound numbers`
- `node scripts/build-pages.cjs --all --check` → `PASS: 419 migrated page(s) match their sources`
- `node food/keeping/why-food-goes-bad/tests/models.cjs` → `1267/1267 model checks passed`
- `tests/browser.cjs` under `browser4.lock` → `429/429 browser checks passed` (zh and en at 1280, 390 with reduced motion, and 320 px; screenshots of every header, diagram, lab, table and chapter 11 were looked at in both languages)

Fixed after looking at the screenshots: the two tables wrapped into unreadable columns on a phone (they now keep a readable width and scroll sideways), the in-canvas keys of three labs crossed the curves at 320 px, and two labels in the batch lab collided there (all three kinds of label are now drawn only where they fit).

Fixed after re-opening the sources: the FSA pause-button, freezer-burn, 48-hour and freeze-before-the-date wording, the UK labelling quotations, the CDC "If in doubt, throw it out!" and honey wording, the FDA sentence about pathogens, the WHO listeriosis quotation in English (its Chinese fact sheet words it differently, and the text now says so), and Ratkowsky's T₀, which is no longer in quotation marks because only the abstract was read.

Left for the reviewer to weigh rather than fixed: a handful of quotations come from agency pages that are not cached on disk (CDC symptoms and botulism symptoms, CDC listeria, FDA "Are you storing food safely", the WHO Chinese listeriosis page); they were read when written and checked again where re-fetching worked, but they were not re-verified line by line in this pass. Five things are stated as textbook background in the footer rather than sourced (fridge door shelves, soggy biscuits, ice-crystal size and drip loss, smoke phenolics, the MAP gas mix).

Not done: registration (`pages.config.js` subtopic `keeping`, `site-registry.json`, atlas), the backlinks listed above, and anything on the live site. The port given for this page (19044) was not needed: the browser test answers its own requests from disk.

## Status 2026-12-24 (reviewer)

**READY** (safety reading by a second agent still to come). Cold read first in Chinese, then in English, before this brief; the main agency pages and papers were opened again independently (some only through the fetch tool, which returns a model's extract of the page rather than the raw text; the FDA Bad Bug Book could not be opened; two WebSearch queries naming toxins were refused). The five models were re-derived in Python and Node outside the page.

Corrected in this pass (old claim → new claim → source):

1. **Chapter 5's interaction term was not the published one.** `models.js` had φ(T) = (1 − γ)³, φ(pH) = (1 − γ)³, φ(a_w) = (1 − γ)²; Gowda et al. 2024 equations (15) to (17) print φ(T) = (1 − √γ(T))³, φ(pH) = (1 − √γ(pH))³, φ(a_w) = (1 − √γ(a_w))². The page therefore overstated the interaction and showed "the model predicts no growth" in the chilled region, which is the safety-sensitive direction: at 5 °C, pH 7 and 7% water-phase salt it said no growth, where the published model gives ψ = 0.50 and a doubling every 56 hours, and at pH 4.8 alone it said no growth where the model gives a doubling every 53 hours. Checked against the paper's own data: cooked ham at 5 °C, pH 6.07, a_w 0.98 must grow (it now doubles in 32 h). ψ values, doubling times, the chapter 5 paragraph and both lab sentences were rewritten; the boundary now reported is about 9.4% salt at 5 °C and 6.5% at 0 °C, with the model's own a_w limit at 10.4%. `tests/models.cjs` now derives φ from γ with the square root and fails if the roots are dropped again.
2. **Chapter 7, EFSA 2016**: "pseudomonads gain 5.0 log in 10 days at 4 °C" → 6.0 log (Table 38); the claim that LAB "need higher numbers than pseudomonads before the meat is unacceptable" was wrong (the opinion uses 10⁷ CFU/cm² for both) and is replaced by the times to 10⁷, 10.0 days against 16.2 (Tables 41 and 43).
3. **Figure 5's water-activity minima**: pseudomonads 0.947 → 0.97 and *S. aureus* 0.86 → 0.83 for growth (0.88 for toxin), to agree with the ICMSF/IFT table the caption cites and with the fermented tofu page; botulinum marked as types A and B.
4. **Quotations that were not verbatim**: the FDA freezing sentence, the FSA "only be able to reheat it once after that", McMeekin's "may give a reasonable approximation … in the normal range", Gowda's "challenging" (not "difficult") lag and, instead of "very conservative predictions" (not in the paper), "broth models are often considered to overestimate the growth rate due to the high mobility of nutrients in culture media". The Food Standards Scotland sentence about toxin-bearing rice tasting normal is **not on that page** and was replaced by what the page does say; the sensory point now rests on the FDA quotation in chapter 1.
5. **Chapter 4 gaps**: *B. cereus* — reheating does not undo the toxin (EFSA 2026 rapid risk assessment on cereulide, "a heat-stable emetic toxin", doi 10.2903/j.efsa.2026.9941, plus the FSA's "only ever reheat once"); a new paragraph on staphylococcal toxin, with CDC's own sentence "Even though cooking can kill Staph, it does not destroy the toxin in the food" (page reviewed 2026-10-28), so the rule is again time and temperature; bongkrekic acid extended to fermented corn flour (*suantangzi*, the 2020 Jixi deaths) with Xinhua's relay of a China CDC researcher beside the Guangming relay. The CDC table's source column now follows CDC's own wording. Infant botulism: "the most common first symptom is constipation" (not in WHO or CDC) → WHO's list of infant symptoms.
6. **The danger zone was never named.** Chapter 9 now sets the three rules side by side and says they do not transfer: CDC 40–140 °F with 2 hours (1 above 90 °F), FSA 8–63 °C with "a maximum of four hours", and China's 2018 catering code 8–60 °C with 2 hours — where what follows is reheating to above 70 °C, not discarding. Chapter 6 no longer says no Chinese official text was found; it cites that code (and keeps that it is written for caterers) and adds CDC's "never thaw food on the counter".
7. **Chapter 11** now opens with "any one of these is enough" and the emergency numbers (120, 911, 999/111, 112), leads with botulism including the infant signs, adds older people to the listeria risk groups and a line about feeling ill after wet rice noodles, soaked fungus or fermented corn flour. A test checks the order, the numbers and that no medicine is recommended anywhere.
8. **Labs against agency clocks**: the tray lab now says so once the bag passes two hours and the power-cut lab once four hours are up, and the power-cut limit line carries CDC's 4/48/24 hours and "never taste". The first screen now opens, rather than closes, with the sentence that no doctor or food-safety professional has reviewed the page.
9. Smaller: the REGISTRY description's "usually still edible" is now attributed to the UK government, and chapter 1 links the live browning essay.

Verified independently and unchanged: Tsaloumi 2022 (b = 0.022, CI 0.021–0.023, T_min −6.18 °C, 25.2/9.3/4.8 d — b = 0.0223 reproduces all three), EFSA 2016 Table 42 (7.1 … 3.3 d at 1 log; 4.0 d at 4 °C from 2 log, so the factor 2.3 against Tsaloumi is real and is not presented as advice), the worst-case assumptions behind that table (no lag, pH 6.5, a_w 0.993 — the opinion's own words), EFSA 2026 on freezing damage and non-proteolytic *C. botulinum* (T_min 3 °C, pH_min 5.0, a_w,min 0.970), EFSA 2020's quotations of Regulation (EU) No 1169/2011, the GB 7718-2025 dates (issued 2025-03-16, in force 2027-03-16; its clauses as quoted here could **not** be re-read, see below), AB 660 (1 July 2026, "sell by" prohibited, more than 50 phrasings), the FDA infant-formula requirement, WHO on botulism (pH 4.6, 85 °C for 5 minutes, preformed toxin not degraded) and listeriosis (20×, 20–30%, 90 days), CDC's symptom thresholds and NHS's 111/999 lists, UNEP's 1.05 Gt / 19% / 631-290-131 Mt / 132 kg. All five labs' numbers were recomputed outside the page: the chapter 9 trip (1.27 log, 0.17 in the bag, 7.7 fridge hours), the outage closed form against numerical integration (0.3020 log at 6 h, 2.5993 at 24 h), the batch integral (37.4% on day 7, day 4.1 at 1%), and the two published shelf-life models.

Checks, as printed (built and tested in a scratch clone of reg-repo, because this clone's registry does not know the pages linked here; sources and outputs copied back):

- `node scripts/build-pages.cjs food/keeping/why-food-goes-bad` → `built …: 412 keys/lang, 11 chapters, 11 refs, 0 backlinking pages, 12 related, 38 bound numbers` (with the expected draft WARN)
- `node scripts/build-pages.cjs food/keeping/why-food-goes-bad --check` → `OK food/keeping/why-food-goes-bad: outputs match the sources`
- `node food/keeping/why-food-goes-bad/tests/models.cjs` → `1356/1356 model checks passed`
- `node food/keeping/why-food-goes-bad/tests/browser.cjs` → `495/495 browser checks passed`
- `CANVAS_BASE_URL=… node tests/canvas-text-overlap.cjs --sweep food/keeping/why-food-goes-bad/` → `PASS: 984 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- first screen, measured with Playwright at 1280×800, 390×844 and 320×568 in both languages: the kicker's `AI 写成，没有医生或食品安全专家审阅过` / `Written by an AI, reviewed by no doctor or food-safety professional` sits at top 151, bottom 165–215 — on the first screen everywhere. It used to be the last sentence of the note, which measured `top 1254 bottom 1354 of 844` on a phone, so it was below the fold; the note keeps the full sentence and the subtitle now also carries one line ("讲原理，不是食品安全指南；拿不准就扔掉。").
- the browser work ran under `browser4.lock` (PORTS.md and REVIEWER.md give lane 4 to reviewers; the task message said lane 2).

Not verified by this reviewer, and left for the safety reading: the GB 7718-2025 clauses quoted in chapter 8 — the official interpretation PDF was downloaded but its text could not be extracted (no `pdftotext` or `pdftoppm` on this machine), so only the issue and effect dates were confirmed (from state media); the CDC sentence that cooking does not destroy the staph toxin, and that page's date (the fetch tool gave both "reviewed 2026-10-28" and "updated 2024-04-16"), were read only through the fetch tool; agreement with the live bacteria and browning pages was checked on selected passages, not by a full reading, and no live page on water itself was compared; `build-pages.cjs --all --check` was not run by this reviewer (the second safety reading ran it: `PASS: 414 migrated page(s) match their sources`); the bongkrekic acid and catering-code citations are media relays and a reposted text, as the page says; the 40–100% case fatality rate is a relay of a Shenzhen warning.

Verified-By: independent reviewer agent, Claude Code (claude-opus-5-6; the environment reported claude-opus-5 for part of the session) (cold read in both languages, main agency pages and papers reopened, all five models re-derived in Python and Node, build + --check + models + browser + canvas sweep rerun after the fixes); a separate second safety reading is still pending
Authorship-Impact: authored

## Status 2026-12-24 (second safety reading)

**READY.** Read cold in Chinese and in English, then the two against each other; the five models were
re-implemented from the papers' equations in a scratch script that does not import `models.js`, and every
slider of every lab was swept through `models.js` plus the say-key logic copied out of `app.js`, printing the
sentence a reader actually gets. Sources were reopened through the fetch tool (PMC was behind a browser check
this time, so Gowda et al. 2024 was read on mdpi.com instead; EUR-Lex, legislation.gov.uk, FSIS and
foodsafety.gov returned empty bodies or 403 and were not used).

### Models

1. **The first reviewer's φ correction is confirmed against the paper's own equations.** PMC and MDPI both
   failed to give readable exponents (MDPI's rendering leaves "cube or cube root" open), so the full text was
   read as XML through Europe PMC (`.../rest/PMC11641168/fullTextXML`), which prints Eq. 15 φ(T) =
   (1 − √γ(T))³, Eq. 16 φ(pH) = (1 − √γ(pH))³, Eq. 17 φ(a_w) = (1 − √γ(a_w))², Eq. 14
   ψ = Σᵢ φᵢ / (2 ∏_{j≠i}(1 − φⱼ)) and Eq. 13 ξ = 1 / 2(1 − ψ) / 0. Eq. 7 γ(T) = [(T − Tmin)/(Topt − Tmin)]²,
   Eq. 8 γ(pH) as the plain product form, Eq. 9 γ(a_w) = (a_w − a_wmin)/(a_wopt − a_wmin) **with no exponent**
   and 1 above a_wopt, and Eq. 2 a_w = 1 − 0.0052471·%WPS − 0.00012206·%WPS² all match `models.js` line for
   line, as do Table 3's μopt 1.126, Topt 37.0, Tmin −1.57, pHmin 4.19, a_wmin 0.932, a_wopt 0.998 with
   pHopt 7.0 and pHmax 9.6 fixed rather than fitted. As a sanity check on the dropped roots: with φ = (1 − γ)³
   the same parameters return ψ ≥ 1 — no growth — at 7 °C / pH 6.3 / a_w 0.97 and 10 °C / pH 6.2 / a_w 0.96,
   both inside the ranges the paper's 731 data sets cover (−1.5 to 37 °C, pH 4.8 to 6.8, a_w 0.9 to 0.997).
   Tsaloumi was reopened too (b = 0.022, 95% CL 0.021–0.023; Tmin −6.18 °C; 25.2 / 9.3 / 4.8 days; "In most
   cases pseudomonads grew without a lag phase"), and b = 0.02232 reproduces 25.21 / 9.29 / 4.79. EFSA 2016's
   Tables 38, 40, 41, 42 and 43 were read the same way and every figure the page quotes is exact (7.1 … 3.3 d;
   6.0 against 3.7 log in 10 days; 10.0 against 16.2 days; worst case "without lag phase … pH = 6.5,
   a_w = 0.993").
2. **The chapter 5 lab's blank region was the one unsafe-direction finding, and it is now carried by the text.**
   Swept, the ψ ≥ 1 region reaches a_w 0.964 at 0 °C and 0.941 at 5 °C — above the a_w 0.92 at which Figure 5's
   own ICMSF table has *Listeria* growing, and above the 0.94 of *Salmonella* and *C. botulinum* A and B. At
   pH 4.2 (a whisker above the model's pH_min 4.19), no salt and a_w 1.0 it reports no growth at every
   temperature from 0 to 13 °C. `say.stop`, `cv.key`, `model.how` and the limit line now say all of that, name
   the organisms that grow inside the blank region, and say the lab is no rule for pickling, curing, drying or
   canning. Second artefact fixed: just inside the boundary ξ collapses and the readout printed doubling times
   of months to years (2.2 million hours at 5 °C / pH 5.8 / 9.4% salt); above 1000 h it now names the artefact
   instead (`read.vlong`). The lab is safe with this text; it should not ship without it. **Superseded 2026-12-24: the lab was removed instead — see the last section.**
3. **Chapter 3 showed days for raw chicken with no agency time beside them** (9.3 d at 4 °C, 43 d at −1 °C from
   1 log). The limit line and `say.below` now carry Health Canada's chart: raw chicken 2–3 days, raw ground
   meat 1–2 days, fridge at 4 °C or lower (canada.ca, 2024-04-11).
4. **Chapter 9's tray lab let the fridge slider reach 12 °C silently**; a new `say.warm` fires above 5 °C with
   the FSA and FDA requirements. The power-cut lab's four-hour flag is correct as it stands: the model starts
   at exactly 4 °C = 40 °F, so elapsed hours are hours above the FDA's threshold at every corner (room 30 °C,
   τ = 2 included).
5. Chapters 8 and 9b were swept and need nothing: `say.tiny` never reaches past day 6, and no corner of the
   outage lab shows a small number for a long outage.

### Text (old → new → source)

- **Hero note**: urgent and non-urgent signs were mixed and "diarrhoea lasting days" had no number →
  the botulism signs and the NHS 999 list first with the four emergency numbers, then CDC's 3 days / fever
  above 102 °F / dehydration, then the UK 111 line for babies and small children (CDC 2024-04-01 and
  2025-11-24; NHS reviewed 2024-12-19).
- **ch11 restructured**: "any one of these is an emergency" covered honey, home canning and pregnancy →
  it now covers only botulism, the NHS 999 list and bongkrekic acid; a new heading `#b9` introduces the
  non-urgent reasons, and honey and canning stand under a prevention heading. Added: CDC's complete botulism
  list including "Pupils that are slow to react to light" and the foodborne vomiting/nausea/stomach pain;
  the NHS 999 items that were missing (green vomit, stiff neck with pain in bright lights, sudden severe tummy
  ache, blue/grey/pale/blotchy skin, swallowed something poisonous); the NHS 111 items that were missing (a
  child stopping feeding, a child under 5 with "fewer wet nappies", dehydration after oral rehydration
  sachets); CDC's "See your doctor if you are pregnant and have a fever and other flu-like symptoms"; the NHS
  line on older people and weakened immunity; and a new bullet `#b10` — keep the food in its original packaging
  or label, keep the receipts "for at least a week", ask about testing, report the illness (CDC, *What to Do if
  You Think You Have Food Poisoning*, 2025-11-25). No medicine is advised anywhere, and nothing about
  anti-diarrhoea medicine is carried over from the NHS page.
- **Bongkrekic acid (`k3`, `b7`)**: the fatality rate was a media relay of a Shenzhen warning (40–100%) and the
  advice let smell settle it → Hong Kong's Centre for Food Safety (*Food Safety Focus* 213, April 2024):
  "a heat-stable toxin", mortality "up to 60 percent", incubation 30 minutes to 12 hours, fatal within 1–20
  hours, the symptom list, and its own warning that spoiled wet rice noodles carry "a potential risk of
  bacterial growth without sensory changes"; plus Singapore's SFA: "Bongkrekic acid cannot be destroyed by
  washing or cooking", it "affects the liver, brain and kidneys", and do not ferment corn or coconut products
  at home. Soaking advice is now the agencies': refrigerate if it must soak overnight (the outbreak mushrooms
  had soaked "more than two days").
- **China's catering code (ch6, ch9)**: "over 2 hours, unchanged in look or smell, reheat to 70 °C" stood next
  to "use the set where you are" → both places now say the rule is addressed to a monitored catering kitchen
  and that its two conditions are exactly the two chapter 4 showed cannot settle it, naming staphylococcal
  enterotoxin, cereulide and bongkrekic acid as surviving reheating.
- **Misattributions**: the raw-meat-on-the-bottom-shelf rule was credited to the FDA, which does not give it →
  UK FSA, "store raw meat, poultry and fish … on the bottom shelf of the fridge" (gov.uk, 2017-12-18), with
  FDA's actual sentence (cleaning the cabinet "helps reduce the growth of Listeria bacteria") beside it.
  The FDA quotation "if you're not sure how long the food has been warm, throw it out" is not on either FDA
  page → "If you're unsure how long the temperature has been at or above 40 °F, don't take a chance. Throw the
  food out." (FDA refrigerator thermometers, current as of 2024-03-05). FSA's freezer burn → "when foods in
  the freezer are exposed to cold, dry air". "Where to defrost is one thing everyone agrees on" was not what
  the two quotations showed → both rule out the counter, FSA says microwave "directly before cooking" and does
  not mention cold water.
- **Smaller**: ch11 `a2` repeated the eight-fridge-hours ratio without saying it is spoilage-only; zh `a3` said
  「当天之前」 where gov.uk says "on or before"; `model.how` in both languages still said the blank region means
  "no growth".

### Checks, as printed (built and tested in a scratch clone of reg-repo; sources and outputs copied back)

- `node scripts/build-pages.cjs food/keeping/why-food-goes-bad` → `built food/keeping/why-food-goes-bad: 418 keys/lang, 11 chapters, 11 refs, 0 backlinking pages, 12 related, 38 bound numbers` (with the expected draft WARN)
- `node scripts/build-pages.cjs food/keeping/why-food-goes-bad --check` → `OK food/keeping/why-food-goes-bad: outputs match the sources`
- `node scripts/build-pages.cjs --all --check` → `PASS: 414 migrated page(s) match their sources` (this run was made; the previous brief's note that it was not run is superseded)
- `node food/keeping/why-food-goes-bad/tests/models.cjs` → `1427/1427 model checks passed` (the new checks pin the Figure 5 limits quoted in `say.stop`, the pH 4.2 corner, the runaway doubling time, the NHS and CDC items, and that the prevention rules stand after the non-urgent heading)
- `node food/keeping/why-food-goes-bad/tests/browser.cjs` → `495/495 browser checks passed`
- `CANVAS_BASE_URL=http://127.0.0.1:19044 node tests/canvas-text-overlap.cjs --sweep food/keeping/why-food-goes-bad/` → `PASS: 984 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- first screen, the changed passages (ch4, ch6, ch9, ch11) and the changed labs looked at by eye at 320 px in both languages, with 0 console errors; the only elements wider than the viewport are the two tables, which scroll sideways by design.

### Still unverified after this reading

- The **GB 7718-2025 clauses** in chapter 8: the official interpretation PDF is a scan (its text layer holds no
  Chinese), so only the issue and effect dates are confirmed, from state media. Nothing in that chapter is a
  safety instruction.
- The **EU criteria for ready-to-eat foods unable to support *Listeria*** (pH ≤ 4.4 or a_w ≤ 0.92; pH ≤ 5.0 and
  a_w ≤ 0.94; shelf life under five days) could not be opened at a primary source — EUR-Lex, legislation.gov.uk
  and the Commission's SANCO/11510/2013 guidance all returned empty or unreadable bodies. They are therefore
  **not quoted on the page**; chapter 5 makes the same point in words, beside the ICMSF limits of Figure 5.
- The **CDC staph page** carries two dates, "Reviewed: October 28, 2026" and "Updated: April 16, 2024"; the page
  cites the review date, which is what it says. The sentence itself was re-read verbatim.
- **No US storage time for raw poultry could be opened** — FSIS returned 403, foodsafety.gov 403, and the FDA
  storage chart is a PDF whose table cells sit in a font this machine cannot decode. The chapter 3 limit line
  therefore gives Health Canada's figures and names the agency, so a reader is not told they are universal; a
  US or UK figure beside them would be better and is left for whoever can open those pages.
- The **Hong Kong CFS Chinese edition** says 「沒有味道變化」 (no change in *taste*) where the English edition
  says "without sensory changes"; each language quotes its own edition, so the two differ slightly on purpose.
- "Oral rehydration sachets" appear on this page only inside the NHS's own 111 criterion. Nothing here tells
  anyone to use them, and no medicine of any kind is recommended.

**Pages reopened in this reading** (all through the fetch tool; quotations above are from these): Gowda et al.
2024 and Tsaloumi et al. 2022 and EFSA BIOHAZ 2016 as Europe PMC full-text XML; FDA refrigerator thermometers
and FDA "Are You Storing Food Safely?"; gov.uk chilling/freezing/defrosting; CDC food-poisoning symptoms,
botulism signs, botulism prevention, staph food poisoning, four steps, "What to Do if You Think You Have Food
Poisoning" and "Keep Food Safe After a Disaster or Emergency"; NHS food poisoning, botulism and listeriosis;
Food Standards Scotland on rice; Hong Kong CFS *Food Safety Focus* 213 in English and Chinese; Singapore SFA;
Health Canada safe food storage.

Verified-By: second safety reading, Claude Code (claude-opus-5-6): cold read in both languages, papers
re-implemented independently, every slider swept, agency pages reopened, build + --check + --all --check +
models + browser + canvas sweep rerun, screenshots at 320 px in both languages
Authorship-Impact: authored

## Status 2026-12-24 (chapter 5 lab removed)

Decision taken after the second safety reading: a lab that is safe only through its caveat text comes out. The
chapter 5 hurdle lab (the *Listeria* growth boundary of Gowda et al. 2024 with the Le Marc interaction term)
has been removed from both editions, with its model code, its strings, its bound numbers and its tests.

**Removed**: the `::: lab ch5-model` block in `content.zh.md` and `content.en.md`; `figures/ch5-model.html`;
the ch5 section of `app.js`; `LM`, `gT`, `gPH`, `gAW`, `hurdle`, `awFromSalt`, `saltFromAw`, `saltStop` and the
unused `AW`/`LIMITS` tables in `models.js`; every `ch5.*` entry in `bindings.cjs`; `ch5.say` in `page.json`; the
ch5 block of `tests/browser.cjs`; the hurdle section, the `ch5.*` number pins and the boundary assertions in
`tests/models.cjs`.

**Replaced by**: Figure 6 (the existing schematic of hurdles, with its note now reading "Schematic: no height
here is a number for any food" / 「只是示意：这里没有一个高度是某种食物的数值」; its end label was changed the
same day from "Cannot grow" / 「长不起来」 to "Grows more slowly" / 「长得更慢」, for the same reason as the lab —
a drawing should not deliver a verdict either — and the caption, the aria text and the lead-in sentence were
brought into line with it) and one paragraph of prose that
carries the idea in words — stacking hurdles is multiplication, not addition; the interaction terms only bite
once several hurdles are deep into their own ranges; one hurdle set gently does very little (chilling alone
leaves *Listeria* in chilled ready-to-eat food growing, slowly, without stopping); and the point at which such
a model stops predicting growth is one organism's boundary in one data set, drawn with everything the model
does not know at its most favourable, while each of the other organisms in Figure 5 has a limit of its own. The paragraph
states that the page gives no combination of salt, acid, water activity or temperature for pickling, curing,
drying, bottling or canning, and sends the reader to their own agency. The prose carries **no numbers** from
the removed model. The paragraph that cross-checked the salt-to-water-activity conversion against the
fermented tofu page's Pitzer figure went with it, since the conversion itself is gone.

**Also changed to follow**: the `desc:` of both editions and both descriptions in `REGISTRY.json` ("Five models
you can drag" → "Four models", 「带五个可以拖动的模型」→「带四个」); the footer "Models" note (chapter 5 now says
it runs no model, and why); chapter 10's sentence about regulators using cardinal-parameter models (it no
longer says "used on this page"); the caption of Figure 5, which now adds that the ICMSF minima are limits for
single organisms, not targets for preserving anything at home; the take-away of chapter 5.

**Tests now pin the removal**: `tests/models.cjs` fails if `hurdle`, `awFromSalt`, `saltFromAw`, `saltStop`,
`LM`, `LIMITS` or `AW` reappear in `models.js`, if `figures/ch5-model.html` comes back, if `app.js` contains any
`c5` wiring, if either edition contains `lab ch5-model` or a `{=ch5.*}` number, or if the two sentences that
carry the idea ("stacking them is multiplication, not addition"; "no combination of salt, acid, water activity
or temperature for pickling, curing, drying, bottling or canning", and their Chinese counterparts) are lost.
The lab count and the limit-line count are now four.

Verified-By: second safety reading, Claude Code (claude-opus-5-6): removal carried out, build + --check +
--all --check + models + browser + canvas sweep rerun, chapter 5 read at 320 px in both languages
Authorship-Impact: authored

## Status 2026-12-25 (popular science only)

The owner's rule: health pages explain and report; they give no professional guidance. This block replaces everything above that calls for a doctor's or dentist's reading before publishing, and all earlier notes on advice, first-screen signs and triage lists; the source rows for passages that were cut remain only as a record.
Cut: the emergency note on the first screen, what-to-do and when-to-see-a-doctor lists in ch11, "follow your own agency" lines, statements that something is safe to refreeze or eat. Reworded: zh title (now 食物为什么会变质，保质期说的又是什么), ch11 title and content, every storage figure as its agency's statement with a link, lab limits and read-outs without a verdict, about 11 aliases.
Emergency wording kept: ch11.b0, b3 (NHS, botulism), b8 (NHS, food poisoning). The CDC page on botulism symptoms answered 403, so the NHS page is used.
Tests: assertions on lab limits, wording and emergencies in models.cjs rewritten.
Registration: food/keeping is a new subtopic; the zh title changed in REGISTRY.json too.
No doctor, dentist or food-safety professional has checked the page; its opening says so.
Checks, in a scratch copy of reg-repo main a6e34a6f0: "OK food/keeping/why-food-goes-bad: outputs match the sources"; "1160/1160 model checks passed"; "urgent rule: ok, 3 keys listed"; "345/345 browser checks passed"; "PASS: 756 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text"; "PASS: canvas growth (1 pages, 4 canvases, 0 bad)". The changed chapters were read at 320 px in zh and en.
After registration, rerun `node tests/urgent-signs.cjs`: it reads live pages only.

Verified-By: Claude Code (claude-opus-5-6), the same agent that made these changes: both languages read whole, quoted emergency wording compared with the opened pages. Not an independent review and not a medical one.

## Status 2026-12-25 (independent second read)

READY for registration. Both languages read whole by an agent that wrote none of it. The two NHS emergency quotes were compared with the page text: wording, dates (4 March 2026, 19 December 2024) and zh meaning agree. The botulism list leaves out one NHS line, on botulinum injections, marked with an ellipsis; "such your eyelids" is the NHS's own typing slip.
No page text changed. In REGISTRY.json these aliases were removed, because readers would judge their own food by them: 过了保质期是什么意思, 隔夜饭菜, 停电后冰箱里的食物, 两小时规则, 冻过的肉还会坏吗, "food in fridge without power", "two hour rule food".
Checks: "OK food/keeping/why-food-goes-bad: outputs match the sources"; "1160/1160 model checks passed"; urgent regex: nothing unlisted. Browser test and canvas sweep not rerun, since the page is unchanged; the lines above still hold.
Not confirmed: the FDA pages answered this reader's requests with an empty page, so FDA wording was not compared again. Storage figures, trial numbers and models were not checked again.

Verified-By: Claude Code (claude-opus-5-6), independent second read for the no-guidance rule and the emergency quotes. Not a medical review.
