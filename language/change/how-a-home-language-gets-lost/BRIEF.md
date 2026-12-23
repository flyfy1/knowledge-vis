# BRIEF · how-a-home-language-gets-lost

Question: the family speaks the home language all the time. Why, a few years into school, does the child answer only in the outside language?

Reader: any adult. Research on groups, not counselling or assessment. No language is ranked and no family is blamed. Delay, mixing, one parent one language and the claimed cognitive advantage belong to how-children-learn-to-talk (ch6) and are only linked.

## Chapters

1. Complete forgetting: adoptees, relearning; the four Chinese terms (Figure 1)
2. Understands but will not speak (Figure 2)
3. School (lab 3)
4. Age at leaving; adults (Figure 3)
5. Exposure and "thresholds" (Figure 4, lab 5)
6. Siblings and friends (lab 6)
7. Three generations (Figures 5 and 6, lab 7)
8. Chinese dialects, Singapore, Taiwan, mainland China; Wales, Ireland, New Zealand (Figures 7 to 9)
9. Competition models (lab 9)
10. What has been shown to help; what is not known (Figure 10)
11. What a family can do

## Question wording, by source

- US census 2000: speaks a language other than English at home (yes or no). Children 6 to 15, mostly answered by parents. No question on how well the other language is spoken.
- Singapore 2020: language most often, and second most often, spoken at home; residents 5 and over; excludes one-person and unrelated households and those unable to speak.
- Wales: ability to speak Welsh, never use. Wording changed in 1981 and 2001.
- Ireland 2022: can speak Irish; then how often.
- New Zealand since 1996: languages in which one could have a conversation about a lot of everyday things. HMLS 2001 and Te Kupenga 2013: how well.
- China: the 1999-2000 survey asked about ability to communicate in Putonghua (53.06%) and about use at home. The wording of the 2020 sample survey (80.72%) was not found, and the page says so.
- Taiwan 2020: main and secondary language used, people aged 6 and over; not only at home.

## Models and their settings

- Lab 3, hours ledger. Ours: 13 waking hours, 190 school days, start at 3, 7 hours, 1 other hour, 100% at home. Checked by walking through a year in tenths of an hour. School alone takes 28%; 12% to 40% for 3 to 10 hours.
- Lab 5, cut-off search. Ours: logistic curve, middle 0.30 (will speak) or 0.60 (vocabulary), width 0.15, 25 children (the size of Pearson 1997, not its data). Checked by brute force with another generator; scatter stays above 20 points for widths 0.10 to 0.25; a real cliff is found repeatedly.
- Lab 6, p to the power n, plus a chance that a whole table is alike. Ours: 70%, 20%, four people. Checked by listing every table and by simulation.
- Lab 7, one line of descent with three transmission rates. Rates from Jones, table 8 (Wales 2001, age 3 and age 4; married and cohabiting pooled; group sizes recovered from number and rounded percentage). Pairing 0.47 is computed from the same table. "Partner from the same community" is ours. Checked: household types add up to the published 3,352, 770, 5,135 and 1,067 and to the published overall percentages; one step on the parents returns the children's share; people simulated one by one. The claim that unchanging rates keep the third generation above the cube of the second (41% for Chinese American children, against 9%) is our inference, checked by a grid search; it holds only if rates AND intermarriage stay the same. The page gives three explanations the census cannot separate (weaker transmission, more intermarriage, not one lineage); the tests include a counter-example for each of the last two.
- Lab 9, Abrams and Strogatz with a = 1.31 and s = 0.43 (theirs); pace 0.090 and the 1901 share 46.8% fitted by us to 1901-1971 only. Mean error 1.1 points; forecast for 2021 5.7% against 17.8%. Fitting to 1981 does not change this. a = 1.31 is the paper's mean over regions (1.31 with a spread of 0.25); its Welsh panel fitted its own a, which is not printed. Refits with a from 1.06 to 1.56, s from 0.40 to 0.46 and either 1911 share give 5 to 10% for 2021. Mira and Paredes: equations theirs; the start is the 1901 census (15.1% Welsh only, the other speakers both); the same pace and k = 0.6 are ours. Checked against the unstable balance point, the five published types of 2011, the resting point (0.6, 0.04), and the 0.84 / 0.83 tipping example. Galician settings (s = 0.26, k = 0.80, fitted with a = 1.50 in 2005) are placed on the 2011 map (a = 1.31), as the 2011 authors do.

"Same four adults" (ch7): 42 against 33% at age 3, 48 against 47% at age 4, so the page says it is not a rule.

## Proposed edges

- how-children-learn-to-talk/bilingual-first-language-acquisition > receptive-bilingualism : prerequisite (ch2)
- how-children-learn-to-talk/language-input-quantity-quality > heritage-language-school-age : applies (ch3, ch5)
- phonemes > first-language-attrition : related (ch1)
- receptive-bilingualism > heritage-language-school-age : related (ch3)
- markov-chains > intergenerational-language-shift : applies (ch7)
- logistic-growth > language-competition-model : related (ch9)
- how-languages-change > intergenerational-language-shift : related (ch8)
- intergenerational-language-shift > language-competition-model : related (ch9)
- how-we-know-what-causes-what > language-maintenance-frontier : applies (ch10)

## Pages that should link back

how-children-learn-to-talk (ch6 and ch8), how-languages-change (ch8), phonemes, markov-chains, logistic-growth, how-we-know-what-causes-what (ch2).

Raw relative link: how-languages-change (#ch8) is not in this clone's registry; the build warns "not a live page". The registrar should confirm it.

Correction due on the live page how-children-learn-to-talk, ch6 (its BRIEF, row 46, names both studies): Sheng, Lu and Kan 2011 compared two age groups; only Sheng 2014 (10.1017/S1366728913000746) followed children, 27 of them for 16 months. Exact wording is in the review report.

## Sources (retrieved 2026-12-23)

Read in full or in the relevant parts
- Alba 2004, https://ccis.ucsd.edu/_files/wp111.pdf : all tables. Third generation is "third or later"; mixed ancestry included; Chinese-only 18% and 84%. The 1990 article, Alba, Logan, Lutz and Stults 2002 (10.1353/dem.2002.0023), is behind a check on MUSE and was read only as an abstract; its tables were not opened. It names intermarriage and community context as the main influences. Its 1990 figures, as repeated in the 2004 paper, are not used on the page.
- Pallier et al. 2003, 10.1093/cercor/13.2.155, authors' version on HAL: 8 adoptees, 8 controls.
- Pearson 2007, Applied Psycholinguistics, https://www.cambridge.org/core/product/CFC8ACE008981588CB28DF1FBF13EA5D : 6 of 25; Miami schools; student survey.
- Carroll 2017 (online 2015), 10.1017/S1366728915000863.
- Abrams and Strogatz 2003, Nature 424:900. Mira and Paredes 2005, arXiv physics/0501097. Mira, Seoane and Nieto 2011, arXiv 1006.2737. Review, arXiv 1703.10706.
- H. Jones 2012, https://www.welshlanguagecommissioner.wales/media/witfawoe/a-statistical-overview-of-the-welsh-language.pdf : tables 8 and 9; attrition 1991-2001; 1992 survey; 11.3% to 18.8%.
- CSO Ireland, https://www.cso.ie/en/releasesandpublications/ep/p-cpp8/
- Statistics NZ, Measuring te reo Maori speakers: A guide to different data sources.
- Singapore Census 2020, https://data.gov.sg/datasets/d_ad4a8ccbdab03d16c486a9ee6988289d/view ; Census 2010, https://data.gov.sg/datasets/d_2f417f4c736ebaa69d8b8aed973915c5/view (counts read by the reviewer; same footnote on who is excluded)
- Census of England and Wales 1901, General Report: 49.9% spoke Welsh, 15.1% Welsh only, 34.8% both, aged 3 and over: https://www.visionofbritain.org.uk/census/EW1901GEN/13
- ONS, Welsh language, Wales: Census 2021 (17.8%, 19.0% in 2011)
- Pierce et al. 2014, full text, PMC4260567: 23 recruited, 21 analysed, 10 per group in the group comparison; later adoption, stronger response; also the source for the re-exposed adoptees in Ventureyra 2004
- Rocha-Hidalgo and Barr, accepted manuscript, https://par.nsf.gov/servlets/purl/10343121 : 127 papers, 167 studies; 26 studies used 25% and 25 used 20%
- Pew Research Center, 20 September 2023 (survey August 2022, 3,029 Latino adults).
- Guangzhou and Zhaoqing survey 2020, https://zenodo.org/records/4219999 : 195 and 95 families, student interviewers; the paper prints 54.38% for 106 of 195, which is 54.36%.
- 2004 announcement of the language survey, reprinted at https://pinyin.info/news/?p=48

Through page summaries or search extracts (weaker; a reviewer may want to reopen them)
- Chen, Zhou and Uchikoshi 2018, PMC7597852 (most of the text): media exposure positive but only marginally significant.
- Welsh Government, Welsh language composition of households, Census 2021: 80.7% and 40.4%, couple households by number of adults who can speak Welsh; 45.4% in 2011; ages 3 to 4 overall 18.2% (site refused direct fetching; read as search extracts). The matching 2001 figures, 82% and 40%, are in Jones.
- Thordardottir 2011: 40 to 60% exposure and receptive vocabulary, as later papers report it; one gives 35%. Paper itself not opened.
- Taiwan 2020: https://www.thenewslens.com/article/157030 . Putonghua 80.72% and 53.06%: https://www.bjnews.com.cn/detail/162261389714172.html
- Singapore policy: https://culturepaedia.singaporeccc.org.sg/language-education/the-speak-mandarin-campaign/ (page read: dialect television ended 1981, radio 1 January 1983)
- Wikipedia, citing the censuses: Wales 1911 to 1971. Search extracts of the census reports agree for 1911 (43.5%), 1921 (37%) and 1931 (36.8%); a Commons answer of 26 March 1980 gives 20.9% for 1971, not 20.8%. The tests refit with both. The 1911 share is given as 43.5% in one place and 42.4% in another; the count 977,366 agrees with Jones. Lab 9 uses 43.5.

Abstract only
- Choi, Broersma and Cutler 2017 (10.1073/pnas.1706405114); Ventureyra et al. 2004 (10.1016/s0911-6044(03)00053-8)
- De Houwer 2007 (10.1017/s0142716407070221); Ribot, Hoff and Burridge 2018 (10.1111/cdev.12770); Sheng, Lu and Kan 2011 (10.1017/s1366728910000647); Bridges and Hoff 2014 (10.1017/s0142716412000379); Tseng and Fuligni 2000 (10.1111/j.1741-3737.2000.00465.x)
- Jia and Aaronson 2003 (10.1017/s0142716403000079); Bylund 2009 (10.1111/j.1467-9922.2009.00521.x and 10.1017/s1366728909990137); Schmid and Dusseldorp 2010 (10.1177/0267658309337641); de Bot and Clyne 1994
- Pearson et al. 1997 (10.1017/s0142716400009863); Cattani et al. 2014 (10.1111/1460-6984.12082); Hurtado and Vega 2004 (10.1111/j.0022-4537.2004.00103.x)
- Kandler, Unger and Steele 2010 (10.1098/rstb.2010.0051); Prochazka and Vogl 2017 (10.1073/pnas.1617252114)
- Barnett et al. 2007 (10.1016/j.ecresq.2007.03.003); Durán, Roseth and Hoffman 2014 (10.1017/s0142716413000568); Winsler et al. 1999 (10.1111/1467-8624.t01-1-00026); Duursma et al. 2007 (10.1017/s0142716407070099); Daskalaki et al. 2024 (10.3389/flang.2024.1435200)
- Parent-coaching trials: search extracts only (21, 37 and 22 participants); not named on the page.

Left out: a circulating chart of dialect ability at ages 6 to 20 (no source or method found); Rumbaut's 17% and 5% (extracts only); Canadian transmission figures (site refused; extracts only); iwi-based Maori shares (different base); Steele et al. 2017 (measures English reading, not the home language). Not found: a trial of siblings' language, of correcting children, of reading as protection for speech, or any trial with a Chinese dialect.

## Status 2026-12-23 (writer)

Draft complete in both languages; not registered. Independent review pending.

## Status 2026-12-23 (reviewer)

READY. Corrected: the US third-generation inference, the mixed age groups in Welsh transmission, the fairness of the Abrams-Strogatz test, the 1901 start of the two-language model, Singapore 2010 and policy, the wording of the Chinese, Taiwanese and New Zealand figures, Pierce's group sizes, Ventureyra's result, and the note on the middle of the curve in lab 5.

Not verified from an original: Taiwan 2020 by age, the 2020 Putonghua survey, Thordardottir 2011, Welsh Government transmission rates (extracts), Welsh shares for 1951 and 1961.

Verified-By: Claude Code (claude-opus-5-6), separate session from the writer: census figures and main claims against the sources above, models, zh and en text, browser at 1280, 390 and 320, all labs at 320 px
