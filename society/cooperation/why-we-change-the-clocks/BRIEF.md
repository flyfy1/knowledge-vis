# why-we-change-the-clocks

**Q:** Moving the clock makes no daylight. What does it move, and does it save anything?
**Answer:** It gets everyone up an hour earlier in summer without saying so, and moves an hour of light from sleep to evening. It began in 1916 to save lamp fuel. Electricity savings: 0.34% on average over 44 studies, 0.01% (interval includes zero) once the way each study was done is allowed for. China suspended it in 1992: no saving in the south and west, and inconvenience.

## Outline
| Ch | Question | Lab / figure |
|---|---|---|
| 1 | What does it change? | Fig. 1; Lab 1 |
| 2 | Franklin, Hudson, Willett | Fig. 2 |
| 3 | Why a war; the farmers | |
| 4 | Does it save electricity? | Labs 2 and 3 |
| 5 | Why not near the equator | Fig. 3 |
| 6 | Who gains; crashes and heart attacks | Lab 4; Fig. 4 |
| 7 | China 1986 to 1991 | Fig. 5 |
| 8 | Permanent summer time or permanent standard time | Lab 5; Fig. 6 |
| 9 | Why it is hard to stop | Fig. 7 |
| 10 | Where each country stands, December 2026 | Fig. 8 |
| 11 | Dates and meetings | Fig. 9; Lab 6 |

## For the registrar
- Subtopic `society/cooperation` exists. `REGISTRY.json` holds title, desc, tags, six concepts, nine proposed edges.
- Owns "daylight saving time", 夏令时, 夏时制. `seasons-orbit` keeps "why are days longer in summer"; `day-night-rotation` and `latitude-longitude` keep time zones.
- Changed from the round's brief: `standard-time-adoption` is left out (no opened source on how standard time spread); `dst-origins` and `china-summer-time` are used instead.
- Proposed edges:

| from | type | to |
|---|---|---|
| `daylight-saving-time` | foundation | `dst-energy-effect` |
| `daylight-saving-time` | foundation | `social-clock-vs-sun` |
| `daylight-saving-time` | application | `china-summer-time` |
| `dst-origins` | connection | `daylight-saving-time` |
| `social-clock-vs-sun` | application | `dst-frontier` |
| `earth-rotation-day-night` | foundation | `daylight-saving-time` |
| `merit-order-marginal-pricing` | connection | `dst-energy-effect` |
| `lock-in-switching-costs` | connection | `dst-frontier` |
| `gregorian-reform-1582` | connection | `dst-origins` |

- Related pages and links back to add at registration: why-some-countries-drive-on-the-left (its ch5), why-an-hour-has-sixty-minutes (its ch5). One more edge proposed: `equal-coordination-game` > `dst-frontier`, connection, ch9.
- Should link back: latitude-longitude, seasons-orbit, day-night-rotation#step7, how-calendars-keep-time#ch4, how-electricity-is-priced#ch2, how-we-know-what-causes-what#ch3.
- **Ship with or after why-some-countries-drive-on-the-left (release 31):** ch9 links to its #ch5, and the build stops with "unknown page" until that page is registered. ch3 links to why-an-hour-has-sixty-minutes#ch5 (live).
- No link to the six held pages (tested).

## Labs
| Lab | Anchor | Variables | Shows |
|---|---|---|---|
| 1 Where does the hour go? | `#lab1`, ch1 | shift (0, 60, 80, 120 min), latitude, date, getting-up time | the length of the day never changes; light moves from sleep to evening |
| 2 Lamps against cooling | `#lab2`, ch4 | date, lamps, cooling, temperature | lamps alone save; cooling can cost more |
| 3 162 estimates | `#lab3`, ch4 | method, latitude, weighting | published data (CC BY 4.0) with a moving average |
| 4 Baker and office worker | `#lab4`, ch6 | getting-up time, latitude, clock or sun | late risers gain, early risers swap |
| 5 Three rules, one year | `#lab5`, ch8 | city, rule, two times | days of dark mornings and dark evenings, no verdict |
| 6 The meeting that moves | `#lab6`, ch11 | pair of cities, hour | weeks when two cities are out of step |

No lab repeats one of why-some-countries-drive-on-the-left (corridor, cost of waiting, Sweden's deaths, border, seat and sight line). The round's "one leaves, all stay" lab was dropped because it is that page's Lab 4.

## Sources (opened 2026-12-24)
| Claim | Source | Read |
|---|---|---|
| China 1987, both notices | State Council Gazette 1987 no. 3 p. 114 and no. 21 (gov.cn/gongbao/shuju/1987) | page images |
| China 1992, 国办发〔1992〕8号 | http://www.gov.cn/gongbao/shuju/1992/gwyb199205.pdf p. 152 | page image |
| China 1986 dates | IANA tz, `asia`, comments | second-hand, said in text |
| Franklin 1784 | ushistory.org/franklin/science/daylight.htm | text |
| "Whole case" speech; committees 1908, 1909 | api.parliament.uk/historic-hansard/lords/1916/may/16/summer-time-bill-1 | text |
| Willett 1907 | webexhibits.org/daylightsaving/willett.html | text |
| Hudson 1895, 1898; Franklin cited in 1895 | Trans. NZ Institute 28 p. 734 and 31 pp. 577 ff. (archive.org, transactionsproc28newz and transactionsproc31newz) | text (OCR), 25 Dec |
| Germany, Austria-Hungary 1916 | NARA blog, 26 March 2019; P. Käser, museum-vilsbiburg.de | second-hand, said in text |
| Germany 1919, 1940 to 1949, 1980 | P. Käser, same article | second-hand |
| Britain 1916 | Summer Time Act 1916 (statutes.org.uk) | text |
| Britain 1968 to 1971 | Hansard, Commons, 2 December 1970, cc1331-422 | text; casualty estimate only as an MP quoted it |
| US 1918, 1919 | presidency.ucsb.edu (veto, 15 August 1919); voteview.com RH0660069, RS0660034 | text |
| US state option | 15 U.S.C. 260a (law.cornell.edu) | text |
| US 1974 | fordlibrarymuseum.gov, document 0055/1668702.pdf | text |
| US 2007 | DOE report to Congress, October 2008 | text |
| US 2026 | clerk.house.gov roll call 238; energycommerce.house.gov; what H.R. 139 does and the Senate on 15 December: news only | text; news, said in text |
| EU | IP/18/5302, IP/18/5709; oeil 2018/0332(COD); Council ST 10045/26 | text; "most answers from Germany": timeanddate.com |
| British Columbia | news.gov.bc.ca, 2026AG0013-000209 | text |
| Other changes of 2026, list of countries, Russia, Turkey | IANA tz 2026f, NEWS and data | text; own count |
| Meta-analysis | Havranek, Herman, Irsova 2018, meta-analysis.cz/dst (paper and data) | text, data |
| Indiana; Turkey | Kotchen & Grant 2011; Küfeoğlu et al. 2021 | abstracts, said in text |
| Fatal crashes | Fritz et al. 2020; Martín-Olalla, arXiv 2004.04156 | text |
| Crashes, review | Carey & Sarma 2017, BMJ Open | abstract, said in text |
| Xinjiang local time | IANA tz, `asia`, comments | second-hand, said in text |
| Fruit pickers, 1916 | Hansard, Lords, 16 May 1916 | text |
| Heart | Sandhu 2014; Rymer 2025; Rezaei & Rakovski 2026 (all PMC) | text |
| Heart, pooled | Hurst 2024, Dtsch Arztebl Int 121:490 (12 studies; replaces Manfredini 2019) | abstract, said in text, 25 Dec |
| Harm and benefit together; living with either time | Steponenaite 2026, Eur J Epidemiol 41:419 (157 studies) | abstract and parts of the text (PMC13331903), 25 Dec |
| Sleep academy | J Clin Sleep Med 2024;20(1):121-125 | abstract, said in text |
| Sunrise and sunset check | aa.usno.navy.mil/api/rstt/oneday, ten cities, six dates | data in tests/reference.json |

## The page's own choices
- No verdict on summer or standard time; Lab 5 counts days. No party or senators' names.
- UN members are counted, not time zone codes. No map. "Part" marks countries where only some regions change.
- Lab settings are the page's own and labelled. Lab 2 leaves out heating and says so.
- Fig. 4 puts the large studies above the small ones.
- Left out: Kellogg & Wolff 2008, Janszky & Ljung 2008 (titles only), the 2025 PNAS model of circadian burden (corrected in 2026, erratum not seen), the press report that the Commission would withdraw its proposal (unconfirmed), Mexico's 2022 law.

## Tests
- `node society/cooperation/why-we-change-the-clocks/tests/models.cjs`: 1,884 checks (Naval Observatory, IANA dates by Python zoneinfo, minute counts, prose numbers).
- `NODE_PATH=<playwright> node society/cooperation/why-we-change-the-clocks/tests/browser.cjs`: 474 checks, own server on `ESSAY_PORT` (default 19113); `SHOTS=<dir>` saves pictures.

Status 2026-12-24 (writer): built, tested, not registered. No doctor and no human expert has reviewed it.

Status 2026-12-25 (reviewer): READY. Corrected: US estimates are 94 of 162, not 80 (80 is the count at one latitude), 67 of them from one report; Hudson read in the original, and Franklin was already cited against Hudson in 1895; larger and later health studies first; ch8 now treats standard time all year as fully as summer time; "northeast" removed from ch7 (the notice says "some areas"); the 1966 act added; Lithuania's hoped-for vote removed. tests/models.cjs no longer forbids the link to why-some-countries-drive-on-the-left, because this page ships with or after it.
Not reopened by the reviewer: the German article of 1916, Summer Time Act 1916, the BC news release, the Commission's press releases, the chair's floor remarks, the Kotchen & Grant abstract. What the US bill does and the Senate on 15 December rest on news reports.

Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable), independent reviewer; sources, data file, models, both languages, figures and labs at 320 px
