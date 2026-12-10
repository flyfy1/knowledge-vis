# Child development and parenting series (儿童成长与养育) — design

Designer: Claude Code (claude-fable-5-2), 2026-12-10. Status: plan only. No essay is written, no site file is
touched. This file is the brief the team lead runs from; it follows the format of
`specs/essay-briefs/TASK-graph-r3.md` §4 and the rules of `specs/essay-briefs/TASK-econ-series.md` line 483.

Request (owner, 2026-12-10): open a topic on children: how children are raised and taught, and what goes on in
a child's mind. Long, detailed explanatory essays; quality first. Readers are Chinese-speaking parents first;
English is the second edition.

Priority used for ordering: parents of children aged about 2 to 6, and within that, behaviour, emotion,
language and drawing. This file is public (the repo is on GitHub). Nothing about any real family belongs in it,
in any BRIEF.md, or in an essay.

**What is verified in this file.** The house-style section (§1) is read from `origin/main` at `51cdd9c3`. The
source lists in §3 are written from the designer's memory of the literature. A source marked ✓ had its headline
numbers confirmed by a web search on 2026-12-10 (secondary pages or abstracts, not the full paper). Everything
else is **designer-unverified: the writer must open the source before using it**, and no number in this file may
be copied into an essay without that. Where I searched and could not confirm a number, the entry says so.

---

## 1. House style a new essay must meet

Read: `AGENTS.md`, `WORKFLOW.md`, `AUTHORSHIP.md`, `HANDOFF.md` part 1, `specs/essays.md`,
`specs/essay-briefs/STANDARD.md`, `BRIEF-COMMON.md`, `REVIEW-COMMON.md`, `specs/site-template.md` §9a,
`templates/layouts/essay.html`, and the latest round's rule files in `.agent/econ-graph-r2/` (COMMON, WRITER-NEW,
REVIEWER, TRANSLATOR). Reference essays measured on `origin/main`:

| Essay | zh source (chars) | en (words) | Chapters | Labs | Diagrams |
|---|---|---|---|---|---|
| `psychology/decision/why-we-choose-badly` (closest in kind: social science with a replication record) | 27,408 | 11,949 | 9 | 7 | 8 |
| `investment/basics/why-markets-go-mad` | 24,973 | 10,558 | 12 | 8 | 9 |
| `chemistry/matter/why-atoms-stick-together` (the longest) | 31,950 | 14,273 | 11 | 11 | 12 |
| `arts/colour/what-colour-is` | 24,245 | 10,896 | 8 | 7 | 7 |

**Length target for this series:** 26,000–32,000 characters of `content.zh.md`, 11,000–14,000 English words,
9–11 chapters, 5–7 labs, 8 or more static diagrams.

**Structure (STANDARD §1, §5).**
- One question in the hero; every chapter answers part of it. The lead paragraph lists the chapters.
- A `.note` paragraph says the essay was written by an AI, that each model is a toy, what the reader should know
  first, and which ideas are owned by other pages and only linked.
- A chapter is: a one-sentence law (`.law`), an everyday case or the landmark study told concretely (who, when,
  how many, what was measured, the numbers), a static diagram where a structure is introduced, a lab with a
  "how" line (what to drag, what to watch), prose that names what the reader saw and gives the standard term,
  and a closing `.take` paragraph stating what the model leaves out.
- At least two later chapters reuse an earlier model by name.
- A chapter near the end asks which findings held up (the ledger in why-we-choose-badly ch7: 站住了 / 缩小了或有条件 /
  没有重现). Then a frontier chapter with every fact dated and sourced, split into 已确立 / 已演示 / 某方声称. The last
  chapter is something usable, not a recap, and is not registered as a concept.

**Figures and interaction.**
- A lab is a real model: evolving state or an exact solution, a parameter the reader owns, a result the prose
  did not give away, defaults that already show the effect. "A slider that only scales bars does not count";
  invented formulas are listed as a weakness (STANDARD §6). The accepted pattern in social science is the one
  in why-we-choose-badly: a standard formal model fitted to published numbers (Madrian–Shea 37% / 86%), or an
  exact calculation (Miller–Sanjurjo by enumeration), or an experiment the reader takes and is scored against
  the published result.
- Every number in the prose comes from `models.js` through `bindings.cjs` (`{=name}`) and is pinned by
  `tests/models.cjs`, which derives it from the model, not from a literal.
- Readouts are DOM tiles; a live `.say` sentence (aria-live) interprets the current state; canvases carry axis
  names and a few labels only, drawn only while on screen, and jump to the final state under reduced motion.
- Diagrams: inline SVG partials in `figures/dg-*.html`, labels from the content files in both languages, to
  scale and pinned, or captioned 示意，不按比例.
- No raster images, no libraries, no CDN. 48 px targets, 4.5:1 contrast, no overflow at 1280 / 390 / 320.

**Files (template essay, the only form for new essays).** `content.zh.md`, `content.en.md`, `page.json`
(`"layout": "essay"`, no `"status"` while a draft), `page.css`, `figures/`, `models.js`, `app.js`,
`bindings.cjs`, `REGISTRY.json`, `BRIEF.md`, `tests/models.cjs`, `tests/browser.cjs`. `index.html`, `copy.*.js`
and `refs.json` are generated by `node scripts/build-pages.cjs <dir>`. Cross-links are `[[slug#chN|text]]` and
resolve only to live pages; an unregistered sibling is named in plain text and listed in BRIEF.md.

**Sourcing.** BRIEF.md lists every real-world figure with its source and what was and was not checked. Contested
claims carry a condition or a confidence label. No medical, legal or financial advice: explain mechanisms and
say so once.

**Review gate.** A different Opus session reads the Chinese cold as a reader, re-derives two or three numbers
per model with its own script, checks that the tests derive rather than repeat, opens sources itself, compares
English with Chinese for meaning, fixes what it finds, and signs BRIEF.md with `Verified-By`. An unreviewed
essay does not go live. Since 2026-11-25 acceptance is light (one desktop and one phone screenshot) but the
structural checks are full: `build-pages --check`, the page's tests, valid `page.json`, no console errors, no
edits to shared files, `node tests/google-analytics.cjs`.

**Registration.** One registrar, serially, three steps: essay commit (Built-By must start with Claude), the
registration commit (page.json `status: live`, `build-registry`, provenance, site-nav, atlas import and
hand-written edges, search index, thumbs and `build-home`), then the label repoint and cache-key bumps.

---

## 2. Placement

**Decision: a new category `childhood`, not a branch of psychology.**

Facts that decide it:

- The owner asked for a topic of its own. A category with five or more live pages becomes a picture tile on the
  home page (`scripts/build-home.cjs`, `TILE_MIN = 5`); a subtopic never does. Under `psychology/development`
  the ten essays would triple that category and still have no entry of their own.
- Half the series is not psychology: language acquisition, neuroscience, education practice, paediatric guidance.
- The cost is small: one row in `KNOWLEDGE_CATEGORIES`, three in `KNOWLEDGE_SUBTOPICS`, a
  `childhood/index.html` redirect, one `FAMILY` entry, one region mapping (§5.5). A grep of `scripts/`, `tests/`
  and the shared runtime files on `origin/main` found category ids hard-coded in only two places,
  `scripts/atlas-regions.cjs` and `scripts/build-home.cjs`; the other hits are page paths in tests.
- The atlas does not need a new region. `psychology` maps to the `life` region (生命与生态) by default in
  `scripts/atlas-regions.cjs`, and the two live psychology essays sit there. `childhood` joins the same region.

| Item | Value |
|---|---|
| Category | `childhood` · 儿童成长与养育 / Childhood & Parenting |
| Subtopics | `mind` 孩子的心智 / How Children Think and Feel · `learning` 语言、画画与玩 / Language, Drawing and Play · `parenting` 养育与管教 / Raising and Teaching |
| Folder | `childhood/<subtopic>/<slug>/` |
| Stage | `senior` (as the psychology essays; no prerequisite beyond school maths) |
| Atlas region | `life` (add `"childhood"` to that group's `categories` in `atlas/graph/groups.json`) |
| Home family colour | amber, with `psychology` (`FAMILY` in `scripts/build-home.cjs`) |
| Kicker | 儿童成长与养育 · <子主题> · 一篇可以动手的长文 |

Until five essays are live (after wave 2) the category shows as a text link under 还有 / Also on the home page.
That is expected.

**Atlas index budget.** `atlas/atlas-index.js` is 148,953 bytes on `origin/main` against the enforced 160,000:
about 11,000 free. The local working tree, where another round is in flight, measured 141,457 on 2026-12-10
(about 18,500 free), but that is uncommitted. At 105–130 bytes per concept the series fits only if it is small. So: **at most 6 owned concepts per essay plus the frontier concept** (not the usual
8–9), 68 concepts as briefed, about 7–9 KB for ten essays. The registrar measures the file after each wave. Wave 1
(20 concepts, about 2.6 KB) fits. If less than 4 KB is free before wave 3, the lead decides on compression
first; this plan does not raise the limit.

---

## 3. The series

Ten essays, ordered by usefulness to a parent of a 2-to-6-year-old, then two queued. Each brief gives: the one
question; the chapter ladder; the labs with the published anchor each must be fitted to and what
`tests/models.cjs` pins; sources; where the evidence is contested; myths to correct; owned concepts (`+` = new
id) and existing atlas nodes to link. Every existing id below was checked against `atlas/data.js` on
`origin/main`.

Rules for every essay here, on top of §1:

1. **A lab needs its anchor.** Each lab below names a published dataset or a standard formal model. The writer's
   first task is to open the anchor and extract the numbers. If the anchor cannot be obtained or does not say
   what this file assumes, the lab becomes a diagram captioned as schematic, or is cut; it is never shipped as a
   model with invented parameters. Say so in the report.
2. **Ownership is exclusive** (§3.13). A concept owned elsewhere gets at most a three-sentence recap and a link.
3. **The evidence ledger chapter is mandatory** and names effect sizes in plain units (§4).
4. **The last chapter is 在家里这意味着什么**: what the evidence supports, what it does not settle, and when to ask a
   professional. Written as options with their costs, not instructions (§4).
5. The chapter ladders are a planning pass. A writer may reorder, merge or replace chapters to make one
   argument, and reports what changed and why.

### 3.1 E1 · `childhood/mind/why-children-melt-down/`

**孩子为什么会崩溃大哭，大人能做什么 / Why Small Children Melt Down, and What an Adult Can Do.**

One question: 一个两三岁的孩子为了一块切错了的面包哭二十分钟，这是脾气坏，还是这个年纪的脑子本来就这样运转？

Chapter ladder:
1. 一次崩溃的解剖：发脾气有固定的形状。Anger peaks at or near the start and falls; distress (crying,
   comfort-seeking) runs through to the end. (`+tantrum-anger-distress`)
2. 多久算正常：频率和时长的分布。Most tantrums are short; the distribution has a long tail. What separates the
   ordinary from the worrying, in the research and in the clinic. (`+tantrum-duration-distribution`)
3. 情绪来得快，刹车长得慢。Emotional reactivity is present early; deliberate regulation develops through the
   preschool years. Strategies by age: gaze aversion and self-soothing, distraction, language, reappraisal.
   Links the self-control essay (E4) in plain text. (`+emotion-regulation-development`)
4. 先靠大人，再靠自己：共同调节。The still-face experiment; most of the time parent and infant are *not* in
   sync, and what predicts good outcomes is repair after a mismatch, not constant attunement.
   (`+co-regulation-mismatch-repair`)
5. 天生的差别：气质。Reactivity and effortful control differ from birth; goodness of fit. Twin evidence in one
   paragraph. (`+temperament-goodness-of-fit`)
6. 大人怎么回应，证据说了什么。Emotion socialisation: dismissing, punishing, coaching. What the correlational
   studies show, what the few trials show (Tuning in to Kids), and the confound of child temperament driving
   parent behaviour. (`+emotion-coaching-evidence`)
7. 饿了、累了、要换场了：触发条件。Sleep loss, hunger, transitions, thwarted goals; what observational data
   support and what is folk wisdom.
8. 哪些说法站住了。Ledger: the anger–distress structure (replicated in clinical samples), still-face effect
   (meta-analysis), "name it to tame it" (adult imaging studies; not shown in toddlers), "upstairs and
   downstairs brain" (a teaching metaphor, not anatomy), venting or "letting it out" reducing anger (not
   supported in adults).
9. 前沿在哪。Preschool irritability as a dimension (how often is too often), physiological synchrony studies,
   parent-emotion-regulation trials. (`+emotion-development-frontier`)
10. 在家里这意味着什么。

Labs and anchors:

| Lab | Model | Anchor to open | Tests pin |
|---|---|---|---|
| L1 tantrum time course | Two components over normalised tantrum time: P(anger behaviours) decaying from onset, P(distress behaviours) flat or rising. The reader moves "minute at which an adult steps in to comfort" and sees which component dominates then | Potegal, Kosorok & Davidson 2003 (duration and temporal organisation) ✓ exists; ✓ anger peaks at or near the start; per-interval probabilities **to extract from the paper** | the published time-course points; the crossing time |
| L2 how long, how often | Duration distribution fitted to the published percentiles (lognormal or the paper's own form); reader picks an age and reads "share of tantrums longer than X" | same paper: 335 children aged 18–60 months, modal 0.5–1 min, 75% at most 5 min ✓; Belden, Thomson & Luby 2008; Wakschlag et al. 2012 | percentiles reproduced; survival at 5, 10, 25 min |
| L3 mismatch and repair | Two-state Markov chain (matched / mismatched) with a repair probability the reader sets; stationary share of time in sync and mean time to repair, exact | Tronick & Cohn 1989; Tronick & Gianino 1986. The often-quoted "in sync about 30% of the time" was **not confirmed** by search; open the papers | stationary distribution; mean first-passage time |
| L4 still face | Bars to scale from the meta-analysis: change in positive affect, negative affect and gaze across play, still-face, reunion | Mesman, van IJzendoorn & Bakermans-Kranenburg 2009, Developmental Review 29(2) ✓ | the effect sizes |
| L5 who drives whom | Exact bivariate-normal lab: a child trait raises both parental harshness and later outbursts; the raw correlation against the correlation with the trait held fixed | Standard partial-correlation formula; magnitudes from Eisenberg et al. and a bidirectional study the writer picks | partial r from the formula |

**Central figure: L1**, the anatomy of one tantrum, with L2 beside it.

Diagrams (at least 8): the two-component tantrum curve; the long-tailed duration histogram; a timeline of
regulation strategies by age; the still-face procedure in three panels; the mismatch–repair cycle; temperament
dimensions; the three parental responses; the ledger.

Sources: Potegal & Davidson 2003 ✓ and Potegal, Kosorok & Davidson 2003 ✓ (J Dev Behav Pediatr 24); Green,
Whitney & Potegal 2011 (vocalisations); Belden, Thomson & Luby 2008; Wakschlag et al. 2012 (daily tantrums are
uncommon); Tronick et al. 1978; Mesman et al. 2009 ✓; Eisenberg, Cumberland & Spinrad 1998; Morris et al. 2007
(tripartite model); Gottman, Katz & Hooven 1996; Havighurst et al. 2010/2013 (Tuning in to Kids trials);
Rothbart & Bates 2006 and Thomas & Chess 1977 (temperament); Kopp 1989 and Cole, Martin & Dennis 2004
(regulation); Bushman 2002 (venting); AAP HealthyChildren guidance on tantrums.

Contested or unconfirmed: tantrum prevalence by age. I recalled 87% at 18–24 months and 91% at 30–36 months
from Potegal & Davidson; the search did not confirm them and another paper cites 70% for 18–24 months. Use only
what the primary paper states. Cross-cultural data on tantrums are thin and mostly Western, parent-reported.

Myths: 发脾气是惯出来的 (it is near-universal at 2–3); 哭的时候讲道理最有效; "可怕的两岁" ends at three (frequency
falls slowly through four and five); 不理他就是冷暴力, and its opposite 一哭就抱会惯坏 (E2 owns what reinforcement
does; here only what distress is); 情绪必须发泄出来.

Must link: `regression-to-the-mean` (a bad week is followed by a better one whatever the parent tried),
`confounding-causal-diagram`, `markov-chains`, `feedback`, `steady-state-set-point`, `small-sample-variability`,
`mean-median-mode` (long tail), `working-memory-attention`.

Owns the aliases: 发脾气, 崩溃大哭, 情绪调节, 共同调节, 静止脸实验, 气质, 高需求宝宝, 情绪引导, tantrum, meltdown, emotion
regulation, co-regulation, still-face, temperament, emotion coaching. Must not take: 自控力, 延迟满足 (E4); 强化,
消退, time-out, 冷处理 (E2); 依恋, 安全感 (E5).

Risk: medium. L1 and L3 depend on extracting numbers from two older papers.

### 3.2 E2 · `childhood/parenting/discipline-that-works/`

**管教：什么真的管用 / Discipline: What Actually Works.**

One question: 想让孩子少打人、肯听话，罚、讲道理、奖励、冷处理，哪一种有证据，证据有多强？

Chapter ladder:
1. 为什么罚看起来有效、夸看起来没用：回归均值。Punishment follows the worst behaviour and praise the best;
   both are followed by something more average whatever the adult did. Recap in three sentences and link; the
   lab is the parenting case.
2. 行为跟着后果走：匹配律。A child divides behaviour between options in proportion to what each has paid.
   Mothers' reinforcement of sons' conflict tactics predicts which tactics the sons use.
   (`+matching-law-behaviour`)
3. 强制循环：两个人互相训练。The child escalates, the parent gives in (the child is rewarded); or the parent
   shouts, the child stops (the parent is rewarded). Each is negatively reinforced by the other.
   (`+coercion-cycle`)
4. 偶尔让步最难改：部分强化与消退爆发。Intermittent reward makes a behaviour persist; when it stops paying, it
   first gets worse. (`+partial-reinforcement-extinction-burst`)
5. 一个效应有多大：读懂 d = 0.33。Two overlapping bell curves; what share of children an "average effect"
   describes. The series' shared tool. (`+effect-size-overlap`)
6. 打屁股的证据。The 2016 meta-analysis, its limits (mostly correlational, child-driven effects, the
   comparison with other punishments), the critics, and the designs that try to answer them. Cultural
   normativeness as a moderator; China in the data. (`+physical-punishment-evidence`)
7. 权威型教养：又暖又有规矩。Baumrind's two axes; the meta-analytic record; what changes and what does not
   across cultures; 管 and 教 (Chao's "training") as a concept the Western typology misses.
   (`+authoritative-parenting-culture`)
8. 父母课程里哪些成分起作用。154 trials: praise and positive reinforcement, natural and logical consequences;
   effect sizes by how severe the problem was; time-out as it was tested (short, calm, boring), not as it is
   often done. No technique predicted longer-term effects.
9. 哪些说法站住了。Ledger. Include the behaviour-genetic caveat in plain words: parenting effects measured
   within biological families are confounded by shared genes, and adoption and twin designs shrink many of them.
10. 前沿在哪。Bans on corporal punishment and what followed; individual-participant-data meta-analyses of
    parenting programmes; online and brief programmes. (`+discipline-frontier`)
11. 在家里这意味着什么。

Labs and anchors:

| Lab | Model | Anchor | Tests pin |
|---|---|---|---|
| L1 punish the worst day | Exact normal model: behaviour today and tomorrow correlated ρ; the adult reacts when today is beyond a threshold; expected "improvement" with no effect at all | E[next ∣ today] = ρ·z; Kahneman & Tversky 1973 flight-instructor case for the story | the expected change at the default; share of punished days followed by a better day |
| L2 matching | Herrnstein's matching law with the reader setting how often whining and asking are answered | Herrnstein 1961; Snyder & Patterson 1995 ✓ (10 aggressive and 10 non-aggressive sons, 10 hours, fits the matching law; the ✓ covers the design only, year and journal were not confirmed) | predicted shares |
| L3 two learners | Parent and child each follow the matching law over the other's responses (two coupled, published building blocks); the pair slides into the coercive corner from most starting points; one parameter ("parent holds the line with probability p") | Patterson 1982; Snyder & Patterson 1995. **Gate:** the coupled dynamic is the designer's construction from the published matching relation; the writer states that, or cuts to L2 plus a diagram | fixed points computed exactly |
| L4 give in sometimes | Rate-estimation account: the learner quits when the time without reward exceeds a multiple of the expected interval, so extinction takes longer after intermittent reward | Gallistel & Gibbon 2000, Psychological Review ✓ exists; **check the exact extinction claim in the paper** | trials to extinction against reward probability |
| L5 what d means | Two normal curves at distance d: overlap, probability of superiority, share above the other group's median; presets for the essay's own effect sizes | exact; presets d = 0.33 (CI 0.29–0.38, Gershoff & Grogan-Kaylor 2016 ✓) and d = −0.21 / −0.27 / −0.55 / −0.69 (Leijten et al. 2019 ✓) | Φ(d/√2), 2Φ(−d/2), Φ(d) |
| L6 child-driven effects | Simulated cohort: difficult children are spanked more and are more aggressive later; raw association against the association after adjusting for earlier behaviour | Larzelere, Gunnoe & Ferguson 2018; Ferguson 2013 for the adjusted magnitudes | adjusted against raw coefficient |

**Central figure: L3**, the two learners sliding into the coercive corner (L2 if the gate fails). L5 is the tool the rest of the series reuses.

Sources: Gershoff & Grogan-Kaylor 2016, J Fam Psychol ✓ (111 effect sizes, 160,927 children, d = 0.33, 13 of 17
outcomes; the "75 studies" count I recalled was **not confirmed**); Gershoff 2002; Larzelere & Kuhn 2005;
Ferguson 2013; Lansford et al. 2005 (cultural normativeness, six countries including China); Baumrind 1966,
1971; Maccoby & Martin 1983; Steinberg et al. 1992; Chao 1994; Pinquart 2017 (externalising) and Pinquart &
Kauser 2018 ✓ (428 studies; read the direction of the individualism moderator in the paper, do not assume it);
Patterson 1982; Snyder & Patterson 1995 ✓; Leijten et al. 2019, JAACAP 58(2) ✓ (154 trials; 3 of 26
techniques); Menting et al. 2013 (Incredible Years); Thomas & Zimmer-Gembeck 2007 (PCIT, Triple P); Wilson et
al. 2012 (critique of Triple P evidence); Morawska & Sanders 2011 and Dadds & Tully 2019 (time-out); Owen, Slep
& Heyman 2012 (praise and compliance); Sege & Siegel 2018 (AAP policy statement, Pediatrics); WHO 2021 fact
sheet on corporal punishment; Wang & Liu 2014 (harsh discipline in mainland China); Plomin et al. on
non-shared environment.

Contested: whether spanking causes harm or marks families and children already at risk; the effect is small,
consistent in sign, and from designs that cannot settle cause. State both that no study shows benefit over
other methods and that the causal estimate is uncertain. Whether "authoritative is best everywhere": largely
yes for warmth, less clear for control. Triple P's universal-level effects.

Myths: 棍棒底下出孝子 / 不打不成器; 打了就听话所以有效 (regression, and compliance now against behaviour later);
time-out 是冷暴力 (as tested it is not; as practised it varies); 讲道理对两岁孩子就够了; 夸多了会骄傲 (E7 owns praise
in depth; here only praise as reinforcement); 父母决定一切.

Must link: `regression-to-the-mean` (owner; do not re-teach), `confounding-causal-diagram`,
`randomised-controlled-trial`, `statistical-power-replication`, `incentives`, `goodharts-law`,
`prisoners-dilemma` (the coercive corner as a bad equilibrium), `game-theory`, `feedback`,
`relative-vs-absolute-risk`, `mendelian-inheritance` (genes shared with parents), `behavioural-replication-record`.

Owns the aliases: 管教, 打屁股, 体罚, 打孩子, 惩罚, 自然后果, 逻辑后果, 冷处理, time-out, 强化, 消退, 强制循环, 权威型, 专制型,
教养方式, 虎妈, 效应量, discipline, spanking, corporal punishment, time-out, reinforcement, extinction burst,
coercion cycle, authoritative parenting, parenting styles, effect size, Cohen's d. Must not take: 表扬, 奖励,
贴纸 (E7); 发脾气 (E1).

Risk: high for tone. This is the essay most likely to read as preaching or as a verdict. It presents designs
and magnitudes; the home chapter gives options and their costs.

### 3.3 E3 · `childhood/learning/how-children-learn-to-talk/`

**孩子是怎么学会说话的 / How Children Learn to Talk.**

One question: 没人教语法，也没人告诉他一串声音里哪里是词的边界，一个孩子怎么在三年里学会一门语言，有时候是两门？

Chapter ladder:
1. 一串没有空格的声音：统计学习。Eight-month-olds find words in two minutes of a synthetic stream using only
   which syllable follows which. (`+statistical-word-segmentation`)
2. 先收窄，再精通：语音的知觉重组。Infants distinguish the sounds of all languages at six months and mostly
   their own by twelve; live people matter, video did not work in the classic study. Links the phoneme lessons.
   (`+perceptual-narrowing-speech`)
3. 第一个词到词汇爆发。Word learning starts slowly and accelerates; the acceleration needs no special
   mechanism if words differ in difficulty and are learned in parallel. (`+vocabulary-explosion-model`)
4. 差别有多大才算正常：词汇量的分布。Parent-report norms by month: the 10th and 90th percentiles are far apart
   at two. Late talkers and what happens to them; when the guidance says to see someone.
   (`+vocabulary-norms-variability`)
5. 听到多少话，重要吗。The "30-million-word gap", its failed and disputed re-examinations, day-long recordings,
   and why conversational turns predict more than word counts. (`+language-input-quantity-quality`)
6. 两种语言一起学。Each language follows its share of input; total and conceptual vocabulary are comparable to
   monolinguals; mixing is not confusion; the "bilingual advantage" in self-control mostly did not replicate.
   (`+bilingual-first-language-acquisition`)
7. 汉语的孩子。What differs: tones are acquired early, verbs are not rarer than nouns in early Mandarin
   vocabularies, classifiers and characters. What is the same.
8. 窗口什么时候关。The two-thirds-of-a-million-person grammar study and the debate over its interpretation;
   accents against grammar.
9. 哪些说法站住了。Ledger: statistical learning (many replications; how much it explains is open); word gap
   (shrunk and conditional); baby videos (no effect); bilingual advantage (shrunk to about zero in large
   samples); dialogic reading (holds, moderate, larger for younger children).
10. 前沿在哪。Head-camera corpora and models trained on one child's input; Wordbank across languages;
    large-scale day-long recording. (`+language-acquisition-frontier`)
11. 在家里这意味着什么。

Labs and anchors:

| Lab | Model | Anchor | Tests pin |
|---|---|---|---|
| L1 find the words | A syllable stream built from four three-syllable words; the page computes transitional probabilities as the stream plays and cuts at the dips; the reader can add words or shorten the stream | Saffran, Aslin & Newport 1996, Science 274 ✓ (four words, three syllables each, TP 1.0 within and about 0.33 across, two minutes) | the TPs by enumeration; boundary recovery rate against stream length |
| L2 no explosion needed | Words with normally distributed difficulty, each accumulating exposure in parallel; cumulative words known against time; the reader changes the spread | McMurray 2007, Science 317:631 ✓ | acceleration from the exact CDF form |
| L3 where is my child | Percentile bands of productive vocabulary by month from open norms; the reader enters an age and a word count and reads the percentile, with the caveat that parent report is noisy | Wordbank (Frank et al. 2017, 2021), which hosts MacArthur–Bates CDI data including Mandarin (Tardif et al. 2008); embed a small table with its licence and date; Fenson et al. 1994 | the embedded percentiles; interpolation |
| L4 two languages, one day | Input share slider: each language's vocabulary follows its share; total vocabulary stays close to the monolingual line | Hoff et al. 2012, J Child Lang ✓ exists (✓ vocabulary and grammar relate to relative input; the total-vocabulary numbers **to extract**); Pearson, Fernández & Oller 1993 | fitted slopes |
| L5 words or turns | Scatter from a two-predictor model: adult words and conversational turns correlated with each other; the outcome loads on turns | Romeo et al. 2018, Psychological Science; Gilkerson et al. 2017 ✓ (3,213 twelve-hour recordings); the "4-million-word gap by four" figure was **not confirmed** | partial coefficients |

**Central figure: L1**, finding words in a stream with no gaps.

Sources: Saffran et al. 1996 ✓; Werker & Tees 1984; Kuhl et al. 1992; Kuhl, Tsao & Liu 2003; McMurray 2007 ✓;
Ganger & Brent 2004 (few children show a discrete spurt); Fenson et al. 1994; Frank et al. 2017/2021
(Wordbank); Tardif 1996 and Tardif et al. 2008; Hart & Risley 1995; Sperry, Sperry & Miller 2019 ✓ and
Golinkoff et al. 2019 ✓ (the reply); Gilkerson et al. 2017 ✓; Romeo et al. 2018; Hoff et al. 2012 ✓; Pearson et
al. 1993; Byers-Heinlein & Lew-Williams 2013; Paap & Greenberg 2013, Lehtonen et al. 2018 and Dick et al. 2019
(bilingual advantage); Hartshorne, Tenenbaum & Pinker 2018 (critical period); DeLoache et al. 2010 (baby
videos); Roseberry, Hirsh-Pasek & Golinkoff 2014 (video chat); Mol et al. 2008 (dialogic reading); Rescorla
2011 (late talkers); ASHA and AAP guidance on when to refer.

Contested: the size and even the existence of the word gap depends on who counts as the comparison group and
whether overheard speech counts. Hartshorne et al.'s late cut-off (about 17) is disputed on modelling grounds.
The causal status of input measures (talkative parents share genes with talkative children).

Myths: 双语会让孩子说话晚、会混乱; 男孩说话晚很正常不用管 (the sex difference is real but small; it does not explain a
large delay); 多放英语动画就能学会; 说话晚的孩子更聪明 ("Einstein syndrome"); 一个人只说一种语言才行 (one-parent-one-
language is not required by the evidence); 3 岁前不学就来不及了.

Must link: `phonemes`, `vowel-formants`, `zipf-law`, `heaps-law-vocabulary-growth` (do not re-teach),
`markov-chains` (transitional probabilities), `information-entropy`, `probability`, `bayes`,
`binomial-normal` (the difficulty distribution), `confounding-causal-diagram`, `statistical-power-replication`,
`spacing-effect`.

Owns the aliases: 孩子学说话, 说话晚, 语言发育, 词汇爆发, 统计学习, 双语, 双语家庭, 语言敏感期 (as it applies to language),
三千万词差距, 亲子共读, late talker, language acquisition, statistical learning, word spurt, bilingual children,
word gap, dialogic reading, critical period for language. Must not take: 音位, 元音 (the phonology lessons); 齐普夫
(the Zipf essay); 敏感期, 关键期 as bare terms (E10).

Risk: medium-low. The anchors are open and well known. Wave 1.

### 3.4 E4 · `childhood/mind/can-children-wait/`

**棉花糖之后：孩子的自控力从哪来 / After the Marshmallow: Where Self-Control Comes From.**

One question: 四岁时能不能忍住不吃那块棉花糖，到底测出了什么，又预测了多少？

Chapter ladder:
1. 实验本来的样子。Stanford, 1968–1974: what varied was the situation (reward in sight or covered, what the
   child was told to think about), and the waiting time moved by many minutes. (`+delay-of-gratification-task`)
2. 那个著名的追踪，和它的重做。A few dozen children and large correlations; 900 children and about half that,
   falling by two-thirds once family background and early ability are held fixed. The Bing cohort in midlife.
   (`+marshmallow-replication`)
3. 等，有时候是不划算的。If the wait is uncertain, the longer you have waited the longer you should expect
   still to wait; giving up is then rational. Children who had just been let down waited a quarter as long.
   (`+rational-waiting-trust`)
4. 执行功能：三样东西。Inhibition, working memory, flexibility; what a three-year-old cannot do that a
   five-year-old can (the card-sort switch). The reader takes a switching task. (`+executive-function-components`)
5. 它跟着什么长。Age curves; sleep; stress; language (self-talk, Vygotsky's private speech, with the
   Piaget–Vygotsky contrast in one box).
6. 文化不是噪声。Cameroonian Nso, Japanese and Chinese preschoolers against Western samples: waiting depends on
   what a culture trains children to wait for. (`+self-control-culture`)
7. 能练出来吗。Curricula, martial arts and mindfulness, computer training: gains on trained tasks, little
   transfer; the Tools of the Mind reversal. (`+executive-function-training-transfer`)
8. 哪些说法站住了。Ledger. Ego depletion is covered by why-we-choose-badly ch7: link only.
9. 前沿在哪。Dunedin-style gradients against sibling and genetic designs; preregistered training trials.
   (`+self-control-frontier`)
10. 在家里这意味着什么。Change the situation before trying to change the child.

Labs and anchors:

| Lab | Model | Anchor | Tests pin |
|---|---|---|---|
| L1 should you keep waiting | Expected remaining delay under the reader's belief about delays (bounded against heavy-tailed); optimal quitting time | McGuire & Kable 2013, Psychological Review | the hazard and expected-remaining-time formulas |
| L2 reliable or not | A prior over "the adult delivers" updated by one kept or broken promise; predicted waiting | Kidd, Palmeri & Aslin 2013 (mean waits of about 12 against 3 minutes, **check**) | the two published means reproduced |
| L3 what survives controls | A confounder (family background) drives both waiting and later scores; raw against adjusted association | Watts, Duncan & Quan 2018 (n about 900, **check the coefficients**); Shoda, Mischel & Peake 1990 | adjusted over raw ratio |
| L4 switch | The reader sorts by colour, then by shape; the page reports their switch cost. Beside it, pass rates by age | Zelazo 2006 (DCCS protocol); Carlson 2005 (task pass rates by age) | the pass-rate table |
| L5 does training transfer | Effect sizes to scale, near against far transfer, with L5 of E2 (overlap) reused once E2 is live | Melby-Lervåg & Hulme 2013; Sala & Gobet 2017; Diamond & Lee 2011 | overlap values |

**Central figure: L1 with L2**, when waiting stops being worth it.

Sources: Mischel, Ebbesen & Zeiss 1972; Mischel, Shoda & Rodriguez 1989; Shoda et al. 1990; Watts et al. 2018;
Benjamin et al. 2020; Kidd et al. 2013; McGuire & Kable 2013; Moffitt et al. 2011 (Dunedin); Miyake et al. 2000
and Diamond 2013 (components); Zelazo 2006; Carlson 2005; Lamm et al. 2018 (Nso and German children); Yanaoka
et al. 2022 (Japan and the US: food against gifts); Sabbagh et al. 2006 (Chinese and US preschoolers);
Diamond et al. 2007 and Nesbitt & Farran 2021 (Tools of the Mind); Melby-Lervåg & Hulme 2013; Hagger et al. 2016.

Contested: how much of Watts et al.'s shrinkage is over-control (adjusting for things self-control causes);
whether executive function is one thing or several in preschoolers.

Myths: 能等的孩子以后更成功; 延迟满足要靠故意不满足他来练; 自控力是一种性格; 专注力训练班.

Must link: `present-bias-hyperbolic-discounting` (owner of discounting), `default-effect-choice-architecture`
(changing the situation), `working-memory-attention`, `confounding-causal-diagram`,
`statistical-power-replication`, `behavioural-replication-record`, `bayes`, `expected-value`,
`opportunity-cost`, `regression-to-the-mean`.

Owns the aliases: 自控力, 延迟满足, 棉花糖实验, 执行功能, 专注力, 意志力 (children), self-control, delay of gratification,
marshmallow test, executive function, inhibition. Must not take: 拖延, 现时偏好 (why-we-choose-badly); 自我损耗.

Risk: low-medium. Wave 2.

### 3.5 E5 · `childhood/mind/how-attachment-works/`

**依恋是怎么回事，它到底决定多少 / How Attachment Works, and How Much It Decides.**

One question: 孩子和照顾他的人之间那条看不见的线是怎么形成的，它对以后的影响是决定性的，还是有限的？

Chapter ladder:
1. 不只是为了奶。Harlow's cloth and wire mothers; Bowlby's proposal that proximity to a caregiver is a system
   of its own. (`+attachment-behavioural-system`)
2. 安全基地：一个恒温器。Exploration and proximity-seeking as a control loop with a set point that moves with
   threat. Links the feedback pages. (`+secure-base-control-loop`)
3. 陌生情境：二十分钟怎么分出几种类型。The eight episodes, what is coded at reunion, the three patterns and
   the later fourth. (`+strange-situation-patterns`)
4. 全世界分布相似，又不一样。The 32-sample comparison: secure is the most common pattern everywhere measured;
   variation within countries exceeds variation between them; Japan, northern Germany, and Chinese samples.
   The cultural critique of the method.
5. 敏感回应起多大作用。The sensitivity–security correlation is modest; parents' own attachment predicts their
   child's more than measured sensitivity explains (the transmission gap). (`+sensitivity-transmission-gap`)
6. 它预测什么，预测多少。Meta-analyses of insecurity and later behaviour problems and social competence: small to
   moderate. (`+attachment-outcome-effect-sizes`)
7. 会变吗。Two formal models of stability: one predicts the correlation decays to zero, the other to a floor.
   The data favour a floor, a low one. (`+attachment-stability-prototype`)
8. 极端情况说明了什么。Institutional care: the Bucharest and English–Romanian adoptee studies. What deprivation
   shows, and why it does not license claims about ordinary variation. E10 owns the brain data.
9. 托儿所、老人带、睡眠训练。The NICHD childcare study; several caregivers and grandparent care; follow-ups of
   sleep-training trials. What was measured and what was not.
10. 哪些说法站住了 · 前沿在哪 (one chapter, ledger then frontier). (`+attachment-frontier`)
11. 在家里这意味着什么。

Labs and anchors:

| Lab | Model | Anchor | Tests pin |
|---|---|---|---|
| L1 secure base | A proportional controller: the child's distance from the caregiver against a set point that drops with a threat signal; the reader adds a stranger, a separation, an inconsistent caregiver | Bowlby 1969's control-systems framing; the loop itself is standard. **Gate:** present it as Bowlby's analogy made runnable, with no fitted numbers, or make it a diagram | step response of the loop |
| L2 what r = 0.24 buys | Exact bivariate-normal lab: at a given r, the share of secure children among more and less sensitive parents | De Wolff & van IJzendoorn 1997 (r about 0.24, **check**); Verhage et al. 2016 | tetrachoric shares from the formula |
| L3 the world table | Bars to scale by country | van IJzendoorn & Kroonenberg 1988 (32 samples, 8 countries, **check**) | the table |
| L4 prototype or revision | Fraley's two models: test–retest correlation against years apart | Fraley 2002, Personality and Social Psychology Review; Pinquart, Feußner & Ahnert 2013 | both curves and the asymptote |
| L5 effect sizes | E2's overlap lab with attachment presets (plain text until E2 is live) | Fearon et al. 2010; Groh et al. 2012, 2017 | overlap values |

**Central figure: L4**, the two stability curves; L1 opens the essay if its gate holds.

Sources: Harlow 1958; Bowlby 1969; Ainsworth et al. 1978; Main & Solomon 1990; van IJzendoorn & Kroonenberg
1988; Mesman, van IJzendoorn & Sagi-Schwartz 2016; Rothbaum et al. 2000; Keller 2018 (PNAS, the universality
critique); De Wolff & van IJzendoorn 1997; Verhage et al. 2016; Fearon et al. 2010; Groh et al. 2012, 2017;
Fraley 2002; Pinquart et al. 2013; Sroufe et al. 2005 (Minnesota); NICHD Early Child Care Research Network
1997; Bakermans-Kranenburg et al. 2003 (interventions); Nelson et al. 2007 and Rutter et al. (deprivation);
Gradisar et al. 2016 and Price et al. 2012 (sleep-training follow-ups); a Chinese Strange Situation sample the
writer locates and opens.

Contested: whether the Strange Situation measures the same thing across cultures; how much of the
attachment–outcome link is the continuing environment rather than early attachment; the fourth (disorganised)
category's validity as an individual diagnosis (Granqvist et al. 2017).

Myths: 依恋 = 亲密育儿 (Sears's "attachment parenting" is not attachment theory); 上托儿所 / 老人带会破坏依恋; 一岁前定型;
哭了不抱或睡眠训练会造成不安全依恋; 安全依恋 = 时刻回应、从不让他哭 (E1 ch4: repair, not perfection).

Must link: `feedback`, `pid-controller`, `steady-state-set-point`, `regression-correlation`,
`confounding-causal-diagram`, `natural-selection`, `mendelian-inheritance`, `markov-chains`,
`statistical-power-replication`, `relative-vs-absolute-risk`.

Owns: 依恋, 安全型依恋, 安全感, 陌生情境, 分离焦虑, 隔代抚养 (as it bears on attachment), attachment, secure attachment,
Strange Situation, separation anxiety. Must not take: 静止脸 (E1); 孤儿院 studies as a brain topic (E10).

Risk: medium. Wave 2.

### 3.6 E6 · `childhood/learning/why-children-draw-that-way/`

**孩子的画为什么是那个样子 / Why Children Draw the Way They Do.**

One question: 四岁的孩子明明看得见人有身体，为什么画出来的人是一个大头直接长出四肢？

Chapter ladder:
1. 从涂鸦到形状。What the first marks are (movement, then closed forms), and why the scribble "stages" of the
   classic catalogue did not hold up as a fixed sequence. (`+scribble-to-shape`)
2. 蝌蚪人。Near-universal around three to four. Is the body missing from the idea or from the plan? The
   experiments that separate knowing from producing (completion tasks, dictation, building with parts).
   (`+tadpole-figure`)
3. 画他知道的，不是他看到的。Intellectual against visual realism: the cup whose handle is turned away.
   (`+intellectual-visual-realism`)
4. 一张画是另一样东西的代表。Understanding that a picture or model stands for something: the scale-model
   experiment, where six months of age changes everything. (`+dual-representation-symbols`)
5. 手跟不上脑。Fine motor control and planning: the speed–accuracy trade-off, start-and-stop rules, why circles
   close before squares have corners. What is known about pencil grip.
6. 文化和教法。Children taught to copy schemas early (the Chinese classroom of the 1980s as described by
   Western visitors) draw with more skill; whether that costs anything is unsettled. The U-shaped "creativity"
   curve is an aesthetic judgement that does not appear with judges from another tradition.
7. 画能看出智力或心理问题吗。Draw-a-person scores and IQ: a real but weak correlation, useless for one child.
   Projective readings of drawings: no validity. (`+drawing-as-test-validity`)
8. 从画到字。Emergent writing: when marks become letters and characters; name-writing as a marker.
9. 哪些说法站住了 · 前沿在哪。Large drawing corpora and machine classifiers that measure how recognisable
   children's drawings are by age. (`+drawing-development-frontier`)
10. 在家里这意味着什么。

Labs and anchors:

| Lab | Model | Anchor | Tests pin |
|---|---|---|---|
| L1 the hidden handle | Share of children drawing the unseen handle, by age | Freeman & Janikoun 1972 (**extract the table**) | the published shares |
| L2 find Snoopy | Retrieval success with a scale model at 2.5 and 3 years, and with the "shrinking room" variant | DeLoache 1987, Science; DeLoache, Miller & Rosengren 1997 | the published rates |
| L3 how recognisable | Classifier accuracy on children's drawings by age, to scale | Long, Fan, Frank et al. 2024, Nature Communications (**check citation and numbers**) | the curve |
| L4 a weak test | E5's bivariate-normal lab with r for drawing and IQ: among the lowest quarter of drawers, the share above median IQ | Imuta et al. 2013 (r about 0.27, **check**); Arden et al. 2014 | shares from the formula |
| L5 steady hand | Fitts' law: the reader traces a corridor at different widths; time against index of difficulty, child parameters beside the adult's | Fitts 1954; a developmental Fitts study the writer locates | the law's fit |

**Central figure: L1**, the cup with the hidden handle, by age.

Sources: Luquet 1927 (via Cox); Kellogg 1969 and Golomb 2004 (the critique); Cox 1992, 2005; Cox & Parkin 1986;
Freeman 1980; Freeman & Janikoun 1972; Karmiloff-Smith 1990; DeLoache 1987, 2004; Callaghan 1999; Winner 1989
and Gardner 1989 (Chinese classrooms); Davis 1997 and Pariser & van den Berg 1997 (the U-curve and its
cultural dependence); Huntsinger et al. 2011; Imuta et al. 2013; Arden et al. 2014; Lilienfeld, Wood & Garb
2000 (projective techniques); Puranik & Lonigan 2011; Schwellnus et al. 2012 (grip); Long et al. 2024; Jolley
2010.

Contested: production deficit against conceptual accounts of the tadpole; whether early schema teaching narrows
later drawing.

Myths: 从画里能看出心理问题 / 智商; 画得不像就是没天赋; 涂色书扼杀创造力 (no good evidence either way); 握笔姿势不对要
尽早纠正; 应该 / 不应该教孩子画.

Must link: `eye-vision`, `working-memory-attention`, `regression-correlation`, `base-rate-neglect` (reading a
drawing as a test), `signal-detection-theory`, and the colour essay in plain text where colour naming comes up.

Owns: 儿童画, 涂鸦期, 蝌蚪人, 画画发展, 绘人测验, 房树人, 握笔, 精细动作, children's drawings, scribbling, tadpole figure,
draw-a-person test, fine motor, pencil grip. Risk: medium (older primary sources; L5 may become a diagram).
Wave 2.

### 3.7 E7 · `childhood/parenting/praise-rewards-and-mindset/`

**表扬、奖励和“成长型思维”：证据还剩多少 / Praise, Rewards and Growth Mindset: What Survives.**

One question: 给奖励会不会毁掉兴趣，夸“聪明”是不是真的有害，这些流传最广的育儿结论，重做之后还剩多少？

Chapter ladder:
1. 给喜欢画画的孩子发奖状。The 1973 nursery experiment and the overjustification effect.
   (`+overjustification-effect`)
2. 奖励在告诉孩子什么。A formal model: a reward is a signal about the task or about the child, so it can lower
   motivation once it stops. (`+reward-as-signal`)
3. 128 项实验加起来。Which rewards undermine and which do not (expected, tangible, contingent against
   unexpected or verbal); the opposing reading of the same literature. (`+rewards-intrinsic-meta`)
4. 自主、胜任、联结。Self-determination theory as the organising account; what it predicts that reinforcement
   accounts do not, and the reverse. Links E2 for reinforcement.
5. 夸聪明还是夸努力。The 1998 studies; a preregistered failure to replicate with Chinese schoolchildren;
   inflated praise and children with low self-esteem. (`+praise-person-process`)
6. 成长型思维：从 TED 到 d = 0.08。Two meta-analyses, the national US trial, the UK trial, and the two 2023
   meta-analyses that disagree. Who benefits, if anyone. (`+growth-mindset-evidence`)
7. 中国语境。Effort beliefs are already the default in East Asian classrooms; Chinese parents' responses to
   success and failure; "tiger parenting" as measured in Chinese American families.
8. 贴纸表、积分和零花钱。Token systems: where they work (clinical behaviour problems, short term) and the
   Goodhart problem.
9. 哪些说法站住了 · 前沿在哪。(`+motivation-frontier`)
10. 在家里这意味着什么。

Labs and anchors:

| Lab | Model | Anchor | Tests pin |
|---|---|---|---|
| L1 the markers | Free-play time by condition, to scale; the reader assigns a simulated class to conditions and sees sampling noise at n = 51 | Lepper, Greene & Nisbett 1973 (**extract the means**) | the published means; the sampling interval |
| L2 the looking-glass | Principal–agent signalling: the child infers task cost from the offered reward; the reader sets the prior and the bonus | Bénabou & Tirole 2003, Review of Economic Studies | the equilibrium condition |
| L3 which rewards | Effect sizes by reward type, to scale, with the overlap view | Deci, Koestner & Ryan 1999; Cameron & Pierce 1994; Cerasoli, Nicklin & Ford 2014 | overlap values |
| L4 what d = 0.08 looks like | Overlap lab plus "how many pupils for one to move a grade band"; the heterogeneity slider splits the average into a subgroup effect and zero elsewhere | Sisk et al. 2018; Yeager et al. 2019 (Nature; **check** 0.10 grade points in lower achievers); Macnamara & Burgoyne 2023; Burnette et al. 2023 | NNT-style figures from the normal model |
| L5 the drawer again | Link to why-we-choose-badly ch7's funnel lab; no new model | — | — |

**Central figure: L4**, what an effect of 0.08 looks like and who it could be hiding.

Sources: Lepper et al. 1973; Deci et al. 1999; Cameron & Pierce 1994; Cerasoli et al. 2014; Ryan & Deci 2000;
Bénabou & Tirole 2003; Henderlong & Lepper 2002; Mueller & Dweck 1998; Li & Bates 2019; Gunderson et al. 2013;
Brummelman et al. 2014, 2015; Sisk et al. 2018; Yeager et al. 2019; Foliano et al. 2019 (EEF); Macnamara &
Burgoyne 2023; Burnette et al. 2023; Ng, Pomerantz & Lam 2007; Kim et al. 2013 (tiger parenting); Credé, Tynan
& Harms 2017 (grit).

Contested: almost everything in ch5–6; the essay's job is to show the size of the disagreement. Risk: medium.

Myths: 奖励一定毁掉兴趣; 永远不要说“你真聪明”; 成长型思维能提高成绩; 鸡娃 / 虎妈出成绩; 挫折教育.

Must link: `incentives`, `goodharts-law`, `signaling`, `behavioural-replication-record`,
`statistical-power-replication`, `multiple-comparisons`, `small-sample-variability`, `testing-effect` and
`illusion-of-learning` (what does raise achievement), `bayes`.

Owns: 表扬, 夸孩子, 奖励, 贴纸表, 内在动机, 外在动机, 成长型思维, 固定型思维, 挫折教育, 坚毅, praise, rewards, sticker chart,
intrinsic motivation, overjustification, growth mindset, grit. Wave 3 (after E2 owns effect size).

### 3.8 E8 · `childhood/learning/why-play-is-learning/`

**玩为什么是在学 / Why Play Is Learning.**

One question: 孩子花那么多时间玩，是在浪费学习的时间，还是这就是这个年纪学习的方式？

Chapter ladder:
1. 探索还是利用。Childhood as the explore phase of an explore–exploit problem: children try more options, earn
   less now, and learn the structure adults miss. Link the bandit lesson. (`+childhood-explore-exploit`)
2. 小科学家：孩子怎么推断因果。The blicket detector: preschoolers infer causes from sparse evidence, and beat
   adults when the rule is unusual. (`+causal-learning-blicket`)
3. 意外让人想学。Infants explore objects that violated their expectations and learn more about them.
4. 教的代价。Being shown one function of a toy makes children discover fewer of the others.
   (`+pedagogy-double-edged`)
5. 放手、引导、直接教，哪个学得多。Unassisted discovery loses to instruction; guided play matches or beats it
   for some content. (`+guided-play-evidence`)
6. 假装游戏到底有什么用。The 2013 review: weak evidence that pretend play causes the benefits claimed for it.
   (`+pretend-play-evidence`)
7. 两种幼儿园。Montessori lotteries, the Tennessee pre-K trial, fade-out; China's 去小学化 rules and Anji play as
   the local context. Piaget and Vygotsky as the two frames (constructing alone against the zone of proximal
   development).
8. 打闹和冒险。Rough-and-tumble and risky play: the injury data and the observational benefits.
9. 哪些说法站住了 · 前沿在哪。(`+play-learning-frontier`)
10. 在家里这意味着什么。

Labs and anchors: (L1) a bandit the reader plays against a "child" and an "adult" policy differing in
exploration temperature, with total reward and structure discovered — Liquin & Gopnik 2022; Gopnik 2020;
standard softmax bandit. (L2) the reader runs blicket trials and a Bayesian learner updates over disjunctive
and conjunctive rules under an adult-like and a flat prior — Lucas, Bridgers, Griffiths & Gopnik 2014; Gopnik &
Sobel 2000. (L3) functions discovered by condition, to scale, with sampling noise — Bonawitz et al. 2011.
(L4) effect sizes to scale — Alfieri et al. 2011; Skene et al. 2022. (L5) fade-out: a treatment effect decaying
against a persistent one, fitted to follow-up waves — Bailey et al. 2017; Durkin et al. 2022.

**Central figure: L2**, the blicket detector with a child-like and an adult-like prior.

Sources: the above, plus Schulz & Bonawitz 2007; Stahl & Feigenson 2015; Fisher et al. 2013; Weisberg et al.
2016; Lillard et al. 2013; Lillard & Else-Quest 2006; Lillard et al. 2017; Randolph et al. 2023; Yogman et al.
2018 (AAP clinical report); Brussoni et al. 2015; Pellegrini & Smith 1998; China MOE 2018 notice on 幼儿园“小学
化”治理 and the 2012 《3–6岁儿童学习与发展指南》.

Contested: whether guided play's advantage survives active control groups; Montessori effects depend on
fidelity; the Tennessee result against the Boston and Tulsa ones. Myths: 玩是浪费时间 / 赢在起跑线; 自由玩什么都能
学会; 益智玩具让孩子更聪明; 蒙氏一定更好; 提前学小学内容会领先 (the lead fades).

Must link: `bandit-arms` (owner of explore–exploit; link, do not re-teach), `bayes`, `confounding-causal-diagram`,
`randomised-controlled-trial`, `overfitting`, `gradient-descent` (annealing as a metaphor, one sentence),
`information-entropy`, `expected-value`, `testing-effect`.

Owns: 玩中学, 自由玩耍, 假装游戏, 过家家, 引导式游戏, 蒙台梭利, 幼小衔接, 去小学化, 最近发展区, play-based learning, pretend
play, guided play, Montessori, zone of proximal development, scaffolding. Wave 3.

### 3.9 E9 · `childhood/mind/how-children-read-minds/`

**孩子什么时候懂得别人在想什么 / When Children Start Reading Minds.**

One question: 三岁的孩子为什么会相信你也知道他知道的事，四岁以后发生了什么，撒谎和分享又和这有什么关系？

Chapter ladder:
1. 巧克力在哪儿。The unexpected-transfer task; three-year-olds fail, five-year-olds pass. (`+false-belief-task`)
2. 178 项研究的一条曲线。Age explains most of it; task details shift the curve, they do not remove it.
   (`+false-belief-age-curve`)
3. 不是一个开关，是一串台阶。The five-step scale; the order differs between Chinese and Western children in
   one place. (`+theory-of-mind-scale-culture`)
4. 婴儿就懂了吗。Looking-time studies at 15 months and the replication record. (`+implicit-false-belief-replication`)
5. 一个理论怎么被数据推翻。A Bayesian account: the simpler "copy" theory wins until enough surprising
   evidence accumulates. (`+rational-belief-revision`)
6. 撒谎是一种本事。Peeking experiments: lying rises with age and with executive function; which stories reduce
   it. (`+lying-development`)
7. 帮忙、分享和公平。Helping at 18 months; fairness from three to eight, across seven societies; the
   helper–hinderer studies and their multi-lab replication.
8. 什么推动它。Siblings, mental-state talk, language (deaf children of hearing parents); training studies.
   Piaget's egocentrism and what the policeman task showed.
9. 哪些说法站住了 · 前沿在哪。(`+social-cognition-frontier`)
10. 在家里这意味着什么。

Labs and anchors: (L1) the reader plays the task, then a logistic curve of P(correct) against age with
moderator switches — Wellman, Cross & Watson 2001. (L2) the scale as a Guttman staircase for two samples —
Wellman & Liu 2004; Wellman et al. 2006. (L3) Bayesian model comparison between a copy theory and a
perspective theory as trials accumulate — Goodman et al. 2006. (L4) lying rates by age, to scale — Evans & Lee
2013; Talwar & Lee 2008. (L5) what a 50% looking preference means: binomial lab on small-sample infant
studies — Hamlin, Wynn & Bloom 2007 against the ManyBabies replication (**locate and check; I recall a null
result but did not confirm it**); link `small-sample-variability`.

**Central figure: L1**, the false-belief curve from 178 studies, after the reader has taken the task.

Sources: Wimmer & Perner 1983; Baron-Cohen, Leslie & Frith 1985; Wellman et al. 2001; Wellman & Liu 2004;
Wellman et al. 2006; Liu, Wellman, Tardif & Sabbagh 2008; Onishi & Baillargeon 2005; Kulke et al. 2018 and
Poulin-Dubois et al. 2018; Goodman et al. 2006; Evans & Lee 2013; Lee et al. 2014; Warneken & Tomasello 2006;
Fehr, Bernhard & Rockenbach 2008; Blake et al. 2015; Hamlin et al. 2007; Perner, Ruffman & Leekam 1994;
Peterson & Siegal 1995; Hofmann et al. 2016; Devine & Hughes 2018; Donaldson 1978.

Myths: 小孩撒谎是品德问题; 三岁孩子不分享是自私; 孩子天生自我中心到七岁; 独生子女不懂别人. Must link: `bayes`,
`signal-detection-theory`, `small-sample-variability`, `statistical-power-replication`,
`behavioural-replication-record`, `prisoners-dilemma`, `game-theory`, `veil-of-ignorance`, `ethical-frameworks`,
`binomial-normal`. Owns: 心理理论, 错误信念, 换位思考, 孩子撒谎, 分享, 自我中心, theory of mind, false belief,
Sally–Anne, perspective taking, children lying. Wave 3.

### 3.10 E10 · `childhood/mind/how-a-young-brain-grows/`

**小孩的大脑是怎么长的，“三岁定终身”对不对 / How a Young Brain Grows, and Whether Three Is Too Late.**

One question: 大脑在头几年长得最快，这是不是说错过了就补不回来？

Chapter ladder:
1. 长得有多快。Volume at birth, one, two and six as a share of adult; the energy bill peaking around five.
   (`+early-brain-growth-energy`)
2. 先多造，再修剪。Synapse density rises and falls, at different times in different regions: sensory cortex
   early, prefrontal cortex late and into the twenties. (`+synaptic-overproduction-pruning`)
3. 用进废退是怎么实现的。Competition between inputs: the one-eye experiments. (`+critical-period-competition`)
4. 等着经验来，和跟着经验变。Experience-expectant against experience-dependent plasticity: why ordinary
   environments suffice for the first, and the second lasts for life. (`+experience-expectant-dependent`)
5. 窗口什么形状。Sensitive periods for vision, speech sounds, and what little is known for anything else;
   cataract surgery outcomes by age. (`+sensitive-period-window`)
6. 剥夺的教训。Institutional care and age at placement: the dose–response curves, and why "deprivation harms"
   does not imply "enrichment adds". Links E5.
7. 早期干预：赫克曼曲线和消退。The small famous trials, the large modern ones, fade-out and sleeper effects.
   (`+early-intervention-fadeout`)
8. 脑科学包装的生意。Mozart, "right-brain training", left- and right-brained children, 10% of the brain, baby
   flashcards: where each came from and what the data say.
9. 哪些说法站住了 · 前沿在哪。Lifespan brain charts; reopening plasticity in animals. (`+brain-development-frontier`)
10. 在家里这意味着什么。

Labs and anchors: (L1) growth curves to scale with the reader's age cursor — Gilmore, Knickmeyer & Gao 2018;
Bethlehem et al. 2022; Kuzawa et al. 2014. (L2) formation-minus-elimination model per region fitted to the
synapse counts — Huttenlocher & Dabholkar 1997; Petanjek et al. 2011. (L3) Hebbian competition with
normalisation for two eyes; the reader closes one eye inside or outside the window — Hubel & Wiesel 1970;
Miller, Keller & Stryker 1989. (L4) outcome against age at placement — Nelson et al. 2007; Rutter et al.
(English and Romanian Adoptees). (L5) fade-out against persistence, shared with E8 (whichever registers first
owns it) — Bailey et al. 2017, 2020; Heckman et al. 2010; Durkin et al. 2022; (L6) the Mozart effect in the
overlap lab — Pietschnig, Voracek & Formann 2010.

**Central figure: L2**, synapses made and pruned, region by region, on one timeline with the sensitive periods of ch5.

Sources: the above, plus Greenough, Black & Wallace 1987; Knudsen 2004; Hensch 2005; Werker & Hensch 2015;
Maurer & Lewis on cataracts; Bruer 1999; Rauscher, Shaw & Ky 1993; Howard-Jones 2014 (neuromyths, including
teacher surveys in China); Rea & Burton 2020 (the Heckman curve re-examined).

Myths: 三岁定终身 / 0–3 岁黄金期错过就晚了; 右脑开发; 莫扎特效应; 人只用了 10% 的大脑; 早教闪卡. Must link:
`action-potential`, `resting-potential`, `eye-vision`, `logistic-growth`, `exp-log`, `natural-selection`,
`overfitting` (pruning, one sentence), `randomised-controlled-trial`, `survivorship-bias`,
`regression-to-the-mean`, `behavioural-replication-record`. Owns: 大脑发育, 突触修剪, 敏感期, 关键期, 三岁定终身, 早教,
右脑开发, 莫扎特效应, 赫克曼曲线, brain development, synaptic pruning, sensitive period, critical period, early
intervention, Mozart effect, neuromyths. Risk: medium (L2 and L3 need care). Wave 3.

### 3.11 Queued: E11 screens, E12 sleep

Not in the first ten; briefed in one paragraph each so the lead can add a fourth wave.

- **E11 · `childhood/parenting/what-screens-do/` · 屏幕对孩子做了什么 / What Screens Do to Children.** Question:
  屏幕时间的坏处，是屏幕本身造成的，还是它挤掉的东西造成的？Chapters: the video deficit; displacement of sleep, talk and
  outdoor time; the tiny average associations with well-being (specification-curve analysis as the lab: the
  reader chooses among defensible analyses and watches the estimate move); content and co-viewing; myopia and
  outdoor time, where there are randomised trials in Chinese schools (He et al. 2015, JAMA; Wu et al. 2013,
  2018), which makes this chapter unusually strong for this readership; what WHO 2019 and AAP 2016 actually
  say and on what evidence. Sources also: Orben & Przybylski 2019; Madigan et al. 2019; Christakis et al. 2004;
  Anderson & Pempek 2005. Must link `multiple-comparisons`, `confounding-causal-diagram`, `eye-vision`,
  `relative-vs-absolute-risk`.
- **E12 · `childhood/parenting/how-children-sleep/` · 孩子的睡眠 / How Children Sleep.** Blocked on the held draft
  `biology/body/why-we-get-sleepy` (TASK-graph-r3 §3.B10), which reserves `sleep-pressure-process-s`,
  `two-process-model`, `circadian-period-free-run`, `light-phase-response-curve`, `chronotype-entrainment`,
  `caffeine-half-life` and three more. E12 takes none of them; it covers how the two processes mature (naps
  disappearing as sleep pressure builds more slowly), sleep needs by age and their spread (Paruthi et al. 2016),
  bedtime routines and sleep-training trials (Mindell et al. 2006; Hiscock et al. 2008; Price et al. 2012;
  Gradisar et al. 2016), co-sleeping across cultures (Mindell et al. 2010), and safe-sleep guidance as
  guidance. Write it after B10 is fixed and live, or decide to fold B10 into it.

### 3.12 Piaget and Vygotsky

No essay of their own. Each appears where the evidence bears on him: egocentrism and its revision in E9 ch8,
private speech in E4 ch5, the two frames for teaching in E8 ch7, intellectual realism in E6 ch3. Aliases 皮亚杰,
认知发展阶段, Piaget go to E9; 维果茨基, 最近发展区, 脚手架, Vygotsky, scaffolding go to E8.

### 3.13 Series-wide ownership

Writers work in parallel and cannot link each other's drafts, so the boundaries are fixed here.

| Topic | Owner | Others may |
|---|---|---|
| What a tantrum is, co-regulation, temperament | E1 | E2: one sentence, plain-text mention of E1 |
| Reinforcement, extinction burst, coercion, time-out, spanking, parenting styles | E2 | E1 ch6: three sentences on "giving in", plain text |
| Effect size as overlapping curves (`+effect-size-overlap`) | E2 | All others reuse the function in their own `models.js` with their own presets, give a three-sentence recap, and link E2 ch5 once it is live |
| Bivariate-normal "what r means" lab | E5 (no concept; a tool) | E1 L5, E6 L4 reuse the function |
| Regression to the mean | `numbers-lie` (live) | E2 ch1 applies it; nobody re-teaches |
| Confounding, RCTs, power, replication arithmetic | `how-we-know-what-causes-what` (live) | link |
| Which classic effects replicated, the funnel plot | `why-we-choose-badly` ch7 (live) | link; each essay's ledger covers only its own field |
| Discounting, present bias | `why-we-choose-badly` ch2 (live) | E4 links |
| Explore–exploit | `bandit-arms` (live lesson) | E8 applies |
| Self-control, executive function | E4 | E1 ch3 points to it in plain text |
| Praise and rewards | E7 | E2 treats praise only as a reinforcer |
| Institutional deprivation | E10 (brain and IQ data), E5 (attachment data) | each links the other after registration |
| Language sensitive period | E3 ch8 | E10 ch5 one paragraph and link |
| Fade-out of early programmes | whichever of E8, E10 registers first | the other links |
| Bilingual advantage in executive function | E3 ch6 | E4 one sentence |

Alias rulings against live concepts (checked 2026-12-10 against `atlas/details/*.nodes.js` on `origin/main`):

- 强化学习, reinforcement learning, 探索与利用, explore exploit belong to the bandit lesson's concept. E2 registers
  正强化, 负强化, 行为强化 and "positive / negative reinforcement", not the bare 强化 or "reinforcement". E8 registers
  孩子为什么爱探索 and similar everyday phrasings, not 探索与利用.
- 表扬了就变差, 批评了就变好 belong to `regression-to-the-mean`. E7 owns the bare 表扬; neither E2 nor E7 takes those two.
- 激励 belongs to `incentives`. E7 registers 奖励 and 内在动机, not 激励.
- 拖延, 现时偏好 belong to `present-bias-hyperbolic-discounting`; 注意力不集中 belongs to `working-memory-attention`.
  E4 registers 专注力 and 孩子坐不住, not those.
- No live concept holds 效应量 / effect size, 关键期 / critical period, 敏感期, 意志力, 自控力, 依恋, 双语, scaffolding or 气质
  in the sense used here (气质 and temperament appear only inside unrelated aliases: 大气质量, equal temperament).
  They go to the owners named in §3.
- The check was a grep of the riskiest terms, not of every alias. The registrar's collision pass (§5.5 step 7)
  is still required.

---

## 4. Quality bar for this topic

On top of §1. The reviewer enforces each line.

1. **Every empirical claim carries its grade and its size.** Grades reuse the site's labels:
   - 已确立: a meta-analysis or several large or preregistered studies agree.
   - 已演示: shown in particular studies; not yet replicated at scale, or laboratory only.
   - 某方声称: asserted by a programme, an author or a guideline body without direct evidence of that strength.
   - For famous findings, the ledger chapter adds 站住了 / 缩小了或有条件 / 没有重现.
   Sizes are given in units a parent can picture: minutes, percentage points, "x in 100 children", overlap of
   two curves. A bare "significantly" or "研究表明" fails review.
2. **Say what kind of study it was** the first time a finding appears: experiment, randomised trial,
   longitudinal correlation, twin or adoption design, parent report. Correlational findings are not written
   with causal verbs.
3. **Genes and child-driven effects are named, once per essay, where they apply.** Parents and children share
   genes; children shape how they are treated. An essay that reports parent–child correlations without this
   fails.
4. **No pop psychology.** Not used as explanation: "amygdala hijack", "upstairs and downstairs brain",
   left-brained and right-brained, learning styles, love languages, the four attachment styles as adult
   personality types, birth order, 原生家庭 determinism, 敏感期 as used in commercial Montessori marketing. Where
   readers will have met one, the essay says where it came from and what the data show.
5. **Culture is a variable, not a footnote.** Most samples are Western and middle-class. Each essay states
   where its key findings have been tested in Chinese or other East Asian samples, with the result, and where
   they have not. It does not assume the Western finding transfers, and it does not assume it fails. Chinese
   context that shapes the question is described neutrally: grandparent care, one or two children, academic
   pressure, 管 as care, co-sleeping, bilingual households. Mainland guidance (the 2012 guide for ages 3–6, the
   2021–2022 family-education law) is cited beside AAP and WHO where it exists; the writer opens the text.
6. **The home chapter is not preachy.** It is written as: what the evidence supports and how strongly; what it
   leaves to the family's own values; what each option costs. No 一定要 / 千万不要 / 好父母会, no guilt, no
   idealised parent. It says once that averages describe groups, and a particular child may differ.
7. **No medical or diagnostic advice.** The essays do not tell a reader whether a child is normal. Where a
   threshold exists in guidance (language milestones, tantrum frequency, sleep), the essay quotes the guidance
   with its source and date and says to raise it with a paediatrician, 儿保医生 or speech-language therapist. One
   sentence in the `.note`: 这不是医疗建议。
8. **Children in studies are described respectfully.** No naming or mocking of individual cases; "Little
   Albert"-style stories are told with what is known about them and their ethics.
9. **Models are honest about being toys.** A lab fitted to one study says so and says what population it was.
   A lab that is an analogy made runnable (E5 L1) says so in its title line.
10. **Privacy.** No detail of any real family, including the site owner's, in essays, briefs, commit messages
    or reports.

---

## 5. Production plan

### 5.1 Waves

| Wave | Essays | Why these |
|---|---|---|
| 1 (three writers in parallel) | **E1 melt-downs, E2 discipline, E3 language** | The three most useful to a parent of a preschooler. Lowest overlap once §3.13's E1/E2 ruling is applied; E3 shares nothing with the other two. E2 creates the effect-size concept every later essay links. |
| 2 | E4 self-control, E5 attachment, E6 drawing | After wave 1 is live, so `[[ ]]` links to E1 and E2 resolve. The category becomes a home tile when the fifth essay registers. |
| 3 | E7 praise and mindset, E8 play, E9 reading minds, E10 brain | Measure the atlas index first (§2). |
| 4 (optional) | E11 screens, E12 sleep | E12 waits for B10. |

Rule files: `.agent/econ-graph-r2/COMMON.md` and `REVIEWER.md` are local and gitignored, name the old scratch
path, and REVIEWER.md tells the reviewer to read BRIEF.md first, which conflicts with the cold read below.
Before wave 1 the lead copies adjusted versions into `.agent/childhood-r1/` (new scratch path, cold read first,
every claim checked) and points the two briefs below at them.

Per essay: writer → reviewer → (optional Haiku English polish, then the reviewer re-checks changed lines) →
registrar → lead commits and deploys. Three writers and, when they report, three reviewers; the registrar is
serial. Scratch directories: `.agent/childhood-r1/<task>/` inside the repo (gitignored; `/tmp` gets wiped).
The lead assigns ports.

### 5.2 Differences from the last rounds

- **Opus writes both languages.** HANDOFF §1 gives English to Haiku; for this series the writer produces
  `content.en.md` as an essay in its own right after the Chinese is final. Haiku may only polish English
  wording afterwards, never translate from scratch, never touch Chinese, numbers, keys or structure.
- **Every claim is checked, not five.** REVIEWER.md says to spot-check at least five sourced facts. Here the
  reviewer checks every row of the claims table.
- **A claims table in BRIEF.md** (below) replaces the free-form source list.
- **Concept cap of 6 + frontier** per essay (§2).

### 5.3 Writer brief (template; the lead fills the bracketed parts)

```
You are the WRITER of one essay in the child-development series. Model: Opus. You write Chinese first, then
English.

Read, in this order: .agent/econ-graph-r2/COMMON.md (hard rules: write only in your directory and your scratch
dir; no git writes; no rm, sed -i or kill; Edit/Write tools only; do not edit shared or generated files),
specs/child-development-series.md §1, §3.[N] (your essay), §3.13 (ownership) and §4 (quality bar),
specs/essay-briefs/STANDARD.md, specs/site-template.md §9a, then one reference essay in full:
psychology/decision/why-we-choose-badly/ (content.zh.md, page.json, bindings.cjs, models.js, app.js, figures/,
tests/, BRIEF.md).

Your directory: childhood/[subtopic]/[slug]/. Scratch: .agent/childhood-r1/[task]/. Port: [port].

Order of work:
1. Sources first. Open every anchor named for your labs and every source you will cite. Use WebSearch and
   WebFetch; prefer the paper, then the publisher abstract, then an author-hosted copy. Start BRIEF.md with the
   claims table:
   | # | Claim as the essay will state it | Grade | Study type | Source (authors, year, journal) | Where in the
   source (table, page, abstract) | URL opened | Writer checked (date) | Reviewer checked |
   A claim you could not open stays out of the essay or is written as unverified with its grade. Every number,
   finding, citation detail and ledger placement in the series file is a lead, not a fact, whether or not it
   carries a mark: it was written from memory. A ✓ there means only that a web search agreed with the headline
   figure; you still open the paper.
2. models.js and tests/models.cjs. Each lab is the model named in your brief, fitted to its anchor. If an
   anchor does not support the lab, do not invent parameters: make it a schematic diagram or cut it, and report
   it. Tests derive every number the prose will state.
3. content.zh.md in full: 26,000–32,000 characters, 9–11 chapters, natural Chinese for a parent with no
   background. Each chapter: law, the study told concretely, diagram, lab with a "how" line, what the reader
   saw and its name, and a .take paragraph on limits. The ledger chapter, the frontier chapter (已确立 / 已演示 /
   某方声称, every fact dated), and 在家里这意味着什么 written to §4 points 6 and 7.
4. app.js, figures/ (5–7 labs, 8 or more static diagrams), page.css, page.json (layout "essay", NO "status"),
   bindings.cjs, REGISTRY.json: at most 6 concepts plus the frontier concept, ids and aliases exactly as your
   brief's "owns" list unless you report a reason, each alias checked against site-registry.json; proposed
   edges listed in BRIEF.md as from>to:type with the chapter that justifies each.
5. content.en.md: the whole essay in English, same skeleton, written as English for a general reader, not word
   for word. Titles of other site pages match pages.config.js. No CJK visible in English mode.
6. Links: [[...]] only to live pages. Mentions of the other essays in this series stay plain text; list them
   in BRIEF.md under "convert at registration".
7. Checks: node scripts/build-pages.cjs <dir>, then --check; node <dir>/tests/models.cjs; a minimal
   tests/browser.cjs that starts and stops its own server on your port (zh at 1280 and 390, en at 1280, no
   console errors); node tests/google-analytics.cjs. One desktop and one phone screenshot, looked at.
8. Append "Status [date] (writer)" to BRIEF.md.

Report in under 400 words: the final chapter list and what you changed from the brief and why; each lab, its
anchor and whether the anchor held; the exact check output lines; claims left out because unverifiable; size
of content.zh.md in characters; what you did not verify. Nothing about any real family anywhere.
```

### 5.4 Reviewer checklist (a different Opus session; fact-checks every claim)

```
You are the independent REVIEWER of one essay. You did not write it. Read .agent/econ-graph-r2/COMMON.md and
REVIEWER.md, then specs/child-development-series.md §3.[N], §3.13 and §4. Do not read the writer's report.

1. Cold read. Open the built page in Chinese and read it top to bottom as a parent, using every lab as its
   "how" line says, before opening BRIEF.md or any code. Write down: where you were confused; where a sentence
   claimed more than the lab or the cited study shows; where the tone told you what to do or made you feel
   judged; which chapter you would skip.
2. Every claim. For each row of the claims table, open the source yourself (not the writer's URL if another
   copy exists) and confirm: the number, the sample, the study type, the direction, and that the essay's
   wording does not exceed it. Mark each row confirmed / corrected (old → new) / could not open. A row you could
   not open is either removed from the essay or rewritten as unverified. Then read the essay once more looking
   for claims that are not in the table, and add them.
3. Grades and sizes (§4.1–4.3). Every empirical claim has a grade and a size in plain units; study type is
   stated; no causal verb on a correlation; genes and child-driven effects named where they apply.
4. Replication status. For each famous finding, search for a later replication, meta-analysis or critique the
   writer missed (2018 onward especially). The ledger must match what you find.
5. Models. Re-derive two or three numbers per lab with your own short script. Confirm each lab is the named
   model fitted to its anchor, and that tests/models.cjs derives rather than repeats. A lab with invented
   parameters is cut to a diagram or flagged.
6. §4.4–4.8: pop-psychology terms, cultural coverage (is the Chinese or East Asian evidence stated, with the
   result?), the home chapter's tone, no diagnostic statements, guidance quoted with source and date.
7. English against Chinese for meaning; nothing added or dropped; natural terminology (the field's own English
   terms); no CJK in English mode.
8. Ownership: concepts and aliases match the brief; nothing taken from another owner (§3.13); recaps of owned
   concepts are three sentences or fewer and linked.
9. Fix what you find in the page's sources; rebuild; update tests when a number changes; never weaken a test.
   Run the structural checks. Append "Status [date] (reviewer)" to BRIEF.md with the filled "Reviewer checked"
   column and Verified-By in the AUTHORSHIP.md form.

Report in under 500 words: top five first-read notes; every error with its fix; rows you could not open; later
studies you added; check output lines; what remains unfixed or unchecked. If more than about a fifth of the
rows needed correction, say so first: the lead will send the essay back to a writer instead of registering it.
```

Gate: the lead registers an essay only when the reviewer's report shows no row left unopened in the essay and
the structural checks pass.

### 5.5 Registration (the single registrar)

Wave 0, before the first essay registers (hand edits in `pages.config.js` upper half and three small files):

1. `KNOWLEDGE_CATEGORIES`: add `{ id: "childhood", name: { zh: "儿童成长与养育", en: "Childhood & Parenting" } }`
   (suggested position: after `psychology`).
2. `KNOWLEDGE_SUBTOPICS.childhood`: `mind`, `learning`, `parenting` with the names in §2.
3. `childhood/index.html` redirect (copy `psychology/index.html`); subtopic stubs come from
   `build-site-nav.cjs`.
4. `atlas/graph/groups.json`: add `"childhood"` to the `categories` of the `life` group, so the importer needs
   no `--region`.
5. `scripts/build-home.cjs` `FAMILY`: `childhood: 'amber'`; update `specs/home.md` in the same commit.
6. `thumbs/covers.json`: pick the cover when the fifth page is live.
7. Collision pass: diff each wave's `REGISTRY.json` files against `site-registry.json` concepts, against each
   other, and against the ids reserved by the held sleep draft.
8. If any commit in this series is built by a model id not yet in `authorship/agents.json` (this design file was
   written by `claude-fable-5-2`), register the id first.

Per essay, the fixed three steps (HANDOFF part 2, 2026-12-02), unchanged:

1. Essay commit, alone, `git commit -- <dir>`, trailers from BRIEF.md: `Built-By: Claude Code
   (claude-opus-5-5, thinking: …); design Claude Code (claude-fable-5-2); English polish … if any`,
   `Verified-By:` the reviewer and scope, `Authorship-Impact: authored`. `provenanceNote` in `page.json` says
   in both languages that one model wrote both editions and another session checked every sourced claim.
2. Registration commit: `page.json` gets `category`, `subtopic`, `stage`, `"status": "live"`, `path`, `tags`;
   append the slug to `KNOWLEDGE_ESSAYS`; convert the plain-text mentions listed in BRIEF.md to `[[ ]]` (in
   this essay and in earlier essays of the series that named it); `build-registry`, provenance entry,
   `build-pages --all`, `build-site-nav`, `atlas-import-registry <dir>`, hand-written edges in
   `atlas/graph/lessons/<slug>.json` from the BRIEF's proposed list where the reason holds,
   `build-atlas-data --concept-map` and `--check` (**read the index size**), `build-search-index`,
   `capture-thumbs --slug` and `build-home`, the one-click search check for each chapter's everyday queries in
   both languages (发脾气怎么办, 孩子说话晚, 该不该打孩子 …).
3. Repoint the label to the registration commit, bump the atlas and search cache keys and
   `pages.config.js?v=`, rebuild pagefind, run the full check list in AGENTS.md, then the lead pushes and
   deploys with `python3 scripts/deploy-pi.py` from the deploy clone.

After each wave the lead updates HANDOFF.md part 2 and this file's status line.
