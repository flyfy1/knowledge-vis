# BRIEF — 管教：什么真的管用 / Discipline: What Actually Works

Path: `childhood/parenting/discipline-that-works/` (new category `childhood`, subtopic `parenting`). Stage: senior.
Plan: `specs/child-development-series.md` §3.2 (E2), §3.13 ownership, §4 quality bar, §5.3 writer brief.
Template essay (content.zh.md + content.en.md + figures + page.json "layout"), built by `node scripts/build-pages.cjs <dir>`.
Writer: Claude Code (claude-opus-5-5), 2026-12-10. Both editions written by the writer (zh first, then en).

## The one question

想让孩子少打人、肯听话，罚、讲道理、奖励、冷处理，哪一种有证据，证据有多强？

## Claims table

Who opened: **W** = the writer opened it directly (WebFetch / Europe PMC API); **C** = a source-checking sub-agent
(Claude Code, Sonnet) opened it on 2026-12-10 and reported the text it read, with the URL / route. "abs" = abstract only,
"full" = full text. Rows marked *unverified* are written in the essay as unverified, or left out (see the list after the table).

| # | Claim as the essay states it | Grade | Study type | Source | Where | Opened | Writer checked | Reviewer checked |
|---|---|---|---|---|---|---|---|---|
| 1 | Flight-instructor story: praise followed by worse, punishment by better; regression, not effect | (story; told by Kahneman) | anecdote | Kahneman 2011, *Thinking, Fast and Slow* ch17; recapped and linked via numbers-lie #c1 (which cites T&K 1974 and Kahneman 2011) | — | not opened by writer (K&T 1973 scan had no text layer, C) | 2026-12-10: told only as recap + link | |
| 2 | Matching law: share of behaviour ≈ share of reinforcement (pigeons, concurrent schedules) | 已确立 | lab experiments | Herrnstein 1961, JEAB 4(3):267–272 | PubMed record (C); text not readable | record only | 2026-12-10: law stated in its standard form only, no pigeon counts | |
| 3 | Generalised matching fits almost all of 103 data sets from 23 studies; response measures often undermatch (slope < 1) | 已确立 | review of lab studies | Baum 1979, JEAB 32(2):269–281 | abstract (W, Europe PMC) | W abs | 2026-12-10 | |
| 4 | 10 aggressive and 10 non-aggressive sons observed 10 hours each with their mothers; the tactics that ended conflicts in the son's favour (negative reinforcement) were the ones used later; a matching-law model fitted; same pattern for mothers | 已演示 | naturalistic observation, small sample | Snyder & Patterson 1995, Behavior Therapy 26(2):371–391 | OSLC abstract page (C); journal details from Crossref listing | C abs | 2026-12-10: design only, no numbers stated | |
| 5 | Coercion: each side's aversive behaviour is negatively reinforced when the other gives in or stops | 已演示 (theory with observational support) | theory + home observation | Patterson 1982, *Coercive Family Process*; Snyder & Patterson 1995 | book not opened; the mechanism as stated in #4 | partial | 2026-12-10: stated as the theory, no numbers | |
| 6 | Bush–Mosteller reinforcement learning tends to the replicator dynamics in the continuous-time limit | 已确立 (math) | theory | Börgers & Sarin 1997, J Econ Theory 77(1):1–14 | RePEc / IDEAS record summary (W) | W record | 2026-12-10 | |
| 7 | Partial reinforcement prolongs extinction in proportion to the thinning; omitted reinforcements to extinction stay constant (pigeon/rat autoshaping data) | 已确立 (animal) | lab experiments | Gallistel & Gibbon 2000, Psych Rev 107(2):289–344 (Figs 8B, 14B); Gibbon et al. 1980; as stated in Gallistel 2012, Behav Processes (PMC3350810), Fig. 2 caption | C full (Gallistel 2012) | C | 2026-12-10: claim attributed via Gallistel 2012; G&G 2000 full text not opened | |
| 8 | Extinction bursts in 24% of 113 extinction data sets; 36% when extinction was the only treatment, 12% when combined with other procedures | 已演示 | clinical data review (mostly developmental disabilities) | Lerman & Iwata 1995, JABA 28(1):93–94 | abstract (C, Europe PMC) | C abs | 2026-12-10 | |
| 9 | Bursts or aggression in nearly half of 41 data sets of self-injury treated with extinction; less when part of a package | 已演示 | clinical data review | Lerman, Iwata & Wallace 1999, JABA 32(1):1–8 | abstract (C) | C abs | 2026-12-10 | |
| 10 | Spanking meta-analysis: 75 studies, 111 effect sizes, 160,927 children; mean d = 0.33 (95% CI 0.29–0.38); 13 of 17 outcomes significant, all detrimental; immediate defiance n.s. | 已确立 (association) | meta-analysis of mostly correlational studies | Gershoff & Grogan-Kaylor 2016, J Fam Psychol 30(4):453–469 | abstract + Results (C, PMC7992110) | C full | 2026-12-10 | |
| 11 | Spanking d = .25 vs physical abuse d = .38 in 7 studies with both; spanking ≈ 65% of abuse | 已演示 | sub-meta-analysis | same, Results | C full | C | 2026-12-10 | |
| 12 | Of 111 effect sizes, 102 detrimental (78 significant), 9 beneficial (1 significant) | 已确立 | same | same, Results | C full | C | 2026-12-10 | |
| 13 | Too few studies controlled only for initial child behaviour to meta-analyse those | — | — | same, Methods | C full | C | 2026-12-10 | |
| 14 | Gershoff 2002: 88 studies; corporal punishment associated with all 11 child constructs incl. higher immediate compliance and more aggression | 已确立 (association) | meta-analysis | Gershoff 2002, Psych Bull 128(4):539–579 | abstract (C, PubMed); "88 studies" and compliance d = 1.13 from the 2016 paper's recap | C abs | 2026-12-10: d = 1.13 given as "per the 2016 recap" | |
| 15 | Ferguson 2013: longitudinal studies; spanking and later externalising r = .14, partial r controlling time-1 = .07; CP .18 → .08; internalising .12 → .10; cognitive CP −.18 → −.11 | 已确立 (association) | meta-analysis of longitudinal studies | Ferguson 2013, Clin Psychol Rev 33(1):196–208 | abstract (W, Europe PMC; C) | W abs | 2026-12-10 | |
| 16 | Larzelere & Kuhn 2005: 26 studies; conditional spanking favoured over 10 of 13 alternatives for reducing noncompliance/antisocial behaviour; customary physical punishment equal to alternatives; only severe or predominant use compared unfavourably | 已演示 (contested) | meta-analysis of studies comparing tactics | Larzelere & Kuhn 2005, Clin Child Fam Psychol Rev 8(1):1–37 | abstract (C) | C abs | 2026-12-10 (journal corrected from the series file) | |
| 17 | Larzelere, Gunnoe & Ferguson 2018: depending on the adjustment method, small risk or small benefit | 某方声称 / methodological | meta-analytic methods paper | Child Dev 89(6):2038–2050 | abstract (C) | C abs | 2026-12-10 | |
| 18 | Gershoff, Sattler & Ansari 2018: ECLS-K, N = 12,112, propensity-score matched; spanking by age 5 predicted small increases in teacher-rated externalising at 6 (β = .06) and 8 (β = .07) | 已演示 | quasi-experimental (matching) | Psychological Science 29(1):110–120 | Table 3 (C, PMC5771997) | C full | 2026-12-10 | |
| 19 | Heilmann et al. 2021: 69 prospective studies; physical punishment predicts increases in behaviour problems over time; no positive outcomes; some dose–response | 已确立 (prospective association) | narrative review of prospective studies | Lancet 398(10297):355–364 | abstract (C) | C abs | 2026-12-10 | |
| 20 | Lansford et al. 2005: 336 mother–child dyads in six countries incl. China (Beijing, n = 50); physical discipline associated with more aggression and anxiety in all; weaker where more normative; still adverse | 已演示 | cross-sectional, multi-country | Child Dev 76(6):1234–1246 | abstract + Participants (C) | C | 2026-12-10 | |
| 21 | Lansford et al. 2017: UNICEF MICS, 56,371 caregivers, 8 countries; Ukraine (ban 2004) 37% → 32%; Togo (ban 2007) 72% → 77%; Montenegro (no ban) 45% → 35% | 已演示 | repeated national surveys | Child Abuse Negl 71:44–55 | abstract + Table 2 (C) | C | 2026-12-10 | |
| 22 | Hong Kong: 1,662 parents, 57.5% corporal punishment in the past year, 4.5% physical maltreatment | 已演示 | cross-sectional survey | Tang 2006, Child Abuse Negl 30(8):893–907 | abstract (C) | C abs | 2026-12-10 | |
| 23 | Mainland China: 2,518 father–mother dyads, children 3–15 (prevalence percentages not opened) | — | survey | Wang & Liu 2014, Child Abuse Negl 38(6):1128–1137 | abstract (C) | C abs | 2026-12-10: only the sample is stated; the percentages are left out | |
| 24 | Zhu et al. 2017: 342 Chinese adolescents, three waves; corporal punishment → later physical aggression, no reverse path; partly via deviant peers | 已演示 | longitudinal cohort | J Abnorm Child Psychol 45(8):1537–1551 | abstract (C) | C abs | 2026-12-10 | |
| 25 | WHO 2021 fact sheet: about 6 in 10 children aged 2–14 regularly physically punished by caregivers (UNICEF surveys, 56 countries) | 已确立 (survey) | national surveys | WHO "Corporal punishment and health", 23 Nov 2021 (Wayback 2021-12-16) | Key facts (C) | C | 2026-12-10 | |
| 26 | 70 states have full prohibition; Sweden first in 1979; China: lawful in the home, prohibited in kindergartens | 已确立 (legal fact) | legal tracker | End Corporal Punishment, countdown page and China report (accessed 2026-12-10) | (C) | C | 2026-12-10 | |
| 27 | 家庭教育促进法 第二十三条 “不得实施家庭暴力”；第十七条 方法列表 incl. “严慈相济，关心爱护与严格要求并重”；施行 2022-01-01 | 已确立 (law text) | statute | 12371.cn Xinhua text; eol.cn | (C) | C full | 2026-12-10 | |
| 28 | 《3–6岁儿童学习与发展指南》(2012)：“幼儿做错事时要冷静处理，不厉声斥责，更不能打骂。”“不要打骂幼儿，以免他因害怕惩罚而说谎。”“对幼儿表现出的遵守规则的行为要及时肯定，对违规行为给予纠正。” | 已确立 (guidance text) | official guide | MOE 2012, reprint at bj.bendibao.com | (C) | C full (reprint) | 2026-12-10 | |
| 29 | AAP 2018: aversive strategies incl. corporal punishment, yelling and shaming are minimally effective short-term and not effective long-term | 某方声称 (guideline body) | policy statement | Sege & Siegel 2018, Pediatrics 142(6):e20183112 | abstract (C) | C abs | 2026-12-10 | |
| 30 | Durrant 1999 on Sweden after 1979: public support declined; no numbers | 已演示 | descriptive | Child Abuse Negl 23(5):435–448 | abstract (C) | C abs | 2026-12-10 | |
| 31 | Baumrind's typology (authoritative / authoritarian / permissive) from observing preschool children and parents | 已确立 (as a typology) | observational | Baumrind 1966 Child Dev 37(4):887–907; 1971 Dev Psychol Monogr 4(1, Pt 2) | Crossref record only (C) | record | 2026-12-10: sample size NOT stated (not opened) | |
| 32 | Maccoby & Martin 1983: two dimensions (responsiveness, demandingness), four types incl. neglectful | 已确立 (as a typology) | handbook chapter | secondary (textbook) | (C) | secondary | 2026-12-10: described as the standard scheme, no quotation | |
| 33 | Dornbusch et al. 1987: 7,836 Bay Area high-school students; authoritative + grades, authoritarian and permissive − grades; Asian students rated parents more authoritarian yet had the highest GPAs (via Chao 1994) | 已演示 | cross-sectional survey | Child Dev 58(5):1244–1257; Chao 1994 p.1111–1112 | abstract (C); Chao full (C) | C | 2026-12-10 | |
| 34 | Steinberg et al. 1992: ~6,400 US 14–18-year-olds; authoritative parenting associated with better school performance and engagement | 已演示 | longitudinal survey | Child Dev 63(5):1266–1281 | abstract (C) | C abs | 2026-12-10 (abstract uses "leads to"; the essay does not) | |
| 35 | Chao 1994: 50 immigrant Chinese mothers (mostly from Taipei) of 2–5-year-olds in LA vs 50 European-American mothers; Chinese mothers higher on control and authoritarian, not authoritative; higher on "training" (教训) items after controls; 管 = govern / care for / love | 已演示 | survey, small sample | Child Dev 65(4):1111–1119 | full (C, author PDF OCR) | C full | 2026-12-10 | |
| 36 | Pinquart 2017: 1,435 studies; warmth, behavioural control, autonomy granting, authoritative: very small to small negative associations with externalising; harsh and psychological control strongest positive; several associations bidirectional | 已确立 (association) | meta-analysis | Dev Psychol 53(5):873–932 | abstract (C) | C abs | 2026-12-10: no r values stated | |
| 37 | Pinquart & Kauser 2018: 428 studies; more similarities than differences; authoritative linked to ≥1 positive and authoritarian to ≥1 negative outcome in all regions; authoritarian associations weaker in more individualistic countries | 已确立 (association) | meta-analysis | Cult Divers Ethnic Minor Psychol 24(1):75–100 | abstract (C) | C abs | 2026-12-10 | |
| 38 | Chen, Dong & Zhou 1997: Beijing second-graders (age 8); authoritarian + aggression, − peer acceptance and achievement; authoritative + adjustment | 已演示 | cross-sectional | Int J Behav Dev 21(4):855–873 | abstract (C) | C abs | 2026-12-10: no N stated | |
| 39 | Kim et al. 2013: 444 Chinese American families; supportive 45.0%, tiger 27.8%, easygoing 19.5%, harsh 7.7% (W1, mothers); tiger linked to lower GPA and more depressive symptoms than supportive | 已演示 | longitudinal, latent profiles | Asian Am J Psychol 4(1):7–18 | Table 1 (C, PMC3641860) | C full | 2026-12-10 | |
| 40 | Ren et al. 2024: 206 Chinese families, preschool → Grade 2; parents used more authoritative than authoritarian practices; authoritarian did not predict academic outcomes | 已演示 | longitudinal | Family Process 63(4) | (C, PMC11659113) | C | 2026-12-10 | |
| 41 | Klahr & Burt 2014: parenting is partly heritable from the child's side: genetic 23–40% of variance (warmth .26, control .23, negativity .40) | 已确立 | meta-analysis of twin/adoption studies | Psych Bull 140(2):544–586 | Table 3 (C, full) | C full | 2026-12-10 | |
| 42 | Avinun & Knafo 2014: 32 child-twin studies, heritability of parenting received 23% | 已确立 | meta-analysis | PSPR 18(1):87–102 | full (C) | C full | 2026-12-10 | |
| 43 | Plomin & Daniels 1987: adoptive siblings' correlations hover near zero; non-shared environment is the major source of environmental variance | 已确立 | review | BBS 1987 / IJE 2011 reprint | abstract (C) | C abs | 2026-12-10 | |
| 44 | Leijten et al. 2019: 154 trials, 398 effect sizes; d = −0.21 universal, −0.27 selective, −0.55 indicated, −0.69 treatment; 3 of 26 techniques associated with stronger effects (positive reinforcement, praise in particular, natural/logical consequences); relationship building and parental self-management stronger in treatment, weaker in prevention; no technique predicted longer-term effects (42 trials) | 已确立 | meta-analysis of RCTs | JAACAP 58(2):180–190 | abstract (W, Europe PMC; C) | W abs | 2026-12-10 | |
| 45 | Menting et al. 2013: Incredible Years, 50 studies, d = .27; parent report: treatment .50, indicated .20, selective .13; severity the strongest predictor | 已确立 | meta-analysis | Clin Psychol Rev 33(8):901–913 | abstract (C) | C abs | 2026-12-10 | |
| 46 | Wilson et al. 2012: Triple P, 33 studies; 32 by programme-affiliated authors; maternal report 0.61; paternal report n.s.; 2 active-control studies no difference; only 5 follow-up comparisons | 已演示 (critique) | systematic review | BMC Med 10:130 | abstract (C) | C abs | 2026-12-10 | |
| 47 | Thomas & Zimmer-Gembeck 2007: PCIT large, Triple P moderate-to-large (parent report), 24 studies | 已演示 | meta-analysis | J Abnorm Child Psychol 35(3):475–495 | abstract (C) | C abs | 2026-12-10: no numbers | |
| 48 | Owen, Slep & Heyman 2012: 41 studies, ages 1½–11; reprimands and negative nonverbal responses consistently increased immediate compliance; praise had mixed results | 已演示 | systematic review | Clin Child Fam Psychol Rev 15(4):364–385 | abstract (C) | C abs | 2026-12-10 | |
| 49 | Dadds & Tully 2019: time-out, done consistently with contemporary models, is effective and acceptable; reanalysis from attachment and trauma views | 某方声称 (review authors) | narrative review | Am Psychol 74(7):794–808 | abstract (C) | C abs | 2026-12-10 | |
| 50 | Group Triple P with Chinese parents (Hong Kong) of preschoolers with developmental disabilities: 42 vs 39 families; lower child problems, held at 6 months | 已演示 | RCT (waitlist) | Res Dev Disabil 34(3):976–984, 2013 | abstract (C) | C abs | 2026-12-10 | |
| 51 | Gershoff & Grogan-Kaylor 2016 spanking definition (open hand, buttocks or extremities) and outcome list; 111 effect sizes, 102 harmful-direction (78 sig.), 9 beneficial (1 sig.) | 已确立 (association) | meta-analysis | J Fam Psychol 30(4):453–469 | full text (W, efetch) | W full | 2026-12-10 | |
| 52 | Gardner et al. 2019 IPD: 15 European Incredible Years trials, 1,696 children aged 2–10, 58% low income; ECBI −13.5 (10.9–16.1); no smaller effect for disadvantaged families | 已演示 | IPD meta-analysis of RCTs | Lancet Psychiatry 6(6):518–527 | abstract (W) | W abs | 2026-12-10 | |
| 53 | Baumel et al. 2016: 7 RCTs of digital parent training, n = 718; ES 0.44 (0.21–0.66) on disruptive behaviour | 已演示 | meta-analysis | J Child Adolesc Psychopharmacol 26(8):740–749 | abstract (W) | W abs | 2026-12-10 | |
| 54 | Kim et al. 2013 tiger profile = high on positive (warmth, inductive reasoning, monitoring, democratic) AND negative (hostility, psychological control, punishment, shaming) dimensions | 已演示 | longitudinal, latent profiles | Asian Am J Psychol 4(1):7–18 | full (W) | W full | 2026-12-10 | |

**Left out (could not open):** Wang & Liu 2014 prevalence percentages (secondary sources give conflicting numbers);
Baumrind sample sizes; Pinquart 2017 r values; Gershoff 2002 compliance-study count; Zolotor & Puzia 2010; Leijten IPD
numbers; online-programme meta-analyses other than Baumel 2016; Leung et al. 2003
Hong Kong Triple P effect sizes; the "75 studies" count is from the paper's Methods (C).

## Models (labs) and anchors

| Lab | Model | Anchor | Fitted? |
|---|---|---|---|
| L1 ch1 | exact normal regression: next-day expectation ρ·φ(c)/(1−Φ(c)); P(better next day) by integration | the math of regression to the mean; the story via numbers-lie | exact; ρ, c illustrative |
| L2 ch2 | strict matching law applied round by round with reinforcers earned in proportion to use: odds × (pW/pA) per round (discrete replicator map) | Herrnstein 1961 law; the round-by-round use is the page's construction | illustrative pW, pA, s0 |
| L3 ch3 | two coupled learners: Bush–Mosteller → replicator dynamics (Börgers & Sarin 1997); child and parent payoffs from Patterson's coercion account | the coupling and payoffs are the page's construction; the lab title says so | g, r illustrative; fixed points, stability and the threshold p > 1 − r exact |
| L4 ch4 | rate-estimation extinction: tries to extinction = k/p | Gallistel & Gibbon 2000 via Gallistel 2012 (proportionality; animals) | k illustrative |
| L5 ch5 | two normal curves at distance d: Φ(d), Φ(d/√2), 2Φ(−d/2) | exact; presets from rows 10, 15, 44 | exact |
| L6 ch6 | correlations: raw r = .14, partial r = .07 (Ferguson 2013); reader sets stability and reliability; implied λ and corrected partial r exact | row 15 | fitted to two published numbers + reader's assumption |

Status sections are appended below.

## For the registrar

- **Plain-text mentions to convert to links once live:** E1 「孩子为什么会崩溃大哭，大人能做什么」 / "Why Small Children Melt Down, and What an Adult Can Do" (lead note); the series' praise and rewards essay (E7) in the lead note and ch8 (“表扬和奖励那一篇”).
- **Proposed edges (from>to:type, chapter):** matching-law-behaviour>regression-to-the-mean:builds-on (ch1); coercion-cycle>matching-law-behaviour:builds-on (ch3); coercion-cycle>game-theory:analogy (ch3); partial-reinforcement-extinction-burst>matching-law-behaviour:builds-on (ch4); effect-size-overlap>statistical-power-replication:related (ch5); physical-punishment-evidence>effect-size-overlap:uses (ch6); physical-punishment-evidence>confounding-causal-diagram:uses (ch6); authoritative-parenting-culture>physical-punishment-evidence:related (ch7); discipline-frontier>randomised-controlled-trial:uses (ch8, ch10). All target ids exist in site-registry.json (checked 2026-12-10).
- **New category** `childhood` / subtopic `parenting` (first page of the series in this clone).
- **Delete `models.js.bak`** in this directory: an accidental backup left by a mistaken `sed -i.bak` during writing (the writer may not rm). It is identical to an earlier models.js and is not referenced.

## Status 2026-12-10 (writer)

- content.zh.md 31,542 chars (`wc -m`), 11 chapters; content.en.md 13,803 words, same skeleton, written as English.
- 6 labs, 11 diagrams. page.json has no "status"; the en stub flag is removed. REGISTRY.json has 6 concepts + `discipline-frontier`; `effect-size-overlap` at #ch5.
- Checks: `built … 409 keys/lang, 11 chapters, 14 refs, 0 backlinking pages, 5 related, 32 bound numbers`; `--check`: `OK … outputs match the sources`; tests/models.cjs `204/204 checks passed`; tests/browser.cjs (port 18902, own server) `46/46 checks passed`; tests/google-analytics.cjs passed.
- Changes vs the brief: L2 is strict matching applied round by round (the undermatching exponent 0.8 could not be sourced); L3 is a replicator-dynamics construction, labelled as the page's own; ch7 has no lab; a 讲道理 paragraph was added to ch7; time-out sits in ch4 (mechanism) and ch8 (trials), not in E1 territory.
- Not verified: Wang & Liu 2014 percentages (left out), Baumrind sample sizes, Pinquart r values, the flight-instructor primary text (told as a recap via numbers-lie), Dadds & Tully beyond the abstract, Hong Kong Triple P effect sizes. Many rows are abstract-level checks by the checker sub-agents (C).

## Status 2026-12-10 (reviewer, Fable)

Reviewed from the reviewer's own knowledge; no source was reopened, so the "Reviewer checked" column stays empty. Verdict: ready to register. Every change is in both editions.

- **冷处理 vs time-out.** The zh hero asked about 冷处理, the en hero rendered it "time-out", and ch4 said the two differ. Ch4 now defines three kinds once: not responding to the whining (the chapter's extinction), short pre-agreed time-out, and the long silent treatment (untested; love withdrawal is psychological control in ch7). Ch8, ch9 and ch11 q3 follow it, and q3 now answers the 冷处理 part of the question. The en hero, front-matter desc and REGISTRY.json desc.en say "ignoring".
- **Causal wording on Leijten 2019.** The technique result is a between-trial association. The ch8 law line, ch2's forward reference, ledger a4 and ch10 e4 now say "linked with bigger effects" instead of 起作用最稳 / "do the work".
- **Spanking.** The ch6 law and take say "no reliable evidence" of long-term benefit. Ch10 c1 no longer claims both sides agree. "Customary" spanking is no longer translated as 经常性地打.
- **Ch3 diagram.** The child's side was labelled positive reinforcement although the example is escape from tidying; label and caption now say negative reinforcement, as ch2 and Patterson do.
- **Lerman & Iwata 1995.** The 12% is "combined with other procedures", not only "an alternative was taught"; fixed in the text, dg-burst labels and q3. The text now says the data are mostly developmental-disability clinical cases.
- **q6.** Removed the unsourced threshold (frequent, across settings, for months); it now says the essay gives no test of "normal" and to ask if worried.
- **Softened.** Ch8 "falls back by half" is conditional on a 0.5 correlation between measurements. Plomin & Daniels is narrowed to personality traits. The Pinquart & Kauser collectivism reading is marked as the essay's inference. AAP item e3 is tagged as a guideline position. "三年" for Zhu 2017 is now three waves.
- **Small.** 汤 → Tang and 金秀英 → Su Yeong Kim (the hanzi were guesses); the zh ch4 lab instruction; en ch5 "overlap almost entirely" → "mostly overlap"; the footer line about review.
- **Not changed.** "1,574 articles" is pinned in tests/models.cjs but is not in the claims table. Ch6 and ch7 read as long study lists, and ch10 d4 and e4 repeat earlier chapters. No test was changed.
- **Checks.** build: `409 keys/lang, 11 chapters, 14 refs, 0 backlinking pages, 5 related, 32 bound numbers`; `--check`: `OK … outputs match the sources`; tests/models.cjs `204/204 checks passed`; tests/browser.cjs (ESSAY_PORT=18911, NODE_PATH as in the file header) `46/46 checks passed`.
- `models.js.bak` is still in the directory for the lead to remove.
- **Second pass (same day).** "No reliable evidence of long-term benefit" is now also in ch9 (prose and ledger c1), ch11 q4 and the REGISTRY spanking desc. Q3 states the evidence for each of the three kinds of 冷处理 instead of calling extinction "tested by research". The ch8 subheading no longer says praise "works". The footer uses the site's review line. Checks re-run after this pass with the same result lines.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Two sentences that sent parents to professionals now say what the essay does not answer.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
