# BRIEF · philosophy/ethics/what-is-the-trolley-problem

电车难题：为什么五比一还不够 / The Trolley Problem Explained: Utilitarianism, Rules and What People Choose. Brief: R4-10 in round-4/PLAN.md;
rules in kg-1222/WRITER.md. Written by Claude Code (claude-opus-5-6), 2026-12-24.

Question: 数字完全一样，为什么拉杆可以，推人就不行？ Answer: there is no agreed one, and the page says so in its first paragraph. It takes no side. It gives the origin (ch1), consequences (ch2),
duties (ch3), the versions and six rules side by side (ch4), surveys (ch5, ch6), how stable intuitions are (ch7), cars (ch8), critics with virtue and care ethics (ch9), rules for machines in
December 2026 (ch10), and six questions to take away (ch11).

## For the registrar

- New subtopic `philosophy/ethics` 伦理 / Ethics (listed in PLAN.md for the lead's decision). Stage `senior`. `page.json` has no status; `tests/models.cjs` asserts that ("no registrar field"), so flip that check at registration.
- `psychology/ethics` already exists and holds `ethics-decisions` and `veil-of-ignorance`. A second subtopic with the same slug and name would split the topic in the menu: either register this page there, or move those two with it. Lead's decision.
- Aliases to move here from `ethical-frameworks` (page `ethics-decisions`). They are NOT yet in REGISTRY.json, because they would collide. Reviewer's advice: 电车难题, trolley problem -> `trolley-problem-variants` (certain).
  功利主义, 结果主义, utilitarianism, consequentialism -> `act-rule-consequentialism` (ch2) and 义务论, deontology -> `means-side-effect-distinction` (now anchored at ch3): neither edition of the live lesson contains any of these words
  (searched in both directories on 2026-12-24), so a reader who searches for them lands on a page that never names them. 伦理学, 道德决策, 知情同意 and 怎么做伦理判断 stay there.
- `figures/dg-*.html` come from `tools/diagrams.cjs` (declared in page.json).

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| ethical-frameworks > trolley-problem-variants | foundation | ch1, ch4 |
| ethical-frameworks > act-rule-consequentialism | foundation | ch2 |
| ethical-frameworks > means-side-effect-distinction | foundation | ch3 |
| expected-value > act-rule-consequentialism | connection | ch2: average lives lost against lives saved |
| veil-of-ignorance > act-rule-consequentialism | connection | ch2: equal weight does not settle how to share |
| slippery-slope-probability > act-rule-consequentialism | connection | ch2: "once allowed, never stopped" |
| means-side-effect-distinction > trolley-problem-variants | foundation | ch4 |
| valid-vs-sound-argument > trolley-problem-variants | connection | ch4: a rule against an intuition |
| trolley-problem-variants > moral-intuition-surveys | foundation | ch5 |
| moral-intuition-surveys > thought-experiment-method | foundation | ch7, ch9 |
| trolley-problem-variants > thought-experiment-method | foundation | ch9 |
| means-side-effect-distinction > ethics-of-machines-frontier | connection | ch10: duty of care, do not drag in others |
| moral-intuition-surveys > ethics-of-machines-frontier | connection | ch10: how much should public opinion count |
| ethics-of-machines-frontier > machine-consciousness-question | connection | ch10 |
| public-goods-game > act-rule-consequentialism | connection | ch11: rules instead of one-off choices |

### Pages that should link back here

- ethics-decisions step 0 or 1 → #ch2, #ch3 (its aliases move here, so it should link)
- veil-of-ignorance step 1 → #ch2
- how-arguments-work ch8 → #ch2 (allowing an exception), or ch2 → #ch4
- what-consciousness-is ch11 → #ch10
- why-we-choose-badly ch7 → #ch7
- mechanical-energy step 5 → #ch8

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 2 | A town that allows the exception | net = 4·uses − leak·away·10,000·risk; crossing solved exactly | by hand at the default; 90 crossings tested on both sides |
| 4 | Change one thing at a time | six rules as functions of four features and a number | all 6 × 5 × 6 = 180 cells pinned to a table typed out separately by the same writer, so it guards against slips, not against misreading; the reading itself needs the reviewer; a verdict and a reason for every cell in both languages |
| 5 | How much can three percentages tell you? | smallest and largest share of each combination, from the three printed averages | every population in whole per cent that gives 81, 72, 51 is built and its extremes compared |
| 6 | Does knowing the place help you guess the person? | two invented places: chance that two people agree; the difference is the square of the gap | 200,000 drawn pairs for three settings |
| 7 | Same story, asked another way | Newcombe interval; power by the normal approximation | chi-squares printed by Costa and others (6.9, 57.3, 0.03); Wilson ends solve their equation; power from exact binomials |
| 8 | Where a dilemma comes from | stopping v·t + v²/2a, sideways v·t + v·√(2w/a′) | small time steps; kinds, top speed and impact speed agree over the whole grid |

The page's own settings, labelled: every number of Lab 1; sideways distance 2.5 m and half of the braking grip for turning in Lab 6. Overlap: `mechanical-energy` step 5 has v²/2μg only and is linked;
no live page runs any of the six labs.

**Rule table, for the reviewer.** Every rule is in its simplest form, without a threshold. Columns: count, Foot 1967, double effect, mere means, Thomson 1985, Thomson 2008.

- With 1,000 or more people Foot's row says "left open" for everybody but the driver: the paper says "I have not been arguing for any general conclusion such as that we may never, whatever the balance of good and evil, bring injury to one for the sake of aid to others".
- Foot's rule gives "may not" for the bystander by implication. Foot discusses only a driver; Thomson 1985 draws the implication. Starred on the page.
- The loop splits double effect because the *Stanford Encyclopedia* (deontological ethics) gives both readings: forbidden if what matters is using the body, not if what matters is the agent's aim.
- "Fumes" moves Foot's hospital case (a gas that saves five and kills a patient next door) to the railway. The page says so.
- Double effect says "not ruled out" for the switch, not "may": proportion is a further judgement.
- Thomson 1985 for the driver is "may": the paper says "perhaps he ought to, but at any rate he may".
- With one person on each side, the entries follow from the rules; no author discusses them.

**No recounted data (review, 2026-12-24).** The first draft shipped totals counted from the authors' data file at https://osf.io/mxa6z. That project states no licence (`node_license: null` in the OSF API, read on 2026-12-24), so the counts, the 41-place table
and the order comparison are out. The article itself is CC BY (Europe PMC record), and only figures printed in it are used: 81, 72 and 51%, 42 countries, 10 languages, 200 responses, 75/75/73%.

Nine diagrams: Figs. 5, 6 and 8 are to scale; the others are schematic.

Reader's choices (Lab 3) exist only as the checked state of the page's controls. Tests assert that no storage key, cookie or address change appears and that no request follows a click. The site's analytics
(integ-gtm.js) counts pointer and key actions; its click listener looks only for links to other sites and files. It reads no control, value or text, so a choice is not sent.

## Sources (claim → where read). "Abstract", "extract" and "second-hand" mean the full text was not read

| Claim | URL |
|---|---|
| Driver, judge, scarce drug, hospital gas, negative and positive duties, "foothold" (full text) | Foot 1967, https://www.pitt.edu/~mthompso/readings/foot.pdf |
| The name; driver and surgeon; the man on the footbridge (second-hand; paper not read) | Thomson 1976, The Monist 59:204; via Kamm 2016, https://doi.org/10.1017/S026505251600008X and Lillehammer 2023 below |
| Bystander, loop, passing on a threat, rights, "may" but not "must", the one is wronged (full text) | Thomson 1985, Yale Law Journal 94:1395, https://openyls.law.yale.edu |
| Third option, bystander may not turn, drastic means (second-hand; paper not read) | Thomson 2008, Philosophy & Public Affairs 36:359; via https://plato.stanford.edu/entries/doing-allowing/ and https://www.ocf.berkeley.edu/~ngkolodny/ (handout 8) |
| Several meanings of the name; Fried 2012; van Zyl; use for cars (introduction and part of ch. 1) | Lillehammer (ed.) 2023, https://assets.cambridge.org/97810092/55622/excerpt/9781009255622_excerpt.pdf |
| Classic utilitarians; transplant; act, rule and "accept it" replies | https://plato.stanford.edu/entries/consequentialism/ |
| Limits, thresholds, two readings of the loop | https://plato.stanford.edu/entries/ethics-deontological/ |
| Aquinas; conditions; proportion | https://plato.stanford.edu/entries/double-effect/ |
| Kant on mere means | https://plato.stanford.edu/entries/persons-means/ |
| Judgement in virtue ethics; dilemmas without a clean way out | https://plato.stanford.edu/entries/ethics-virtue/ |
| Gilligan 1982, Jake and Amy; human voice; criticism of care ethics | https://plato.stanford.edu/entries/feminism-ethics/ ; https://iep.utm.edu/care-ethics/ |
| Thought experiments: use and critics | https://plato.stanford.edu/entries/thought-experiment/ |
| Cultural findings in brief | https://plato.stanford.edu/entries/experimental-moral/ |
| 70,000 people, 42 countries, 10 languages, 81, 72, 51%, same order, relational mobility, self-selection, 75/75/73% (full text) | Awad and others 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC7007553/ |
| 40 million decisions, 233 countries and territories (abstract); men and young people over-represented in the US sample (note to an extended data figure) | Awad and others 2018, https://www.nature.com/articles/s41586-018-0637-6 |
| 31, 33, 59, 63% (figures from the first author's talk notes) | Greene and others 2009, https://static1.squarespace.com/static/54763f79e4b0c4e55ffb000c/t/54cb945ae4b001aedee69e81/1422627930781/pushing-moral-buttons.pdf |
| 45 countries, personal force in every cultural cluster (abstract) | Bago and others 2022, https://www.nature.com/articles/s41562-022-01319-5 |
| "Utilitarian" answers and impartial concern (abstract and extracts) | Kahane and others 2015, Cognition 134:193, https://pmc.ncbi.nlm.nih.gov/articles/PMC4259516/ |
| 24/45% and 46/70%; philosophers and specialists (authors' manuscript) | Schwitzgebel and Cushman 2015, https://faculty.ucr.edu/~eschwitz/SchwitzPapers/Stability-150423.pdf |
| 20/33%, 18/44%, 81/80%, group sizes, chi-squares (full text) | Costa and others 2014, https://doi.org/10.1371/journal.pone.0094842 |
| 46 samples, small effect, mainly in personal dilemmas (abstract) | Advances in Psychological Science 30(1):32, 2022, https://journal.psych.ac.cn/xlkxjz/EN/10.3724/SP.J.1042.2022.00032 |
| Real mice, no shock given, answers on paper did not predict; 34 and 16%; 192 and 83 students; 55% sure on average, 12 fully sure (authors' manuscript, full text) | Bostyn and others 2018, https://biblio.ugent.be/publication/8589719 |
| Amusing, unrealistic, other processes (abstract) | Bauman and others 2014, https://doi.org/10.1111/spc3.12131 |
| German commission, rules 5, 7, 8, 9 and its lack of agreement (full English text, law-firm copy) | June 2017, https://www.dechert.com/content/dam/dechert%20files/knowledge/onpoint/2017/9/PreviewAutomatedPageGermanyEthicsReport.pdf |
| Section 1e (2) no. 2 | https://www.gesetze-im-internet.de/stvg/__1e.html |
| In force 28 July 2021 (search extracts) | transport ministry page, https://www.bmv.de/SharedDocs/DE/Artikel/StV/gesetz-zum-autonomen-fahren.html ; KPMG, July 2021 |
| "Not really programming trolley problems"; "also fair to ask"; duty of care | C. Gerdes, 2023, https://hai.stanford.edu/news/designing-ethical-self-driving-cars |
| Systems work with probabilities | H. Roff, "The folly of trolleys", Brookings Institution |
| Adopted 24 June 2026 (second-hand) | connectedautomateddriving.eu |
| Objection rule, six months, one-fifth | UN depositary notification C.N.288.2026, 30 July 2026 |
| Competent and careful human driver; unreasonable risk (second-hand) | CMS law firm, 2026 (German text) |

Left out: the PhilPapers survey of philosophers (the site and its archive refused the request; only search extracts seen); findings by country name; the United Kingdom's 2024 Act (text not opened);
whether the UN regulation mentions dilemmas (text could not be opened); any claim about one company's software; care ethics' verdict on the trolley (no source found); chatbots giving moral advice (not researched).

The writer asked the reviewer to look first at: the rule table above (Lab 2) and chapter 6. Then chapter 4's account of Thomson 2008, which is second-hand, and the dates in chapter 10.

## Checks (after review, 2026-12-24)

- `build-pages.cjs --check`: `OK philosophy/ethics/what-is-the-trolley-problem: outputs match the sources` (one warning: draft not registered)
- `tests/models.cjs`: `140/140 model checks passed`
- `tests/browser.cjs` (zh and en at 1280, 390, 320; reduced motion at 390): `508/508 browser checks passed`
- Canvas sweep: `PASS: 905 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- Canvas growth: `PASS: canvas growth (1 pages, 6 canvases, 0 bad)`
- Ids, titles and aliases: 61 names against the graph in reg-repo main, no collision.

Built and tested in a copy of reg-repo main (releases 16 to 22). In the old `repo` checkout the subtopic and the linked pages may be missing, so build it from reg-repo.
Lab numbers on the page run 1 to 6 in chapter order. PLAN's lab 1 (rule table) is Lab 2 here, its lab 2 is Labs 3 and 4, its lab 3 is Lab 5, its lab 4 is Lab 1. Lab 6 (braking) is extra.

Status 2026-12-24 (writer): written, built and checked; not reviewed, not registered, not committed.

Status 2026-12-24 (reviewer): READY for registration, once the lead has chosen the subtopic. Corrected: recounted survey data removed and Labs 3 and 4 rebuilt from printed or invented numbers; Foot's row at 1,000 and more; Thomson 2008's argument completed; verdict colours made neutral; the mouse study taken from the authors' manuscript; German rule against offsetting victims added; the quoted engineer's co-authors at a carmaker noted.
Not opened by the reviewer: Thomson 1976, 1985 and 2008 (through Kamm 2016, course notes on 2008, and the Stanford Encyclopedia); full texts of Kahane 2015, Bago 2022, the Moral Machine paper, Greene 2009 and Bauman 2014 (abstracts); the text of the UN regulation (UNECE refused); Roff's essay.
Verified-By: independent reviewer agent (Claude Opus 5.6); cold read zh and en, sources as listed, rule table, labs, build and browser checks at 1280, 390 and 320
