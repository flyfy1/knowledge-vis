# how-poems-keep-time: brief

**`language/poetry/how-poems-keep-time/` · 平仄怎么分：格律诗和英文诗的节奏是怎么来的 / What Is Iambic Pentameter? How Poems Keep Time in English and Chinese**
Q: 不看意思，只听声音，怎么知道一行是诗？
Answer the page gives: something in the sound comes back on schedule. English counts weak and strong, Chinese regulated verse sorts tones into level and oblique; both set up a pattern in the listener and then depart from it.
Differs: `why-rhythm-moves-us` owns beat, tempo and metre in music; `how-languages-change` owns tonogenesis, sound change and why old rhymes fail (its two poems are not repeated); `how-chinese-characters-work` owns sound parts of characters; `how-the-keju-selected-officials` owns the eight-legged essay.
Ch: 1 the pattern without the words · 2 what each language counts · 3 iambic pentameter (lab) · 4 four line types, opposition, adhesion (lab) · 5 "one, three, five", lone level, rescue · 6 entering tone (lab) · 7 breaking the pattern, three schools of metrists · 8 metre by accident (lab) · 9 reading aloud (lab) · 10 machines, December 2026 · 11 scan one yourself
Labs: scan eight English lines, with the readings the dictionary allows; build a poem from four line types; ten poems by rhyme book and by Mandarin; chance of accidental metre against counts in prose; one line from speech to metronome. Eight diagrams.
New (REGISTRY.json): `tonal-prosody-pingze` ch2, `iambic-pentameter` ch3, `regulated-verse-rules` ch4, `entering-tone-loss-in-verse` ch6, `metrical-substitution` ch7, `chance-metre-baseline` ch8, frontier `verse-frontier` ch10. **New subtopic: `language/poetry` (诗歌 / Poetry).** The brief's `poetic-metre-scansion` was swapped for `regulated-verse-rules` (the brief had no concept for opposition, adhesion and the lone level, a whole chapter here); scansion phrases are aliases of `iambic-pentameter`. Change it back if the old id is wanted.
Search: iambic pentameter examples; iambic pentameter checker; how to scan a poem for meter; 平仄怎么分; 平仄分别是几声; 入声字怎么判断; 普通话平仄怎么分.

## Settings that are the writer's own

"Usual changes" in ch3 and ch8 (a strong place left light; first pair turned round; nothing else); which one-syllable words the dictionary guess treats as strong; syllable lengths 160 and 300 ms, the share by which gaps are evened out, and the pause slider in ch9; tones used as codes in the sound (level long, oblique short and falling); ch8 treats syllables as independent. The line from *Alice* was picked because it scans.

## Data

- `data.js`, made by `tools/tones.py`: 380 characters in ten poems. The class of each was typed by hand and must be found for that character in the *Guangyun* (nk2028/tshet-uinh-data, 韻書/廣韻.csv, CC0) or the Pingshui rhymes (zh.wikisource 平水韻, transcription CC BY-SA 4.0); the script stops otherwise. A dot marks characters with a level and an oblique reading that a reader of verse meets; 18 rare second readings (another word or a personal name) are printed by the script and not marked. Mandarin readings typed by hand.
- `tools/count_zh.py`: counts in ch5 and ch8 from chinese-poetry 全唐诗 (MIT) and the live page corpus of *Call to Arms*. `tools/count_en.py`: counts in ch3, ch7, ch8 from the CMU Pronouncing Dictionary (licence in `tools/CMUDICT-LICENSE.txt`), For Better For Verse, *Alice* and the Sonnets (Gutenberg 1041). The scansion archive holds Juliet's soliloquy twice; the script now counts each line once (107 lines, 132 with the duplicate).
- For Better For Verse states no licence, so only totals are used and no marked line is shown.
- Limits of the 16 lone levels: poems were filtered on second and fourth syllables; a line with any two-reading character is left out; variants in other editions not checked line by line. Reviewer's recount with separate code: same text (全唐诗/poet.tang.*.json) 16 lines, 0.29%; the 御定全唐詩 text in the same archive 24, of which 7 only because it writes 甯 for 寧, so 17, 0.33%. No line hidden among the two-reading characters 不, 更, 過, 聽, 看, 應 turned out to be a lone level. The page names no poet for them.

## Sources (opened by the writer)

| Claim | Source |
|---|---|
| Line types, opposition, adhesion, lone level, rescue, ten poems' special cases | Wang Li, 诗词格律, reprint with misprints: https://www.aisixiang.com/data/98039.html , https://www.aisixiang.com/data/98038.html |
| Lone level in 作文大体; Fang Hui; origin open (2019) | https://scholars.lib.ntu.edu.tw/bitstreams/57c0af66-e501-409d-bf6f-87dda3a318c8/download |
| 32% of lines, 1% of poems (Duanmu and Stiennon 2005, second-hand); eight faults and Shen Yue (Song and Zhang 2015, second-hand) | Yanwen Wu 2022, https://asset.library.wisc.edu/1711.dl/VKU6TT3XNQIUJ8I/R/file-5c521.pdf |
| Shen Yue's statement; Shen Quanqi and Song Zhiwen; entering tone in 1324 | https://zh.wikisource.org/wiki/宋書/卷67 , https://zh.wikisource.org/wiki/新唐書/卷202 , https://zh.wikisource.org/wiki/中原音韻 |
| Influence of Sanskrit metrics disputed (abstract only) | Tsai Yu 2015, https://thjcs.site.nthu.edu.tw/p/406-1452-83612 |
| Cantonese readings | https://en.wiktionary.org (白, 一, 急) |
| Beats, four and five (excerpts) | Attridge 1982, https://commons.princeton.edu/eng266-s25/wp-content/uploads/sites/433/2025/01/Attridge-The-Rhythms-of-English-Poetry-excerpts.pdf ; https://mostly.substack.com/p/poetry-as-low-grade-musical-material |
| Substitution; no agreement on principles | Saintsbury 1910, https://www.gutenberg.org/ebooks/56187 |
| Halle and Keyser, stricter rules, Milton; performance (second-hand for Halle and Keyser) | Tsur 2011, https://shc.stanford.edu/arcade/interventions/metricalness-and-rhythmicalness-what-our-ear-tells-our-mind |
| Henry VIII percentages | Tarlinskaja 2020, https://doi.org/10.12697/smp.2020.7.1.01 |
| French verse | Kastner 1903, https://archive.org/details/historyoffrenchv00kastuoft ; https://en.wikisource.org/wiki/1911_Encyclopædia_Britannica/Alexandrine_Verse |
| 1,000 haiku in moras (abstract only) | https://trudy.ruslang.ru/en/node/1795 |
| Isochrony not found; Dauer 1983 (second-hand) | Arvaniti 2009, https://pmc.ncbi.nlm.nih.gov/articles/PMC2790788/ |
| Pauses in German, Czech, Swedish (last: abstract only) | https://www.isca-archive.org/interspeech_2023/wagner23b_interspeech.pdf , https://doi.org/10.14712/24646830.2025.21 , https://www.isca-archive.org/icslp_1996/fant96_icslp.html |
| Brain rhythm and machine-made quatrains (abstract and press release) | https://doi.org/10.1016/j.cub.2020.01.059 , https://www.aesthetics.mpg.de/en/newsroom/press-releases/news-detail/article/how-our-brains-analyze-poetry.html |
| Machine verse | https://doi.org/10.63744/K9Mwiiszu7QL (2025), https://arxiv.org/abs/2602.14081 , https://arxiv.org/abs/2604.03695 , https://arxiv.org/abs/2604.10101 (2026) |

Not opened: Duanmu and Stiennon 2005, Song and Zhang 2015, Dauer 1983, Halle and Keyser, Mair and Mei 1991, Qi Gong, the full text of Teng 2020. No reliable open measurement of regulated verse read aloud was found, and the page says so.

## Proposed edges

- why-rhythm-moves-us > how-poems-keep-time : prerequisite (ch1, ch9)
- how-languages-change > how-poems-keep-time : prerequisite (ch2, ch6)
- phonemes > how-poems-keep-time : related (ch2)
- how-chinese-characters-work > how-poems-keep-time : related (ch6)
- how-the-keju-selected-officials > how-poems-keep-time : related (ch4)
- hypothesis-testing > how-poems-keep-time : applies (ch8)
- why-a-few-words-do-most-of-the-work > how-poems-keep-time : related (ch8)

Pages that should link back: why-rhythm-moves-us, how-languages-change, how-chinese-characters-work, how-the-keju-selected-officials.

## For the reviewer

- Look first at the characters with two readings (dots in lab 6), the claim about the mnemonic and the 0.3% against 41% in ch5, and the three schools in ch7.
- Lab 6 never says "wrong": characters fit, differ by a change with a name, or stand outside the later rules.
- CCiV sets the tone score to 0 when line lengths are wrong; "about nine in ten" in ch10 is tone score divided by structure score (0.87 to 0.95 in its tables).
- Lab 6 differs from Wang Li on one syllable of Yellow Crane Tower (不); the page says so.
- No page on pinyin or Mandarin tones is registered, so none is linked.
- English copy holds Han characters as entities. Lab data and quoted lines show them on the English page on purpose; `tests/browser.cjs` allows runs of up to seven and no Chinese punctuation.

## Status 2026-12-24 (writer)

Written, built and tested in a scratch clone of reg-repo; sources and outputs copied here. Not registered.

## Status 2026-12-24 (reviewer)

READY. Corrected: Wang Li on the three oblique tones (they move and are shorter); poems that break the later rules are from before the form settled, not early Tang; no statistical difference between languages in Dauer's intervals, Thai included; "many readers" removed for Sonnet 18 (the Virginia site marks it strictly regular); Macbeth and Donne marked as one reading; the 203 English poems are not all famous; the judge in POEMetric also gave itself the top form score; ChangAn's trained detector did far better than "none reliable" suggested; CCiV's tone gap put in proportion; count tools fixed (Tang files only, duplicate lines once).
Not opened: Duanmu and Stiennon, Song and Zhang, Dauer, Halle and Keyser, the full text of Teng; all are marked second-hand or abstract on the page or here.
Checks, in a scratch clone of reg-repo at 8eaf6958f: build-pages --check: outputs match the sources; 380/380 model checks passed; 720/720 browser checks passed; canvas sweep PASS, 498 canvas states, exit code 0; reviewer's own pass at 320 and 390 px over every lab option 210/210.
Verified-By: Claude Code (claude-opus-5-6), separate reviewer session. Scope: both editions read in full; all 380 classes and readings against Guangyun, Pingshui, Unihan and CC-CEDICT; Tang, Lu Xun, Alice and scansion counts and the chances recomputed with separate code; sources above opened; build, model, browser and canvas checks.
