# BRIEF · history/states/why-dynasties-cycle

王朝为什么兴衰：“周期”是真的吗 / Why Did Chinese Dynasties Rise and Fall? Testing the Dynastic Cycle. Brief Y3 in `.agent/kg-1222/gap-directions-261210.md`.

Question: 一个运转了两百年的国家，是被外面打垮的，还是自己先空了？ Answer on the page: usually both, in that order, the room for error shrinks and then a survivable blow lands; similar troubles recurred, but there is no evidence of a fixed cycle, and part of the pattern is made by the list of dynasties one picks.

**Title differs from the brief** ("Why Dynasties Rise and Fall in Cycles"): that title asserts the claim the page tests.

## For the registrar

- Category `history`; **new subtopic `states`** (国家与王朝 / States and Dynasties), not yet in `pages.config.js`.
- `page.json` leaves out category, subtopic, stage, path, tags and status. `tests/models.cjs` asserts no `status`; flip that at registration.
- Concepts: `dynastic-cycle` (#ch9), `demographic-fiscal-model` (#ch2), `tax-base-erosion-spiral` (#ch3), `elite-overproduction` (#ch4), `diminishing-returns-complexity` (#ch5), frontier `state-collapse-frontier-2026` (#ch10). Asabiyya (#ch6) is taught but not registered as a concept.
- Not retaught, linked: `malthusian-trap` (why-the-industrial-revolution-started-in-britain#ch1), logistic growth, survivorship bias, thresholds, institutions and trust, deficits and default, confounding, overfitting.

## Proposed edges (from > to : type)

- logistic-growth > demographic-fiscal-model : prerequisite (ch2)
- malthusian-trap > demographic-fiscal-model : prerequisite (ch2)
- demographic-fiscal-model > can-a-country-go-bankrupt#ch2, #ch5 : related (ch2)
- numbers-lie#c3 (survivorship) > dynastic-cycle : applied in (ch1)
- how-small-choices-become-big-patterns#ch2 (thresholds) > elite-overproduction : related (ch4)
- scarcity-moves#c10 (institutions) > ch6 : related
- how-we-know-what-causes-what#ch1 > ch7 : applied in
- overfitting > dynastic-cycle : applied in (ch9)

Pages that should link back: `why-the-industrial-revolution-started-in-britain` (ch1), `logistic-growth`, `numbers-lie` (c3), `can-a-country-go-bankrupt` (ch2 or ch5), `how-small-choices-become-big-patterns` (ch2), `overfitting`.

## Models (models.js)

| Ch | Model | Where the numbers come from | Independent check in tests/models.cjs |
|---|---|---|---|
| 1 | Counts over 64 regimes: staircase, yearly risk by age band | Start and end years from the Wikipedia table; groupings (six famous, eleven unifiers, and the two regroupings quoted in the prose) are this page's | Year-by-year walk; mean as the area under the staircase; sixteen durations typed separately |
| 2, 8 | Turchin's demographic-fiscal model | Equations **and default parameters** as printed in Wittmann and Kuehn 2024 (eq. 1 and Fig. 1); illustrative there, not fitted to China. The slider ranges, the restart and the one-off war cost are **added here** | Second integrator (Heun, step 0.01) and the identity 50(N − N0) = β∫N at the fall |
| 3 | Tax roll u′ = −g·u·(1/u)^κ | **Own model, TUNED** | Closed form u^κ = 1 − κgt |
| 4 | Queue W′ = E − P − W/L | **Own model, TUNED** | Closed-form solution |
| 5 | Cost of the n-th problem, ceiling K | **Own model, TUNED**, after Tainter's prose; he gives no equation | Step costs as log ratios, added one by one |
| 7 | Chance of an eruption within w years | 156, 1,915, 68 and 62 from Gao et al.; the random process is this page's | Exact binomial form; seeded shuffle |

## Sources: how far each was read, and what it supports

Read in full or in the relevant parts:

- Arbesman 2011 https://gwern.net/doc/history/2011-arbesman.pdf : 41 empires, exponential, mean about 220 years (ch1).
- Ciliberti 2025 https://journalpub.escholarship.org/cliodynamics/article/53812/galley/48732/download (first 6 pages) : 168 polities, mean 298, KS p = 0.71, own footnote that this is not proof (ch1, ch10).
- Scheffer et al. 2023 https://pmc.ncbi.nlm.nih.gov/articles/PMC10691336/ (main text, not the SI) : 324 states, risk rises over about two centuries then levels; "seems plausible" that similar mechanisms still act (ch1, ch10).
- Wittmann and Kuehn 2024 https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0298318 : equations; another cycle needs a perturbation; their variant has limit cycles (ch2, ch9, ch10).
- Orlandi et al. 2023 https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0289748 : Qing population, land per head, examination candidates and degrees (Table 2), Taiping deaths, pressure index peaking 1840–50, its own regression on droughts and famines, and its citation of Zhao et al. on climate (ch2, ch4, ch7, ch10).
- Sng 2011 draft https://conference.nber.org/conf_papers/f58798.pdf : size and agency, falling fiscal capacity, 1766 spending 41.06m taels (60.6% military, 23.4% civil), kuping tael 37.3 g (ch2, ch3, ch5).
- Deng, LSE WP 76/03 https://www.lse.ac.uk/asset-library/information/wp7603.pdf : registered against estimated populations; defends the registers (ch2, ch9); its Table 6 and register table (after Liang 1980) also give 2 CE, 755, 760, 764 and 1602, and the 1600 estimates of McEvedy and Jones and of Elvin (Maddison left out: Deng gives 160 million in Table 6 and 123 million in note 52) (ch2, ch3).
- Deng, LSE WP 324 https://www.lse.ac.uk/asset-library/information/wp-324.pdf : 1712 freeze; tax of 1.4–3.0 days' pay per head c. 1860; the 1627 revolt laid to crop failure. An argued position, attributed on the page (ch2, ch3).
- Gao et al. 2021 https://www.nature.com/articles/s43247-021-00284-7 : 68 collapses, 62 preceded, 156 eruptions, 10,000 resamplings, p = 0.0005, against monocausal readings (ch7, ch10).
- Bardi et al. 2018 https://arxiv.org/pdf/1810.07056 : Tainter not directly based on quantitative data; Spanish mines not discussed (ch5).
- Ibn Khaldun, Muqaddimah III.12, Rosenthal tr. http://www.muslimphilosophy.com/ik/Muqaddimah/Chapter3/Ch_3_12.htm : three generations of forty years (ch6).
- Turchin's review of Lieberman https://jwsr.pitt.edu/ojs/jwsr/article/download/405/417 (part) : interregna became shorter (ch9).
- Huang Yanpei 1945 https://www.12371.cn/2022/02/15/ARTI1644905895557538.shtml : the 周期率 remark (ch9).

Abstract only: Sng 2014 https://econpapers.repec.org/RePEc:eee:exehis:v:54:y:2014:i:c:p:107-127 (ch2); Zheng et al. 2014 https://ideas.repec.org/a/spr/climat/v127y2014i2p169-182.html (ch7); Haldon et al. 2018, doi 10.1111/hic3.12508, .12506, .12507 (ch7); Bai and Kung 2011 https://ideas.repec.org/a/tpr/restat/v93y2011i3p970-981.html (ch8); Chen 2015 https://econpapers.repec.org/RePEc:oup:oxecpp:v:67:y:2015:i:2:p:185-204. (ch8); Ch'iu Chung-lin 2004, BIHP 75(2), 331–388 https://www1.ihp.sinica.edu.tw/Publications/Bulletin/78/Article/281 (ch7).

Read in part by the reviewer: Khmaladze, Haywood and Brownrigg 2009 report https://sms.wgtn.ac.nz/foswiki/pub/Main/ResearchReportSeries/msor09-06.pdf , published 2010 in the International Statistical Review (ch6).

By way of Wikipedia: dynasty dates https://en.wikipedia.org/wiki/Dynasties_of_China (ch1); Two-tax_system (ch3); Hong_Xiuquan and Huang_Chao (ch4); Joseph_Tainter (ch5); Transition_from_Ming_to_Qing (ch8); Dynastic_cycle for Fairbank and Rossabi (ch9). Foreign Policy, https://foreignpolicy.com/2011/08/15/megatrends-that-werent/ (part) : *Japan as Number One* (ch11).

Rechecked on 2026-12-23 against the reopened abstracts: Zheng, Chen, Bai and Kung, and Huang's wording. Left out for want of an opened source: Helen Dunstan on the late Ming epidemics.

Books not opened, known only through other papers: Goldstone, Turchin 2003, Elvin, McEvedy and Jones. Cao Shuji was dropped from the page (his paper could not be opened).

## Status 2026-12-23 (writer)

Draft complete in both languages: 11 chapters, 6 labs, 9 diagrams. Not registered. Awaiting independent review.

## Status 2026-12-23 (reviewer)

Verdict: READY. Verified-By: independent review by Claude Code (claude-opus-5-6), 2026-12-23: cold read zh and en, source checks, equations, labs re-derived with a separate script, chapter 1 regroupings.

Corrected: ch1, which end of life is riskiest depends on the list, now shown with two more lists; ch2, the default parameters are the 2024 paper's, not the writer's, and Ming population now has named estimates; ch3, register evidence; ch4, 1691 pass rate 6.2% (154 of 2,500; the paper's text says 6.4%, its table 6.2), index peak 1840–50, and the queue result depends on its starting point; ch7, Beijing 1643 now from Ch'iu, and the Orlandi regression stated correctly; ch8, Chen's own reading and a note on the "Chinese" and "nomadic" categories; ch9 and ch10, overclaims softened. Each lab now says what is the page's own.

Open: Wikipedia is still the only route for the dynasty dates, two-tax system, Hong Xiuquan, Huang Chao, Ming–Qing events, Tainter, Fairbank and Reischauer, and Rossabi. The page says so.

## Status 2026-12-23 (registrar)

Registered as history/states (new subtopic 国家与王朝 / States and Dynasties), stage senior. Seven edges added: logistic-growth and malthusian-trap >
demographic-fiscal-model, demographic-fiscal-model <> deficit-primary-balance and sovereign-default-restructuring, survivorship-bias and overfitting >
dynastic-cycle, threshold-cascade <> elite-overproduction. Left out: scarcity-moves > ch6 and how-we-know-what-causes-what > ch7, because neither chapter
has a concept of this page to connect to; both links stay in the text. Back-links added on why-the-industrial-revolution-started-in-britain (ch1),
logistic-growth (step 3), numbers-lie (c3), can-a-country-go-bankrupt (ch2), how-small-choices-become-big-patterns (ch2) and overfitting (step 3).
