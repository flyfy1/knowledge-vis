# BRIEF · what-couples-arguments-predict

Question: watch two people argue for fifteen minutes. Can you tell whether they will split up?

Reader: any adult; no statistics needed. Research, not counselling: no quiz, no score, no diagnosis. Wording fits any couple; "husband", "wife", "women" and "men" appear only where a sample or a finding is described that way.

## Chapters

1. Where "90% accurate" comes from (Figure 1)
2. The four horsemen and 5 to 1 (Figure 2)
3. Fitted and new couples (lab 3, Figure 3)
4. Base rates (lab 4, Figure 4)
5. Forty-three data sets, and other studies (Figure 5; returns to chapter 3's missing step)
6. Which comes first (lab 6, Figure 6)
7. One chases, one retreats (lab 7, Figure 7)
8. Small things, money, tiredness, stress (Figure 8; returns to chapter 6's third story)
9. Therapy and courses (lab 9, Figure 9; returns to chapter 6's question)
10. Repair, apology, trust; the safety passage (Figure 10)
11. The frontier and what to take away

## Models and their settings (all settings ours unless a source is named)

- Lab 3: n couples, p normal measurements, share b who divorce, one real signal of d standard deviations. Linear discriminant with the cut halfway between the two group means. New-couple shares are exact given the fitted weights; readings average 40 to 300 fits. Defaults 60, 20, 30%, 0. The cut is halfway between the groups; with a cut chosen for the highest total (`aware`) the 300-couple case reaches 73% instead of 67%. "Tuned to the 2001 fall": 204, 86, 18%, 1.05; n and b come from the paper's table, p and d were tuned to match. The paper started from 16 candidate items, kept 8 by backward stepwise selection and chose its cut on the same half; the model has none of that. With 50 measurements it falls only from 83% to 67%.
  Checked by: least squares of a 0/1 outcome solved by Gauss-Jordan with another generator and real new couples; expected R² = p/(n−1); exact mean of the fitted squared distance (n−2)/(n−p−3)·(d² + pn/(n₁n₀)); on noise the predictive value equals the base rate.
- Lab 4: two-by-two arithmetic. Checked by counting couples one at a time and by the 43% printed in Heyman and Slep and in Slate (128 of 296). The "2001 formula, at 16%" button uses the paper's Table 3 (17/64/20/130: 45.95%, 67.01%, 20.99%).
- Lab 6: two variables, four visits, correlation −0.25 at every visit in all four settings; stabilities 0.6 and 0.45; arrows 0.08 by default. The third setting has a lasting common pressure (loadings ∓0.5) and no arrows. Checked by a separate simulation and regression. The published 4 and 5 of 12 significant tests lie inside the model's binomial range at the published median strengths. The paper used path models; we use regression on one gap at a time.
- Lab 7: probit with strength k = 1 for minding more, 33% mislabelled topics (Crenshaw's "one third" of conversations), 70% of topics A's (ours). Crenshaw found only mixed evidence on direction, so the reader picks it: total 70% if "B's" topics are mislabelled, 48% if "A's" are, 55% if both, 64% if none. Checked by simulating single conversations.
- Lab 9: two normal curves d apart. Checked by the trapezoid rule and by the trial's own 42.8% (model 42%).

## Proposed edges

- overfitting > divorce-prediction-crossvalidation : applies (ch3)
- numbers-lie/base-rate-neglect > divorce-prediction-crossvalidation : applies (ch4)
- bayes-diagnostics/positive-predictive-value > divorce-prediction-crossvalidation : applies (ch4)
- regression-correlation > gottman-four-horsemen-ratio : prerequisite (ch2)
- how-we-know-what-causes-what/confounding-causal-diagram > couple-communication-direction : applies (ch6)
- how-we-know-what-causes-what/statistical-power-replication > couple-communication-direction : applies (ch6)
- couple-communication-direction > demand-withdraw-pattern : related (ch7)
- why-we-choose-badly/behavioural-replication-record > couple-communication-direction : related (ch8, depletion)
- prisoners-dilemma > trust-repair-deception : related (ch10)
- couple-communication-direction > couples-research-frontier : related (ch11)

## Pages that should link back

overfitting (divorce prediction as a case), bayes-diagnostics (step 3), what-stress-does (ch5, stress carried home), why-we-believe-wrong-things (ch6, hindsight), how-we-know-what-causes-what (ch6, weak arrows), why-we-go-along (sibling).

Raw relative links, because these pages are live but not in this clone's registry: what-stress-does (#ch5, #ch7), why-we-believe-wrong-things (#ch1, #ch6). The build warns "not a live page" for them. The registrar should confirm them after merging.

## Sources (all retrieved 2026-12-23)

Read in full or in the relevant parts
- Heyman & Slep 2001, doi 10.1111/j.1741-3737.2001.00473.x, https://pmc.ncbi.nlm.nih.gov/articles/PMC1622921/ (full text read by the reviewer): 1985 National Family Violence Survey, telephone, cross-sectional. Unit: individual respondents (about two thirds women), not couples. 176 divorced in the past two years, plus the 176 highest and 176 lowest in disagreement among the married or cohabiting; split at random; 60 and 62 dropped for missing data. Tables 34/18/3/149, 17/42/20/123 and, at 16%, 17/64/20/130 (PPV 20.99%; the "89.71% correct" printed under Table 3 repeats Table 1 and cannot be right). No recorded arguments. Also the source for the 16% (Clarke 1995), the 80/80 to 43% sum, and how Gottman et al. 1998 chose couples for prediction (divorced plus happiest and unhappiest, n = 60; Abraham says 57).
- Gottman & Levenson 2000, doi 10.1111/j.1741-3737.2000.00737.x, https://bpl.studentorg.berkeley.edu/docs/61-Timing%20of%20Divorce00.pdf : 79 couples, 22 divorced; 93% model includes satisfaction and thoughts of dissolution; negative behaviour with early, lack of positive affect with later divorce.
- Joel et al. 2020, PNAS, doi 10.1073/pnas.1917036117, https://natalieorosen.com/wp-content/uploads/2021/05/Joel-et-al.-2020-PNAS-machine-learning.pdf : 43 data sets, 29 laboratories, 11,196 couples, 86 authors; 45/18%, 21/12%; no analysis of change above 5%; 6,298 couples from Supporting Healthy Marriage. Quality, not divorce.
- Lavner, Karney & Bradbury 2016, doi 10.1111/jomf.12301, PMC4852543 (via NCBI's API): 431 couples, 76% Hispanic; negativity: 5 of 12 and 4 of 12 lags, medians .09 and .06; "neither pathway was particularly robust".
- Karney & Bradbury 2020, doi 10.1111/jomf.12635, PMC8186435 (same route): also the source for Ross et al. 2019, which we did not open.
- Crenshaw et al. 2021, doi 10.1037/fam0000782, PMC7891293 (same route): one third of tasks.
- Gottman 1993, A theory of marital dissolution and stability, https://www.johngottman.net/wp-content/uploads/2011/05/A-theory-of-marital-dissolution-and-stability.pdf : correlations of each behaviour with divorce; 5:1 in all three stable types, 0.8:1 in unstable couples; anger not predictive.
- Schweitzer, Hershey & Bradlow 2006, doi 10.1016/j.obhdp.2006.05.005, https://faculty.wharton.upenn.edu/wp-content/uploads/2014/06/Promises-and-Lies.pdf : 262 people, $6 tripled, $0 twice then $9 five times; promise +.58 in round 3, .003 in the long run; apology .06 and .02, not significant; deception −.37 in the long run.
- Finkel et al. 2013, doi 10.1177/0956797612474938 (PDF at sparq.stanford.edu): 120 couples. We searched for a replication and found none.
- Supporting Healthy Marriage, 30 months, https://www.mdrc.org/sites/default/files/shm2013_30_month_impact_reportrev2.pdf : 0.13; 42.8 and 47.3% (−0.09); 81.5% and 81.5%; $9,100; violence screened out.
- Building Strong Families, 36 months, summary, https://www.mdrc.org/sites/default/files/bsf_36_mo_impact_exec_summ_0.pdf : 5,102 couples; 57 and 60% (marginally significant); violence screened out.
- Copen et al. 2012, NCHS report 49, http://www.healthymarriageinfo.org/wp-content/uploads/2017/12//First-marriages-in-the-US-2006-2010.pdf : women, intact after 5, 10 and 20 years 0.80, 0.68, 0.52; degree 78% at 20 years. "Disruption" covers more than legal divorce, so the page says "break up".
- L. Abraham, Slate, 8 March 2010, https://slate.com/human-interest/2010/03/a-dissection-of-john-gottman-s-love-lab.html : 57 couples, 16%, 128 of 296.
- Gottman Institute research FAQ, https://www.gottman.com/about/research/faq/ : six of seven studies predictive, the first post hoc; claims replications by others; traces the 94% to Buehlman, Gottman & Katz 1992, whose title calls it an oral history interview. We found no published reply to Heyman and Slep; the page does not claim there is none.

Abstract only
- Stanley, Bradbury & Markman 2000 (10.1111/j.1741-3737.2000.00256.x); the reply by Gottman et al. (10.1111/j.1741-3737.2000.00265.x) exists but has no abstract and was not read
- Gottman & Levenson 1992 (10.1037/0022-3514.63.2.221); Gottman et al. 1998 (10.2307/353438)
- Kim, Capaldi & Crosby 2007 (10.1111/j.1741-3737.2006.00343.x); Birditt et al. 2010 (10.1111/j.1741-3737.2010.00758.x), self-reported behaviour; Lavner & Bradbury 2012 (10.1037/a0025966); Rogge & Bradbury 1999 (10.1037/0022-006x.67.3.340); Amato & Hohmann-Marriott 2007 (10.1111/j.1741-3737.2007.00396.x)
- Christensen & Heavey 1990 (10.1037/0022-3514.59.1.73); Heavey et al. 1993 (10.1037/0022-006x.61.1.16); Papp, Kouros & Cummings 2009 (PMC3218801); Baucom et al. 2010 (10.1037/a0019717); Christensen et al. 2006 (10.1111/j.1741-3737.2006.00311.x); Rehman & Holtzworth-Munroe 2006 (10.1037/0022-006X.74.4.755); Schrodt et al. 2014 (10.1080/03637751.2013.813632)
- Papp, Cummings & Goeke-Morey 2009 (10.1111/j.1741-3729.2008.00537.x); Dew et al. 2012 (10.1111/j.1741-3729.2012.00715.x)
- Buck & Neff 2012 (10.1037/a0029260); Story & Repetti 2006 (10.1037/0893-3200.20.4.690); Gordon & Chen 2014 (10.1177/1948550613488952); Wilson et al. 2017 (10.1016/j.psyneuen.2017.02.015); El-Sheikh et al. 2015 (10.1037/fam0000083)
- Roddy et al. 2020 (10.1037/ccp0000514); Christensen et al. 2010 (10.1037/a0018132); Hawkins et al. 2008 (10.1037/a0012584); Arnold & Beelmann 2019 (10.1111/fare.12325), low-income couples only; Doss et al. 2016 (10.1037/ccp0000063) and 2020 (10.1037/ccp0000479); Hatch et al. 2022 (10.1111/famp.12710); Williamson et al. 2016 (10.1037/ccp0000056)
- Overall & McNulty 2017 (10.1016/j.copsyc.2016.03.002); Salvatore et al. 2011 (10.1177/0956797610397055); Fehr et al. 2010 (10.1037/a0019993); McNulty 2011 (10.1177/0146167211407077); Karakurt et al. 2016 (10.1111/jmft.12178)

Help lines
- WHO, https://www.who.int/news-room/fact-sheets/detail/violence-against-women (definition)
- US: https://www.womenshealth.gov/relationships-and-safety/get-help (1-800-799-7233)
- UK: https://www.gov.uk/guidance/domestic-abuse-how-to-get-help (0808 2000 247; 0808 801 0327)
- China: http://chinapeace.gov.cn/chinapeace/c100007/2020-11/25/content_12418865.shtml (110 and 12338, protection orders; site of the Central Political and Legal Affairs Commission); http://fl.hanzhong.gov.cn/hzsfl/fnwq/202401/ea06d6e5fd91406496b1e41c82973f78.shtml (12338 is the national number of the women's federation; mobiles there need the area code); https://www.chinanews.com.cn/sh/2024/02-29/10171622.shtml (110; protection orders)
- Taiwan: https://www.mohw.gov.tw/cp-88-233-1-48.html (113, 24 hours). Singapore: https://www.msf.gov.sg/what-we-do/break-the-silence (1800-777-0000). Australia: https://1800respect.org.au/ (1800 737 732, 24 hours)
- https://www.nomoredirectory.org/

Left out: 5.76/5.82 and 30:1 ratios (second-hand only); early against late divorce by type of affect; the Army course trial (an effect at one site only); the US hotline's advice against joint counselling (its page refused us; Karakurt is cited instead); PACT and other single programmes. Searched for and not found: a trial of raising the 5:1 ratio; a study of time of day; a trial of postponing an argument.

## Status 2026-12-23 (writer)

Draft complete in both languages; not registered. Checks and open points are in the writer's report.

## Status 2026-12-23 (reviewer)

READY. Main corrections: Heyman and Slep read in full (survey respondents, no recorded arguments, no follow-up; 21% at a 16% divorce rate replaces our own 26%); the tuned preset labelled; lab 7 lets the reader choose the direction of mislabelling; the 1998 and 2000 Gottman studies described more exactly, with the exchange of 2000; 12338 and three more help lines added from official pages. Opened only as abstracts: see above.

Verified-By: Claude Code (claude-opus-5-6), independent reviewer session, not the writer; scope: both languages, key sources, models recomputed with separate code, help lines, browser and canvas checks; no human expert

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Ch10: the evidence on couples therapy is reported, without "first step".

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
