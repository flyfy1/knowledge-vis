# How the Keju Selected Officials: brief

Question: an examination that ran for about 1,300 years: did it select ability, luck or family background? Eleven chapters, five labs, ten diagrams, zh and en.

## Proposed edges (from > to : type, chapter)

- numbers-lie (goodharts-law) > eight-legged-essay : applied in (ch7)
- when-buyers-cant-see-quality (signaling) > eight-legged-essay : applied in (ch7)
- numbers-lie (regression-to-the-mean, small-sample-variability) > ch5 : applied in
- where-wages-come-from (skill-premium-education-race) > ch8 : related
- imperial-examination-system > elite-overproduction (why-dynasties-cycle ch4) : related (ch2). Same figures for 1691 and 1850.
- keju-social-mobility > intergenerational-income-mobility (why-the-rich-get-richer ch8) : related (ch9)
- anonymous-marking > regional-exam-quota : contrast (ch4, ch6)

For the registrar: why-dynasties-cycle, why-the-rich-get-richer and how-languages-change are not registered in this clone. All three are named in plain text (ch11, ch9, ch3) and should become `[[...]]` links once live. Subtopic `states` is not yet in pages.config.js.

Pages that should link back: why-dynasties-cycle (ch4), numbers-lie (c9), when-buyers-cant-see-quality (ch6), where-wages-come-from (ch4), why-the-rich-get-richer (ch8).

## Models (models.js)

| Ch | Model | What is published | What is this page's own | Independent check |
|---|---|---|---|---|
| 2 | Repeated attempts | Guo: over 91% fail, about 24% pass in the end | Return rate 69%, equal chance each time, at most 15 attempts | Guo's pair; Bai and Jia's 0.27%; closed form; people simulated one by one |
| 5 | Ability plus noise, 1 to 5 rounds | Nothing | Everything, including reliability | One million simulated people, ranked |
| 6 | Three regions, one cut or quotas | 1,622 / 226 / 91 of 1,939; 55/35/10 | Candidate shares (60/30/10 at the start, southern share adjustable, rest 3:1), equal spread | Published shares; simulation; places add up |
| 9 | Family groups against population share | Ho's Table 9 counts | Population share (2% default) | Head counts per head of population; Ho's printed percentages |
| 9 | Relatives checked | 47.5% at three ancestors | Clustering, the beta-binomial form | Urn simulation; plain power when there is no clustering |

## Sources: how far each was read, and what it supports

Primary texts, relevant parts read:

- New Tang History 44 https://zh.wikisource.org/zh-hans/新唐書/卷044 : xiucai as a subject; school places by father's rank (ch1, ch3).
- Song History 155 https://zh.wikisource.org/zh-hans/宋史/卷155 : 973 and the emperor's words, 992, copying office, portfolios dropped, trades barred, 1124 (ch3, ch4, ch8, ch2). The text gives the copying office only as "eighth year"; the year is fixed by the Changbian (below).
- Xu zizhi tongjian changbian 84 https://zh.wikisource.org/wiki/續資治通鑑長編/卷084 : under Dazhong Xiangfu 8 (1015), "是歲，始置謄錄院", month unknown to its compiler. Ch. 33: names covered at the palace examination of 992 (ch4).
- Tongdian 15 http://www.guoxue123.com/shibu/0401/01td/015.htm : Tang jinshi and mingjing rates; names covered in decree examinations (ch2, ch4).
- Yuan History 81 https://zh.wikisource.org/zh-hans/元史/卷081 : separate lists (ch3).
- Ming History 70 https://zh.wikisource.org/zh-hans/明史/卷70 : stages, exclusions, red and black copies, 1397, 1425, 55/35/10 (ch1, ch4, ch6, ch8).
- Draft Qing History 108 https://zh.wikisource.org/zh-hans/清史稿/卷108 : gongshi, 1657, 1744, 1858, officials' sons, length limits, aged candidates (ch1, ch4, ch7, ch8).
- Gu Yanwu, Rizhilu https://www.gutenberg.org/cache/epub/25262/pg25262.txt : name of the eight legs, cramming, the burning of the books, the regional lists (ch6, ch7).
- Memorial of 31 August 1905 https://zh.wikisource.org/zh-hans/奏請立停科舉推廣學校摺 ; edict of 2 September https://history.state.gov/historicaldocuments/frus1905/d211 and d212 (also 1898) (ch10).
- House of Lords, 13 March 1854 https://api.parliament.uk/historic-hansard/lords/1854/mar/13/the-civil-service : Monteagle and Granville (ch10).

Studies, read in full or in the relevant parts:

- Xu Shibo 2021 https://lsx.jnu.edu.cn/_upload/article/files/92/18/a6b87c0b4fe499fbb5703dc6745f/a3602777-282d-458e-be3d-e228907eac30.pdf : 80/60/50 rule of 1744 (ch2).
- Academia Sinica museum notes https://museum.sinica.edu.tw/en/knowledge-base/file/342/ and /334/ : 2 million, 30,000; Shaanxi 1825; privileges (ch1, ch2, ch4). After Elman.
- Zhou Yuwen 2012 https://ber.ed.ntnu.edu.tw/upload/2026/02/583-307-full-text.pdf : Tang nominees, 1106 (with Chaffee's 79,000 and Kondo's 113,366), Fuzhou 1207, Sima Guang and Ouyang Xiu (ch2, ch3, ch6).
- Guo Peigui 2017 https://www.nopss.gov.cn/n1/2017/0704/c373410-29382044.html : 91%, 24%, regional counts, backgrounds of 16,087 jinshi (ch2, ch6, ch9).
- Shen Dengmiao https://www.sinoss.net/uploadfile/2013/0321/20130321015046430.pdf : reprint of Ho's Table 9 and the shengyuan gap before about 1535 (ch9). The printed Ming groups add up to 4,781, not 4,790; the model uses the sum of the groups.
- Orlandi et al. 2023 https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0289748 : 1691 and 1850 (ch2).
- Bai and Jia, 2015 draft https://conference.nber.org/conf_papers/f78705/f78705.pdf : 0.27%, land needed (after Wang 1989), gentry about 2%, 1904 and 1905, revolution (ch2, ch8, ch9, ch10).
- Wang and Yang 2025 https://www.cambridge.org/core/product/3DA0EC88AE5901AEE641FD5686C7F8B8/core-reader : origins, 1213 and the dates of name-covering (992, 1007, 1033) and recopying (1015, 1037) (after Chaffee), 1764 (after Ho), 2.14% against 1.38% (top three), Korea (its end date for Vietnam, 1913, is not used) (ch3, ch7, ch8, ch9).
- Wen, Wang and Hout 2024 https://pmc.ncbi.nlm.nih.gov/articles/PMC10823257 : Tang epitaphs (ch3).
- Xue and Zhang, LSE WP 376 https://www.lse.ac.uk/asset-library/information/wp-376.pdf : 1712 reform, Tanka (ch6, ch8). Its 20–30% literacy figure is not used: Rawski's estimate is given elsewhere as 30–45% (Xu, Foldvari and van Leeuwen, seen in a search summary only).
- Shiue https://www.cambridge.org/core/product/6ACF959FC27EC0534A5D86B9B7D60BFC/core-reader : Tongcheng (ch9, ch11).
- Kishimoto https://leghist.project.sinica.edu.tw/word/03miyuki.pdf : status rules (ch8).
- Elman on Wang Ao, excerpt https://edspace.american.edu/justinjacobs/wp-content/uploads/sites/986/2022/12/28-Two-Model-Essays-for-the-Civil-Service-Exams22.pdf : structure and content (ch7).
- De Weerdt https://inference-review.com/article/the-chinese-civil-examinations : Des Forges, exclusions (ch7, ch8).
- Hartwell and Hymes as reported in https://cambridge.org/core/product/98FF05D23838EA992380D13B122A4598/core-reader ; Elman's position as reported by Xu Hong https://www.aisixiang.com/data/104450.html (ch9).
- Ellis https://hira.hope.ac.uk/id/eprint/63/1/HeatherEllisCivilService.pdf ; Haileybury and Meadows https://engelsbergideas.com/?p=22684 (ch10).

Added in review: Vu and Yamada 2020 https://mpra.ub.uni-muenchen.de/100860/1/MPRA_paper_100860.pdf (Vietnam 1075–1919, ch3); Elman 2009 https://www.princeton.edu/~elman/documents/Civil%20Service%20Examinations.pdf (2 to 3 million candidates, 90%, 55:10:35, clergy; ch2, ch8, ch9); review of Elman 2013 https://www.cuhk.edu.hk/ics/journal/articles/v61p305.pdf (Ho's reply, Langlois; ch9).

Abstract only: Hsu 2017 https://schina-publication.hkust.edu.hk/en/node/2633 (ch9); Chen, Kung and Ma 2020 https://ideas.repec.org/a/oup/econjl/v130y2020i631p2030-2064..html ; Kim and Massey 2025 https://ideas.repec.org/a/taf/pubmmg/v45y2025i2p139-143.html (ch10).

Not opened, cited only through the works above: the books of Ho, Chaffee, Hymes, Elman and Des Forges, Hartwell's article, Rawski. He Huaihong, Li Hongqi (Thomas Lee) and Shang Yanliu were not used. CBDB was used only through Wang and Yang.

Left out for want of an opened source: Têng 1943 on Western influence.

## Status 2026-12-23 (writer)

Draft complete in both languages: 11 chapters, 5 labs, 10 diagrams. Not registered. Awaiting independent review.

## Status 2026-12-23 (reviewer)

READY. Corrected in both languages: the 1744 cap was read as a ceiling on the pass rate (it is a floor while kept); Tang rates were missing without notice; Vietnam ended in 1919, not 1913; stages and dates of name-covering; Baijun was executed in 1859; groups barred in the Ming; male literacy; why several rounds help (ch5); Shiue's multiple of 35 rests on 19 jinshi; 2% is not the same group as Ho's C; Hsu 2017, Ho's reply and Langlois added beside the critics; second-hand figures marked. The ch6 lab now lets the reader change the southern share of candidates.

Verified-By: Claude Code (claude-opus-5-6), independent reviewer: cold read of both languages, sources above reopened, models recomputed separately, every lab at 320 px in both languages
