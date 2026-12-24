# BRIEF · health/body/how-the-immune-system-decides

免疫系统怎么分清敌我 / How the Immune System Works: Telling Friend from Foe. Brief: H6 in gap-directions-261210.md section 2.1, with WRITER.md (2026-12-22) taking precedence.
Writer: Claude Code (Claude Opus 5.6), from model knowledge. No source below was opened. A reviewer should start with the items marked **check**.

Question: 身体从没见过的病毒，免疫系统凭什么认得出来？ Answer: random receptors made in advance, removal of most that grip self, multiplication of the few that fit; allergy and autoimmune disease are the errors of that filter.

## Scope

- `biology/body/how-vaccines-work` owns the primary and secondary response. Ch. 5 has one sentence on it and links `#ch1` and `#ch2`. That page's ch1 lab is a virus against B cells; the ch7 lab here has no adaptive immunity and asks what the innate response saves.
- `body-in-balance#ch5` owns fever as a set point and has the model; ch7 has two sentences and a link.
- Health guardrails: no diagnosis, no treatment or drug advice, no reference ranges, no "high X means Y". Ch. 11 says what each count measures, shows share against absolute count on an invented sample, and leaves interpretation to a doctor. Emergency signs (anaphylaxis in ch8, severe infection in ch7) say to get help at once.

## Models (models.js, pinned by tests/models.cjs)

| Ch | Model | Parameters |
|---|---|---|
| 2 | Coverage of a random repertoire, miss = e^(−N·p) | p = 1e-5, a round number inside the range of measured naive T cell frequencies (1e-5 to 1e-6); N chosen |
| 3 | V·D·J × light V·J × 4^n | 40/23/6, κ 36/5, λ 30/4: inside the IMGT ranges; 3e11 B cells (Sender et al. 2023); in-frame 1/3 per try, two tries |
| 4 | Thymic deletion: pass e^(−p·f·S), escape 1 − e^(−p(1−f)S) | S = 1e5, f = 0.9, N = 1e6: chosen. Best p = 1/(f·S) follows from the algebra |
| 5 | Clonal selection in a 2-D shape space, seeded | all chosen, including a cap of 30 per day on the rate of virus removal, which no slider setting reaches (tested); days are not real days |
| 6 | Affinity maturation, 200 cells, 12 rounds, seeded | mutation outcomes (30% fatal, 35% harmful, 4% helpful, 31% silent) and the ceiling chosen; the claims are tested on 25 seeds |
| 7 | Target-cell-limited virus dynamics | β 2.7e-5, δ 4, p 0.012, c 3, T₀ 4e8, V₀ 0.093, recalled from Baccam et al. 2006, table NOT confirmed (the page says so); the interferon effect is chosen |
| 11 | Shares and counts; 1 − 0.95^20 | invented sample |

## Facts recalled, not opened

- **check**: Landsteiner's hapten work (first half of the 20th century); Burnet 1957; Hozumi and Tonegawa 1976, Nobel Prize 1987; Perelson and Oster 1979; Matzinger 1994.
- **check**: "only a few percent of T cells leave the thymus"; somatic hypermutation at about a million times the background rate.
- **check**: AIRE deficiency (autoimmune attack on several organs), FOXP3 deficiency (from infancy); 2018 Nobel Prize (Allison, Honjo); 2025 Nobel Prize (Brunkow, Ramsdell, Sakaguchi).
- **check** ch10 as a whole: CAR-T in lupus (small studies), stepwise HIV vaccine priming, individualised mRNA cancer vaccines (mid-stage). No figures are given.

## Links used

`how-vaccines-work#ch1`, `#ch2`, `body-in-balance#ch5`, `natural-selection#step2`, `counting-permutations#step3`, `public-health#step0` (`epidemic-r0`), `how-drugs-work#ch7`, `bayes-diagnostics#step3`.

## Proposed edges (from > to : type)

Types are those of `atlas/graph/types.json`.

- `counting-permutations` > `vdj-recombination` : foundation (ch3, the multiplication rule)
- `innate-vs-adaptive-immunity` > `clonal-selection` : foundation (ch1, ch5, the second signal)
- `vdj-recombination` > `clonal-selection` : foundation (ch3, ch5, the variety that is selected)
- `clonal-selection` > `primary-immune-response` : foundation (ch5)
- `clonal-selection` > `affinity-maturation` : foundation (ch6)
- `natural-selection` > `affinity-maturation` : application (ch6, the same mechanism inside one body)
- `affinity-maturation` > `secondary-response-memory-cells` : connection (ch6, quality against quantity)
- `vdj-recombination` > `self-tolerance-autoimmunity` : foundation (why a check is needed: ch4, ch9)
- `innate-vs-adaptive-immunity` > `fever-set-point` : connection (ch7, the same signals raise the set point)
- `epidemic-r0` > `innate-vs-adaptive-immunity` : connection (ch7, the same model at another scale)
- `positive-predictive-value` > `allergy-ige-mast-cells` : application (ch8, IgE tests)

## Pages that should link back here

- `biology/body/how-vaccines-work`: ch1 (where the first few B cells come from > `#ch2`, `#ch3`); ch2 limit (affinity maturation > `#ch6`)
- `biology/body/body-in-balance`: ch5 (what sends the fever signal > `#ch7`)
- `biology/ecology/natural-selection` (selection inside one body > `#ch6`)
- `probability/basics/counting-permutations` (antibody genes as an example > `#ch3`)
- `health/medicine/how-drugs-work`: ch7 (what clears a virus > `#ch7`)
- `health/body/why-we-age`: ch6 (inflammation > `#ch7`)

## At registration

- `page.json`: add `category: health`, `subtopic: body`, `stage: senior`, `path`, `status: live` and the tags in `REGISTRY.json`; flip the last check in `tests/models.cjs`.
- Concepts (6 + frontier): `innate-vs-adaptive-immunity`, `vdj-recombination`, `clonal-selection`, `affinity-maturation`, `allergy-ige-mast-cells`, `self-tolerance-autoimmunity`, `immunology-frontier`. Ids and aliases had no exact match (ignoring case, spaces and hyphens) in `site-registry.json` or `atlas/graph/aliases.json` on 2026-12-22.
- After review, update the "not yet independently reviewed" wording in the footer (both languages) and `provenanceNote`.

## Status 2026-12-23 (writer)

Draft complete in both languages: 11 chapters, 6 labs, 10 static diagrams. `build-pages --check` clean, `tests/models.cjs` 90/90, `tests/browser.cjs` 58/58 (zh at 1280 and 390, en at 1280). Desktop and phone screenshots looked at. Not run: 320 px, the canvas sweep. Not yet independently reviewed; no source opened.

## Status 2026-12-23 (reviewer)

Verdict: READY. This section replaces the **check** marks above.

- Changed: B cell total 1e11 > 3e11 (Sender 2023, table 1), so the crossing moves from the 8th to the 9th letter; κ V segments 40 > 36 (IMGT 34-38); Landsteiner no longer presented as proof of a preformed repertoire; "a few percent" > "about 5% or fewer" (Yates 2014); ch7 default described as a borderline case that still loses cells (84% left at day 60); ch7 and ch8 emergency advice rewritten from NHS and CDC pages; FOXP3 wording; ch10 brought up to December 2026; all-chosen parameters and the ch5 cap stated on the page.
- Confirmed: IMGT counts; somatic hypermutation about a million-fold (Pilzecker and Jacobs 2019, search summary); 2025 Nobel Prize to Brunkow, Ramsdell and Sakaguchi (nobelprize.org, search summary); 2018 and 1987 prizes (same).
- NOT confirmed: the Baccam 2006 parameter table (full text not reachable). The abstract gives about 22 new infections per cell for the delay model; the simple model here gives 11. Not opened: Janeway, Burnet 1957, Landsteiner's papers. Ch10 rests on news reports, announcements and abstracts. No expert medical review.
- Date-sensitive (ch10): CAR-T application for stiff person syndrome (FDA target date 15 June 2027); melanoma vaccine approval and overall survival.

Verified-By: Claude Code (claude-opus-5-6), separate session from the writer: models, zh/en text, selected facts, browser at 1280, 390 and 320

## Status 2026-12-23 (registrar)

Registered as health/body, stage senior. All 11 proposed edges added after checking each against its chapter. Back-links added on
how-vaccines-work (ch1, ch2), body-in-balance (ch5), natural-selection (step 2), counting-permutations (step 2) and how-drugs-work (ch7).
Not added: why-we-age ch6 (its subject is chronic inflammation from senescent cells; ch7 here is about acute infection).

## Safety reading, 2026-12-24

No doctor has reviewed this page. The first screen now says so in both languages (key `hero.nodoc`, the same sentence on every medical page).
- Emergency numbers: 911, 999, 112 (digital-strategy.ec.europa.eu/en/policies/112, updated 23 November 2026), 120. All opened on 2026-12-24.
- Chapter 7: nhs.uk sepsis (14 May 2026), meningitis (12 June 2026) and fever in children (3 January 2024). For a high temperature in a baby the first two say 999 or A&E, the third says 111; the text follows the more careful two.
- Chapter 8: nhs.uk anaphylaxis (21 June 2023) and antibiotics (swelling of the mouth, face and lips).
- Chapter 11: cdc.gov/cancer-preventing-infections/patients/fever.html (14 November 2024). Extending it to other causes of very low neutrophils is our reading.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Cut: first aid with doses, the chemotherapy fever rule and the reasons to see a doctor (ch11), "do not test yourself". Ch7 and ch8 now quote the NHS on sepsis (reviewed 14 May 2026) and anaphylaxis (21 June 2023); the action of adrenaline is from MedlinePlus (opened). The vaccine bullet in ch10 was already corrected.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
