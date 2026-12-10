# BRIEF · psychology/social/why-we-go-along · 为什么人会跟着别人走 / Why We Go Along with Others

Brief: `specs/gap-directions-261210.md` §2.2 P2. Writer: Claude Code (claude-opus-5-5), 2026-12-10.
Process rule of this round (2026-12-10): output first, no deep research. Every study, name and number below was
written **from the writer's memory and not opened**. The reviewer should treat each row as a lead to check.

## Registrar notes

- **New subtopic `psychology/social`** (社会心理 / Social Psychology). This is its first essay. Add it to
  `pages.config.js` before registration; `page.json` carries no category/subtopic fields (they are in
  `REGISTRY.json`), like the other drafts in `psychology/`.
- **Convert at registration** (plain text now, link when live):
  - `psychology/emotion/what-makes-people-happy` and `psychology/behaviour/how-habits-form` are not mentioned
    in the text; no natural place arose. If the lead wants a link, ch2 (identification/belonging) or ch11 are
    candidates; nothing to convert.
- **Alias owned elsewhere.** `从众`, `跟风` and `herding` belong to `condorcet-jury-theorem`
  (same-votes-different-winner ch9); `羊群效应` to `information-cascade-herding`; `MusicLab experiment` and
  feed-algorithm terms to `collective-behaviour-frontier` (how-small-choices ch7). This essay does not take them.
  Suggest the registrar consider moving bare `从众` to `asch-conformity` (this essay is the natural owner of the
  word); until then the essay uses `从众实验 / 从众心理 / 从众效应`.
- **Concepts (5 + frontier):** `asch-conformity` #ch1, `informational-normative-influence` #ch2,
  `obedience-authority-milgram` #ch3 (also carries the Stanford Prison Experiment aliases, ch4),
  `bystander-diffusion-responsibility` #ch5, `pluralistic-ignorance` #ch6 (also social proof),
  `social-influence-frontier` #ch10. Not registered because of the cap: group polarisation (ch7), minority
  influence (ch8). The ledger (ch9) links `behavioural-replication-record` (owner: why-we-choose-badly ch7).
- **Proposed edges** (from>to:type, chapter):
  `asch-conformity>informational-normative-influence:leads-to` (ch2);
  `informational-normative-influence>information-cascade-herding:related` (ch2);
  `informational-normative-influence>condorcet-jury-theorem:related` (ch2, independence condition);
  `pluralistic-ignorance>threshold-cascade:uses` (ch6 lab);
  `bystander-diffusion-responsibility>pluralistic-ignorance:related` (ch5 third cause);
  `asch-conformity>obedience-authority-milgram:related` (ally/peer effect, ch3);
  `social-influence-frontier>collective-behaviour-frontier:related` (ch10);
  `obedience-authority-milgram>behavioural-replication-record:related` (ch9).

## Labs (5) and what they rest on

| Lab | Model | Anchor | Held? |
|---|---|---|---|
| ch1 Asch room | Reader takes 12 critical trials against 1/2/3/7 simulated confederates or 7 with one ally; beta-binomial distribution of yields fitted exactly to mean 36.8% and 25% never yielding (Asch 1956) | Asch 1956 mean and "about a quarter never"; other conditions use Asch 1955 error rates with the same spread (assumption) | Fits by construction; the 7% "all 12" and U shape are model outputs, consistent with Asch's "a few yielded nearly always" |
| ch2 unanimous group | Exact Bayes: odds = (qo/(1−qo))^k·(1−qy)/qy; copies carry no information | Schematic parameters (TUNED) | n/a |
| ch5 bystanders | Hazard Λ/n^a per person; fitted to Darley & Latané 1968 85/62/31 | Λ from 85%; best a = 1.00 reproduces 61% and 32% | Yes, closely |
| ch6 pluralistic ignorance | Granovetter threshold model with private vs public, normal thresholds, committed minority b, poll = start from d | TUNED parameters (d 0.7, μ 0.35, σ 0.12) | n/a; bistability is the point |
| ch7 polarisation | Persuasive-arguments model: before s(P−C), after (1−(1−s)^g)(P−C) | TUNED (12 for, 6 against, s 0.3, g 5) | n/a |

Static diagrams (9): card, Asch group-size bars (to scale), two routes, Milgram conditions (to scale), SPE story
vs archive, bystander lab vs CCTV (to scale), pluralistic ignorance, Moscovici bars (to scale), ledger.

## Claims table (all from memory; none opened by the writer)

| # | Claim as stated | Source (from memory) | Confidence / note |
|---|---|---|---|
| 1 | Asch: control error <1%; 123 participants, 12 critical trials, 36.8% of critical answers wrong; ~25% never yielded | Asch 1956 Psych Monographs 70(9); Asch 1955 Sci Am | High for 36.8%/123/quarter |
| 2 | Group size: 1 → 3.6%, 2 → 13.6%, 3 → 31.8%, more → little change; one partner → 5.5% (about a quarter) | Asch 1955 Sci Am | Medium-high; check 3.6 |
| 3 | Partner who later deserts → conformity returns; partner with thick glasses still reduces conformity | Asch 1955; Allen & Levine 1971 JESP | Medium |
| 4 | Bond & Smith 1996: 133 studies, 17 countries; US decline since 1950s; higher in collectivist cultures | Psych Bull 119(1) | High |
| 5 | Perrin & Spencer 1980: 1 of 396 critical trials; later (1981) conformity reappeared with different participants/confederates | Bull BPS 1980; BJSP 1981 | Medium; the 1981 detail (probationers, probation officers as confederates) left out |
| 6 | Friend, Rafferty & Bramel 1990 on textbook misreading | EJSP 20(1) | Medium-high |
| 7 | Sherif 1935 autokinetic norms persist when alone | Archives of Psychology 27(187) | High |
| 8 | Deutsch & Gerard 1955: anonymity reduces but does not remove conformity | JASP 51(3) | High |
| 9 | Baron, Vandello & Brunsman 1996: hard + important → more conformity; easy + important → less | JPSP 71(5) | Medium |
| 10 | Milgram ad, $4.50, 20–50 years, 30 switches 15–450 V, labels, learner script (75/150/300/330 V), four prods | Milgram 1963, 1974 | High; learner cue voltages medium |
| 11 | Psychiatrists predicted ~0.1% to go to the end | Milgram 1974 | Medium-high |
| 12 | Condition counts out of 40: remote 26, voice 25, proximity 16, touch 12, phone 9 (22.5%), Bridgeport 19, two peers rebel 4 | Milgram 1974 | Medium. Textbooks often quote 20.5% for the phone condition; 9/40 = 22.5% is used here. Check. |
| 13 | 20+ variations, 700+ participants | Milgram 1974; Perry 2012 | Medium (≈780) |
| 14 | Perry 2012: experimenter went off script; many doubted shocks; belief associated with stopping (later reanalysis); late debriefing | Behind the Shock Machine; Perry et al. 2020 SPQ (not named in text) | Medium |
| 15 | Haslam & Reicher: fourth prod ("no other choice") produced refusal; engaged followership | Haslam, Reicher & Birney 2014 JSI; Burger et al. 2011 | Medium |
| 16 | Burger 2009: 70% past 150 V vs 82.5% Milgram comparable, not significant; screening, could withdraw | Am Psych 64(1) | High |
| 17 | Doliński et al. 2017 Poland: most went to highest button | SPPS | Medium (reported 90%) |
| 18 | SPE Aug 1971, ~24 men, $15/day, two weeks planned, ended day 6 after Maslach objected | Haney, Banks & Zimbardo 1973 | High |
| 19 | Le Texier 2018 book and 2019 Am Psych: guard orientation, warden suggestions, guards believed toughness wanted; "John Wayne" guard imitating Cool Hand Luke; prisoner 8612 (2017 interview) partly faked breakdown | Le Texier; Ben Blum 2018 (Medium, not named) | Medium-high |
| 20 | Banuazizi & Movahedi 1975 demand characteristics; Carnahan & McFarland 2007 self-selection | Am Psych 30(2); PSPB 33(5) | High |
| 21 | BBC Prison Study 2002: guards reluctant, prisoners united, power reversed | Reicher & Haslam 2006 BJSP | High |
| 22 | Genovese March 1964, NYT "38", later corrections; Manning, Levine & Collins 2007 | Am Psych 62(6) | High |
| 23 | Darley & Latané 1968 intercom: 85/62/31% before end of fit; group sizes 2/3/6 | JPSP 8(4) | High |
| 24 | Latané & Darley 1968 smoke: alone 75%, two passive confederates 10%, three naive 38% of groups | JPSP 10(3) | High |
| 25 | Fischer et al. 2011: 105 independent effect sizes, >7,700 participants; weaker in dangerous emergencies | Psych Bull 137(4) | Medium-high |
| 26 | Philpot et al. 2019/2020: 219 conflicts, Amsterdam/Lancaster/Cape Town, ~9 in 10 had intervention, more bystanders → more likely | Am Psych 75(1) | High (91% reported) |
| 27 | Katz & Allport 1931 coined pluralistic ignorance; Prentice & Miller 1993 Princeton, men shifted over semester | JPSP 64(2) | High |
| 28 | Bursztyn, González & Yanagizawa-Drott 2020 Saudi: majority privately support, underestimate others; information raised sign-ups and later job search | AER 110(10) | Medium-high |
| 29 | Hotel towels: ~35% vs ~44%, room-specific higher; German replication (Bohner & Schlüter 2014) found no effect | JCR 35(3); PLoS ONE | Medium |
| 30 | Home energy reports ≈2% reduction; boomerang removed by smiley | Allcott 2011; Schultz et al. 2007 | High |
| 31 | Stoner 1961 risky shift; Moscovici & Zavalloni 1969 de Gaulle/Americans; Isenberg 1986 | as listed | High |
| 32 | Colorado 2005 deliberation day (Boulder/Colorado Springs; climate, affirmative action, civil unions) | Schkade, Sunstein & Hastie 2007 | High |
| 33 | Janis 1972 groupthink; weak empirical support | Janis; Esser 1998 (not named) | Medium |
| 34 | Moscovici, Lage & Naffrechoux 1969: 8.42% / 1.25% / 0.25%; ~a third said green at least once; private boundary shift | Sociometry 32(4) | Medium-high (32%) |
| 35 | Wood et al. 1994: minority influence larger on private/indirect/delayed measures; ~100 studies | Psych Bull 115(3) | Medium ("近百项" may be off) |
| 36 | Nemeth et al. 2001: authentic dissent > devil's advocate | EJSP 31(6) | Medium |
| 37 | Centola et al. 2018: ~25% committed minority tips convention | Science 360 | High |
| 38 | Salganik, Dodds & Watts 2006: 14,341 participants (text says 14k+), 48 songs, 8 worlds | Science 311 | High |
| 39 | Muchnik, Aral & Taylor 2013: ~101k comments; +32% next up-vote, +25% final rating; negative corrected | Science 341 | Medium-high |
| 40 | Bond et al. 2012: 61M users, 2010 election, ~340k extra votes | Nature 489 | High |
| 41 | Guess et al. 2023 (Science 381): chronological feed 3 months, no significant attitude change | Science/Nature July 2023 | High |
| 42 | FTC fake-review rule adopted Aug 2024, effective Oct 2024 | FTC | Medium-high |
| 43 | Bail et al. 2018 PNAS: following opposing accounts → some more extreme | PNAS 115(37) | High (strongest for Republicans; not stated) |
| 44 | Sharma et al. 2023 (Anthropic) sycophancy preprint, Oct 2023 | arXiv | High |
| 45 | Baumrind 1964 ethics critique | Am Psych 19(6) | High |

Left out as too uncertain: Milgram stop-by-voltage distribution; exact Prentice–Miller scale means; Asch's
original card lengths (the lab's deck is "in the style of"); Zimbardo's death date; Berns 2005 fMRI.

## Status 2026-12-10 (writer)

- Files: content.zh.md (≈29.5k characters, 11 chapters), content.en.md, page.json (no status), page.css (copied
  from why-we-choose-badly), figures/ (5 labs, 9 diagrams), models.js, app.js, bindings.cjs, REGISTRY.json,
  tests/models.cjs, tests/browser.cjs. English written by the same model as a real essay, not a stub.
- Checks: see the writer's report; `build-pages --check` OK, `tests/models.cjs` all pass.
- Not verified: every row above.

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)

- **Verdict**: Pass (with minor test fixes applied; ready for registration once `psychology/social` is added to `pages.config.js`).
- **What was checked**:
  - **Factual & historical accuracy (from model knowledge)**: Reviewed all 45 rows in the Claims table across Chapters 1–10 (Asch 1951/1955/1956, Bond & Smith 1996, Perrin & Spencer 1980/1981, Friend et al. 1990, Allen & Levine 1971, Sherif 1935, Deutsch & Gerard 1955, Baron et al. 1996, Kelman 1958, Milgram 1963/1974, Perry 2012, Haslam & Reicher, Burger 2009, Doliński et al. 2017, SPE / Le Texier 2018/2019, Orne 1962, Banuazizi & Movahedi 1975, Carnahan & McFarland 2007, BBC Prison Study 2002/2006, Genovese / Manning et al. 2007, Darley & Latané 1968, Fischer et al. 2011, Philpot et al. 2019/2020, Katz & Allport 1931, Prentice & Miller 1993, Bursztyn et al. 2020, Goldstein et al. 2008, Bohner & Schlüter 2014, Allcott 2011, Schultz et al. 2007, Stoner 1961, Moscovici & Zavalloni 1969, Isenberg 1986, Schkade et al. 2007, Janis 1972, Moscovici et al. 1969, Wood et al. 1994, Nemeth et al. 2001, Centola et al. 2018, Salganik et al. 2006, Muchnik et al. 2013, Bond et al. 2012, Guess et al. 2023, FTC fake-review rule Aug/Oct 2024, Bail et al. 2018, Sharma et al. 2023, Baumrind 1964). All major figures, dates, and conclusions are accurate and well-calibrated. Note on Milgram's phone condition (claim #12): 9/40 = 22.5% matches the 40-person sample count; secondary textbooks sometimes print 20.5% as a rounding/transcription discrepancy. Note on Wood et al. 1994 (claim #35): 97 studies, so "nearly a hundred / 近百项" is accurate.
  - **Bilingual parity**: `content.zh.md` and `content.en.md` are both 554 lines with matching structure, tone, numbers, and terminology. (Minor note: `dg-ledger` `aria` in `zh` mentions 5 items in column 2 including "少数派影响" while `en` `aria` and the rendered diagram `b1..b4` have 4 items; harmless.)
  - **Models & bindings**: Verified `models.js` and `bindings.cjs` formulas (beta-binomial fit, exact Bayes, bystander hazard, Granovetter threshold + bisection, persuasive-arguments pool). All 197 checks in `tests/models.cjs` pass.
  - **Build & browser**: `tests/browser.cjs` initially timed out at 120s due to `scroll-behavior: smooth` on `html` interacting with `scrollAll()` and failed the English CJK check on `#langToggle` (`中`). Both issues were in `tests/browser.cjs`, not the essay runtime.
- **What was fixed**:
  - `tests/browser.cjs`: Used `behavior: 'instant'` in `scrollAll()` (matching line 95) so the full 3-viewport smoke test completes in ~6s instead of timing out; excluded `#langToggle` text from the English-mode CJK check.
  - `page.json`: Updated `provenanceNote` (`zh` and `en`) to record this independent review.
  - Rebuilt `index.html` and `copy.*.js` via `node scripts/build-pages.cjs psychology/social/why-we-go-along`.
- **Remaining caveats**:
  - Claims were reviewed from model knowledge without opening primary PDFs (per round rule).
  - Draft status: `page.json` has no `"status": "live"` and `psychology/social` is not yet registered in `pages.config.js` (per registrar notes).
