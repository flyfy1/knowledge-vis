# how-courts-decide: brief and evidence

Law of the page: **a court can decide without being certain because three rules are fixed in advance: who must prove it, how strongly, and who loses if it can't be proved. Raising the bar trades wrongful convictions for wrongful acquittals; only better evidence reduces both.**

## For the registrar

- The subtopic `society/law` (法律 / Law) is new. This is its first essay.
- Raw links to pages that are live on the site but not in this clone's registry (the build warns): `why-probability-fools-us` `#ch8` (ch5), `how-negotiation-works` `#ch2` (ch9), `how-arguments-work` (ch11). Turn them into `[[…]]` links when possible, and add them to relatedPages: why-probability-fools-us to `prosecutors-fallacy`, how-negotiation-works to `settlement-and-pleas`.
- The aliases 陪审团定理 and "jury theorem" stay with `condorcet-jury-theorem` (same-votes-different-winner). Chapter 7 names Condorcet and links there.
- `why-we-forget` has no eyewitness material; it is linked only for "memory changes with time".

## Chapters

1 what a court is asked; 2 burden of proof; 3 standard of proof; 4 eyewitnesses, confessions, exclusion; 5 prosecutor's fallacy and R v Clark; 6 codes and precedents; 7 juries and panels; 8 appeal and retrial; 9 pleas and settlements; 10 consistency between judges; 11 error rates, open questions, reading a judgment.

## Models

All settings are the page's own unless noted. No court calculates this way, and the labs say so.

| Lab | What it is | Checked against (tests/models.cjs) |
|---|---|---|
| ch3 | two normal distributions of evidence, convict when P(guilty) is at least p | defendants drawn one by one at five settings; the bar k/(k+1) found by direct search of the total loss |
| ch5 | P(source given match) = 1 / (1 + (N - 1) / (m r)) | sources and suspects drawn at random; agrees with bayes-updating step 6 |
| ch7 | n people, k votes, a share c of cases where all vote as one | every vote pattern counted one by one; the figures on same-votes-different-winner (75%, 98%, 16%, 4%) |
| ch9 | least the plaintiff takes, most the defendant pays, two cost rules | payoffs written out by outcome, every settlement tried in steps of 0.25 |
| ch10 | session after Glöckner 2016 (36% favourable, Weibull shape 1.5, scales 8.2 and 5.8 minutes, 60-minute session) | the same session written as a queue with another random generator; equal lengths or no look-ahead give a flat line. The look-ahead slider is ours |

The page's own sum in ch7 of "4 of 5" follows from §263 StPO (two thirds) and a chamber of five (§76 GVG).

## Proposed edges

- signal-detection > standard-of-proof : same model (ch3)
- hypothesis-testing > standard-of-proof : analogy (ch3)
- bayes-updating > prosecutors-fallacy : explains (ch5)
- bayes-diagnostics > prosecutors-fallacy : same model (ch5)
- why-probability-fools-us > prosecutors-fallacy : supports (ch5)
- condorcet-jury-theorem > how-courts-decide : applies to (ch7)
- why-we-go-along > how-courts-decide : contrasts (ch7)
- game-theory > settlement-and-pleas : applies to (ch9)
- how-negotiation-works > settlement-and-pleas : applies to (ch9)
- why-we-choose-badly > judicial-consistency : applies to (ch10)
- how-we-know-what-causes-what > judicial-consistency : method (ch10)

Pages that could link back: bayes-updating (step 6), signal-detection (step 3), same-votes-different-winner (ch9), why-probability-fools-us, hypothesis-testing, how-negotiation-works (ch2).

## Sources (all retrieved 2026-12-24)

Read in full or in the relevant parts

China
- Criminal Procedure Law, 2018 text, https://www.12371.cn/2021/02/01/ARTI1612149924408930.shtml : Articles 12, 51, 55, 56, 183, 184, 200(3), 201, 233, 237, 253
- Supreme People's Court, Interpretation of the Civil Procedure Law, 2022, https://www.court.gov.cn/fabu/xiangqing/353651.html : Articles 90, 91, 108, 109. The wording is 高度可能性; 高度盖然性 is the scholarly name
- People's Assessors Law, 2018, https://www.court.gov.cn/shenpan/xiangqing/94492.html : Articles 14, 16, 21, 22, 23
- Rules for the People's Court case database, 2024, https://www.court.gov.cn/zixun/xiangqing/431662.html : Articles 19 to 21
- Opinion on AI in the courts, 2022, https://www.court.gov.cn/zixun/xiangqing/382461.html : principle 5
- Retrial judgment, Nie Shubin case, (2016)最高法刑再3号, https://www.thepaper.cn/newsDetail_forward_1572596 ; court notice https://www.court.gov.cn/fabu/xiangqing/33331.html
- Supreme People's Court work report 2026 (for 2025), https://www.news.cn/politics/20260316/a35a69d650444d3eac81a6d76e6b758e/c.html : 294 acquitted, 1,235 withdrawn
- Supreme People's Procuratorate work report 2026 (for 2025), https://www.chinanews.com.cn/gn/2026/03-16/10587626.shtml : 84.8%; 79 changed to not guilty; 疑罪从无 named as a principle
- Civil and commercial cases 2025, Xinhua, https://www.news.cn/20260224/73300374a2844b75a254375f5a4ba155/c.html : appeal rate 2.88%

Germany
- https://www.gesetze-im-internet.de/ : ZPO §§91, 286; StPO §§136a, 244, 257c, 261, 263, 312, 333, 337, 359, 407; GVG §§29, 76; GG Article 97; BVerfGG §31
- Federal Court of Justice, 2 StR 326/19 (2020), https://www.hrr-strafrecht.de/hrr/2/19/2-326-19.pdf (certainty, no reasonable doubt)
- Federal Court of Justice, VI ZR 28/03 (2003), https://lexetius.com/2003,2922 (degree of certainty usable in practical life)
- Destatis, civil courts 2021, https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEHeft_derivate_00070926/2100210217004.pdf : local courts, 798,529 finished, 205,625 contested judgments, 115,770 court settlements
- Destatis, prosecutors 2021, https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEHeft_derivate_00071678/2100260217004.pdf : 342,707 charges, 523,882 applications for a penal order

United Kingdom
- R v Clark [2003] EWCA Crim 1020, https://caselaw.nationalarchives.gov.uk/ewca/crim/2003/1020 : paragraphs 1, 5, 6 and 172 to 180
- Royal Statistical Society letter, January 2002, https://www.rss.org.uk/RSS/media/File-library/Membership/Sections/2020/Sally-Clark-RSS-letter-2002.pdf ; background: BMJ editorial 2000, https://pmc.ncbi.nlm.nih.gov/articles/PMC1117305
- Re B (Children) [2008] UKHL 35, paragraphs 2 and 13, https://publications.parliament.uk/pa/ld200708/ldjudgmt/jd080611/child-1.htm (reviewer: read in the Internet Archive copy)
- Woolmington v DPP [1935] UKHL 1, https://www.bailii.org/uk/cases/UKHL/1935/1.html (reviewer: read in the Internet Archive copy; "Throughout the web of the English Criminal Law one golden thread is always to be seen")
- Juries Act 1974, section 17, https://www.legislation.gov.uk/ukpga/1974/23/section/17 (reviewer: read in the Internet Archive copy of 2023; ten of eleven or twelve, nine of ten, at least two hours)
- House of Lords Practice Statement, 26 July 1966, https://api.parliament.uk/historic-hansard/lords/1966/jul/26/judicial-precedent
- Civil Procedure Rules, Part 44, https://www.justice.gov.uk/courts/procedure-rules/civil/rules/part-44-general-rules-about-costs
- Criminal court statistics, Q4 2025, https://www.gov.uk/government/statistics/criminal-court-statistics-quarterly-october-to-december-2025/criminal-court-statistics-quarterly-october-to-december-2025 : guilty plea rate 61%; jury trial 20% of those entering a plea; dropped 18%. The three have slightly different denominators
- Criminal Cases Review Commission, https://ccrc.gov.uk/facts-figures : to the end of November 2026; the home page states that it covers England, Wales and Northern Ireland

United States
- In re Winship, 397 U.S. 358 (1970), with Harlan's concurrence, https://www.law.cornell.edu/supremecourt/text/397/358
- Jackson v. Virginia, 443 U.S. 307 (1979), https://www.law.cornell.edu/supremecourt/text/443/307
- Ramos v. Louisiana (2020), https://www.law.cornell.edu/supremecourt/text/18-5924
- Alyeska v. Wilderness Society, 421 U.S. 240 (1975), https://www.law.cornell.edu/supremecourt/text/421/240 (each side pays its own lawyers)
- US Courts, Table D-4, fiscal 2025, https://www.uscourts.gov/sites/default/files/document/jb_d4_0930.2025.pdf : 82,042 defendants, 75,151 pleas, 5,336 dismissed, 1,555 tried
- US Courts, Table C-4, fiscal 2025, https://www.uscourts.gov/sites/default/files/document/jb_c4_0930.2025.pdf : 407,379 civil cases, 1,681 reached trial
- National Institute of Justice, Wrongful Convictions, 2023, https://www.ojp.gov/pdffiles1/nij/251446.pdf (innocent people pleading guilty)
- Survey of 124 judges, 2007 to 2012, Judicature, https://judicature.duke.edu/articles/legal-standards-by-the-numbers/

European Union
- AI Act, recital 61, https://artificialintelligenceact.eu/recital/61/

Papers
- Danziger, Levav & Avnaim-Pesso 2011, Israel, https://pmc.ncbi.nlm.nih.gov/articles/PMC3084045/
- Weinshall-Margel & Shapard 2011, Israel, https://pmc.ncbi.nlm.nih.gov/articles/PMC3198355/
- Danziger, Levav & Avnaim-Pesso 2011, reply, https://www.pnas.org/content/108/42/E834 (trend remains with representation included, and without deferrals)
- Glöckner 2016 (rational time management: a drop of 15 to 45 points), https://www.cambridge.org/core/journals/judgment-and-decision-making/article/irrational-hungry-judge-effect-revisited-simulations-reveal-that-the-magnitude-of-the-effect-is-overestimated/61CE825D4DC137675BB9CAD04571AE58
- Gross, O'Brien, Hu & Kennedy 2014, US, https://pmc.ncbi.nlm.nih.gov/articles/PMC4034186/
- Walsh, Hussemann, Flynn, Yahner & Golian 2017, Virginia, https://www.ojp.gov/pdffiles1/nij/grants/251115.pdf (430 convictions with a sexual assault component; 231 determinate; the authors call the estimate an upper bound)
- Spencer 2006, US, https://www.ipr.northwestern.edu/documents/working-papers/2006/IPR-WP-06-05.pdf : agreement 0.80 and 0.77, chance 0.62, Table 1

Abstract, quotation, summary or excerpt only
- Wells, Steblay & Dysart 2015, US, 494 witnesses, https://nij.ojp.gov/library/publications/double-blind-photo-lineups-using-actual-eyewitnesses-experimental-test (abstract); an earlier report on the same project was read at https://popcenter.asu.edu/sites/default/files/library/reading/PDFs/lineupmethods.pdf
- Wixted & Wells 2017, doi 10.1177/1529100616686966 (abstract at https://pubmed.ncbi.nlm.nih.gov/28395650/, plus the commentary by Loftus & Greenspan 2017 read in full, https://escholarship.org/uc/item/6kh4c02d)
- Anderson, Kling & Stith 1999, US, https://www.rand.org/pubs/external_publications/EP50128.html (abstract; the figures were seen in a search excerpt)
- Ramji-Nogales, Schoenholtz & Schrag 2007, Refugee Roulette, US, https://www.stanfordlawreview.org/print/article/feature-refugee-roulette-disparities-in-asylum-adjudication/ (abstract)
- Bystranowski et al. 2021, anchoring meta-analysis, https://paloaltou.edu/resources/translating-research-into-practice-blog/anchoring-effects-might-have-undesirable-consequences-possibly-making-court-rulings-biased-or-erratic (abstract)
- China, 2010 rule on guiding cases, Article 7, as quoted in https://www.thepaper.cn/newsDetail_forward_10779179
- Federal Court of Justice, VI ZR 44/12 (2013), "ohne sie völlig auszuschließen", excerpt at https://dejure.org/2013,9245
- Draft amendment to China's Criminal Procedure Law, first reading 2 November 2026, "禁止有罪推定", https://www.news.cn/politics/20261102/1452905458b54c0c82f34c266eb35cd0/c.html
- 高度盖然性 and 高度可能性: summary of Wu Zeyong's article, https://www.aisixiang.com/data/68213.html

Common textbook knowledge, no source opened (reviewer: please check)
- Judges in England must follow higher courts unless the case can be distinguished; in England and the US the parties supply most of the evidence; the two families have been moving closer; China is often placed near the civil law family; in England the judge, not the jury, sentences

## Corrections to the direction brief

- The brief's chapter on damages is dropped, because the task's list of topics does not include it. Costs and settlement carry the money side.
- China's civil standard in the text of the rule is 高度可能性, not 高度盖然性.
- 疑罪从无 is not statutory wording; the rule is Article 200(3).
- R v Clark was quashed mainly because of undisclosed test results, not because of the statistics.
- "Hungry judges" is given with its critics; the page's lab makes a fall of about 13 points, not the 65 of the study, and says so.
- France is left out: its official site refused automated reading.
- Left out for lack of a source we could open: error rates in China or Germany; how often US settlement talks fail.

## Status 2026-12-24 (writer)

Written, not registered. Not independently reviewed.

## Status 2026-12-24 (reviewer)

READY. Read cold in both languages, then checked against the statutes, judgments, tables and papers above; labs recomputed with separate code.

Corrected:
- Hungry judges: "mostly not about hunger" and "was overestimated" went beyond the critics. Now: a good part may be unrelated, the chart probably overestimates the effect. Added Glöckner's own estimate (15 to 45 points) and both parts of the original authors' reply. The critics are not both in Israel, and their 15% and 35% come from 227 other decisions.
- Walsh et al. 2017: 11.6% is the authors' upper bound, so the page no longer sets it beside "at least 4.1%" as the same kind of figure.
- R v Clark: "very likely" grossly overstated, "in all probability" if fully argued (paragraphs 178 to 180).
- Chapter 7: the 2% floor is 10% times 20%; the text had implied that all of the 10% are errors.
- England: ten votes of eleven or twelve after at least two hours. Germany: §333, serious cases get review of law only. China, Article 201: the exceptions are not a closed list.
- Chapter 10 lab: the last value (29%, a drop of 15) was sampling noise at a position few sessions reach. More cases are now drawn and the last position is one that at least a tenth of sessions reach: 44% to 31%. A separate queue simulation in tests/models.cjs checks it.
- Germany: two professional judges are the normal case under §76(2) GVG, not an exception. The Crown Court plea rate now says what it counts.
- China's Criminal Procedure Law: a draft amendment is before the Standing Committee. **Recheck Articles 12, 51, 55, 56, 200, 201, 233, 237 when it passes.**

Not verified: the official text of China's 2010 rule, Article 7 (quoted word for word in two places); full texts of the papers listed as abstracts.

Verified-By: Claude Code subagent (claude-opus-5-6), independent review: text in both editions, main statutes, judgments and papers opened, all five labs recomputed separately, browser and canvas checks, labs at 320 px in both languages; no human or legal expert review
