# BRIEF — 孩子为什么会崩溃大哭，大人能做什么 / Why Small Children Melt Down, and What an Adult Can Do

Path: `childhood/mind/why-children-melt-down/` (new category `childhood`, subtopic `mind`). Stage: senior.
Plan: `specs/child-development-series.md` §3.1 (E1), §3.13 (ownership), §4 (quality bar), §5.3 (writer brief).
Template essay (content.zh.md + content.en.md + figures + page.json "layout"), built by `node scripts/build-pages.cjs <dir>`.
Writer: Claude Code (claude-opus-5-5), 2026-12-10. Both editions written by the writer (no Haiku translation).

## The one question

一个两三岁的孩子为了一块切错了的面包哭二十分钟，这是脾气坏，还是这个年纪的脑子本来就这样运转？

## Claims table

Legend for "Writer checked": **W** = I (the writer) opened the source myself on 2026-12-10 and read the passage;
**W-abs** = I read the abstract (Europe PMC / PubMed record) myself; **A** = a research sub-agent (Sonnet) opened
the source and quoted it to me, I did not re-open it; **A-abs** = sub-agent, abstract only. Every A / A-abs row is
a row the reviewer should open first. Grades: 已确立 / 已演示 / 某方声称 as in §4.1.

| # | Claim as the essay states it | Grade | Study type | Source | Where in source | URL opened | Writer checked | Reviewer checked |
|---|---|---|---|---|---|---|---|---|
| 1 | 335 children 18–60 months; parental narratives coded present/absent in consecutive 30-s periods | 已演示 | parent narrative, observational | Potegal & Davidson 2003, J Dev Behav Pediatr 24(3):140–147 | abstract | https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:12806225%20AND%20SRC:MED&resultType=core&format=json | W-abs | |
| 2 | Anger and Distress are independent components; anger at three intensity levels; high-intensity anger falls with age, low rises; distress = whining, crying, comfort-seeking; a "coping style" component with opposite loadings on dropping down and running away ("submit"/"escape") | 已演示 | principal-component analysis of narratives | same | abstract | same | W-abs | |
| 3 | Behaviour list in ch1 (screaming, kicking, hitting, pushing, throwing, stamping…) as examples of anger behaviours | 已演示 | — | same; Green et al. 2011 intro; Qiu et al. 2009 | abstracts / Green full text | see rows 1, 6, 8 | A (exact per-behaviour loadings not seen) | |
| 4 | Anger rises quickly, peaks at or near the beginning and declines; crying and comfort-seeking slowly increase across the tantrum; two independent but partially overlapping processes | 已演示 | narratives, normalised time | Potegal, Kosorok & Davidson 2003, J Dev Behav Pediatr 24(3):148–154 | abstract | https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=EXT_ID:12806226%20AND%20SRC:MED&resultType=core&format=json | W-abs | |
| 5 | Stamping or dropping to the floor in the first 30 s → shorter tantrum, less parental intervention | 已演示 | same | same | abstract | same | W-abs | |
| 6 | 13 children aged 2–3, microphone sewn into a onesie, home recording for hours, 24 tantrums, >2,000 sounds; scream/yell vs cry/whine/fuss separate acoustically, >90% classification; scream = stronger anger | 已演示 | home audio recording | Green, Whitney & Potegal 2011, Emotion 11(5):1124–1133 | Method, Results | https://pmc.ncbi.nlm.nih.gov/articles/PMC3192404 | A (full text) | |
| 7 | Modal duration 0.5–1 min; 75% ≤ 5 min (the two fit inputs of the ch2 model) | 已演示 | narratives | Potegal, Kosorok & Davidson 2003 | abstract | row 4 URL | W-abs | |
| 8 | 2009 modelling study: 296 tantrums, 18–60 months, written parental narratives collected around Madison WI 1994–96; shortest 0.5 min, longest 39.5 min (the out-of-sample check) | 已演示 | narratives | Qiu, Yang & Potegal 2009, Annals of Applied Statistics 3(3):1013–1034 (arXiv 0910.1455) | Section 2 | https://arxiv.org/pdf/0910.1455 | A (PDF text; my own extraction failed on fonts) | |
| 9 | Belden et al. 2008: 279 children 3–5; PAPA interview; healthy n = 150 mean duration 11:48 (SD 12:16); comorbid 20:30 | 已演示 | structured parent interview | Belden, Thomson & Luby 2008, J Pediatr 152(1):117–122 | abstract; Table III | https://eedp.wustl.edu/app/uploads/2016/07/Belden-Thomson-Luby-Temper-tantrums-in-healthy-vs-depressed-2008.pdf | W (PDF text extracted myself) | |
| 10 | Belden's five "high-risk tantrum styles" (≥50% of last 10–20 aggression to caregiver/destruction; self-injury; 10–20 tantrum days in 30 at home or >5/day elsewhere; ~25 min on average; unable to self-calm) and "clinical application… has not been empirically established"; sudden onset from hunger, sleep problems or illness "should not be considered alarming" | 某方声称 | authors' proposal | same | Discussion | same | W (inequality signs dropped in extraction; wording "about 25 min" used) | |
| 11 | Wakschlag 2012: n = 1,490, 3–5 yrs, MAP-DB parent report; 83.7% tantrums sometimes, 8.6% daily | 已演示 | parent questionnaire | Wakschlag et al. 2012, JCPP 53(11):1099–1108 | abstract | Europe PMC record PMID 22928674 | W-abs | |
| 12 | Wakschlag: past month 41.2% a tantrum > 5 min, 23.5% hit/bit/kicked; five Chicago clinics; ~1/3 each African American, Hispanic, white; 42% poor; normative = frustration, tiredness, wanting something; concerning = out of the blue, prolonged, destructive, with non-parental adults; "daily temper loss is not normative at any age"; only about a third of behaviours showed age trends (highest at 3) | 已演示 | same | same | Table 1, Results, Discussion | https://today.uchc.edu/pdfs/jcpp_2595.pdf | A (full text) | |
| 13 | AAP HealthyChildren "Top Tips for Surviving Tantrums", updated 4/21/2021: most between 1 and 3, better after 3; talk with your pediatrician if concerned; snack tip | 某方声称 (guidance) | guidance | AAP HealthyChildren.org | page text | https://www.healthychildren.org/English/family-life/family-dynamics/communication-discipline/Pages/Temper-Tantrums.aspx | W | |
| 14 | 《3-6岁儿童学习与发展指南》(2012) 健康·目标2 情绪安定愉快, items for 3–4 / 4–5 / 5–6 as quoted in ch2 and ch3 | — (policy) | guidance | Ministry of Education 2012 | 健康领域 目标 2 | https://www.unicef.cn/sites/unicef.org.china/files/2019-05/%E3%80%8A3%E2%80%946%E5%B2%81%E5%84%BF%E7%AB%A5%E5%AD%A6%E4%B9%A0%E4%B8%8E%E5%8F%91%E5%B1%95%E6%8C%87%E5%8D%97%E3%80%8B_0.pdf | A (age-column assignment is the agent's reading of the PDF layout) | |
| 15 | 指南 教育建议: "幼儿发脾气时不硬性压制，等其平静后告诉他什么行为是可以接受的" (ch11) | — (policy) | guidance | same | 教育建议 2 | https://www.chinanews.com.cn/edu/2012/10-15/4248631_2.shtml | W | |
| 16 | Cole, Martin & Dennis 2004: regulation must be measured separately from emotion activation, with timing | — (method) | conceptual | Child Dev 75(2):317–333 | abstract | Europe PMC PMID 15056186 | A-abs | |
| 17 | Cole et al. 2011: 65 boys + 55 girls, rural/semi-rural economically strained homes, 18→48 months, 8-min wait for a gift; anger fast and attention stuck at 18–24 mo; by 36 mo distraction before anger, briefer anger; at 48 mo quick bid to mother then distraction, anger in latter half; bids as frequent at 48 as at 18 but less angry; attention control around 30 months | 已演示 | longitudinal observation | Cole et al. 2011, Dev Psychol 47(4):1078–1089 | abstract | Europe PMC PMID 21639619 | W-abs | |
| 18 | Grolnick et al. 1996: 37 two-year-olds; six strategies; active engagement with substitutes most common and most negatively associated with distress | 已演示 | lab observation, correlational | Child Dev 67(3):928–941 | abstract | Clark University repository page | A-abs | |
| 19 | Tronick et al. 1978: still face; infants 1–4 months; original had normal play and still face (reunion added later); "hello and goodbye simultaneously" | 已演示 | experiment | J Am Acad Child Psychiatry 17:1–13 | via Mesman 2009 intro (p. 4, p. 11 quote) | Mesman PDF (row 20) | W (secondary, through Mesman) | |
| 20 | Mesman 2009: >80 studies reviewed (85 per agent); Table 3 still face: positive affect d = 0.93 (k 35, n 1,259), gaze 0.72, negative 0.52; Table 4 reunion: positive 0.75, gaze 0.71, negative 0.04 (CI −0.07 to 0.16); Table 5 carry-over: positive 0.20, negative 0.49, gaze 0.02; effect size = standard difference in means for paired data, needing the between-episode correlation, which most studies did not report and was imputed from 5 papers; significant heterogeneity; mostly white samples, only two others (Chinese: Kisilevsky 1998; African American: Segal 1995), both showed the effect | 已确立 | meta-analysis | Mesman, van IJzendoorn & Bakermans-Kranenburg 2009, Dev Rev 29(2):120–162 | Tables 3–5, Method, review text | https://local.psy.miami.edu/faculty/dmessinger/c_c/rsrcs/rdgs/emot/Mesman_vanIJzendoornetalSFMeta2009.pdf | W (PDF text extracted myself; "85" from agent) | |
| 21 | Li et al. 2019 (Infancy 24(6)): Dutch vs Chinese infants, positive affect and gaze effect same, negative affect pattern differs — stated in the essay as read second-hand only | 已演示 (unverified) | cross-cultural lab | Li et al. 2019 | thesis abstract page | https://scholarlypublications.universiteitleiden.nl/access/item%3A2983565/view | A (secondary) | |
| 22 | Tronick & Cohn 1989: 54 pairs (18 each at 3, 6, 9 months), full-term, intact homes; coded to 0.25 s; >70% of time mismatched; adjusted social match 14–36% (Table 2); repairs about once every 3 to 5 s; mother–son more matched than mother–daughter; Tronick & Gianino 1986 cited: about one-third of errors repaired in the next step at 6 months | 已演示 | observational coding | Child Dev 60(1):85–92 | Discussion p. 90; Tables 2, 4 | https://www.jeffcohn.net/wp-content/uploads/2023/09/Tronick-InfantMotherFacetoFaceInteraction-1989.pdf | A (digits); W confirmed the sentences in my own extraction ("More than [n]% of the time … mismatched", "repair rate … once every [n] sec to once every [n] sec", "about one-third … repaired in the next step"); digits not machine-readable in my copy | |
| 23 | "Repair practice teaches the child that distress passes and others are reliable" (Tronick & Gianino) — essay labels it 某方声称, no outcome evidence checked | 某方声称 | theory | Tronick & Gianino 1986, Zero to Three 6(3) | — | not opened | not opened (stated as theory only) | |
| 24 | Rothbart et al. 2001 CBQ: ages 3–7, 15 scales (named), three factors Extraversion/Surgency, Negative Affectivity, Effortful Control; recovered in China and Japan | 已确立 | questionnaire factor analysis | Child Dev 72(5):1394–1408 | abstract | Europe PMC PMID 11699677 | W-abs | |
| 25 | Thomas & Chess (NYLS, 1977 book): easy / difficult / slow-to-warm-up; goodness of fit (no percentages or sample size used) | 某方声称 (framework) | longitudinal; theory | Thomas & Chess 1977 | — | secondary course texts only | A (secondary); I left out the often-quoted 40/10/15% because no primary source was opened | |
| 26 | "高需求宝宝" is a popular-book term, not a category in research temperament questionnaires | — | — | CBQ scale list (row 24) | abstract | row 24 | W (by absence in CBQ scale list) | |
| 27 | Chen et al. 1998: Chinese vs Canadian 2-year-olds; Chinese more inhibited; inhibition + punishment orientation in Canada, + warmth/acceptance in China; "different adaptational meanings" | 已演示 | cross-cultural, correlational | Dev Psychol 34(4):677–686 | abstract | Europe PMC PMID 9681259 | W-abs | |
| 28 | Gagne & Goldsmith 2011: Madison WI twins; ICCs lab anger 36 mo MZ .56 DZ .41; parent anger 36 mo .35/.28; parent anger 12 mo .62/.43; lab anger 12 mo .38/.17; parent inhibitory control 36 mo .67/.21; model estimates lab anger 36 mo a² .32 c² .23 e² .45 (Table 5); parent-rated DZ correlations "too low" (contrast effects) inflate heritability | 已确立 (genetic influence) / 已演示 (numbers) | twin study | Dev Sci 14(1):112–124 | Tables 3, 5, 7; Introduction | https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pmc&id=3049157&rettype=xml (PMC3049157) | W (full text XML) | |
| 29 | Eisenberg, Cumberland & Spinrad 1998: heuristic model; literature not conclusive, mostly correlational; initial support; socialisation bidirectional | 已演示 | review | Psychol Inq 9(4):241–273 | abstract | Europe PMC PMID 16865170 | W-abs | |
| 30 | Eisenberg et al. 1999: ages 6–12; relations between externalising emotion and punitive reactions bidirectional | 已演示 | longitudinal | Child Dev 70(2):513–534 | abstract | Europe PMC PMID 10218267 | A-abs | |
| 31 | Johnson et al. 2017: 49 studies, n 6,270, concurrent r = −0.08; 14 studies n 1,899 prospective r = −0.11; "small"; stronger at younger ages and for negative emotions | 已确立 | meta-analysis | Clin Psychol Rev 54:65–80 | abstract | Europe PMC PMID 28414957 | W-abs | |
| 32 | Brumariu et al. 2025: supportive ES r = −.06 (k 50, N 10,698), nonsupportive r = .18 (k 47, N 10,970) with internalising problems | 已确立 | meta-analysis | Dev Psychopathol 2025:1–21 | abstract | Europe PMC PMID 40931681 | W-abs | |
| 33 | Havighurst et al. 2010: 216 parents of 4.0–5.11-year-olds randomised; 6 sessions + 2 boosters; 6-month follow-up; parent emotion awareness/regulation, more coaching, less dismissing; observed labelling and discussion of causes/consequences (161 dyads); child emotion knowledge up; parent- and teacher-reported behaviour problems down | 已演示 | RCT | JCPP 51(12):1342–1350 | abstract | Europe PMC PMID 20735794 | W-abs | |
| 34 | Havighurst et al. 2013: 54 parents from a behaviour clinic; teacher-reported problems down in TIK group only | 已演示 | RCT | Child Psychiatry Hum Dev 44(2):247–264 | abstract | Europe PMC PMID 22820873 | W-abs | |
| 35 | Chan, Qiu & Shum 2021: Hong Kong, 104 parents (99 mothers), low–middle SES, 3–6 yrs, 54 vs 50; punitive parenting and stress down at T2, held at T3 (6 weeks); child lability/negativity improved at T3; parent-report measures | 已演示 | RCT | Dev Psychol 57(11):1796–1809 | abstract | Europe PMC PMID 34914446 | W-abs | |
| 36 | Qiu & Shum 2022: 89 Chinese mothers, adapted TIK, similar results | 已演示 | RCT | Child Psychiatry Hum Dev 53(1):61–75 | abstract | Europe PMC PMID 33389390 | W-abs | |
| 37 | England-Mason & Gonzalez 2020: programmes change parenting; limited examination of child emotion regulation | 已演示 | systematic review | Emotion 20(1):98–104 | abstract | Europe PMC record | A-abs | |
| 38 | Berger et al. 2012: 10 children 30–36 mo (7 girls), 5-day schedule, nap vs no-nap random order; −34% positive (solvable), +31% negative (unsolvable) | 已演示 | within-child experiment | J Sleep Res 21(3):235–246 | abstract | Europe PMC PMID 21988087 | W-abs | |
| 39 | Miller et al. 2015: 12 toddlers, ~90 min sleep lost; more self-soothing, perseveration, insistence; "less mature" strategies | 已演示 | within-child experiment | J Sleep Res 24(3):279–287 | abstract | Europe PMC PMID 25394169 | W-abs | |
| 40 | No direct study of hunger and toddler tantrums found (essay says "I did not find") | — | — | searches by sub-agent | — | — | A (absence of evidence, not proof) | |
| 41 | Bushman 2002: 600 undergraduates; insulting feedback; rumination-while-hitting vs distraction-while-hitting vs control; rumination most aggressive (d = 0.30 vs control); distraction not less aggressive than control | 已确立 (adults, with row 42) | experiment | PSPB 28(6):724–731 | Method, Results | umich PDF (sub-agent) | A (full text) | |
| 42 | Kjærvik & Bushman 2024: 154 studies, 184 samples, 10,189 people; arousal-increasing g = −0.02, arousal-decreasing g = −0.63 | 已确立 | meta-analysis | Clin Psychol Rev 109:102414 | abstract | Europe PMC PMID 38518585 | W-abs | |
| 43 | Lieberman et al. 2007: affect labelling reduced amygdala response to negative images (adults, fMRI) | 已演示 | experiment (adults) | Psychol Sci 18(5):421–428 | abstract | Europe PMC PMID 17576282 | W-abs | |
| 44 | "Name it to tame it" and "upstairs brain" come from Siegel & Bryson, The Whole-Brain Child (2011); no direct toddler experiment found | 某方声称 | popular book | publisher site | page text | drdansiegel.com (sub-agent) | A | |
| 45 | Finlay-Jones et al. 2024: 98 studies; meta on 70 (n 831,913); irritability 13–60 months r = 0.21 internalising, 0.24 externalising; infant r = 0.14 / 0.16 | 已确立 | meta-analysis | JAACAP 63(2):184–215 | abstract | Europe PMC PMID 36863413 | W-abs | |
| 46 | Wiggins et al. 2023: samples N 1,857 and 1,490; one in five clinically significant irritability on a 2-item scale; highly stable to ~9 in N 425 risk-enriched subsample; identified 2/3 of early-onset persistent psychopathology | 已演示 | longitudinal cohorts | Int J Methods Psychiatr Res 32(S1):e1991 | abstract | Europe PMC PMID 37728118 | W-abs | |
| 47 | Havighurst et al. 2022 Tuning in to Toddlers: 300 parents of 18–36-month-olds, cluster-randomised, 6 × 2 h; 12 months; reduced emotion-regulation difficulties, less dismissing, more coaching and empathy; child behaviour and competence (parent report); greater cortisol reductions (hair) in intervention group | 已演示 | cluster RCT | Behav Res Ther 149:104016 | abstract | Europe PMC PMID 35007962 | W-abs (abstract truncated at the cortisol sentence; whose cortisol not confirmed, essay does not say) | |
| 48 | Davis et al. 2018: all eligible studies found some physiological synchrony; magnitude and direction vary by system (parasympathetic, sympathetic, adrenocortical) and method; context such as family risk matters | 已演示 | systematic review | Dev Psychobiol 60(6):674–691 | abstract | https://dc.etsu.edu/etsu-works/7701 | A-abs | |
| 49 | "Regression to the mean makes a new method look effective after the worst week" | — (statistics) | — | `numbers-lie#c1` (live page) | — | — | linked, not re-taught | |
| 50 | Wiggins authors' "they'll grow out of it" claim — reported as the authors' interpretation | 某方声称 | — | row 46 | abstract conclusion (via sub-agent) | row 46 | A | |

Claims left out because I could not open the source or it did not say what the series file assumed:
- Potegal & Davidson prevalence by age (87% / 91% / 59%): not found in any source opened. Left out.
- "In sync about 30% of the time": the paper says ">70% mismatched"; used that wording, not "30% in sync".
- Per-interval anger/distress probabilities (planned L1 anchor): only in figures of the full text, not obtained.
- Potegal "median 3 minutes" (cited by Belden et al.'s introduction): secondary, conflicts with a log-normal through the abstract's two points; not used.
- Thomas & Chess percentages and sample size; Saudino 2005 heritability range; Kopp 1989 sequence; Gottman, Katz & Hooven 1996 details; Morris et al. 2007 body; MacCormack & Lindquist (hunger, adults): not used.
- Mindful-parenting meta-analysis and other frontier items seen only as snippets: not used.

## Chapters, labs, diagrams (as built)

| # | Chapter | Concept | Lab | Diagram |
|---|---|---|---|---|
| 1 | 一次崩溃的解剖 | `tantrum-anger-distress` | — (L1 cut to a schematic, see below) | dg-anatomy (schematic) |
| 2 | 多久算常见：一条长尾巴 | `tantrum-duration-distribution` | ch2-model: log-normal fitted to mode ∈ [0.5, 1] and P75 = 5 min, checked against max 39.5 min of 296 | dg-norms (to scale) |
| 3 | 情绪来得快，刹车长得慢 | `emotion-regulation-development` | — | dg-timeline (schematic) |
| 4 | 先靠大人：静止脸实验 | `co-regulation-mismatch-repair` | ch4-model: Mesman d → share of infants changing, Φ(d/√(2(1−ρ))) | dg-stillface (numbers from Tables 3–5) |
| 5 | 不同步是常态，要紧的是修回来 | (same concept) | ch5-model: two-state CTMC fitted to π = 0.30 and repair rate 0.26/s | dg-repair |
| 6 | 天生的差别：气质 | `temperament-goodness-of-fit` | ch6-model: Falconer from Gagne & Goldsmith 2011 ICCs | dg-temper |
| 7 | 大人怎么回应，证据说了什么 | `emotion-coaching-evidence` | ch7-model: partial correlation, illustrative presets (default raw r = .17 ≈ Brumariu .18) | dg-responses, dg-confound |
| 8 | 饿了、困了、要换场了：触发条件 | — | — | dg-nap (to scale) |
| 9 | 哪些说法站住了 | — (ledger) | — | dg-ledger |
| 10 | 前沿在哪 | `emotion-development-frontier` | — | — |
| 11 | 在家里这意味着什么 | not a concept | — | — |

Labs: 5. Diagrams: 10.

### Changes from the brief (§3.1) and why
- **L1 (tantrum time course) cut to a schematic diagram**: the per-interval probabilities are not in the abstract and the full text could not be obtained. Spec rule 1.
- **L2 has no age selector**: no age-specific duration figures were obtained. The mode is a reader parameter restricted to the published 0.5–1 min range; the log-normal shape is my assumption (stated in the essay).
- **L3 (mismatch–repair)** fitted to two published numbers: share matched ≤ 0.30 (">70% mismatched") and repair rate 0.20–0.32/s (midpoint 0.26).
- **L4 (still face)** is not bars: because Mesman's d are paired, the lab converts d to "share of infants who changed" with the unknown between-episode correlation as the reader's parameter (Mesman says most studies did not report it).
- **L5 (who drives whom)** keeps the partial-correlation formula with illustrative presets (labelled in the lab).
- **Added a twin lab (ch6)** with Falconer's formula on Gagne & Goldsmith 2011 correlations; it also shows the contrast effect (parent-rated inhibitory control gives a negative c²).
- The still face and mismatch–repair are split into two chapters (ch4, ch5), giving 11 chapters.

## Concepts, aliases, registrar notes

Six concepts plus the frontier (cap per §2). Owned aliases from §3.1 are all present: 发脾气, 崩溃大哭, 情绪调节, 共同调节,
静止脸实验, 气质, 高需求宝宝, 情绪引导, tantrum, meltdown, emotion regulation, co-regulation, still-face, temperament, emotion
coaching. Not taken: 自控力, 延迟满足 (E4); 强化, 消退, time-out, 冷处理 (E2); 依恋, 安全感 (E5); 效应量 / effect size (E2).
Aliases were checked against `site-registry.json` concepts on 2026-12-10 (squash comparison): no collisions; the
test re-checks.

**Convert at registration** (plain-text mentions of unregistered siblings):
- 《管教：什么真的管用》/ *Discipline: What Actually Works*: hero `.note`, ch4 p3 (effect sizes, → E2 ch5), ch7 last p before take (giving in), ch9 v4.
- 《棉花糖之后：孩子的自控力从哪来》/ *After the Marshmallow*: `.note`, ch3 (prefrontal paragraph).
- 《依恋是怎么回事，它到底决定多少》/ *How Attachment Works*: `.note`.
- 《小孩的大脑是怎么长的，“三岁定终身”对不对》/ *How a Young Brain Grows*: ch3.

**Proposed edges** (for `atlas/graph/lessons/why-children-melt-down.json`):
- `mean-median-mode>tantrum-duration-distribution:foundation` (ch2: median vs mean of a long tail)
- `small-sample-variability>co-regulation-mismatch-repair:connection` (ch5: two-minute runs swing)
- `markov-chains>co-regulation-mismatch-repair:foundation` (ch5 model)
- `steady-state-set-point>co-regulation-mismatch-repair:connection` (ch5: stationary share as a balance of two rates)
- `feedback>co-regulation-mismatch-repair:connection` (ch4: the adult as external regulator)
- `working-memory-attention>emotion-regulation-development:connection` (ch3: attention control)
- `tantrum-anger-distress>emotion-regulation-development:foundation`
- `emotion-regulation-development>co-regulation-mismatch-repair:connection`
- `temperament-goodness-of-fit>emotion-coaching-evidence:foundation` (ch7: child-driven effects)
- `confounding-causal-diagram>emotion-coaching-evidence:foundation` (ch7 model)
- `randomised-controlled-trial>emotion-coaching-evidence:connection` (ch7 trials)
- `regression-to-the-mean>tantrum-duration-distribution:connection` (ch9: the worst week)
- `behavioural-replication-record>emotion-development-frontier:connection` (ledger method)

## Status 2026-12-10 (writer)

Draft complete, both editions (zh 30,527 characters by `[...s].length`; en about 12,700 words, written as an essay, not a stub). 11 chapters, 5 labs, 10 diagrams, 7 concepts (6 + frontier). page.json has no "status".
Checks run 2026-12-10:
- `node scripts/build-pages.cjs childhood/mind/why-children-melt-down` → `built …: 373 keys/lang, 11 chapters, 10 refs, 0 backlinking pages, 7 related, 52 bound numbers` (plus the expected draft WARN)
- `--check` → `OK childhood/mind/why-children-melt-down: outputs match the sources`
- `node childhood/mind/why-children-melt-down/tests/models.cjs` → `143/143 checks passed`
- `tests/browser.cjs` (zh 1280, zh 390, en 1280; own server on 18901, third-party requests blocked) → `61/61 checks passed`
- `node tests/google-analytics.cjs` → passed
Screenshots (desktop and phone) in `.agent/childhood-r1/e1-writer/`; I looked at lab2, lab4, lab5, lab6, lab7.
The lead's later instruction relaxed source verification. The claims table above records what was and was not opened; the A / A-abs rows are the ones to spot-check.
Not verified: the per-interval tantrum probabilities, the digits in Tronick & Cohn (read only through the sub-agent), the Li 2019 numbers, whose cortisol fell in TOTS 2022, and the assignment of age columns in the 2012 guide.

## Status 2026-12-10 (reviewer, Fable)

Reviewed from my own knowledge, no sources re-opened (the lead's rule for this round). Verdict: sound; prose-level fixes only, in both editions. No model, number, binding or test changed.

Contradicted by the essay's own numbers (fixed):
- ch2 law "大多数只有一两分钟": the fitted median is 2.4 min (43% are 2 min or less) → "几分钟".
- "几乎所有 / 几乎人人 / nearly all" for 83.7% → "八成多 / 多数" (ch2, ledger label and aria, ch9, v4); v4 said ages 2–5, the sample is 3–5; diagram label "几乎每天" → "每天" (the paper's item is daily).
- ch6 "各自经历的那一份始终是最大的": false for the parent-rated presets (ic36 e = .33, par12 e = .38). Now limited to lab-observed anger, says the share includes measurement error, and no longer carries the "can change" point (heritability is not a ceiling).
- ch11 q2 "大人的回应是孩子平静下来的主要途径": ch4 shows fussing does not fall at reunion → "大人一不回应，孩子很快就乱".
- ch7 law "研究一致发现第三种…更好": the supportive r is −.06 → both directions stated, all small; the sign of Johnson's r explained.
- ch10 e1 "易怒高的幼儿里大多数以后并没有问题": does not follow from r ≈ .2 → "predicts poorly for any one child".

Softened (inference or overstatement):
- ch1 and q1: "最听不进话" marked as an inference from the curves, not a tested response.
- ch2: the 39.5-min check is called a rough check (same group and area, records probably overlap); recall explanation for the Belden gap from "很可能" to "可能"; "最大的一项频率研究" → "我读到的…里样本最大的"; ch2 law no longer says a single long tantrum "并不说明什么".
- Belden's styles: "more than 5 a day on several days" and "25 min or more" (I recall ">25"; the writer's extraction dropped the inequality signs — open the PDF at registration if exact wording matters).
- ch3 Grolnick: causal frame "什么办法最管用" removed; reverse direction named.
- ch4: "被重复了八十多次" → "几十项研究沿用" (85 were reviewed, the meta-analysis used a subset); law says smiles "大部分" return (carry-over d = 0.20).
- ch5: law attributes the weight on repair to researchers; dropped "大人更有办法影响" (unsupported).
- ch6: "总能得到三个维度" → "通常"; contrast effect is "one reason" for lab observation.
- ch8: law says small experiments and emotion under frustration (they measured faces in a puzzle task, not tantrums); the transition explanation marked as conjecture.
- ch9 v4: "不是…造成的" → "不太可能是".
- Hero and desc: "固定的形状" → "相当稳定 / 常见" (REGISTRY.json desc updated to match).

Diagnostic wording: ch11 red-flag list attributed to the ch2 researchers instead of the essay's voice; summary "正常样子" → "常见样子".

Boundary with the discipline essay: q2 now says comforting distress is not giving in, with a plain-text pointer to 《管教：什么真的管用》 (one sentence; ch7 keeps its three).

zh/en sync: Chan, Qiu, Shum left in Latin letters in zh (the Chinese surnames were guesses); African American sample named in zh; invented quote "还要等多久" removed; "书里" → "文中"; en-only "what the data describe as normal" removed.

Checks 2026-12-10 after the edits:
- `node scripts/build-pages.cjs childhood/mind/why-children-melt-down` → `built …: 373 keys/lang, 11 chapters, 10 refs, 0 backlinking pages, 7 related, 52 bound numbers`
- `--check` → `OK childhood/mind/why-children-melt-down: outputs match the sources`
- `tests/models.cjs` → `143/143 checks passed`
- `tests/browser.cjs` (ESSAY_PORT=18912) → `61/61 checks passed` (needs `NODE_PATH=~/fast/integ-life/integ-games/node_modules`; server closed by the test)

Left for the lead or registrar: ch4 (paired d and the correlation slider) and the ch6 twin lab are the heaviest parts for a parent reader; they are correct, so I left them. Brumariu 2025, Finlay-Jones 2024 and Wiggins 2023 figures are outside what I can confirm from memory. The four plain-text sibling mentions still need converting at registration, plus the new one in ch11 q2.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. The cut-offs are reported as research; "take notes to a doctor" is gone.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
