# BRIEF: why-play-is-learning

Round 6, brief 31. Popular science, no guidance. Not reviewed by a developmental psychologist or an education researcher.

## Question and answer

**Question.** "Play is learning": what does the evidence show, and what does it not?

**Answer.** Split the slogan into three steps. (1) Children try things out while playing, and (2) they find out things on the spot: supported by experiments, mostly small. (3) They are better at something later because they played: weak, mostly links or small trials. The page questions its own slug: learning often happens during play, but the two words do not mean the same.

## Chapters and labs

| Ch | Question | Lab or figure |
|---|---|---|
| 1 | What counts as play | dg-spectrum, dg-rungs |
| 2 | Are children just messing about | lab: which lever does it (hidden rule, crossing out); dg-levers |
| 3 | Why they try less after being shown | lab: teach one thing or all (inference from what a teacher leaves out); dg-toy |
| 4 | Why small children are better at odd rules | lab: prior against evidence; dg-rule |
| 5 | Why childhood would be the time to try | lab: a learning trap, careful against curious; dg-candy |
| 6 | Why animals play | dg-animals |
| 7 | Pretend play | lab: three accounts, three kinds of study; dg-accounts |
| 8 | Free, guided, taught | dg-guided |
| 9 | Play in other societies | dg-share |
| 10 | Still disputed (December 2026) | dg-ledger |
| 11 | So, is play learning | four questions for the reader |

## For the registrar

- Category childhood, subtopic learning. REGISTRY.json has 7 concepts (6 and the frontier).
- Proposed edges, each with the chapter that carries it:
  - `bayes-updating` → this page: chapters 2, 3 and 4 use updating (links in chapters 2 and 4).
  - `bandit-arms` → this page: chapter 5 (exploring against exploiting).
  - `how-we-know-what-causes-what` → this page: chapter 7 (drawing lots; choice of comparison).
  - `how-to-read-a-medical-study` → this page: chapter 8 (small studies, publication bias).
  - `why-children-draw-that-way` ties in: chapter 7 (dual representation).
- `what-keeps-us-going` ties in: chapter 11 (doing a thing for its own sake).
- Pages that should link back: `bandit-arms`, `bayes-updating`, `why-children-draw-that-way`, `how-children-learn-to-talk`, `can-children-wait`, `what-keeps-us-going` (gamification is not play, chapter 1).
- **Order of release:** the page links to `why-babies-love-peekaboo#ch8` (chapter 2, release 33) and `does-praise-help-children#ch10` (chapter 8, release 34). Both must be live first; until then the build stops with "unknown page".
- Neighbours not linked: `how-children-learn-to-count`, `how-children-learn-to-read` (the text gains nothing), `how-children-read-minds` (chapter 7, not live).
- Search phrases, zh: 玩是学习吗, 孩子为什么爱玩, 过家家的好处, 自由玩耍, 玩中学, 引导式游戏. en: is play learning, why is play important for child development, benefits of pretend play, guided play vs direct instruction, learning through play evidence.

## Model settings that are the page's own

- Ch 2: four rules equally likely, no misfires; the random player picks each move a third of the time.
- Ch 3: 4 real functions among 12 things to try; 1 to 4 equally likely in the player's mind; the player stops below a 4% chance; "leaves some out" chance 0–50%; 2–10 tries.
- Ch 4: three looks a round; misfire 5–30%; under the common rule each block works with chance one half.
- Ch 5: four kinds equally likely, +1 or −c stars; the careful player never retries black. Averages are exact, thin lines are seeded runs.
- Ch 7: every true difference 0.5 SD; standard error √(2/n); one account true at a time. "Watch" gives 0.5 under all three.

## Differences from the brief

- The title is a question in both languages; the slug is unchanged.
- The 2026 paper on passing on rules or answers (Perez and Derex) is about adults assigning rooms, not children or play. The page says so.
- No surprise lab: peekaboo owns it. No sample-size lab: neighbours own it.
- Lucas 2014 is told with details from Gopnik 2020, and the page says so.
- Mainland China: almost nothing found; the page says so.

## Source log

**Full text read:** Bonawitz 2011 (author manuscript); Schulz and Bonawitz 2007, Yu 2018 and Liquin and Gopnik 2020 (preprints on OSF); Wente 2019 (author manuscript, Edinburgh); Weller 2020; Stahl and Feigenson 2015 (author manuscript); Zosh 2018; Gopnik 2020; Blanco and Sloutsky 2021 (author manuscript); Giron 2023; Allison 2020 (otters); Skene 2022; Lancy 2007; Lew-Levy 2017 and 2022; Perez and Derex 2026; article 31 of the Convention, on the UNICEF page.

**Abstract only:** Cook 2011; Lucas 2014; Gopnik 2017; Weisberg 2013; E. Schulz 2019; Meder 2021; Bijlsma 2022; Pellis and Pellis 2007; Lillard 2013; Thibodeau 2016; Fisher 2013; Boyette 2016; Haight 1999; Shneidman 2016.

**Title only:** none.

**Second-hand:** Sharpe 2005 (meerkats) and the pig study, in Weller 2020; the !Kung expression (Bakeman 1990) and the India and Guatemala mothers (Göncü 2000), in Lancy 2007; Mikea and Okavango play, in Lew-Levy 2017.

Notes: Bonawitz 2011 names the Museum of Science, Boston, in its acknowledgements, and gives no share of baseline children who found the squeaker. Skene 2022 was funded by the LEGO Foundation ("unrestricted donation"); 38 of 39 studies high risk of bias, the other "unclear"; publication bias test p = .03. The prosocial row (1.25, −1.51 to 4.01, 38 children) is in the caption of figure 9, not drawn.

## Left out

Screen games, playgrounds and risky play, recess and school policy, play therapy, developmental conditions, toy choice, Piaget and Vygotsky, the decline of free play.

## Status 2026-12-25 (writer)

Draft complete, not registered. Checks: `tools/diagrams.cjs`, `build-pages.cjs --check`, `tests/models.cjs`, `tests/browser.cjs --sweep`.

## Status 2026-12-25 (reviewer): READY

Corrected against the papers: Schulz and Bonawitz (numbers, one experiment, not "several"), Stahl and Feigenson (40 babies in the exploring part, not 110), Bonawitz (play time in all four groups; no reliable difference in play time in experiment 2; Boston), Wente (Peruvian adults were university students; the American difference is on the common rule), Liquin and Gopnik (a loss is blamed on colour or pattern; adults still earned more stars), Yu (what the unknowing questioner changed), Lillard (reasoning may still just go along), Haight (using objects is shared, their centrality varies), Lew-Levy 2017 (target games fade, not grain pounding), Skene (3,893 children in all 39 studies; the size split covers 30 studies against any comparison). Weisberg's two objections are now told from the abstract. Title, description, lead and three headings no longer presuppose a benefit.
Not opened (closed or refused to automated reading): Cook, Lucas, Gopnik 2017, Bijlsma, Shneidman, Meder, E. Schulz, Fisher, Thibodeau, Boyette, Haight, Lillard, Weisberg, Pellis; worded from the abstracts. Zosh 2018 was not reopened.
Verified-By: Claude Code (claude-opus-5-6), independent review: text zh and en, sources named above, models by separate code, tests, figures and labs at 320 px
