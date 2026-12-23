# BRIEF · society/religion/how-religions-spread

世界主要宗教是怎么传开的，各有多少人 / Major World Religions: How They Spread, and How Many Follow Each. Brief G13 in `.agent/kg-1222/gap-directions-261223.md`; title from `keywords-261223/REPORT.md` section 6.

Question: 几个小圈子的信仰，怎么变成十几亿人的宗教，另外许多又为什么消失了？ Answer on the page: six paths (family and friends, trade routes, translation, rulers, migration, births). The early ones carried a faith to new places; most of today's change in world totals is births and ages; traditions that vanished usually lost several paths at once.

**Differs from the brief.** The calendar chapter, its lab and the concept `lunar-solar-religious-calendars` are dropped: `how-calendars-keep-time` is live and covers Easter, Ramadan and the Hebrew calendar, so one sentence in chapter 11 links there. The space goes to chapter 4 (family and friends) and chapter 8 (migration). "Does religion make people cooperate" sits inside chapter 11, not in a chapter of its own. New concepts not in the brief: `buddhism-translation-china`, `state-and-conversion`. `religion-cooperation-evidence` is folded into the frontier concept.

## For the registrar

- Category `society`, **new subtopic `religion`** (宗教与社会 / Religion and Society; `subtopicName` is in REGISTRY.json), stage `senior`. `page.json` has no `status`; `tests/models.cjs` asserts that, so change the assertion at registration.
- Concepts: `counting-religious-affiliation` (#ch1), `religious-growth-compounding` (#ch3), `trade-route-diffusion-of-belief` (#ch5), `buddhism-translation-china` (#ch6), `state-and-conversion` (#ch7), `religious-switching-retention` (#ch10), frontier `religion-demography-frontier` (#ch11). Ids and aliases checked against this clone's site-registry.json by `tests/models.cjs`.
- **Raw links to convert to `[[…]]`, both languages**, since the pages are live but not in this clone's registry: why-farming-began#ch9 (ch5), why-dynasties-cycle#ch3 (ch6), how-languages-change#ch4 (ch7), why-strangers-cooperate#ch9 (ch11), how-calendars-keep-time#ch4 and #ch5 (ch11). All six anchors exist in reg-repo (checked 2026-12-24).
- `provenanceNote` was updated by the reviewer on 2026-12-24.

## Proposed edges (from > to : type)

- compound-interest > religious-growth-compounding : prerequisite (ch3)
- logistic-growth > religious-growth-compounding : related (ch3, "slowing")
- network spreading (how-small-choices-become-big-patterns#ch6) > ch4 : prerequisite
- farming-spread-wave (why-farming-began#ch9) > trade-route-diffusion-of-belief : contrast (ch5)
- trade-route-diffusion-of-belief > buddhism-translation-china : related (ch5, ch6)
- demographic-transition, population-momentum (why-fewer-babies#ch5, #ch4) > ch9 : prerequisite
- markov-chains > religious-switching-retention : prerequisite (ch10)
- how-calendars-keep-time > ch11 : related
- tax base (why-dynasties-cycle#ch3) > buddhism-translation-china : related (ch6)
- S-curves in language (how-languages-change#ch4) > state-and-conversion : related (ch7)
- why-strangers-cooperate#ch9 > religion-demography-frontier : related (ch11)

## Pages that should link back

- why-fewer-babies ch4 or ch5 → #ch9; how-small-choices-become-big-patterns ch6 → #ch4; why-farming-began ch9 → #ch5; compound-interest → #ch3; how-calendars-keep-time ch4 to ch6 → #ch2; why-strangers-cooperate ch9 → #ch11

## Fair treatment

- Every tradition in chapter 2 has one entry in the same form ("tradition" / "records") and of similar length, in rough order of age. One era convention, no honorifics for anyone, own names used (the Mormon church is introduced by its full name; ISKCON likewise).
- Chapter 7 shows each large tradition both protected and restricted: Christians (Decius; Milan; later laws against sacrifice, Manichaeans and apostates; Copts taxed; Spain; Japan), Muslims (Egypt; Spain), Jews (Spain), Buddhists (Ashoka; 845), Manichaeans (Uighurs; Rome). No case after 1914 and no current dispute is used.
- Longest single treatments: Buddhism (ch5, ch6) and Christianity (ch3, ch7); Islam in ch5, ch7 and ch9. Hinduism, Judaism, Daoism and Sikhism get less, because their spread was less often studied with numbers; Hindus lead ch8. **Reviewer: please judge whether that is enough.**

## Source ledger

**Numbers today**
- Pew, *The Future of World Religions*, 18 Nov 2026: https://www.pewresearch.org/religion/2026/11/18/the-future-of-world-religions-population-growth-projections-2020-2070/ (PDF read in the relevant parts; tables for all seven groups, retention, switching, country rows; births for 2065–70 and life expectancy read off the charts on pp. 37 and 45, median ages on p. 23). Affiliation as people state it; switching data exist for 112 countries.
- Pew, *How the Global Religious Landscape Changed*, 9 Jun 2025: https://www.pewresearch.org/religion/2025/06/09/how-the-global-religious-landscape-changed-from-2010-to-2020/ (read).
- Pew, *Measuring Religion in China*, 30 Aug 2023: https://www.pewresearch.org/religion/2023/08/30/measuring-religion-in-china/ (read in part). 10% (CGSS 2018, zongjiao xinyang), 26% (CFPS 2016), 33% and 47% (CFPS 2018), 75% (CGSS 2018). Pew did not field these surveys.
- Japan: Statistical Yearbook table 26-15, https://www.stat.go.jp/english/data/nenkan/76nenkan/pdf/26e.pdf (read; reported by religious bodies). The 2018 NHK/ISSP survey, about 62% no religion: https://www.jstage.jst.go.jp/article/bunken/69/4/69_52/_article/-char/en (report opened as PDF; question 「ふだん信仰している宗教がありますか」, religions used only at weddings and funerals excluded, 1,466 valid answers, 62% none).
- Pew, *Around the World, Many People Are Leaving Their Childhood Religions*, 26 Mar 2025: https://www.pewresearch.org/religion/2025/03/26/around-the-world-many-people-are-leaving-their-childhood-religions/ (read in part).
- Pew, *The Religious Composition of the World's Migrants*, 19 Aug 2024: https://www.pewresearch.org/religion/2024/08/19/the-religious-composition-of-the-worlds-migrants/ (read in part).
- Pew, *Islam and Christianity in Sub-Saharan Africa*, 15 Apr 2010: https://www.pewresearch.org/religion/2010/04/15/executive-summary-islam-and-christianity-in-sub-saharan-africa/ (summary read).

**Beginnings (ch2)**
- OpenStax World History 1: 4.4, 5.4, 7.4, 11.1 at https://openstax.org/books/world-history-volume-1/pages/4-4-the-hebrews and sister pages (read in part).
- Buddha's dates: OpenLearn (C. Violatti), https://www.open.edu/openlearn/history-the-arts/culture/religious-studies/the-dates-the-buddha (read: 544/543 is the Theravada date; 487–486 and 370–368 BCE the main scholarly reckonings). Coningham et al. 2013 was removed: it is about the shrine at Lumbini, not the range of death dates.
- Daoism: https://plato.stanford.edu/entries/daoism-religion/ (read in part). Qur'an leaves: https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran/what-is (read). Sikhism: https://pluralism.org/sikhism and https://pluralism.org/khalsa (search extracts). Shinto: Kuroda 1981 through https://nirc.nanzan-u.ac.jp/journal/6/article/742/pdf/download (read in part) and search extracts.
- Hinduism as "sanatana dharma": search extracts (patheos.com, worldhistory.org).

**Rome (ch3)**
- Lucero 2021, https://arxiv.org/abs/2111.08833 (read; source for Stark's and Ehrman's figures). Schor 2009, *J. Religious History* 33(4), through https://historynewsnetwork.org/article/120376 (summary only). Fousek et al. 2018, https://doi.org/10.1371/journal.pone.0208744 (read in part, background). Stark on the Latter-day Saints and on door-knocking: through https://www.astralcodexten.com (review of *The Rise of Christianity*); the originals were not opened.

**Family and friends (ch4)**
- Stark on keeping close ties to non-members (open networks): excerpt of his ch. 9, https://www.pbs.org/wgbh/pages/frontline/shows/religion/why/starksociology.html (search extract).
- Everton, https://www.cmu.edu/joss/content/articles/volume16/Everton.pdf (read in part; source for Snow et al. 1980, the Hare Krishna exception, and Vala and O'Brien 2007 on China).

**Trade routes (ch5)**
- Neelis 2011, https://library.oapen.org/handle/20.500.12657/38155 (introduction read; source for Zürcher's two models and the objection to them). Michalopoulos, Naghavi and Prarolo, 2012 working paper, https://economics.brown.edu/sites/default/files/papers/2012-12_paper.pdf (read in part; 18 percentage points per 500 km: Table 10, all-Africa sample, coefficient −0.363 per 1,000 km on the share of Muslims, routes of 1800; −0.229 with country effects, so about 11 points; published version *Economic Journal* 2018, doi 10.1111/ecoj.12557, abstract only). Ricklefs ch. 1 (read in a repost at duendhaabdillah.blogspot.com, not in the book). Hill 2009, https://spice.fsi.stanford.edu/node/5309 (read).

**China and Africa (ch6)**
- 魏略 in 三國志 30: https://zh.wikisource.org/wiki/三國志/卷30 ; 後漢書 42: https://zh.wikisource.org/wiki/後漢書/卷42 ; 魏書 114 (6,478 temples, 77,258 clergy; "略而計之" two million): https://zh.wikisource.org/wiki/魏書/卷114 ; 舊唐書 18上 (4,600; 260,500; 150,000; 3,000 clergy): https://zh.wikisource.org/wiki/舊唐書/卷18上 (passages read in the original).
- Kumarajiva: https://www.cuhk.edu.hk/renditions/authors/kuma.html (read). Xuanzang: https://zh.wikisource.org/wiki/全唐文/卷0906 (657 read in the original; 75 and 1,335 through encyclopedia.com). 847: the edict of the intercalary third month in 舊唐書 18下, https://zh.wikisource.org/wiki/舊唐書/卷18下 (read in the original). Huiyuan: https://en.wikipedia.org/wiki/Lushan_Huiyuan (search extract). An Shigao, 148: Neelis.
- Envoys: Rock Edict XIII, same address as Ashoka below. Mani's missions: the Silk Road Seattle essay below. Bible counts: https://wycliffe.org.uk/statistics (read; ProgressBible snapshot, December 2026).
- African evangelists: https://open.bu.edu/server/api/core/bitstreams/b88919e3-246e-4c85-b636-65026743144a/content (read in part).

**Rulers (ch7)**
- Edicts of 311 and 313: https://sourcebooks.web.fordham.edu/source/edict-milan.asp ; Theodosian Code: https://sourcebooks.web.fordham.edu/source/codex-theod1.asp ; Ashoka: https://www.cs.colostate.edu/~malaiya/ashoka.html (read in translation). Decius: OpenStax 7.4.
- Saleh 2018, https://www.cambridge.org/core/product/3407860149F95ACC44E489D1D7F526FB/core-reader (read in part; 100% in 641, 16% in 1200, 3% in 1500, 7% in 1848–68 and 1897; the dispute on timing; death penalty for apostates).
- Bulliet 1979 through Carlson, https://mizanproject.org/journal-post/the-long-shadow-of-sasanian-christianity/ (read). Eaton, https://jan.ucc.nau.edu/sj6/eatonapproachconversion.pdf (read).
- Spain: https://d-nb.info/1222749491/34 and https://laviedesidees.fr (Poutrin) (read in part). Japan: 1614 and 1873 read at https://www.nippon.com/articles/-/16815 and https://www.japan.travel/en/world-heritage/hidden-christian-sites-in-the-nagasaki-region/.
- Manichaeism: https://depts.washington.edu/silkroad/exhibit/religion/manichaeism/essay.html (read).

**Migration, endings, frontier (ch8, ch10, ch11)**
- Indenture: https://press-files.anu.edu.au/downloads/press/p212781/pdf/3.-The-Odyssey-of-Indenture.pdf (read in part).
- Parsis: Shroff and Castro 2011, https://www.demographic-research.org/volumes/vol25/17/25-17.pdf (read in part); 2011 count from a Rajya Sabha answer, https://rsdebate.nic.in/bitstream/123456789/729852/1/PQ_256_21032022_U2038_p370_p370.pdf (search extract).
- Shakers: https://www.nhpr.org/2026-12-09/sister-april-dies-leaving-two-remaining-shakers-worldwide (page blocked for the reviewer too; confirmed by search extracts of NHPR and Press Herald; one of the two is a novice). Peak of 4,000 to 6,000: encyclopedias, search extracts. Cao'an: https://www.quanzhou.gov.cn/gastronomy/en/about/unesco-heritage/202412/t20241228_3124005.htm (search extract).
- Beheim et al. 2021, https://www.nature.com/articles/s41586-021-03655-4 (abstract), and the retraction, https://www.nature.com/articles/s41586-021-03656-3 (read). Lang et al. 2019, https://doi.org/10.1098/rspb.2019.0202 (abstract). Shariff et al. 2016 and Gomes and McCullough 2015 (abstracts). Stolz et al. 2025, https://doi.org/10.1038/s41467-025-62452-z (read in part).

## Models: own settings

- ch3: the slowing variant and its 60 million ceiling. ch4: everything. ch5: everything. ch7: everything except the two Egyptian dates used to back out 5.2%. ch9: age structure (stable population fitted to the median age), death curve (Gompertz fitted to life expectancy), timing of births, switching spread evenly over ages 15 to 29; all other inputs are Pew's. ch10: replacement 2.1, 10% starting share, shares who join.
- ch9 comes within 1% to 8% of Pew for all seven groups, although it ignores countries. This is a check on arithmetic and on how much births and ages explain, not a rival forecast: the inputs are Pew's own.

Status 2026-12-24 (writer): built; 604/604 model checks; 320/320 browser checks at 1280, 390 and 320 px in zh and en; canvas sweep PASS, 1254 states. Not registered, not independently reviewed.

Status 2026-12-24 (reviewer): READY for registration. Changed in both editions: chapter 2 now asks the same two questions of all seven traditions (can the founding figure be traced; how old is the earliest evidence), and dates that rest on tradition stand in the tradition half; Islam and trade routes is 18 percentage points, not 18 per cent; the unsupported "Pew expected 23% in 2020" is replaced by Pew's own account of its 2015 forecast; Bulliet's shares are of eventual converts; legal and social barriers to saying one has left a religion; the lab in chapter 9 says that its inputs are Pew's; births in the United States (1.9 and 1.8, not found in Pew 2026) are replaced by Pew's North America, 1.9 and 1.7; no entry in chapter 2 says how a doctrine developed; Ramadan link to #ch5. Pew 2026 inputs for ch1, ch9 and ch10 were compared with the PDF, except births for 2065-70 and median ages of the smaller groups, which are chart readings. Not opened in the original: Stark 1996, Ehrman 2018, Schor 2009, Snow et al. 1980, Stark and Bainbridge 1980, Zürcher, Bulliet 1979, Vala and O'Brien 2007. Statements first added from general knowledge were sourced or dropped afterwards; see "Sources added in review". Not confirmed again: the NHK 2018 figures, Xuanzang's 75 works and 1,335 scrolls beyond an encyclopedia extract. Own code for ch4 (300 runs) gives 595, 147 (range 50 to 268) and 20 against the page's 597, 157 and 20. Ids and aliases were also checked against reg-repo's registry: no clash. Checks: 604/604 model checks; 320/320 browser checks; canvas sweep PASS, 1254 states.
Verified-By: Claude Code (claude-opus-5-6), independent reviewer in a separate session. Scope: both editions read in full, main sources, central numbers of all six labs recomputed with separate code (not ch9's 29%), all labs viewed at 320 px in both languages.

**Sources added in review (2026-12-24; each opened and read in the relevant part)**
- Stone naming Israel, 1208 BCE: https://the-past.com/ancient-egypt/148/the-picture-desk/the-israel-stela-of-merenptah/ (Ancient Egypt magazine) and https://cojs.org/?p=7732 (Center for Online Judaic Studies: earliest extra-biblical reference to Israel as a people). Abraham and Moses: OpenStax 4.4.
- Paul's letters: The New Cambridge Companion to St Paul, excerpt, https://assets.cambridge.org/97811084/23700/excerpt/9781108423700_excerpt.pdf ("the earliest Christian documents in existence"; most scholars "generally within the 50s", a few texts in the 60s). Crucifixion: https://www.pbs.org/wgbh/pages/frontline/shows/religion/jesus/arrest.html (White, Fredriksen, Crossan); about 30: Lucero 2021 after Ehrman.
- Muhammad: P. Crone, https://www.opendemocracy.net/en/mohammed_3866jsp/ (no doubt that he existed; Greek text of 632-634; Muslim literary sources from about 750-800). This replaces the papyrus of 643 (PERF 558), dropped because no museum, library or scholarly page on it could be opened.
- Sikh scripture of 1604 and the life stories: T. B. Johnson, dissertation, UC Riverside 2014, https://escholarship.org/uc/item/8xt8v3dm (after McLeod).
- Early Jewish communities: https://livius.org/articles/concept/diaspora (Babylonia after 587 BCE, Alexandria under the Ptolemies, Rome in the 160s BCE).
- Copts after the conquest: A. Ivanova, HSE working paper WP BRP 144/HUM/2017, https://wp.hse.ru/data/2017/03/24/1169888116/144HUM2017.pdf (Christianity not prohibited, broad internal autonomy, tax and restrictions, churches destroyed under al-Hakim); highest offices: Saleh 2018.
- Buddha: https://plato.stanford.edu/entries/buddha/ (oral transmission; death about 405 BCE for many scholars); pillar at Lumbini: https://www.sciencedaily.com/releases/2013/11/131125121710.htm. Laozi and the tomb of about 300 BCE: https://plato.stanford.edu/entries/laozi/.
- Angkor Wat: https://www.nationalgeographic.com/history/history-magazine/article/angkor-wat-the-worlds-biggest-religious-complex-served-two-faiths. Bali, 86.5% in 2024: https://databoks.katadata.co.id/en/demographics/statistics/3f7a042c5684228/865-of-balis-population-is-hindu (Ministry of Religious Affairs).
