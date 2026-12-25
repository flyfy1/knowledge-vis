# BRIEF · childhood/learning/how-children-learn-to-read

孩子是怎么学会认字和阅读的？ / How Do Children Learn to Read? Design: brief 12 of kg-1222/round-5/BRIEFS-01-12.md; rules in kg-1222/WRITER.md and
round-3/WRITER-TASK.md. Written by Claude Code (claude-opus-5-6). Sources were opened while writing; the log is below.

Question: speech comes by itself; why must reading be taught, and why does it take longer in some languages? Answer: marks have to be joined to
pieces of speech that nobody hears without being shown; how long that takes depends much on how the script records sound; the rest children teach
themselves, word by word.

## For the registrar

- **Import `how-children-learn-to-count` first.** This essay links to it. In the scratch clone it was registered temporarily so that the link resolved.
- Subtopic `childhood/learning` exists. `page.json` has no category, path, tags or status: take them from REGISTRY.json. `tests/models.cjs`
  asserts that `status` is absent; flip that check at registration.
- Built and tested against release 27 of reg-repo (with why-english-spelling-is-strange), not against `repo`, whose registry is older.
- 6 concepts plus the frontier. The brief's list had five plus the frontier; `learning-chinese-characters` is added (chapters 6 and 7, own search phrases).
- Phrases owned: how do children learn to read, what is phonics, 自然拼读是什么意思, 孩子认字和拼音先学哪个. `deep-orthography` keeps "orthographic depth".
- No link to the six held pages (tested).

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| phonemic-awareness > letter-sound-decoding | foundation | ch1–3 |
| letter-sound-decoding > self-teaching-hypothesis | foundation | ch5 |
| deep-orthography > orthographic-depth-reading | foundation | ch4 |
| phono-semantic-compounds > learning-chinese-characters | foundation | ch6 |
| morphosyllabic-writing > learning-chinese-characters | foundation | ch2, ch6 |
| letter-sound-decoding > simple-view-of-reading | foundation | ch8 |
| self-teaching-hypothesis > learning-chinese-characters | application | ch5–7 |
| sign-inventory-script-type > letter-sound-decoding | seeAlso | ch2: how finely a script cuts speech |
| statistical-word-segmentation > phonemic-awareness | seeAlso | ch1 |
| working-memory-attention > simple-view-of-reading | seeAlso | ch8 |
| character-frequency-coverage > simple-view-of-reading | seeAlso | ch8: knowing characters is not knowing words |

### Pages that should link back here

- how-children-learn-to-talk (ch7) → #ch6
- how-chinese-characters-work (#ch3) → #ch6
- why-english-spelling-is-strange (#ch8) → #ch4
- how-lost-scripts-are-read (#ch2) → #ch2
- how-children-learn-to-count → #ch2
- how-the-brain-divides-its-work → #ch9

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | Independent check |
|---|---|---|---|
| 2 (reused in 6, bound number) | Learn a few signs | words readable from a fixed list, three kinds of script | all 256 choices of signs, counted with a regular expression |
| 4 | Thirteen languages | 17 printed group averages; correlation of the averages | rows typed again; correlation by z-scores |
| 5 (reused in 7, bound number) | Words become familiar | Poisson successes, frequency 1/rank | 400 texts read word by word |
| 6 | Two weak clues | eight candidates filtered by sound, meaning part, sentence | sound keys rederived from the pinyin shown and a consonant table |
| 8 | Reading times understanding | product | counted on a 100 by 100 grid; side worth lengthening at all 441 settings |
| 9 | A small window | each look moves half of what is clear on the right | the passage walked; every letter seen; savings never grow |

Nine diagrams from tools/diagrams.cjs. To scale: 1, 3, 9; 7 has the studies' counts. Sketches or judgements, labelled so: 2, 4, 5, 6, 8.

## Inputs chosen, not sourced

- ch2: words, signs, which six words are odd, one third exact, near and off. ch5: 300 words, 1/rank, all three sliders.
- ch7: 40% and 80% as the chance without and with pinyin. ch6: candidate words; which ones fit the sentence or the meaning part (both labelled in the lab). ch8: 60% and 80%. ch9: passages, the jump of one half, 4 letters or 1 character to the left.

## Care decisions

- No lab answers with a judgement of the reader or a child. Ages say who was measured. No starting age is given; ch11 says the study cannot give one.
- Dyslexia: one sentence, NHS wording, nothing of our own added.
- The ch4 chart shows no ages: only which groups were older, and by how much more than the youngest group. The browser test checks this.
- "English-speaking children are slow" is denied in ch4, with their age and the harder code. Seymour's "reading age" threshold is not used.
- Phonics: three positions described side by side, three disputes, no party names. Bowers is given from his own manuscript, his critics from theirs.
- ch3 says that these trials did not test 自然拼读 as a way of learning a foreign language.

## Left out

Taylor et al. 2017, Dyson et al. 2017, Hoxhallari et al. 2004, Ziegler et al. 2010 and 2014, Rueckl et al. 2015 (opened, not needed). The curriculum's figures for single grades (they would read as targets).
The share of pupils meeting the standard in the phonics check (same reason). News reports on phonics policy. A trial comparing characters first with pinyin first: none found.

## Source log (opened December 2026; "abstract" means only the abstract was read)

| Used for | Source | Address | Read |
|---|---|---|---|
| ch1 | Morais et al. 1979 | 10.1016/0010-0277(79)90020-9 | full text |
| ch1 | Read et al. 1986 (Bradley, Bryant 1983 through it) | 10.1016/0010-0277(86)90003-X | full text |
| ch3 | Ehri et al. 2001 | 10.3102/00346543071003393 | abstract |
| ch3 | Camilli, Vargas, Yurecko 2003 | EPAA 11(15) | abstract and part |
| ch3 | National Reading Panel 2000 | nichd.nih.gov/publications/pubs/nrp/findings | section on phonics |
| ch3 | Bowers 2020 | 10.1007/s10648-019-09515-y; manuscript osf.io/xz4yn | manuscript: reviews, England, conclusions |
| ch3 | Walker et al. 2015 for the Department for Education | quoted in Bowers 2020 | through Bowers |
| ch3 | Phonics screening check attainment, 2026 | explore-education-statistics.service.gov.uk | page |
| ch2 | Curriculum standards for Chinese, 2022, p. 11 | moe.gov.cn/srcsite/A26/s8001/202204/W020220420582344386456.pdf | pages 7, 10, 11 |
| ch9 | Vogel, Petersen, Schlaggar 2014 | 10.3389/fnhum.2014.00088 | part |
| ch3 | Fletcher, Savage, Vaughn 2021 | PMC8439363 | part |
| ch3 | Machin, McNally, Viarengo 2018 | 10.1257/pol.20160514 | authors' version, results |
| ch3 | Torgerson et al. 2018 | Research Papers in Education | abstract |
| ch3 | Wyse, Bradbury 2022 | 10.1002/rev3.3314 | part: definitions |
| ch4 | Seymour, Aro, Erskine 2003 | 10.1348/000712603321661859 | full text, tables 2, 5, 6 |
| ch4 | Spencer, Hanley 2003 | 10.1348/000712603762842075 | abstract |
| ch4 | Caravolas et al. 2013 | 10.1177/0956797612473122 | abstract |
| ch5 | Share 1999 (1995: title only) | 10.1006/jecp.1998.2481 | abstract |
| ch5 | Nation, Angell, Castles 2007 | 10.1016/j.jecp.2006.06.004 | abstract |
| ch5, 7 | Li L. et al. 2018 | 10.1016/j.cognition.2018.02.025 | abstract |
| ch5 | Li Y., Li H., Wang 2020 | 10.1016/j.jecp.2020.104913 | abstract |
| ch5 | Li Y., Wang 2022 | 10.1080/00461520.2022.2137673 | abstract |
| ch6 | Ho, Bryant 1997 | Reading Research Quarterly 32 | abstract |
| ch6, 7 | Shu, Anderson 1997 | 10.1598/RRQ.32.1.5 | abstract |
| ch6 | Anderson et al. 2003 | 10.1037/0022-0663.95.1.52 | abstract |
| ch6 | Shu et al. 2003 | 10.1111/1467-8624.00519 | abstract |
| ch6 | Li M., Chen, Wu 2021 | 10.3389/fcomm.2021.685573 | part |
| ch6, 7 | Tseng et al. 2022 (33.5% quoted from Hsiao, Shillcock) | 10.1007/s11145-022-10352-9 (PMC9533290) | part |
| ch6 | Ruan et al. 2018 | 10.1037/edu0000216 | abstract |
| ch7 | Siok, Fletcher 2001 | 10.1037/0012-1649.37.6.886 | abstract |
| ch7 | Lin et al. 2010 | 10.1177/0956797610375447 | abstract |
| ch7 | Li Y. et al. 2020 | 10.1002/dys.1654 | abstract |
| ch7 | Wang 2017 | PMC5671595 | introduction |
| ch7 | Beijing Youth Daily, 31 August 2016 | thepaper.cn/newsDetail_forward_1521855 | full article |
| ch8 | Gough, Tunmer 1986 | Remedial and Special Education 7 | abstract |
| ch8 | Lervåg, Hulme, Melby-Lervåg 2018 | 10.1111/cdev.12861 | abstract |
| ch8 | Peng et al. 2020 | 10.3102/0034654320964198 | abstract |
| ch9 | Rayner, Slattery, Bélanger 2010 | PMC3075059 | part |
| ch9 | Yan et al. 2020 | 10.1080/10888438.2020.1713789 | abstract |
| ch9 | Saygin et al. 2016 | PMC5003691 | part |
| ch9 | Dehaene-Lambertz et al. 2018 | 10.1371/journal.pbio.2004103 | part |
| ch9 | Dehaene et al. 2010 | 10.1126/science.1194140 | abstract |
| ch9 | Feng et al. 2020 | PMC7669264 | part |
| ch10 | Hollingsworth, Ortega, Zirogiannis 2026 | NBER w36018 | abstract |
| ch10 | Ungerer, Rastle, Armstrong 2026 | 10.1177/17456916261438004 | abstract |
| ch10 | Share 2008 | 10.1037/0033-2909.134.4.584 | abstract |
| ch11 | Evans, Saint-Aubin 2005 | 10.1111/j.1467-9280.2005.01636.x | abstract |
| ch11 | Mol et al. 2008 | Early Education and Development 19 | abstract |
| ch11 | Noble et al. 2019 | 10.1016/j.edurev.2019.100290 | abstract |
| ch11 | Piasta et al. 2012 | 10.1111/j.1467-8624.2012.01754.x | abstract |
| ch11 | Chow et al. 2008 | 10.1037/0012-1649.44.1.233 | abstract |
| ch11 | Sénéchal, Young 2008 | 10.3102/0034654308320319 | abstract |
| ch11 | Suggate, Schaughency, Reese 2013 | 10.1016/j.ecresq.2012.04.004 | authors' proof, abstract page |
| ch11 | NHS, Dyslexia in children | nhs.uk/conditions/dyslexia-in-children | page |

Status 24 December 2026 (writer)

Status 24 December 2026 (reviewer): READY. Corrected in both languages: no ages on the ch4 chart; the early-start difference explained;
Bowers from his own text, follow-up results and the phonics check added; "recycling" as a hypothesis with its critics; what the sound part
helps with, counted on what; ch6 choices labelled; characters on the English page with pinyin and meaning.
Not verified by the reviewer: Seymour's tables 2, 5 and 6, Morais 1979 and Read 1986 (full texts not reopened; closed access);
Suggate 2013; the language of the children in Lervåg 2018 (not stated in the abstract, and the page says nothing about it).
For the registrar: no aliases on dyslexia, late reading or reading age; this page doesn't answer those searches.

Verified-By: Claude Code (claude-opus-5-6), independent review: text zh and en, sources as listed above, models, tests, figures and labs at 320 px
