# BRIEF: what-the-turing-test-shows (R5-02)

philosophy / mind (existing subtopic) / senior. zh and en, 11 chapters, 5 labs, 9 diagrams.
The angle: "has any AI passed" is a question about rules. Two peer-reviewed papers of 2026 give opposite answers. State each with its rules, then ask what a pass would show.

## Claims and sources

Opened 24 December 2026. FULL = full text read; PART = parts read; ABS = abstract only; 2ND = second-hand.

| Ch | Claim | Source | Read |
|---|---|---|---|
| 1, 4, 11 | Nine objections, Jefferson and Lovelace with Turing's answers (section 6); the game with man, woman, questioner; machine takes A; nine inches; sum 34957 + 70764 answered 105621 after about 30 s (true sum 105721); 70 per cent / five minutes / about fifty years; "too meaningless to deserve discussion"; last sentence | Turing 1950, Mind LIX (236), 433–460: https://courses.cs.umbc.edu/471/papers/turing.pdf ; second copy https://www.abelard.org/turpap/turpap.php | FULL. The first is a retyping with slips (10⁹ printed as 109); quotations checked against the second |
| 1, 2 | 1952 radio discussion: a jury; "at least 100 years" with no questions barred | through Proudfoot and others 2026 | 2ND, said in the footer |
| 3 | 1991: 10 judges, 6 programs, 2 people, about 7 min (planned 15), one topic each, no "trickery or guile"; 5 of 10; one of the people was called a machine three times | Shieber 1994, CACM: https://arxiv.org/abs/cmp-lg/9404002 (he was a referee there) | FULL |
| 3, 4 | 2014: 30 judges, 5 min, 33%, more than 30% as the mark | https://archive.reading.ac.uk/news-events/2014/June/pr583836.html ; critics: https://scottaaronson.blog/?p=1858 , https://plato.stanford.edu/entries/turing-test/ | FULL. Journal report by Warwick and Shah (10.1080/0952813X.2015.1055826): could NOT be opened, said in the text |
| 3 | 2023: 1.5 million, 2 min, 60% with a bot, 73% with a person | Jannai and others: https://arxiv.org/abs/2305.20010 | FULL (company report) |
| 3 | 2024: 5 min, 500 people, 54 / 50 / 22 / 67% | Jones and Bergen: https://arxiv.org/abs/2405.08007 | FULL preprint; the 2025 conference version by Jones, Rathi, Taylor and Bergen (10.1145/3715275.3732108) not read, its GPT-4o figure (77%) through the PNAS paper, said in the text |
| 3, 4, 5, 6, 9, 10, 11 | May 2026: 5 min and 15 min, win rates, question types, no effect of number of messages or AI knowledge, humans told to role-play might equal the model | Jones and Bergen, PNAS, 19 May 2026: https://doi.org/10.1073/pnas.2524472123 , open at https://europepmc.org/articles/PMC13214042 | FULL; SI appendix not read |
| 3, 4, 10 | October 2026: no time limit, 36 of 37 and mean 14 min; man as woman 16 of 37 right; "not implemented"; one model, one prompt | Proudfoot, Temtsin, Bartneck: https://doi.org/10.1017/psa.2026.10282 ; numbers in Temtsin and others: https://arxiv.org/abs/2501.17629 | FULL both. One sentence of the preprint (v2) has the two games' labels swapped; its tables are clear |
| 3, 5, 10, 11 | September 2026, Finnish: 36 games, 30–100 min; 17 / 16 / 3; colloquial language 2 right, 15 wrong, 6 undecided of 23 | Segersven and Henttonen: https://arxiv.org/abs/2609.18394 | PART, preprint |
| 6, 9 | ELIZA: keywords and rules, why a psychiatrist, hard to convince, understanding shown by conclusions drawn | Weizenbaum 1966: https://doi.org/10.1145/365153.365168 , scan https://web.stanford.edu/class/cs124/p36-weizenabaum.pdf | FULL. Paraphrased; no transcript is reproduced |
| 7 | Block's machine | SEP "The Turing Test" §4.2 | 2ND, said in the text (10.2307/2184371 not opened) |
| 7 | 405 billion parameters | https://arxiv.org/abs/2407.21783 | ABS |
| 8, 9 | Chinese room, "we are such machines", replies and Searle's answers | Searle 1980: https://rintintin.colorado.edu/~vancecd/phil201/Searle.pdf (10.1017/S0140525X00005756) | PART (excerpt), said in the text |
| 9 | Virtual mind, Fodor, Churchlands, speed, cell-by-cell replacement | https://plato.stanford.edu/entries/chinese-room/ | FULL |
| 10 | Over 3,800 judges; 92.5% balanced accuracy for GPT-5 text | Zhao and others: https://arxiv.org/abs/2610.32868 | PART, preprint |
| 10 | Defence of Turing: common criticisms aim at later versions | Gonçalves: https://arxiv.org/abs/2511.20699 | PART, preprint |

Left out: Turing's prosecution and death (not needed for the question); PARRY (Colby's papers not opened); when the Loebner Prize ended (sources disagree); the makers' own remarks on 2014 (only through a blog).

## Models

1. ch4: exact binomial, p = 1/2, tails of at most 2.5% each. Real counts: 10/30, 11/60, 49/108, 74/107, 89/150, 1/37, 21/37. The page says that games are not independent and that 2014 may not have been a forced choice.
2. ch5: right = Φ(h·√(m/(1+(m−1)r))/√2). h fitted to the 5-minute scores of the Prolific judges (20/73, 90/139), carried to 22 messages: ELIZA 84.0% against 83.2% seen; LLaMa with persona 26.5% against 44.4%: the miss is stated on the page. The bars are ±1.96 standard errors. My own illustration, not the paper's.
3. ch6: twelve rules of my own, held in the copy files, so the list shown is the program. There is no text box (lead's decision, 2026-12-24: a reader in distress might type into it, and no word list catches everything). The reader presses one of fifteen prepared everyday lines; seven of them have a word to swap. The page marks the keyword found and the words copied. Lines 8 to 15 mostly show the rules failing. tests/models.cjs pins the rule and the copied words for every line and every word in both languages. If lines are added: nothing about sadness, failure, health, family quarrels or death, and no free typing.
4. ch7: V^(L·m) lines; exact.
5. ch8: signs, story and three shape rules of my own; the answers are checked against the meaning for 300 piles.

## Proposed edges

- turing-machine > imitation-game : connection, ch1
- signal-detection-theory > pass-rate-against-chance : foundation, ch2
- binomial-normal > pass-rate-against-chance : foundation, ch4
- next-token-bigram > eliza-effect : connection, ch6
- prediction-is-compression > lookup-table-mind : connection, ch7
- lookup-table-mind > chinese-room : connection, ch8
- chinese-room > systems-reply : foundation, ch9
- hard-problem-of-consciousness > systems-reply : connection, ch9
- machine-consciousness-question > turing-test-frontier : connection, ch10

The ids of the older concepts were found in site-registry.json of the clone.

## Pages that should link back

- what-consciousness-is ch11 (passing a test is not consciousness)
- how-a-chatbot-writes ch2 (ELIZA as the contrast to predicting the next word)
- what-computers-cannot-compute ch1 (Turing's later question)
- do-animals-have-language ch1 (behaviour as the ruler)
- signal-detection step3 (one chair or two)

how-machine-translation-works was not live in the clone, so there is no link; ch8 is the place for one.

## For the reviewer

- The word "passed": both camps are given, neither is called right. Systems are named as in the papers, in the papers' order or in order of date; no ranking, no praise. All the language models scored here come from other companies than the one that made the model that wrote the page; the footer says so.
- Two printed pooled rates differ slightly from my pooling of the paper's tables (GPT-4.5 no persona 35.5%, GPT-4o 21.6%); the page uses the printed 36% and 21%. The paper's abstract gives 38% and 36% the other way round from its text.
- The two editions tell the Chinese room differently on purpose: the zh reader stands outside and passes the notes in, then sits in a room with made-up signs; the en reader starts inside. Same keys.
- ch5 is the place to be strict: the lab is mine, and one of its two forecasts fails.

Status 2026-12-24 (writer): written, built and tested in a scratch clone; not registered, not committed. No human expert has reviewed it.

## Status 2026-12-24 (reviewer)

READY. Corrected: free typing removed from ch6; the 5-minute study's link between game length and accuracy (LLaMa up, ELIZA down) was left out of ch5; Canterbury also compared with a coin toss (fig. 8, ch3, ch4); LLaMa's 45% with students against 65% online; the authors and the GPT-4o result of the 2025 conference paper; the Finnish authors' expectation; "the machine paused" (Turing does not say who answers); "never set a pass mark" made exact; Turing's 1952 "at least 100 years" and his answers to two objections added; Searle's answer on the second speaker, Fodor's later change of view; zh ch11 said that confidence does not help, the paper says knowledge of AI does not. Lab numbers recomputed with separate code.
Not verified: the 2025 conference paper, the 2014 journal report, Block 1981 and the PNAS SI appendix were not opened; the Finnish, Zhao and Gonçalves preprints were read in part. "Might need years for one answer" (ch9) is an estimate without a source.

Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable), independent review: sources opened again, models recomputed, both editions, labs and figures at 320 px
