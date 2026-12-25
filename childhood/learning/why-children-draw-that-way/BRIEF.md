# BRIEF · childhood/learning/why-children-draw-that-way

孩子的画为什么是那个样子？ / Why Do Children Draw That Way? Design: section 3.6 (E6) of specs/child-development-series.md; rules in
kg-1222/WRITER.md and TRACK-B.md. Written by Claude Code (claude-opus-5-6). Sources were opened while writing; the log is below.

Question: a four-year-old knows people have tummies, so why a head on legs? Answer: a drawing adds up what a child knows, sees, has time to
plan and can make the hand do, and each grows at its own pace. It shows how a child draws, not what kind of child it is.

## For the registrar

- Subtopic `childhood/learning` exists. `page.json` has no category, path, tags or status: take them from REGISTRY.json. `tests/models.cjs`
  asserts that `status` is absent; flip that check at registration.
- 6 concepts plus the frontier. Ids and aliases checked against site-registry.json and atlas/data.js by the test.
- **Convert at registration:** how-perspective-works is live on the site but not in this clone, so its three links are plain `<a href>` (hero note,
  ch3 twice: `#ch1`, `#ch5`). The build warns about them. Turn them into `[[how-perspective-works#ch1|…]]` once it is in the registry.
- Chapter 3 is intellectual realism, as the series spec tells E9 to expect.

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| scribble-to-shape > tadpole-figure | foundation | ch1–2: the closed loop becomes a head |
| working-memory-attention > tadpole-figure | application | ch2, ch5: parts held in mind while drawing |
| picture-plane-projection > intellectual-visual-realism | foundation | ch3: the window rule decides what is seen |
| parallel-projection-scroll > intellectual-visual-realism | contrast | ch3: drawing what a thing is, on purpose |
| dual-representation-symbols > scribble-to-shape | foundation | ch1, ch4: when a mark comes to mean something |
| working-memory-attention > hand-and-planning-drawing | application | ch5 |
| regression-correlation > drawing-as-test-validity | application | ch7: what r = 0.27 is worth for one child |
| base-rate-neglect > drawing-as-test-validity | application | ch8: counting 1,000 children |
| signal-detection-theory > drawing-as-test-validity | application | ch8: false suspicion against misses |

### Pages that should link back here

- how-children-learn-to-talk (ch3 or ch4, another symbol system) → #ch4
- how-perspective-works (ch5, "who drew it right") → #ch3
- regression-correlation (weak correlations) → #ch7
- numbers-lie (ch6, base rates) → #ch8
- signal-detection (step 3) → #ch8
- memory-attention (step 0) → #ch5

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | Independent check |
|---|---|---|---|
| 2 (reused in 5) | Two sheets of paper | first part unplanned, the rest in proportion, squeezed if no room | parts grown in slivers to the page edge; direction of Thomas & Tsalimi over 2,226 settings |
| 3 (reused in 10) | The turned cup | one eye, a cylinder, a flat handle, a pane of glass | rays cast one by one |
| 5 | Same time, different aim | Fitts' law, ID = log2(2A/W), published throughputs | the paper's four printed ID values; repeated halving |
| 7 (reused in 8) | A test that isn't very accurate | bivariate normal | arcsine law at the median; 400,000 counted children; Imuta's count of 5 in 10 against 3.7 expected |
| 8 | A thousand children and one "sign" | counting; the false-alarm rate at which half the suspicions are right | child by child; the rate walked down in a population of 2 million; every setting with at most 5% affected and at least 10% false alarms |

Eleven diagrams from tools/diagrams.cjs. **All drawings are original vector art; no child's drawing is used, copied or traced.** Figures 6 and 8
are to scale from published numbers; 9 uses one published ratio; 2 is an axis of ranges; the rest are illustrations and say so.

## Inputs chosen, not sourced

- ch2: every setting (first part 32% of the page, head a sixth or 1/7.5, trunk 38% or 37%). The head comes out normal when the first part is small
  or planned, so the result is not built in. The model never drops a part, and the page says it does not explain the missing trunk.
- ch3: cup 8 cm wide and 9 cm high, handle 1 cm thick, pane at 25 cm, eye level with the cup. Varied: 30–200 cm, handle 1.5–4 cm (55° to 98°).
- ch5: 50 mm, 5 mm, 0.7 s. The "width a group can hit in a given time" is this page's inversion; the study did not measure it.
- ch8: all three numbers invented, and labelled so on the page. No validated sign exists to supply real ones.

## Differences from the series spec

- Chinese text is about 18,000 characters against the 26,000–32,000 target; WRITER.md's chapter count is met.
- The emergent-writing chapter is part of ch4 (Treiman & Yin; name-writing counts from Yang & Noel).
- The scale-model and recognisability labs became to-scale diagrams (Figures 6 and 8); the planning and warning-sign labs are new.
- `hand-and-planning-drawing` is a concept the spec did not list; it carries the owned aliases for grip and fine motor control.

## Dropped, and why

- The spec's L1 (share drawing the hidden handle by age): Freeman & Janikoun's table could not be opened, so no percentages are given and the lab
  became geometry.
- Jolley et al. 2016 on the U-curve: the repository refused access; not cited.
- Kantner & Busch 1981 on what parents prefer: not needed.

## Source log

"Abstract" means only the abstract was read (ERIC record unless another link is given). ERIC records are at https://eric.ed.gov/?id=….

| Claim | Opened | Read |
|---|---|---|
| ch1 75% markers; ch10 when to ask a doctor (4-year page, reviewed Dec 15, 2026) | https://www.cdc.gov/act-early/milestones/18-months.html , /3-years.html , /4-years.html | full page |
| ch1 ages 18 months, 2½–4, 5–8, depth and viewpoint from 8; ch2 theories, top-to-bottom order, trunk-first result (Thomas & Tsalimi 1988), teeth | Bonoti & Misailidi review, https://olympias.lib.uoi.gr/jspui/bitstream/123456789/6005/6/ | full text; the 1988 paper only through it |
| ch1 realistic by 10–12, tadpole at about 4; ch7 100 children, r .27 and .30, 20 flagged, 10 high, 5 both | Imuta et al. 2013, PMC3597590 | full text |
| ch1 cubes and cylinders | Toomela 1999, EJ597755 | abstract |
| ch1 meaning given to one's own angular lines | Adi-Japha et al. 1998, Cognitive Development 13:25–51 | abstract |
| ch1 17 children, common scribbles | Yang & Noel 2006, EJ739842 | abstract |
| ch1, ch6 Papua New Guinea, 287 children | Martlew & Connolly 1996, https://pubmed.ncbi.nlm.nih.gov/9071761/ | abstract |
| ch2 924 children, 183 tadpoles; ch6 group differences, 44% (Liebertz, cited there) | Gernhardt et al. 2015, PMC4469825 | full text |
| ch2 cut-paper pieces, naming the body | https://synopsis.mcmaster.ca/?p=97094 (Bassett 1977, summary) | secondary |
| ch2 belly button, 73 children | Cote & Golbeck 2007, EJ772736 | abstract |
| ch2 arms to the larger part | Freeman 1975, https://www.nature.com/articles/254416a0 | abstract and later quotations |
| ch2 160 children, front and back views | Willatts & Dougal 1990, ED323002 | abstract |
| ch3 hidden handle, ages, what 3–5s know about others' views | Freeman & Janikoun 1972 (EJ063772) as described in Pillow & Flavell 1985, https://bingschool.stanford.edu/sites/bingschool/files/1985_pillowflavell.pdf ; the age split at 8–9 from a second summary | secondary |
| ch3 second object | Davis 1983, EJ283054 | abstract |
| ch3 270 five-year-olds, mug or glass | Lewis et al. 1993, EJ474795 | abstract |
| ch3 looking at the model | Rose & Sutton 1998, EJ561644 | abstract |
| ch4 nine-month-olds; 77%, 15%, 76%; pictures easier | DeLoache, Uttal & Pierroutsakos 1998, https://groups.psych.northwestern.edu/uttal/documents/Deloacheetal1998_000.pdf | full text |
| ch4 naming by intention | Bloom & Markson 1998 (Yale lab PDF); Allen, Nurmsoo & Freeman 2016, https://kar.kent.ac.uk/id/document/48551 (4-year-olds accept two names, still mostly follow intention); the opposing result is Browne & Woolley 2001, only as that paper describes it | full text; full text; secondary (reviewer) |
| ch4 Chinese children's writing and drawing | Treiman & Yin 2011, EJ915642 | abstract |
| ch5 throughputs, formula, 60 people | Sánchez et al. 2025, PMC12085112 | full text |
| ch5 37,000 drawings, tracing, regression, misread drawings | Long et al. 2024, PMC10853520; figure data https://github.com/brialorelle/drawing_production_and_recognition (no licence file; numbers quoted, no file copied) | full text |
| ch5 inhibitory control, 50 children | Riggs et al. 2013, EJ1007151 | abstract |
| ch5 "house that does not exist"; later studies | Karmiloff-Smith 1990; Barlow et al. 2003, EJ679092; Picard & Vinter 2007, EJ756650 | abstracts |
| ch5 pencil grip, 120 children | Schwellnus et al. 2012, doi 10.5014/ajot.2012.004515 | abstract |
| ch6 1989 article on China | Winner 1989, EJ395915 | abstract |
| ch6 40 + 40 children | Huntsinger et al. 2011, EJ906826 | abstract |
| ch6 2002 curriculum | Jolley & Zhang 2012, EJ956677 | abstract |
| ch6, ch10 2012 guide, wording on model pictures and 像不像 | https://www.chinanews.com.cn/edu/2012/10-15/4248631_6.shtml (repost of the ministry text) | that page |
| ch6 U-curve | Davis 1993, ED358955; Pariser & van den Berg 1997, EJ571009; Haanstra et al. 2011 | abstracts |
| ch7 7,752 twin pairs, .33, .20, heritability .29 | Arden et al. 2014, PMC4232264 | full text; "needn't worry" from the university's press release |
| ch8 projective tests | Lilienfeld et al. 2000, doi 10.1111/1529-1006.002; Thomas & Jolley 1998, Br J Clin Psychol 37:127–139 | abstracts |
| ch8 253 children, nice and nasty | Burkitt, Barrett & Davis 2004 | full text |
| ch8 abuse, systematic review | Allen & Tussey 2012, doi 10.1177/1524838012440339 | abstract |
| ch8 ready-made parts, 64 children | Williams et al. 2005, doi 10.1016/j.chiabu.2004.10.013 | abstract |
| ch8 34 children at risk, no comparison group | Ballús et al. 2023, https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1002864/full | methods and limitations |
| ch8 what to do if a child tells you | NSPCC Learning, https://learning.nspcc.org.uk/child-abuse-and-neglect/recognising-and-responding-to-abuse (updated 17 Dec 2026); https://www.gov.uk/report-child-abuse | full pages (reviewer) |
| ch8 Law on the Protection of Minors, Articles 11 and 20 | https://www.cac.gov.cn/2020-10/22/c_1604928959588622.htm | those articles (reviewer) |
| ch9 over 178,000 drawings | Smith et al. 2023, https://arxiv.org/abs/2303.12741 | abstract |
| ch9 emotion software | https://arxiv.org/abs/2601.18414 | abstract |
| ch9 270 children draw less with age | Burkitt et al. 2010, EJ901853 | abstract |
| ch10 1973 rewards: 51 children, 8.59 / 18.09 / 16.73% of free-choice time, 7–14 days later | Lepper, Greene & Nisbett 1973, https://web.mit.edu/curhan/www/docs/Articles/15341_Readings/Motivation/Lepper_et_al_Undermining_Childrens_Intrinsic_Interest.pdf | full text (reviewer) |
| ch10 128 studies, d −0.40 / −0.36 / −0.28; praise for children d 0.11 (−0.11 to 0.34), 7 studies; dispute with Eisenberger & Cameron 1996 | Deci, Koestner & Ryan 1999, https://depts.washington.edu/techdocs/papers/deciExtrinsicRewardsAndIntrinsicMotivation99.pdf | results sections (reviewer); Eisenberger & Cameron only through it |
| ch10 2022 repeat of Deci 1971, 24 students | https://ifp.nyu.edu/2022/journal-article-abstracts/2022-53480-001/ | abstract |
| ch10 24 four-year-olds | Cimpian et al. 2007 via https://bps.org.uk/research-digest/how-praise-children and https://scienceblogs.com/cognitivedaily/2007/09/13/in-1999-melissa-kamins-and | secondary; the text says so |
| ch10 135 kindergartners | Zentall & Morris 2010, PMID 20570281 | abstract |
| ch10 76 preschoolers, puzzles; no difference at once, more play after a median of 10 days (48 children observed) | Corpus & Lepper 2007, https://www.reed.edu/psychology/motivation/assets/downloads/Corpus_Lepper_2007.pdf | full text (reviewer) |
| ch10 redrawing after being misunderstood | Callaghan 1999, EJ602151 | abstract |

Not found: any study of ordinary comments on drawings and later drawing or wellbeing (ch10 says so).

## Status 2026-12-23 (writer)

Both languages written; unregistered draft. Build `--check` clean apart from the three warnings about links to how-perspective-works. Models 296/296,
browser 287/287 (1280, 390 and 320 px, zh and en, reduced motion), canvas sweep 942 states with no collisions. Not yet independently reviewed.

## Status 2026-12-23 (reviewer)

Verdict: READY. Independent review by a session that did not write the essay; cold read in both languages before this file.

Corrected (old → new):
- ch10: the 76-child praise study "looked only at the moment" → no difference at once, more puzzle play about ten days later in all three praised groups.
- ch10: the 1973 reward experiment from a secondary account → sample, shares of time and delay from the paper; size of the 1999 pooled effect,
  who disputes it, the 2022 repeat, and the near-zero average effect of praise on children added. Cimpian 2007 marked second-hand in the text.
- ch8: general advice without a source → what a drawing cannot prove, what to do if a child tells you or there are other signs, from NSPCC, GOV.UK
  and Chinese law. Also says that some children use a drawing on purpose to tell (NSPCC lists this).
- ch8: invented numbers now called invented in the prose too; the false-alarm rate needed for an even chance added; the lab has a separate
  sentence for settings where most suspicions are right (it used to say "only").
- ch4: "a later study" that went by looks was sourced to a 2016 paper that found the opposite; now Browne & Woolley 2001 (second-hand), with the
  2016 result stated. "Named each" → "mostly named each" (76% at three, 87% at four).
- ch9: 178,166 → over 178,000 (the abstract gives the round figure).
- ch6: group differences "medium-sized" → mean figure heights of 14 and 8 cm (143.4 and 81.8 mm; the paper's partial eta squared is 0.18).
- Figure 2: the start at 8 "is my choice" → the same review gives 8; bar ends now fade.
- ch3 law, registry description: five-year-olds "can" → "some" / "more". "Quite often disagree" → one time in four to seven.
- ch7: why 0.30 and not 0.27 is used for the count; the low-range result (5 flagged, none confirmed) added.
- Sources: Cox & Parkin 1986 removed (not used); Davis 1997 → Davis 1993, the document actually read.

Still read only second-hand or as abstracts: Freeman & Janikoun 1972, Cimpian 2007 (both said in the text), Eisenberger & Cameron 1996, and the
abstract rows above. No direct repeat of the 1973 drawing experiment, and no controlled review of drawings and abuse after 2012, was found in a
limited search. The Chinese content file has about 11,450 Chinese characters: every point in the English is there and nothing a reader needs was found missing, so it
was not padded. The effect of colouring books is not covered: no evidence was looked up.

Checks on the final build: build `--check` OK (three warnings about how-perspective-works links); models 302/302; browser 295/295; canvas sweep
942 states, no collisions, exit 0.

For the registrar: new link to discipline-that-works#ch8; new dynamic key ch8.say.most; 24 bindings.

Verified-By: Claude Code (claude-opus-5-6); independent review of facts, sources, models, both languages, all labs at 320 px

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. The CDC milestone page is reported without our own advice. The child-protection passage in ch8 stays, as dated and linked statements: NSPCC (updated 17 December 2026) and GOV.UK (both opened on 25 December 2026), the Law on the Protection of Minors, articles 11 and 20 (text on cac.gov.cn, opened), and Xinhua on the youth line 12355 (19 February 2024, opened). Our own orders are gone; both paragraphs are in "urgent". No national child-protection number was found in an official source, so 12345 is not named.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
