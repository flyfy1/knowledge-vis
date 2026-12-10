# BRIEF · Why the Industrial Revolution Began in Britain (工业革命为什么先在英国发生)

Writer: Claude Code (claude-opus-5-5), 2026-12-10, from specs/gap-directions-261210.md Y1. Draft; not reviewed.
Rule for this round (owner, 2026-12-10): output first, no deep research. **Nothing below was opened or checked
against a source.** Every historical figure and attribution is from the writer's memory; the reviewer (Fable) should
treat the whole list as unverified and check the items marked ⚠ first.

## Registration notes (for the registrar)

- **New top-level category `history`** · 历史 / History. Needs a row in `KNOWLEDGE_CATEGORIES` (pages.config.js), a
  `history/index.html` redirect, a `FAMILY` entry in `scripts/build-home.cjs`, and an atlas region mapping in
  `scripts/atlas-regions.cjs` / `atlas/graph/groups.json` (suggest the region that holds `economics`).
- **New subtopic `economy`** · 经济史 / Economic History (REGISTRY.json `subtopicName`). Add to `KNOWLEDGE_SUBTOPICS`.
- Kicker used: 历史 · 经济史 · 一篇可以动手的长文 / History · Economic history · A hands-on essay. Stage `senior`.
- Convert at registration: page.json gets `"status": "live"` (+ registry fields already present), provenance entry,
  then `build-registry`, `build-pages --all`, site-nav, atlas import, search, thumbs, `build-home`.
- The provenanceNote in page.json says "written from the writer's own knowledge… awaiting review"; update it after
  the review (who reviewed, what was checked).
- No shared file was edited. `--check` passes as a draft.

## Concepts (REGISTRY.json): 5 + frontier

| id | anchor | note |
|---|---|---|
| `malthusian-trap` | #ch1 | new |
| `high-wage-induced-innovation` | #ch3 | new |
| `industrial-enlightenment` | #ch5 | new (Mokyr; Clark and McCloskey covered here) |
| `great-divergence-britain-china` | #ch6 | new |
| `steam-engine-duty-efficiency` | #ch7 | new |
| `industrial-revolution-explanations` | #ch10 | frontier/ledger |

Ids and aliases were checked for collisions against atlas/data.js and atlas/graph/aliases.json (squashed exact match):
none found. Ch4 (institutions) registers nothing: `institutions-growth-evidence` is owned by
economics/growth/why-some-countries-got-rich#ch8 and is linked as `[[concept:…]]`. Ch8, ch9, ch11 register nothing.
Suggested hand-written edges: malthusian-trap → logistic-growth; steam-engine-duty-efficiency → carnot-cycle;
steam-engine-duty-efficiency → wrights-law-cost-curve; industrial-enlightenment → ideas-nonrival-increasing-returns;
high-wage-induced-innovation → institutions-growth-evidence (via ch4); malthusian-trap → solow-steady-state-convergence
(ch1: diminishing returns to a fixed factor, one sentence and a concept link).

Links used: why-some-countries-got-rich #ch1, #ch8, #ch10; carnot-cycle#step4; thermodynamics#step3; logistic-growth;
concept:solow-steady-state-convergence, concept:institutions-growth-evidence, concept:ideas-nonrival-increasing-returns, concept:wrights-law-cost-curve.

## Structure changes from the brief

11 chapters as briefed, except ch10 merges "几种解释各自解释不了什么" with the frontier (已确立 / 已演示 / 某方声称), so
the last chapter stays usable and unregistered. Clark is placed in ch1 (stagnation) and ch5 (culture). Four labs
(ch1 Malthus, ch3 Allen calculator, ch7 engines, ch8 two-sector), seven static diagrams. The brief's "learning curve"
lab became the engine-duty lab (efficiency over time, Carnot ceiling, coal cost); Wright's law itself is linked, not
refitted. Reuse: ch6 reuses the ch3 calculator (Jiangnan preset); ch8 reuses the ch1 model's threshold; ch9 reuses
ch3's logic.

## Models (all toys; numbers pinned by tests/models.cjs)

- ch1: y = A·(X/L)^β, n = η·ln(y/y_sub) clipped to [−3, 1.5]%/yr; β = 0.4, η = 0.05 **illustrative**. Threshold
  (1+n_max)^β − 1 = 0.60%/yr is a property of the toy, not a historical estimate.
- ch3: return = (w·S − pE·E)/(pK·K) − δ. Machines and the three price presets are **invented illustrative values**
  that follow Allen's ranking (England dear labour / cheap coal; France; Jiangnan cheap labour / dear fuel). Labelled
  as such in the lab and prose. ⚠ Reviewer: decide whether this is acceptable under STANDARD §6 (an invented machine
  with a real decision rule) or whether it should be recalibrated to Allen's published jenny numbers.
- ch7: duty → efficiency with 84 lb bushel, 30 MJ/kg coal, 1 ft-lb = 1.3558 J; Carnot with 40 °C condenser.
- ch8: share-weighted two-sector growth; defaults illustrative, chosen to resemble Crafts–Harley's shape.
- ch9: identity wage = labour share × output per worker.

## Figures from memory (all unverified)

⚠ = most likely to be wrong or mis-attributed; check first.

- Black Death 1348–50 killed ~⅓–½ of England's population; real wages ~doubled for a century+, low again by late
  16th c. (Phelps Brown–Hopkins / Clark series).
- ⚠ Allen welfare ratios: London/Amsterdam labourers ~3–4× bare-bones subsistence in the 18th c.; Beijing/Delhi ~1×.
- Maddison (1990 GK$) 1820: UK 1,706, China 600 (ratio 2.8).
- ⚠ Broadberry, Guan & Li (2018 JEH): China near England under the Northern Song, behind by ~1700.
- ⚠ Li Bozhong & van Zanden (2012 JEH): Songjiang/Huating-Lou 1820s well below the Netherlands.
- ⚠ Allen's jenny returns (high in England, low in France, negative in India): exact numbers deliberately not quoted.
- Hicks 1932 *The Theory of Wages* as the origin of induced innovation.
- ⚠ Humphries & Schneider (2019, EcHR) on hand-spinners' wages; Allen's reply (year not stated in the essay).
- North & Weingast 1989 JEH; Bank of England 1694; ⚠ government rates "from double digits to 3–4% by mid-18th c.".
- Acemoglu, Johnson & Robinson 2005 AER "The Rise of Europe"; *Why Nations Fail* 2012; Nobel Oct 2024.
- Statute of Monopolies 1624, 14-year patents.
- ⚠ Clark 1996 (no break in private returns around 1688); ⚠ Sussman & Yafeh (government borrowing costs stayed high).
- Brewer 1989 *The Sinews of Power*, "fiscal-military state".
- ⚠ Boldrin & Levine on Watt refusing high-pressure licences.
- Mokyr: propositional/prescriptive knowledge, Industrial Enlightenment; ⚠ Nobel Oct 2025 shared with Aghion and Howitt.
- Torricelli / von Guericke / Boyle; Watt at Glasgow, Joseph Black, latent heat; Lunar Society members; Royal Society
  1660; Society of Arts 1754.
- ⚠ Kelly, Mokyr & Ó Gráda "tweakers", upper-tail skills; papers "since 2014".
- ⚠ Squicciarini & Voigtländer 2015 QJE, Encyclopédie subscriptions.
- ⚠ Clark: rich had more surviving children 1250–1800 (wills); *The Son Also Rises* 2014.
- McCloskey *Bourgeois Dignity* 2010.
- Wrigley *Energy and the English Industrial Revolution* 2010; ⚠ "coal energy far exceeded all British woodland's
  annual growth by the first half of the 19th c." (stated qualitatively).
- ⚠ Hartwell: very high Northern Song iron output (no number given).
- ⚠ Pomeranz: Chinese north-west mines dry, problems of ventilation; "ghost acres" = tens of millions of acres.
- Eric Williams 1944; ⚠ O'Brien (colonial profits small relative to investment).
- Wang Zhen *Nongshu* 1313, water-powered hemp spinning frame (水转大纺车), "dozens of spindles".
- ⚠ Allen et al. 2011 on Chinese wages (Beijing, Canton at bare subsistence).
- Philip Huang "involution"; Hayami Akira "industrious revolution".
- Newcomen 1712 near Dudley Castle; Watt 1763–64 Glasgow model; patent 1769; Boulton partnership 1775; patent extended
  to 1800; royalty one-third of fuel saved vs Newcomen; Cornwall first market.
- ⚠ Duties (Mft-lb per 84 lb bushel): Newcomen ~5.6 (Smeaton's survey c.1769), Smeaton ~9.5, Watt ~21, Cornish
  average ~20 (1814) and ~60 (1840s), best ~100. Sources disagree by 20–30%; the 94 lb Cornish bushel is ignored.
- Lean's Engine Reporter from 1811; Nuvolari "collective invention"; Trevithick, Woolf.
- Carnot 1824; "thermodynamics owes more to the steam engine…" quip (attribution not given).
- ⚠ Crafts/Crafts–Harley: GDP ~1%/yr 1760–1800, ~2% 1800–1830, per head a few tenths of a percent.
- ⚠ Crafts 2004 (EJ): steam's productivity contribution small before 1830.
- ⚠ Allen 2009 Engels' pause: output per worker +46%, real wage +12%, 1780–1840; profit rate ~doubled.
- Feinstein 1998 real wages; falling heights for early-19th-c. birth cohorts; Humphries 2010 child labour; Factory Act
  1833 (no children under nine in textile mills); ⚠ Voth on rising annual hours 1760–1830; Combination Acts 1799–1824.
- ⚠ Hanlon 2015 Econometrica (cotton famine, directed technical change).
- ⚠ Clark & Jacks 2007 (coal supply elastic, not a bottleneck).

## Checks run (2026-12-10)

- `node scripts/build-pages.cjs <dir>` and `--check`: OK (draft warning only).
- `node <dir>/tests/models.cjs`: 69 checks OK.
- `tests/browser.cjs` (port 18924, Chrome, third-party blocked): 43/43; zh 1280/390, en 1280.
- `node tests/google-analytics.cjs`: passed.

## Status 2026-12-10 (reviewer, Fable)

Read both editions cold against the reviewer's own knowledge only; no source was opened. Verdict: sound and fair to
each school; targeted fixes, no rewrite. Edits (content.zh.md and content.en.md in step, same paragraphs, no number
in models.js or the tests changed):

- ch2 law, prose, take and ledger l2: the Britain/China gap on Maddison is about 8–9× by 1913 and passes 10× only by
  the mid-20th century; "more than tenfold in the 19th century" / "十几倍" removed (zh and en also disagreed).
  "Doubled every fifty years" → "fifty to sixty".
- ch3 and ch6: the two machines' parameters, not only the three price presets, are now labelled as invented
  illustrative values in the lab text, the prose, the take and the ch6 reuse (both languages); ch6 no longer says the
  toy "fits" the Wang Zhen spinning frame, only that the direction is consistent.
- ch4 patents: Watt "refused to license high pressure" → opposed it and blocked rivals by litigation; "Cornish engines
  improved fast after 1800" corrected to the 1810s (the essay's own data: Watt 21, Cornish 1814 average 20); added the
  Selgin–Turner reply to Boldrin–Levine. en: Statute wording "true and first inventor".
- ch5: "tweakers" attributed to Meisenzahl & Mokyr (2012), not Kelly–Mokyr–Ó Gráda; Clark's wills are mostly
  16th–17th century, the 1250–1800 span is his argument.
- ch6: Shanxi/Shaanxi/Inner Mongolia called inland north China, not "north-west"; small mines near Jiangnan and the
  lack of a cheap water route noted; ghost acres dated c.1830; Allen et al. 2011 includes the Suzhou area and compares
  with lower-wage Europe; the non sequitur "if Jiangnan was poor no windfall is needed" reworded; Pomeranz's later
  concession on timing added (also in ledger l3).
- ch7 take: Cornish duties were reported per 94 lb bushel, so the Cornish efficiencies here run about a tenth high.
- ch8: the toy's levels run above Crafts–Harley (0.8% in 1800 vs a few tenths); only the shape is claimed.
- ch9: heights wording softened; "the only source" of rising living standards reworded.
- ch10: Clark & Jacks summarised more exactly; invented Chinese title 《儿子也起来》 replaced by the English title.
- en ch1: garbled Solow clause fixed. Footer: reviewer note, two added sources. page.json provenanceNote updated.

Checked and left as written (matches the reviewer's memory): Mokyr's 2025 Nobel (half to Mokyr, half shared by Aghion
and Howitt); AJR 2024; Maddison 1,706 / 600; Allen's welfare ratios and 46% / 12%; Smeaton's 5.6 and 9.5, Watt ~21,
the one-third royalty; Crafts–Harley ~1% and ~2%; Hanlon 2015; Sussman & Yafeh; Clark 1996; Feinstein; Voth.
Still unverified against sources: everything else marked ⚠ above. Not done: recalibrating ch3 to Allen's published
jenny returns (kept as a labelled toy), and converting Cornish duties to the 84 lb bushel.

Checks: build + `--check` OK (draft warning only); `tests/models.cjs` 69 checks OK; `tests/browser.cjs` 43/43
(ESSAY_PORT=18934).
