# do-job-interviews-predict-performance: brief and evidence

Law of the page: **an interview is a measurement. Structure makes it a better one, the published size of the gain was marked down in 2022, and no version of it settles a single case.**

Built from round-6/BRIEFS-11-20.md, topic 15.

## For the registrar

- Fits the existing subtopic `psychology/individual` (one live page, `what-tests-measure`). page.json has every registry field except `status`: add "status": "live".
- Seven concepts: the brief's five, `small-bias-many-rounds` (chapter 8) and the frontier. Ids and aliases checked against site-registry.json by tests/models.cjs.
- **Order: register `when-crowds-are-wise` (release 32) first, with the alias move its own BRIEF names, then this page.** Chapter 7 links to `when-crowds-are-wise#ch4`; WRITER.md says a build stops at a link to an unregistered page. With both registered, in that order, on reg-repo be8432b3 (release 29) in a scratch copy: registry PASS, both --check OK, both model tests pass. Aliases were not checked against releases 30 to 32.
- `what-tests-measure#ch7` dates the 0.22 ability review 2023 (online), this page 2024 (journal issue): the same paper, 10.1037/apl0001159.
- The model test accepts a page without a status (draft) or with "live".

## Chapters

1 what a correlation means in people; 2 why confidence is not evidence; 3 what structure is, with an example; 4 what structure adds (lab); 5 the 2022 revision; 6 only the hired are seen (lab); 7 panel or separate rooms (lab); 8 bias (lab); 9 judgement or formula (lab); 10 frontier, December 2026; 11 three findings worth remembering (findings, not advice).

## Models

Settings are the page's own unless stated.

| Lab | What it is | Checked against (tests/models.cjs) |
|---|---|---|
| ch4 | mean of n answers: job skill, a lasting part that is not about the job, noise; two extra sources of luck (0.3 each) that structure removes | people answering questions, simulated |
| ch6 | hired by this interview or in another way; true correlation fixed at 0.42; seen correlation, correction with the study's own spread, correction with a borrowed factor | Sackett 2022 table 1 (ten cells); McDaniel's 0.37 to 0.51 and 0.27 to 0.38 with U = 1.47; simulated hiring |
| ch7 | mark = always shown + this conversation + this interviewer; panel shares the second part | Spearman-Brown by hand; simulated rooms; 1/likeness from when-crowds-are-wise ch4; "needed" checked by trying one fewer |
| ch8 | a constant handicap in independent rounds; bar set by the fairly marked group | simulated; also with 60% of the differences carried over (about 1.4) |
| ch9 | three signs with published mean validities, links ours; reader's, equal and learned weights | a simulated population of 300,000 |

Notes on choices:
- ch6 has no scatter plot and no slider for r: that lab belongs to `regression-correlation#step0` (and `what-tests-measure#ch7`). It shows ten score groups instead.
- ch6, "in another way": the other basis carries no information about performance beyond what it shares with the interview. That makes the correction with the own spread exact in both modes. Without it the green number would be off; the page says so.
- ch7 differs from `why-performance-ratings-go-wrong#ch3` (strictness, one kind of rater): here the question is one shared conversation against several. The authors' abstract says that panel figures leave out sources of error; the split into 0.44 + 0.30 + rest is our simplification, and the page says so.
- ch7 against `when-crowds-are-wise#ch4`: the same ceiling arithmetic; there the likeness of a crowd's errors is the slider, here one shared conversation is compared with several, from published agreements. The page names and links the connection.
- ch9, "learned rule": past employees in the model are not range restricted.

## Proposed edges (from > to : type)

- regression-correlation/regression-correlation > validity-shrinkage-correction : prerequisite (ch1, ch5)
- what-tests-measure/test-reliability-validity > interview-structure : prerequisite (ch4)
- range-restriction-in-hiring > validity-shrinkage-correction : prerequisite (ch5, ch6)
- numbers-lie/survivorship-bias > range-restriction-in-hiring : related (ch6)
- why-performance-ratings-go-wrong/interrater-reliability-ratings > rater-habit-in-interviews : prerequisite (ch7)
- bayes-updating (step 3) > rater-habit-in-interviews : applies (ch7)
- when-crowds-are-wise/correlated-errors-limit > rater-habit-in-interviews : applies (ch7: a panel is worth at most 1/0.54 = 1.9 separate interviewers)
- why-performance-ratings-go-wrong/halo-effect > interview-structure : related (ch4)
- why-we-believe-wrong-things/confirmation-bias > formula-vs-judgement : related (ch2, ch9)

## Pages that should link back

what-tests-measure (ch7, where structured interviews are named), why-performance-ratings-go-wrong (ch3 and ch8), regression-correlation (step 0), numbers-lie (c3), bayes-updating (step 3), how-courts-decide (ch7), when-crowds-are-wise (ch4, shared errors).

## Sources (all opened 2026-12-25)

Read in full or in the relevant parts
- Sackett, Zhang, Berry & Lievens 2022, doi 10.1037/apl0000994, read at https://gwern.net/doc/statistics/meta-analysis/2021-sackett.pdf . Tables 1, 2, 3 and 4 and the interview section: 0.28 > 0.37 > 0.51 and 0.21 > 0.27 > 0.38 for McDaniel 1994; U = 1.47 from 14 of 245 studies; observed means 0.32 and 0.13; revised 0.42 (SD 0.19, lower value 0.18) and 0.19 (SD 0.16, lower value -0.01); SD of 0.90 or more when r(z,x) is 0.5 or less and the selection ratio is above 0.1; job knowledge 0.40 (SD 0.13), work samples 0.33 (SD 0.09).
- Sackett, Zhang, Berry & Lievens 2023, doi 10.1017/iop.2023.24 (open access). ".42, plus or minus .24"; "we do not question range restriction formulas". Upper end 0.66 is printed there; the upper end 0.39 for unstructured interviews is our arithmetic.
- Schmidt & Hunter 1998, doi 10.1037/0033-2909.124.2.262, read at a public copy: 0.51 and 0.38, and the table notes.
- Dana, Dawes & Peterson 2013, doi 10.1017/S1930297500003612, read at https://gwern.net/doc/psychology/cognitive-bias/2013-dana.pdf . Study 1: 76 interviewers, 7 term grades, 0.65 / 0.61 / 0.31. Study 2: 8 grades, 0.37 / 0.26 / 0.28, no dilution. Study 3: 96 of 169 (57%).
- Kuncel, Klieger, Connelly & Ones 2013, doi 10.1037/a0034156, read at https://gwern.net/doc/statistics/prediction/2013-kuncel.pdf : 0.44 and 0.28 (9 samples for job performance; 0.40 for the rule after shrinkage to a new sample, table 2); 25 samples, 17 studies in all.
- Jabarian & Henkel, "Voice AI in Firms", https://arxiv.org/abs/2607.28222 , version of 11 September 2026: abstract, title page with the declaration of interest, introduction. Section 2.5 and 3.1: 67,056 randomised in three arms (AI 40,103; human 13,557; choice 13,396); 9.73% and 8.70%; employed after a month 5.89% and 4.98%. The firm is not named on our page.

Read in the relevant parts by the reviewer (open access)
- Ones & Viswesvaran 2023, doi 10.1017/iop.2023.43: about ability tests; it does not discuss interviews, and the page says "for mental ability tests".

Abstract only (open bibliographic record of each DOI)
- Oh, Le & Roth 2023, 10.1037/apl0001078; reply by Sackett and colleagues, 10.1037/apl0001116
- Huffcutt, Culbertson & Weyhrauch 2014, 10.1111/ijsa.12078 (0.71 and 0.70 for the two highest levels); 2013, 10.1111/ijsa.12036 (0.74 and 0.44)
- Campion, Palmer & Campion 1997, 10.1111/j.1744-6570.1997.tb00709.x; Levashina and colleagues 2014, 10.1111/peps.12052
- Quillian, Lee & Oliver 2020, 10.1093/sf/soaa026 (53%, 145%, 12 studies, over 13,000). The 2018 draft has other figures (52%, 128%, 8,300) and is not used.
- Koch, D'Mello & Sackett 2015, 10.1037/a0036734; Rivera 2012, 10.1177/0003122412463213; Behaghel, Crépon & Le Barbanchon 2015, 10.1257/app.20140185
- Hoffman, Kahn & Li 2018, 10.1093/qje/qjx042
- Review of 37 interview studies by construct 2024, 10.1111/ijsa.12494; ability tests in this century 2024, 10.1037/apl0001159

Second-hand: McDaniel, Whetzel, Schmidt & Maurer 1994, 10.1037/0021-9010.79.4.599, abstract read, figures from Sackett 2022.

## Left out

- Mean score differences between groups printed in Sackett's table: easy to misread as bias or as ability, and `what-tests-measure#ch10` compares no groups.
- A ranking of hiring methods; any test by brand; any employer's name.
- DeVaul 1987 (a medical school that admitted 50 rejected applicants): only the abstract, small, and about admission to study.
- Anonymous auditions: not interviews. Large résumé experiments: they stop at the first contact.
- How much structure reduces bias: no size could be read at a source.

## Reviewer first

Lab ch6 and chapter 5 (the correction), then chapter 8 (tone and sources), then the reading of 0.74 - 0.44 in chapter 7.

Status 2026-12-25 (writer): complete draft in both languages, tests written, not registered.

Status 2026-12-25 (reviewer): READY, after `when-crowds-are-wise`. Corrected: chapter 5 (what each correction did, by study set; the 0.70 and the 0.45 come from the same collection; Oh, Le and Roth's three points; "under 10%" is "about a tenth"); Kuncel's 0.40 for new people; the AI experiment's three groups, sample and country; the French experiment's random groups; chapter 8 states the model's assumptions; chapter 11 gives findings, no longer instructions; the chapter 9 law reports what the reviews found; lab 8 shows small numbers without false zeros; the 2023 quotation is attributed to 2023. Added: link to when-crowds-are-wise#ch4.

Not read beyond the abstract: Oh, Le & Roth and the reply (open copies refused the request), Huffcutt 2013 and 2014, Quillian, Koch, Rivera, Behaghel, Hoffman, Campion, Levashina, the two 2024 reviews. Schmidt & Hunter's 0.51 and 0.38 were checked through Sackett 2022, not at the paper itself.

Verified-By: Claude Code (claude-opus-5-6), independent review of text, sources, models and 320 px views in zh and en; no human expert
