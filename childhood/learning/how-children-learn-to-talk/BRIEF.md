# BRIEF — 孩子是怎么学会说话的 / How Children Learn to Talk

Path: `childhood/learning/how-children-learn-to-talk/` (new category `childhood`, subtopic `learning`). Stage: senior.
Plan: `specs/child-development-series.md` §3.3 (E3), §3.13, §4, §5.3. Writer rules: `.agent/econ-graph-r2/COMMON.md`
(scratch read as `.agent/childhood-r1/e3-writer/`). Template essay, built by `node scripts/build-pages.cjs <dir>`.
Nothing about any real family is in this page, this file or the scratch notes.

## The one question

没人教语法，也没人告诉他一串声音里哪里是词的边界，一个孩子怎么在三年里学会一门语言，有时候是两门？

## How the claims were checked

The writer (Claude Code, claude-opus-5-5) opened some sources directly and sent five Sonnet checker sessions
(claude-sonnet, 2026-12-10) to open the rest; each checker was told to report the source's own numbers, not to
confirm the series file. Column "Opened by": W = the writer opened it; S = a checker opened it and reported the
numbers with the location; S-sec = the checker saw only an abstract or a secondary source (stated). Rows marked
S-sec are written in the essay with the weaker wording given in the "Claim" column, or left out (list at the end).
Reviewer: re-open every row; the "Reviewer checked" column is blank for you.

## Claims table

| # | Claim as the essay states it | Grade | Study type | Source | Where | URL opened | Opened by (2026-12-10) | Reviewer checked |
|---|---|---|---|---|---|---|---|---|
| 1 | 8-month-olds heard 2 minutes of a synthetic stream of four three-syllable words and afterwards told words from other syllable strings; TP 1.0 inside words, about 0.33 across | 已演示 (original) | lab experiment | Saffran, Aslin & Newport 1996, Science 274:1926 | abstract; design from Graf Estes et al. 2007 methods and Bergmann's StatLearnDB coding | pubmed.ncbi.nlm.nih.gov/8943209; raw.githubusercontent.com/christinabergmann/StatLearnDB/master/data/StatLearnDB.csv | S (abstract) + S-sec (design) | |
| 2 | 24 infants per experiment; listening times differed by under a second (about 8.0 vs 8.9 s; 6.8 vs 7.6 s) | 已演示 | lab experiment | same, numbers as coded in the Black & Bergmann database | StatLearnDB.csv rows for Saffran 1996 | as above | S-sec (coded values, Science PDF not opened) | |
| 3 | Meta-analysis: 20 papers, 68 effect sizes, 1,454 infants; conceptual replications g = 0.21; whole literature g = 0.09 (not significant); synthetic speech 0.23, natural speech about 0; typical power about 16% | 缩小了或有条件 | meta-analysis | Black & Bergmann 2017, Proc. CogSci 39:124 | abstract, results | escholarship.org/uc/item/8nr3v125 | S (full PDF) | |
| 4 | 17-month-olds mapped segmented words to objects more easily than non-words (28 per experiment) | 已演示 | lab experiment | Graf Estes, Evans, Alibali & Saffran 2007, Psychol Sci 18:254 | exp. 1–2 | alibali.psych.wisc.edu (author PDF) | S (full) | |
| 5 | English-learning infants who discriminated Hindi retroflex/dental: 11/12 at 6–8 mo, 8/12 at 8–10, 2/10 at 10–12; Salish ejectives 8/10, 8/14, 1/10; 3/3 Hindi- or Salish-learning infants at 11–12 mo | 已确立 (pattern replicated widely) | lab experiment | Werker & Tees 1984, IBD 7:49 (2002 reprint, IBD 25:121) | Table 1, exp. 2 | sites.socsci.uci.edu/~lpearl/…/WerkerTees2002_FunctionalReorganization.pdf | S (reprint full text) | |
| 6 | /r/–/l/: American and Japanese infants alike at 6–8 mo (about 64%), at 10–12 mo Americans better (about 74%), Japanese worse (about 60%) | 已演示 | lab experiment | Kuhl et al. 2006, Dev Sci 9:F13; percentages from Kuhl's 1997 ASA abstract with the same design | ASA abstract 3aSCb13 | auditory.org/asamtgs/asa97snd/3aSCb/3aSCb13.html | S-sec (2006 PDF not opened) — essay gives the numbers as "roughly", citing both | |
| 7 | American 9-month-olds, 12 sessions of 25 min over 4 weeks with live Mandarin speakers: 65.7% vs 56.7% control on a Mandarin affricate–fricative contrast; no different from Taiwanese infants; the same sessions on video or audio: no learning | 已演示 | lab experiment | Kuhl, Tsao & Liu 2003, PNAS 100:9096 | methods, results | pmc.ncbi.nlm.nih.gov/articles/PMC166444 | S (full) | |
| 8 | English-learning infants' discrimination of lexical tones declines between 6 and 9 months; Chinese-learning infants' does not; with subtler tone pairs the picture is U-shaped | 已演示 | lab experiments | Mattock & Burnham 2006, Infancy 10:241; Mattock et al. 2008, Cognition 106:1367; Liu & Kager 2014 | abstracts / secondary | PubMed abstract (2008); Frontiers 2018 review PMC5897651 | S-sec — essay words it as "several studies report", no numbers | |
| 9 | ManyBabies 1: 67 labs; preference for infant-directed speech d = 0.35 against 0.67 in the earlier literature | 缩小了或有条件 (still there) | multi-lab preregistered replication | ManyBabies Consortium 2020, AMPPS 3:24 | abstract | Crossref abstract | S (abstract) — infant count unresolved, not stated | |
| 10 | Acceleration in word learning needs no special mechanism if many words are learned in parallel and most words are of middling difficulty | 已演示 (formal result) | mathematical model | McMurray 2007, Science 317:631 | abstract | PubMed 17673655 | S (abstract only) | |
| 11 | Only 5 of 38 children were better fitted by a curve with a spurt | 已演示 | longitudinal diary study | Ganger & Brent 2004, Dev Psychol 40:621 | abstract | PubMed 15238048 | S (abstract) | |
| 12 | In every language in Wordbank the median child produces 50 words between 16 and 20 months; comprehension runs far ahead of production | 已确立 | parent report, many samples | Frank, Braginsky, Yurovsky & Marchman 2021 (Wordbank book) ch. 5 | ch. 5 text | langcog.github.io/wordbank-book/vocabulary.html | S | |
| 13 | 6–9-month-olds look at the named picture for common nouns | 已演示 | lab experiment | Bergelson & Swingley 2012, PNAS 109:3253 | abstract | PubMed | S (abstract) | |
| 14 | Wordbank percentile curves, 10th–90th at 24 months 46–532 words (English), 244–764 (Beijing), 54–489 (Taiwan); share under 50 words at 24 months 11.8% of English forms | data, this page's calculation | parent report (CDI) | Wordbank data page slices, CC BY 4.0, downloaded 2026-12-10 | slices/admins/*_ws.csv | langcog.github.io/wordbank-datapage/slices/admins/english_american_ws.csv etc. | W (downloaded, computed; tools/wordbank-norms.cjs) | |
| 15 | Wordbank holds 120,878 administrations from 104,106 children in 50 languages (data page, 2026-12-10) | 已确立 | database | Wordbank data page | front page stats | langcog.github.io/wordbank-datapage/ | S | |
| 16 | CDI norming sample 1,803 children 8–30 months; sex differences favour girls, 1–2% of variance | 已确立 | parent report | Fenson et al. 1994, Monogr SRCD 59(5) | abstract | Europe PMC abstract | S (abstract) | |
| 17 | Girls slightly ahead in 10 languages, 13,783 children; gap grows with age; boys not more variable | 已确立 | parent report | Eriksson et al. 2012, BJDP 30:326 | abstract | Europe PMC abstract | S (abstract) | |
| 18 | Girls − boys about 0.26 sd on Wordbank English 16–30 months; sex explains about 1.5% of within-month variance | data, this page's calculation | parent report | Wordbank slice (row 14) | — | — | W | |
| 19 | ASHA: late language emergence = fewer than 50 words and no two-word combinations at 24 months; 10–20% of 2-year-olds; boys about 3×; 50–70% catch up by late preschool/school age; at 7, 1 in 5 has language impairment vs 11% of controls | 某方声称 (guideline summary of studies) | practice portal | ASHA Practice Portal, Late Language Emergence | definition, prevalence, outcomes | asha.org/practice-portal/clinical-topics/late-language-emergence/ | S (page) | |
| 20 | Most late talkers reach the average range by 5–7 but score lower than peers as groups into adolescence | 已确立 | longitudinal | Rescorla 2011, DDRR 17:141 | abstract, text | TalkBank PDF | S (full) | |
| 21 | 8,386 twins: of 2-year-olds below the 10th centile, 44% were still delayed at 3 and 40% at 4 (7% and 9% of the others); prediction from age 2 too inaccurate for clinical use | 已确立 | longitudinal twin cohort | Dale, Price, Bishop & Plomin 2003, JSLHR 46:544 | abstract | Europe PMC | S (abstract) | |
| 22 | Vocabulary at 2: heritability about 25%, shared environment about 69%; in the lowest 5% heritability about 73% | 已演示 | twin study | Dale et al. 1998, Nature Neuroscience 1:324 | abstract | doi 10.1038/1142 | S (abstract) | |
| 23 | Late-talker outcome is predicted by toddler expressive and receptive language and SES, not by sex or family history (20 samples, 2,134 children) | 已确立 | meta-analysis | Fisher 2017, JSLHR 60:2935 | abstract | Europe PMC | S (abstract) | |
| 24 | CDC/AAP 2022 milestones are what at least 75% of children do; 18 mo: tries to say 3+ words besides mama/dada; 24 mo: says two words together; 30 mo: says about 50 words; aim: discourage wait-and-see | 某方声称 (guidance) | expert guidance | Zubler et al. 2022, Pediatrics 149(3):e2021052138; CDC Act Early pages | abstract; checklists | cdc.gov/act-early/milestones/18-months.html etc. | S (pages) | |
| 25 | Hart & Risley: 42 families (13 professional, 23 working-class, 6 welfare), one hour a month from 7–9 months to 3 years; 2,153 / 1,251 / 616 words per hour; ×100 h/week ×52 → 11.2 / 6.5 / 3.2 million a year; four years → about 45 / 26 / 13 million; age-3 vocabulary growth predicted PPVT r = .58 and TOLD r = .74 at 9–10 (29 children) | 缩小了或有条件 | longitudinal observation (correlational) | Hart & Risley 2003, American Educator 27(1) (summary of the 1995 book) | full article | aft.org/ae/spring2003/hart_risley | W | |
| 26 | Sperry, Sperry & Miller: five US communities, 42 children 18–48 months; counting bystander speech, some low-income children heard as much as or more than the middle-class ones; large variation within each group | 已演示 (contested) | ethnographic longitudinal observation | Sperry, Sperry & Miller 2019, Child Dev 90:1303 | abstract | Europe PMC abstract | S (abstract); W (NAEd page) — community figures not opened, not stated | |
| 27 | Reply: Sperry's sample lacked a highly educated group, within-group spread does not deny between-group gaps, child-directed speech is what predicts | 某方声称 | commentary | Golinkoff, Hoff, Rowe, Tamis-LeMonda & Hirsh-Pasek 2019, Child Dev 90:985 | full text | PMC10370358 (eutils) | W (full text) | |
| 28 | 19 studies: an SES gap in child-directed speech, none in all speech; much smaller than Hart & Risley's | 已确立 (meta-analysis, small k) | meta-analysis | Dailey & Bergelson 2022, Dev Sci e13192 | abstract | Europe PMC | S (abstract) | |
| 29 | 29 Spanish-learning infants from low-income homes: 670 to over 12,000 child-directed words a day; directed speech at 19 mo correlated .57 with vocabulary at 24 mo, overheard .25 (n.s.), the two .17; infant vocalisations .41 with directed speech, partial r .51 | 已演示 | longitudinal correlation | Weisleder & Fernald 2013, Psychol Sci 24:2143 | results | PMC5510534 (eutils full text) | W (full text) | |
| 30 | LENA norms: 3,213 day-long recordings, 2–48 months; lower-SES children heard fewer adult words on average with large spread; child talk and turns explained 7–16% of language scores | 已演示 | normative recordings, correlational | Gilkerson et al. 2017, AJSLP 26:248 | abstract | Europe PMC | S (abstract) — the "4 million by age 4" figure not found, not used | |
| 31 | Turns at 18–24 mo explained 14–27% of variance in IQ, verbal comprehension and vocabulary at 9–14 years (146 children); adult words weakened after SES | 已演示 | longitudinal correlation | Gilkerson et al. 2018, Pediatrics 142:e20174276 | abstract | Europe PMC | S (abstract) | |
| 32 | 36 children aged 4–6: more conversational turns, more activation in Broca's area while listening to stories, over and above SES and adult words | 已演示 | correlational fMRI | Romeo et al. 2018, Psychol Sci 29:700 | abstract | Europe PMC | S (abstract) | |
| 33 | RCT, 71 families: coaching at 6, 10, 14 mo raised parentese and turns (1.45 vs 1.02 per 30 s at 18 mo); child words at 18 mo d = 0.78, CDI d = 0.53 (p = .046) | 已演示 | randomised trial | Ferjan Ramírez, Lytle & Kuhl 2020, PNAS 117:3484 | results | PMC7035517 | S (full) | |
| 34 | 1,001 children, 2–48 months, 12 countries on six continents, 2,500+ day-long recordings: children who heard more adult talk vocalised more; maternal education did not predict child speech | 已演示 (large) | observational recordings | Bergelson et al. 2023, PNAS 120:e2300671120 | abstract, results | PMC10756310 | S (full) | |
| 35 | Hoff (2003), Rowe (2008), Fernald et al. (2013): SES gaps in speech to children and in processing; about a 6-month processing gap by 24 months (48 children) | 已演示 | longitudinal | as named | abstracts | Europe PMC | S (abstracts) | |
| 36 | 25 Spanish–English bilinguals vs 35 monolinguals, 8–30 months: no basis to call bilinguals slower when both languages are counted | 已演示 | semi-longitudinal parent report | Pearson, Fernández & Oller 1993, Lang Learning 43:93 | abstract | Crossref | S (abstract) | |
| 37 | 47 bilinguals, 56 monolinguals, high-SES South Florida, 1;10–2;6: English-only vocabulary lower (d ≈ 0.90; 21 percentile points), total the same; lag in English under 3 months; correlation of English home share with English vocabulary .52/.71/.58 and Spanish −.50/−.69/−.67; mean English share 51%; groups ≤30%, 50–60%, ≥70% | 已演示 | longitudinal | Hoff et al. 2012, J Child Lang 39:1 | Tables 1–3, text | PMC4323282 (eutils full text) | W (tables) + S | |
| 38 | Means at 22/25/30 mo: monolingual 198/354/542; bilingual total 208/359/580; conceptual 178/299/463; English-only 121/231/381; conceptual below monolinguals at 30 months | 已演示 | longitudinal | Core, Hoff, Rumiche & Señor 2013, JSLHR 56:1637 | results | PMC4337205 | S (full) — W fetched the same full text | |
| 39 | Newborns of bilingual mothers prefer both languages and tell them apart | 已演示 | lab experiment | Byers-Heinlein, Burns & Werker 2010, Psychol Sci 21:343 | abstract | PubMed | S (abstract) | |
| 40 | Polish bilinguals abroad (302) vs matched monolinguals (302): no difference in age of babbling, first word, 10th word, 50th word, first word combinations (app diaries) | 已演示 | longitudinal parent report (app) | Muszyńska et al. 2025/2026, J Child Lang 53(2):365 | results | cambridge.org core-reader | W | |
| 41 | Five bilingual 2-year-olds mixed but clearly differentiated their languages by parent | 已演示 | observational | Genesee, Nicoladis & Paradis 1995, J Child Lang 22:611 | abstract | Crossref | S (abstract) | |
| 42 | Parental language mixing: 181 families, more mixing went with smaller comprehension vocabulary at 1.5 years (correlational); other samples found no link or a positive one for within-sentence switches | 已演示, mixed | correlational | Byers-Heinlein 2013, BLC 16:32; Bail, Morini & Newman 2015, J Child Lang 42:1073; Place & Hoff 2016, BLC 19:1023 | abstracts | Crossref; PubMed | S (abstracts) | |
| 43 | 1,899 families: children did not all speak the minority language; both parents speaking it at home was the pattern most likely to work; one-parent-one-language was neither necessary nor sufficient | 已演示 | survey | De Houwer 2007, Appl Psycholing 28:411 | abstract | Crossref | S (abstract) — success rates per pattern not stated | |
| 44 | Native-speaker input and number of speakers add to input share (29 children; 90 children) | 已演示 | correlational | Place & Hoff 2011, Child Dev 82:1834; 2016 | abstracts | PubMed | S | |
| 45 | Bilingual advantage: Paap & Greenberg 2013 (15 indicators, one significant, the wrong way); Lehtonen et al. 2018 (152 studies of adults, none after bias correction); Gunnerud et al. 2020 (children, g = 0.06, little support); Dick et al. 2019 (4,524 children 9–10, little evidence) | 没有重现 / shrunk to about zero | experiments, meta-analyses, cohort | as named | abstracts | PubMed | S (abstracts) | |
| 46 | Chinese–English school-age bilinguals in the US grew in English, not in Mandarin | 已演示 | longitudinal | BLC 14:579 (2011); BLC 17:556 (2014) | abstracts | Crossref | S (abstracts) — authors not recorded by the checker; essay cites by journal and year only | |
| 47 | ASHA: being multilingual is not a communication disorder; professionals encourage families to keep heritage languages | 某方声称 (guideline) | practice portal | ASHA, Bilingual Service Delivery | page | asha.org/practice-portal/professional-issues/bilingual-service-delivery/ | S | |
| 48 | Ten Mandarin 22-month-olds (Beijing): in natural speech 9 of 10 used more verbs than nouns by a strict noun count; no bias by a lenient count | 已演示 | naturalistic speech sample | Tardif 1996, Dev Psychol 32:492 | full text | TalkBank PDF | S (full) | |
| 49 | 265 English, 336 Putonghua, 369 Cantonese infants (8–16 mo), first ten words: mostly words for people in all three | 已演示 | parent report | Tardif et al. 2008, Dev Psychol 44:929 | abstract | PubMed 18605825 | S (abstract) — per-class percentages not used | |
| 50 | Beijing CDI: 884 families 12–30 months; norms "match well" with English | 已演示 | parent report | Hao, Shu, Xing & Li 2008, BRM 40:728 | abstract | PubMed 18697668 | S (abstract) | |
| 51 | Three-year-olds perceive Mandarin tones well but do not yet produce them like adults; tone 3 is hardest | 已演示 | lab | Wong, Schwartz & Jenkins 2005, JSLHR 48:1065 | abstract | search summary | S-sec — essay words it as one study's finding without numbers | |
| 52 | Chinese children use 个 for many nouns first; mastery of specific classifiers takes years | 已演示 (secondary) | observational | Erbaugh 1992; Hu 1993 | — | — | S-sec — essay says "studies of classifier learning report", no ages | |
| 53 | Second graders: morphological awareness matters more for reading Chinese than English | 已演示 | correlational | McBride-Chang et al. 2005, JECP 92:140 | abstract | PubMed 15904930 | S | |
| 54 | 669,498 people, online grammar quiz: learning ability stays high to about 17.4, then declines; to reach native level start by 10–12 | 某方声称 (one modelling study; disputed) | cross-sectional, modelled | Hartshorne, Tenenbaum & Pinker 2018, Cognition 177:263 | abstract, text | PMC6559801 | S (full) | |
| 55 | Reanalysis: steady decline fits better for most learner groups; breakpoints only for classroom learners (about 18.6–19) read as schooling effects | 某方声称 | reanalysis | van der Slik, Schepens, Bongaerts & van Hout 2022 (online 2021), Language Learning 72:87 | abstract | Crossref | S (abstract) | |
| 56 | 46 Korean and Chinese immigrants: grammar score falls linearly with arrival age up to puberty, low and variable after | 已演示 | cross-sectional | Johnson & Newport 1989, Cogn Psychol 21:60 | abstract | PubMed 2920538 | S (abstract) — r values not stated | |
| 57 | 240 Italian immigrants in Canada: age of learning explained 59% of accent ratings, accents appeared even for arrivals around 3–11 | 已演示 | cross-sectional | Flege, Munro & MacKay 1995, JASA 97:3125 | abstract | PubMed 7759652 | S (abstract) | |
| 58 | Korean adoptees in France: no behavioural or fMRI trace of Korean; Korean adoptees in the Netherlands (29) relearned Korean consonants faster than controls, even those adopted at 3–5 months | 已演示 | lab | Pallier et al. 2003, Cereb Cortex 13:155; Choi, Cutler & Broersma 2017, PNAS 114:7307 | abstracts | PubMed | S (abstracts) | |
| 59 | Baby DVD, 12–18 months, four weeks at home: no more words learned than controls; most learning with parents teaching without video; parents who liked the DVD overestimated learning | 已确立 (replicated pattern) | randomised experiment | DeLoache et al. 2010, Psychol Sci 21:1570 | abstract | PubMed 20855901 | S (abstract) | |
| 60 | 1,008 parents: each daily hour of baby DVDs associated with 17 fewer CDI points in 8–16-month-olds; not in 17–24-month-olds; correlational, later reanalysed | 已演示 (correlational) | telephone survey | Zimmerman, Christakis & Meltzoff 2007, J Pediatr 151:364 | abstract | PubMed 17889070 | S (abstract) | |
| 61 | 36 toddlers 24–30 months learned new verbs live and over video chat, not from non-contingent video | 已演示 | lab experiment | Roseberry, Hirsh-Pasek & Golinkoff 2014, Child Dev 85:956 | abstract | PubMed 24112079 | S (abstract) | |
| 62 | Dialogic reading: 16 studies, expressive vocabulary d ≈ 0.59 | 已演示 (older meta-analysis) | meta-analysis | Mol, Bus, de Jong & Smeets 2008, EED 19:7 | via review | Crossref + secondary | S-sec — age split not used | |
| 63 | Shared book reading: 54 studies, 5,569 children, g = 0.19 overall, 0.03 against active controls, bias-corrected 0.05–0.14 | 已确立 (meta-analysis) | meta-analysis | Noble et al. 2019, Educ Res Rev 28:100290 | results | hira.hope.ac.uk (author PDF) | S (full) | |
| 64 | Shared-reading training: 19 RCTs, 2,594 children ~1–6 years, expressive d = 0.41, receptive 0.26; low dosage little effect | 已确立 | meta-analysis of RCTs | Dowdall et al. 2020, Child Dev 91:e383 | abstract | PubMed 30737957 | S (abstract) | |
| 65 | One child's head-camera recordings 6–25 months (61 hours, about 1% of waking hours): a model learned word–object links, 61.6% correct on a 4-way test | 已演示 (2024-02-01) | modelling | Vong, Wang, Orhan & Lake 2024, Science 383:504 | full text | gwern.net PDF | S (full) | |
| 66 | Children hear at most about 10⁶ words a month (about 6 × 10⁷ by age 5); language models train on 10¹¹–10¹² tokens, 3–5 orders of magnitude more | 某方声称 (estimate) | commentary | Frank 2023, TiCS 27:990 | text, figure | PubMed 37659919 + PDF | S (full) | |
| 67 | BabyLM: models trained on under 100 million words; best 2023 entries used LTG-BERT; curriculum learning mostly failed | 已演示 | shared task | Warstadt et al. (findings of BabyLM 2023), arXiv 2504.08165 | abstract | arXiv | S | |
| 68 | BabyView: 868 hours of head-camera video, 6 months–3 years | 已演示 (2024-06) | dataset | Long et al. 2024, arXiv 2406.10447 | abstract | arXiv | S | |
| 69 | China, 3–6 guide (MOE, 2012-10): language domain = 倾听与表达, 阅读与书写准备; "用机械记忆和强化训练的方式让幼儿过早识字不符合其学习特点和接受能力" | 某方声称 (guidance) | official guidance | 教育部《3–6岁儿童学习与发展指南》 | full text | chinanews.com 2012-10-15 | S | |
| 70 | 《家庭教育促进法》 adopted 2021-10-23, in force 2022-01-01 | 已确立 | law | eol.cn text | header, art. 55 | eol.cn | S | |
| 71 | AAP 2016: avoid digital media other than video chat under 18 months; 2–5 years about 1 hour a day of high-quality programmes; WHO 2019: screen time not recommended under 2 (infants and 1-year-olds), at most 1 hour at 2–4 (reviewer corrected from "under 1", from knowledge) | 某方声称 (guidance) | guidance | AAP Pediatrics 138:e20162591 (via AAP release); WHO 2019 news release | release | eurekalert; who.int | S | |

## Left out because not opened or not confirmed

- The "4 million words by age 4" LENA figure (not found in any source read).
- Exact listening times beyond "under a second", and "each word 45 times" in Saffran 1996 (only the coded table and the
  abstract were read; the essay states 180 word tokens in 2 minutes only as arithmetic of the rate the coding
  table gives, see models.js SAFFRAN — the reviewer should check this against the Science PDF).
- Kuhl 2006's own percentages (only the 1997 conference abstract); Mattock & Burnham's sample sizes.
- The Johnson & Newport r values; Mol 2008's split by age; De Houwer's success rates per pattern; Tardif 2008's
  per-class percentages; Li & Thompson 1977; ages for classifier over-use.
- The mainland 预警征象 table items: only regional documents (Shanghai, Zhengzhou) were seen in search results,
  they disagree on months, and the national text was not opened. The essay mentions the screening at 18–36 months
  without quoting items.
- Providence Talks and LENA Start effect sizes (not opened).
- The 2025–2026 arXiv items in the checker's list (opened only as listings); the frontier chapter uses dated facts
  from rows 65–68 and 34 only.

## Where the sources contradicted the series file (§3.3)

- Bilingual **conceptual** vocabulary is not comparable to monolinguals: Core et al. 2013 find it lower by 30 months
  (total is the same).
- Hartshorne et al. say start by **10–12** for native-like attainment, not "by 10".
- CDC 2022 puts "about 50 words" at **30** months; the 50-words-and-no-combinations-at-24-months definition is ASHA's
  (and Rescorla's 2011 review defines late talkers by age range, not by that cut-off).
- The Choi, Cutler & Broersma 2017 citation in the series file (RSOS 4:161052) is wrong: the adoptee relearning
  study is PNAS 114:7307 (a companion paper is RSOS 4:160660).
- Saffran et al.'s "two minutes" holds; the series file's source list is otherwise consistent.
- Romeo et al. 2018 does not publish (in the abstract) the three pairwise correlations a words-versus-turns lab
  needs, so L5 is anchored on Weisleder & Fernald 2013 (directed vs overheard speech), which does; turns are told
  in prose and a to-scale diagram from the Ferjan Ramírez RCT.
- L4 could not be fitted as "input share → vocabulary" slopes: Hoff et al. 2012 give correlations and percentile
  scores, not raw group means. L4 became a counting lab (one language, total, conceptual) with Core et al.'s
  means as presets, placed on the ch4 chart.

## Chapters, models, diagrams

| Ch | Title (zh / en) | Lab (anchor; held?) | Diagrams |
|---|---|---|---|
| 1 | 一串没有空格的声音 / A Stream of Sound with No Spaces | ch1 transitional-probability segmenter (Saffran 1996 language; exact TPs 1 and 1/(n−1) by enumeration; held) | dg-stream (exact TPs) |
| 2 | 先收窄，再精通 / Narrowing First, Then Mastery | none (reuses ch1's TP idea in ch7 prose only) | dg-narrow (Werker & Tees counts, to scale), dg-live (Kuhl 2003, to scale) |
| 3 | 第一个词到词汇爆发 / From First Word to Word Spurt | ch3 McMurray parallel learning; σ, μ fitted to Wordbank median (held: rmse 3.8 words) | dg-parallel (schematic) |
| 4 | 差别有多大才算正常 / How Much Variation Is Normal? | ch4 Wordbank percentile curves en / Beijing / Taiwan (held; curves are quantile-regression fits) | dg-late (Dale 2003, to scale) |
| 5 | 听到多少话，重要吗 / Does the Amount of Talk Matter? | ch5 Weisleder & Fernald 2013 two-predictor regression + third factor (held; exact from r's) | dg-gap (Hart & Risley, to scale), dg-coach (Ferjan Ramírez 2020, to scale) |
| 6 | 两种语言一起学 / Learning Two Languages at Once | ch6 three ways to count, Core 2013 presets on the ch4 chart (held: preset totals equal published) | dg-count (Core 2013, to scale) |
| 7 | 学汉语的孩子 / Children Learning Chinese | none | dg-tones (schematic) |
| 8 | 窗口什么时候关 / When Does the Window Close? | none | dg-window (schematic) |
| 9 | 哪些说法站住了 / Which Claims Held Up | ch9 effect-size overlap (E2's function, this page's presets; closed forms) | dg-ledger |
| 10 | 前沿在哪 / Where Is the Frontier? | none | dg-scale (log scale, orders of magnitude) |
| 11 | 在家里这意味着什么 / What This Means at Home | none | none |

Earlier models reused by name: ch4's chart in ch6 (lab and prose); ch3's model in ch4 prose (bound numbers
ch4.mulo / ch4.muhi: the difficulty centre that puts a child at p90 / p10 at 24 months); ch1's counting learner in
ch7 prose (shared syllables lower within-word TPs in Chinese; stated as "may", not tested); ch9 draws ch4's sex
difference and ch5's RCT. Shared-reading aliases sit on the #ch5 concept; ch5 has one sentence pointing to ch9,
where the reading evidence is; the lead may prefer to move them.

## Concepts, aliases, edges

Concepts (REGISTRY.json): statistical-word-segmentation (#ch1), perceptual-narrowing-speech (#ch2),
vocabulary-explosion-model (#ch3), vocabulary-norms-variability (#ch4), language-input-quantity-quality (#ch5),
bilingual-first-language-acquisition (#ch6), frontier language-acquisition-frontier (#ch10). All owned aliases of
§3.3 are taken; 语言敏感期 / critical period for language sit on the frontier concept (#ch10, which links ch8)
because the six-concept cap left no ch8 concept; the lead may prefer to move them. 敏感期 / 关键期 bare, 音位, 元音,
齐普夫, 转移概率 not taken. Alias collisions checked against site-registry.json and the E1/E2 drafts (tests/models.cjs).

Proposed edges (from>to:type, chapter):
- statistical-word-segmentation>markov-chains:uses (ch1); statistical-word-segmentation>information-entropy:uses (ch1);
  statistical-word-segmentation>bayes:uses (ch1); statistical-word-segmentation>statistical-power-replication:uses (ch1)
- perceptual-narrowing-speech>phonemes:builds-on (ch2); perceptual-narrowing-speech>vowel-formants:related (ch2)
- vocabulary-explosion-model>binomial-normal:uses (ch3); vocabulary-explosion-model>zipf-law:related (ch3);
  vocabulary-explosion-model>heaps-law-vocabulary-growth:related (ch3); vocabulary-explosion-model>spacing-effect:related (ch3)
- vocabulary-norms-variability>vocabulary-explosion-model:builds-on (ch4); vocabulary-norms-variability>probability:uses (note)
- language-input-quantity-quality>confounding-causal-diagram:uses (ch5)
- bilingual-first-language-acquisition>vocabulary-norms-variability:uses (ch6)
- language-acquisition-frontier>statistical-word-segmentation:extends (ch10)
- (ch9) this page's ledger>replication ledger of why-we-choose-badly#ch7: related

## Convert at registration

- `effect-size-overlap` (E2, discipline-that-works) is named in ch9 in plain text ("同一系列讲管教的那一篇"); convert to
  a link once E2 is live. The ch9 overlap function is E2's, reused.
- E1 (tantrums) and E2 (discipline) are mentioned in the .note as plain text; link when live.
- "同一系列关于大脑发育的一篇" (E10, sensitive periods) in ch8: plain text until it exists.

## Status 2026-12-10 (writer)

- Written: content.zh.md (11 chapters, 35,260 characters including lab/diagram strings and the source footer,
  about 22.5k of running prose; over the 32k file target by ~10%), content.en.md (15,074 words, no CJK; over the
  14k target by ~8%), 6 labs, 12 diagrams (tools/diagrams.cjs generator; to-scale bars pinned by tests),
  page.json (no status), bindings.cjs (52 bound numbers), REGISTRY.json (6 + frontier). Duplicated recaps in ch5,
  ch9 and ch10 were cut; the rest of the overage is the ch5/ch6 evidence and the footer.
- Scratch .agent/childhood-r1/e3-writer/gen/en-stub.cjs is obsolete (now a no-op).
- Checks: build-pages --check OK; tests/models.cjs all pass; tests/browser.cjs zh@1280, zh@390, en@1280 pass;
  tests/google-analytics.cjs pass.
- Per the lead's 2026-12-10 instruction, research stopped at the 71-row claims table; numbers marked S-sec or
  "not checked" in the text (Kuhl 1997/2006 r/l figures, China screening table items, classifier research,
  "talk more" programme effects) are softened or left out.
- Reviewer column of the claims table is blank for the reviewer.

## Status 2026-12-10 (reviewer, Fable)

Scope, per the lead's rule of 2026-12-10: a cold read of both editions and a reasonableness check from the reviewer's
own knowledge. No source was re-opened, so the "Reviewer checked" column stays blank. Only content.zh.md,
content.en.md, page.json (provenanceNote) and this file were edited, then rebuilt; no number bound to a model
changed, no test was touched.

- Footer names: "E. Fisher" (Evelyn L. Fisher, JSLHR 60(10), 2017) and "F. van der Slik" (Frans van der Slik et al.,
  Language Learning 72(1), 2022) agree with the reviewer's recollection and are kept (not re-opened).
- ch1: the test was described with experiment 1's words and experiment 2's part-words as one experiment; now two
  experiments (non-words, then part-words; the design is from the reviewer's knowledge of the paper, not from a
  row) with both listening-time pairs of row 2. The writer's open question: "180 words in two minutes, each word 45
  times" agrees with the reviewer's recollection of the paper (270 syllables a minute); not re-opened. The unverified "original about
  0.4 / half" is gone and "close replications" is "conceptual replications" as in row 3. The invented pause example
  ("要不要" / "want some") is replaced by a general statement about stop closures.
- ch4: no diagnostic steer. The law no longer tells parents what to look at; the lab's "below the 10th percentile"
  sentence says it is a sample position and points to the guidance instead of calling it a see-a-doctor position;
  "talking a lot is good ... moderate correlation" (unsourced) removed; the comprehension-and-gesture sentence
  (gestures are not in row 23) replaced by "group patterns; one child is for a professional".
- ch5: causal wording removed from the lab text ("effect left" is "correlation left") and from "why turns matter".
- ch6: law says "on average" and "studies have not found" instead of "does not"; native-speaker input no longer
  "matters as much as" share (row 44 says it adds); "guidance requires both languages" is now ASHA's "not a
  disorder" (row 47) plus a generic "assessment normally looks at both languages" (from knowledge).
- ch7 characters and ch9 "held up": morpheme awareness "matters more" (causal verb on correlational row 53) is now
  "more closely related"; bilingual total vocabulary is no longer said to be replicated across samples.
- English: "the {v}th percentile" printed "62th", "31th"; now "percentile {v}" in the ch4 lab string and ch6 prose.
- page.json provenanceNote said a separate session "reviews every sourced claim independently"; now says what this
  review was.
- ch7: unsourced advice on correcting tones removed, tone production worded as one small study and measure-
  dependent; "every child learns to speak" is "the great majority"; "no reason to think it differs" for Chinese
  learners is "nothing shows a difference, few direct tests".
- ch8: law no longer claims grammar closes before vocabulary.
- ch11: WHO 2019 corrected (screen time not recommended under 2, not under 1; row 71 updated); the unsourced
  red-flag list and "hearing test" cut to the CDC items plus CDC's "losing skills", pointing to a professional;
  "不必担心的" renamed since one item said the opposite; summary no longer says "a brain that can count".
- Tightening: hero chapter list, ch3 implication paragraph, ch10 repeats of ch4 and ch8. Net 35,260 to 35,178
  characters and 15,074 to 15,036 words: still about 10% over. The rest of the overage is evidence, not
  repetition, and the softening above added words.
- English: hero sub ("three years, and sometimes two"), "just over the line" for p = 0.046, "first rounds" fixed;
  every Chinese change mirrored. Footer's last sentence now states what this review was.
- Left: BabyView "868 hours" against a "June 2024" preprint may mix versions (not checked); Kuhl 2006 r/l figures
  still from the 1997 abstract; the CDC "losing skills" wording is from the reviewer's memory of the Act Early pages.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. The CDC milestones are reported as signals; when to take a child to a doctor is no longer advised.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
