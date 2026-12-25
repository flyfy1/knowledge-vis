# BRIEF · childhood/mind/how-children-read-minds

孩子什么时候懂得别人在想什么？从撒谎说起 / Theory of Mind: When Do Children Understand What Others Think? Brief 9 of
kg-1222/round-6/BRIEFS-01-10.md; rules in round-5/WRITER-COMMON.md and WRITER.md (health rule). Written by Claude Code (claude-opus-5-6).

Question: why does a three-year-old think you know what they know? Answer: that someone holds an idea which doesn't match the facts takes
working out; on the usual test most children begin to be right between three and five, in steps whose timing depends on child, place and question.

## For the registrar

- `page.json` has no category, path, tags or status: take them from REGISTRY.json. 5 concepts plus the frontier; ids and aliases checked
  against site-registry.json and atlas/data.js by tests/models.cjs.
- **Publishing order:** links now use `[[...]]`, so these three must be registered first, or in the same release before this page:
  `what-is-common-knowledge` (ch1 → #ch8), `why-babies-love-peekaboo` (ch4 → #ch4), `does-birth-order-shape-personality` (ch9 → #ch8, release 30).
  `repo` itself can't build this page until then ("unknown page"); the reviewer built it in a scratch copy with the three registered.

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| false-belief-task > theory-of-mind-steps | foundation | ch3: false belief is one step of five |
| false-belief-task > implicit-false-belief-dispute | contrast | ch4: asked, or eyes watched |
| intellectual-visual-realism > false-belief-task | contrast | ch1–2: what I know against what is seen from there |
| bayes > rational-theory-change | foundation | ch5: odds of two theories |
| simplicity-model-choice > rational-theory-change | application | ch5: the extra unknown costs something |
| false-belief-task > lying-development | application | ch6: the listener must believe something false |
| regression-correlation > lying-development | application | ch7: what r = 0.17 is worth |
| delay-of-gratification-task > lying-development | contrast | ch6: the same "don't touch, I'm leaving" set-up |
| machine-consciousness-question > social-cognition-frontier | contrast | ch10 |
| animal-communication-frontier > social-cognition-frontier | contrast | ch10 |

### Pages that should link back here

- why-children-draw-that-way (ch3, seeing from another place) → #ch1
- how-children-learn-to-talk (ch5, conversation) → #ch9
- can-children-wait (ch1 or ch6) → #ch6
- bayes-updating (step 2) → #ch5
- do-animals-have-language (ch10) → #ch10
- what-is-common-knowledge (ch8, layers) → #ch1; why-babies-love-peekaboo (ch4, looking time) → #ch4

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | Independent check |
|---|---|---|---|
| 1 | Who thinks the ball is where? | four beliefs, changed only by a witnessed move | beliefs worked out afterwards from the written history, 4,000 random stories |
| 2 | Same children, different question | published logistic line and odds ratios (Wellman et al. 2001), one change at a time | the percentages the paper prints at 44 months, its odds per year; bisection for the 50% age |
| 3 | If children slip up, can you still see the stairs? | all 32 answer patterns summed | 200,000 drawn children per setting; coin-tossing by counting patterns |
| 5 | Which idea explains more? | marginal likelihoods of Goodman et al. (2006), their priors and their mix of trials | 3 million weighted random draws, seven settings including late rounds |
| 7 | Two children. Which one lied? | correlated normals, lying as a cut-off | 400,000 children with a shared cause; the pairs the lab really deals; r = 0 and r near 1 |

Thirteen diagrams from tools/diagrams.cjs, all original vector art. Figures 2, 3, 8, 10 and 11 are drawn to scale from published numbers; the
rest are illustrations.

The check of chapter 5 caught a real error while writing: a first integration by equal-probability points put the change of lead at round 7; the
corrected one and the random draws agree on round 6. The paper shows the crossing in a figure but prints no round, so 6, 2 and 13 are this page's.

## Inputs chosen, not sourced

- ch1: Bo never notices the window; nobody is told, guesses or forgets.
- ch3: children spread evenly over steps 0–5; one slip rate for all tasks; 4% and 30% as opening values.
- ch5: slider ranges. The 20 : 6 : 1 mix and the priors are the authors'; they call the mix an assumption about experience, not a measurement.
- ch7: normal score and tendency, one cut-off. 64% deniers from Talwar & Lee 2008, r = 0.17 from Sai et al. 2021: different samples put together.
  r is applied to the tendency; applied to the yes/no answer the hit rate is 60%, not 58% (said on the page).

## Differences from the brief

- Autism: kept as one short bullet in ch10 (the claim, the criticism by autistic people and researchers, no use for judging anyone). The reviewer
  took it out of the ledger figure, the frontier concept's description and the search aliases. No "deficit" wording, also not for deaf children.
- No age table, no milestones, no advice, no "ask a doctor". Chapter 11 is about reading claims. The hero asks readers not to test a child.
- Pass rates per task of the 2004 scale are not given: only the abstract was read. The moral-stories study is left out.

## Source log (opened December 2026)

Read in full: Wellman, Cross & Watson 2001 (colorado.edu PDF); Ghrear et al. 2021 (PMC7894954); Wellman, Fang & Peterson 2011 (PMC3089683);
Goodman et al. 2006 (cocolab PDF); Talwar & Lee 2008 (PMC3483871); Evans & Lee 2013 (PMC3788848); Ding et al. 2015 (PMC4636928); Smith, Blake &
Harris 2013 (PMC3603928); Zhao et al. 2021 (PMC8703068, abstract and method); Gernsbacher & Yergeau 2019 (PMC6959478); Milton 2012
(kar.kent.ac.uk/62639); Poulin-Dubois et al. 2018, reply (Göttingen PDF).

Abstract only (Europe PMC): Keysar 2003; Birch & Bloom 2007; Ryskin & Brown-Schmidt 2014; Wellman & Liu 2004; Shahaeian 2011; Liu 2008; Petrović
2026; Onishi & Baillargeon 2005; Southgate 2007; Kulke 2018; Schuwerk 2018; Barone 2019; Kampis 2021; Tebbe 2025; Sai 2021; Tan 2026; Saçkes 2026; Talwar 2007;
Warren 2012; Warneken & Tomasello 2006; Blake 2015; Milligan 2007; Devine & Hughes 2018; Hofmann 2016; Gerson 2026; Bloom & German 2000; Schidelko
& Rakoczy 2025; Strachan 2024; Call & Tomasello 2008; Krupenye 2016; Wellman 2006. Reviewer also read: Kulke 2018, methods; Gerson 2026, funding.

Second-hand: Wimmer & Perner 1983 (abstract as shown by PsychTable, a third party); Baron-Cohen, Leslie & Frith 1985 (through Gernsbacher &
Yergeau); Baillargeon, Buttelmann & Southgate 2018 (the defenders' case, through the reply to it); the 80% and 68% (reported in Wellman 2011);
ManyBabies 2: preprint x4jbm version 4 (May 2026, read in its main parts) and the project page. The page says 45 labs; the preprint has 521 toddlers
in 37 labs, 703 adults in 34, 47 in all. No journal version found on 25 December 2026; its false-belief stage is with adults and unfinished;
recheck when the article is out.

Status 2026-12-25 (writer): not registered; no doctor or psychologist has read it.

Status 2026-12-25 (reviewer): READY. Corrected: ManyBabies 2 (preprint instead of web page; labs; strength of evidence); the 2018 repeat of four tasks tested
adults; Mattel paid for the 2026 doll study; autism shortened; ch5 numbers named as the page's (the paper's Figure 3 also crosses between 5 and 6);
ch7 lab says on the canvas that 0.17 and 64% come from two studies; claims beyond the abstracts cut (2000, 2003, 2006, 2021, 2024). Open: the 68% of 92
Chinese children is second-hand, and the 2006 abstract gives 140 children; Liu 2008 only as an abstract (no free copy opened).
Verified-By: Claude Code (claude-opus-5-6), independent reviewer: sources reopened, models recomputed with separate code, page checks run
