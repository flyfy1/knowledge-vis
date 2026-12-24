# how-a-trade-gets-done: brief and evidence

Law of the page: **a price is where two queues meet; whoever waits names the price, whoever hurries pays the gap, and the gap exists because the other side may know more.** Mechanism only. No advice: no order type is called best, no broker, fund company or product is recommended or named as an example to use.

## Chapters

1 two people, one price, bid–ask spread; 2 order book, price then time; 3 market and limit orders (lab: order book); 4 price impact (lab: fast or slow); 5 call auctions and dated rules by market (lab: Shanghai auction); 6 market makers and adverse selection (lab: be the market maker); 7 routing, dark pools, payment for order flow; 8 clearing, settlement, two meanings of T+1; 9 high-frequency trading and 6 May 2010; 10 costs seen and unseen (lab: round trip); 11 disputes and questions for reading a trade.

## What neighbours own (linked, not repeated)

supply-demand owns equilibrium. auction-basics owns bidding for one object (this page says its call auction is a uniform-price double auction, not a second-price auction). a-fair-price-for-a-bet ch9 owns central clearing and margin, ch10 the 12.6% option spread. when-buyers-cant-see-quality ch3 owns lemons. why-markets-go-mad ch7 owns overtrading (Barber and Odean). index-or-active ch8 owns price discovery and Grossman–Stiglitz. how-a-crisis-spreads ch3 owns fire sales. what-makes-a-stablecoin-stable ch2 owns settlement finality of money. how-leverage-cuts-both-ways is a draft, so it is named in plain text in ch10. how-prices-are-chosen ch1 owns a seller's posted price (linked in ch1). why-markets-go-mad ch4 owns the short squeeze and GameStop (linked in ch8; same SEC staff report). how-money-changed-shape does not conflict and is not linked, because no sentence needed it.

## Models

| Lab | What it is | Whose settings | Checked against |
|---|---|---|---|
| ch3 order book | matching by price then time; random limit, market and cancel events | book and random flow ours | second engine written as a search over an unsorted list, 3 × 4,000 events: same fills, same final book |
| ch4 fast or slow | Almgren, Thum, Hauptmann and Li 2005: I = γσx(Θ/V)^¼, K = ησ(x/T)^⅗, cost I/2 + K, γ 0.314, η 0.142; drift σ√(T/3) for an even purchase | defaults: the paper's IBM example | table 3 (IBM and DRI, 18 numbers); drift by simulation |
| ch5 call auction | Shanghai rule 3.5.2 (2026): most volume, least unfilled, middle price; rounding by 3.5.4 | orders ours | brute-force filler, 4,000 random auctions, over 200 with ties |
| ch6 market maker | Glosten–Milgrom, two values, one trade per stock; running profit | 101/99 and shares ours | Buffalo notes example (¼, ¾); counting in 600,000 draws; long run profit zero at break-even |
| ch10 round trip | commission with minimum, tax, spread; midpoint unchanged | commission, minimum, spread ours; taxes from rules | by hand for four cases |

Reading of the rule in ch5: with more than two tied prices the "middle price" is taken as halfway between the lowest and highest tied price. Limits of each lab are stated in its chapter.

## Proposed edges (from > to : type)

- supply-demand > limit-order-book : prerequisite (ch1, ch2)
- willingness-to-pay-distribution > limit-order-book : related (ch1)
- short-selling-squeeze > stock-settlement-cycle : related (ch8)
- limit-order-book > square-root-price-impact : prerequisite (ch4)
- limit-order-book > call-auction-single-price : related (ch5)
- auctions > call-auction-single-price : related (ch5)
- lemons-market > adverse-selection-spread : applies (ch6)
- bayes > adverse-selection-spread : applies (ch6)
- adverse-selection-spread > order-routing-payment-for-order-flow : prerequisite (ch7)
- adverse-selection-spread > grossman-stiglitz-passive-equilibrium : related (ch6)
- margin-leverage-central-clearing > stock-settlement-cycle : related (ch8)
- square-root-price-impact > fire-sales-liquidity-spiral : related (ch9)

## Pages that should link back

supply-demand (step0), auction-basics, when-buyers-cant-see-quality (ch3), why-markets-go-mad (ch7), index-or-active (ch8), a-fair-price-for-a-bet (ch9); how-leverage-cuts-both-ways once both are live.

## Sources (opened 2026-12-24)

"Read" = the text was downloaded and the passages used were read. "Abstract" = only the abstract. Nothing rests on Wikipedia.

**Shanghai.** Trading rules 2026 (read: 2.4.2, 3.1.4–5, 3.3.1–14, 3.4, 3.5, 6.2–6.7): https://www.sse.com.cn/lawandrules/sselawsrules2025/trade/universal/c/c_20260424_10816492.shtml . Program trading rules, art. 33 (read): https://www.sse.com.cn/lawandrules/sselawsrules2025/trade/universal/c/c_20250612_10781696.shtml . Charges 2026 (read; the 0.00341% handling fee is collected inside the commission, so the lab does not add it): https://www.sse.com.cn/lawandrules/sselawsrules2025/charge/c/c_20261127_10839274.shtml
**Shenzhen.** Trading rules 2026 (read: hours, 3.1.4, 3.3, 3.4.3, 3.7.1): https://docs.static.szse.cn/www/lawrules/rule/trade/current/W020260424690713155663.pdf
The Shanghai drafting note (read) gives the change for main-board risk-warning shares from 5% to 10%, and the extension of after-hours closing-price trading to all A shares: https://www.sse.com.cn/lawandrules/sselawsrules2025/trade/universal/c/10816492/files/ab05c3df001f42578790fe3b0efc1f15.docx
**Beijing.** The exchange refused automated reading. Notice on the regulator’s Shanghai office site (read; it gives 30% for risk-warning shares; that ordinary shares are also at 30% is from 2021 press reports): https://www.csrc.gov.cn/shanghai/c105566/c7643909/content.shtml
**Mainland, other.** Commission notice 2002 No. 21 (read; marked in force in the regulator's database): https://guangdong.chinatax.gov.cn/gdsw/ssfggds/2002-06/06/content_c174289ada944e80a1a8493e1e976471.shtml . Stamp Duty Law with rate table (read: seller only, 0.1%): https://fgw.sh.gov.cn/cmsres/6e/6e0ae5b039b94614b734f9247c9ea53e/3e2664f9a24fdac2bbe6085ba7a3680e.pdf . Halving from 28 August 2023 (read): https://szs.mof.gov.cn/zhengcefabu/202308/t20230827_3904226.htm . ChinaClear PFMI disclosure 2022 (read: settlement and default sections): http://www.chinaclear.cn/zdjs/xxxpl/202307/e8fcc5f599a34963b5c83c8ac07ece1d/files/%E4%B8%AD%E5%9B%BD%E7%BB%93%E7%AE%97%E9%81%B5%E5%BE%AA%E3%80%8A%E9%87%91%E8%9E%8D%E5%B8%82%E5%9C%BA%E5%9F%BA%E7%A1%80%E8%AE%BE%E6%96%BD%E5%8E%9F%E5%88%99%E3%80%8B%E4%BF%A1%E6%81%AF%E6%8A%AB%E9%9C%B2%E6%8A%A5%E5%91%8A%EF%BC%882022%EF%BC%89.pdf . Circuit breaker statement 2016 (read): https://www.csrc.gov.cn/csrc/c100028/c1001795/content.shtml
**Hong Kong (HKEX).** Hours: https://www.hkex.com.hk/Services/Trading-hours-and-Severe-Weather-Arrangements/Trading-Hours/Securities-Market?sc_lang=en . Volatility control: https://www.hkex.com.hk/-/media/HKEX-Market/Services/Trading/Securities/Overview/Trading-Mechanism/POS-and-VCM-Enhancement-Initiatives/Trading-Mechanism-for-VCM_2026_E.pdf . Spread table: https://www.hkex.com.hk/-/media/HKEX-Market/Services/Rules-and-Forms-and-Fees/Rules/SEHK/Securities/Rules/Sch_2_eng.pdf . Lots: https://www.hkex.com.hk/News/Market-Communications/2026/260630news?sc_lang=en . Fees: https://www.hkex.com.hk/Services/Rules-and-Forms-and-Fees/Fees/Securities-(Hong-Kong)/Trading/Transaction?sc_lang=en . T+1 plan: https://www.hkex.com.hk/Services/Settlement-and-Depository/T1-Settlement-for-the-Hong-Kong-Cash-Market?sc_lang=en (all read)
**New York and Nasdaq.** NYSE hours and circuit breakers (read): https://www.nyse.com/markets/nyse/trading-info . Auctions (read): https://www.nyse.com/publicdocs/nyse/markets/nyse/NYSE_Opening_and_Closing_Auctions_Fact_Sheet.pdf . Nasdaq crosses FAQ (read, undated): https://nasdaqtrader.com/content/productsservices/trading/crosses/openclose_faqs.pdf ; other Nasdaq pages refused automated reading. Rule 4754(b)(2)(A)–(D) as quoted in 86 FR 12504, 3 March 2021 (read; notes 18–21): https://www.govinfo.gov/content/pkg/FR-2021-03-03/pdf/2021-04307.pdf . Limit Up/Limit Down (read): https://www.luldplan.com/
**SEC.** T+1 (read): https://www.sec.gov/newsroom/press-releases/2023-29 . Proposal, 17 June 2026 (read in part; Dyhrberg et al. figures are quoted from it): https://www.govinfo.gov/content/pkg/FR-2026-06-17/html/2026-12163.htm . Release 2026-136, 18 December 2026 (read through a page summary): https://www.sec.gov/newsroom/press-releases/2026-136-sec-rescinds-regulation-nms-rules-611-610e . Final rule, 23 December 2026 (read in part: summary, dates, 18 exchanges in note 140, off-exchange shares in note 45, comments, transition period, amended text): https://www.govinfo.gov/content/pkg/FR-2026-12-23/html/2026-26206.htm . It is dated 18 December 2026 and takes effect on 21 June 2027. Staff report 2021 (read): https://www.sec.gov/files/staff-report-equity-options-market-struction-conditions-early-2021.pdf
**European Union.** MiFIR 39a (read): https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mifir/article-39a-prohibition-receiving-payment . T+1 (read): https://finance.ec.europa.eu/news/shorter-settlement-cycle-2025-07-03_en
**Impact.** Almgren et al. 2005 (read): https://www.cis.upenn.edu/~mkearns/finread/costestim.pdf . Tóth et al. 2011 (read): https://arxiv.org/abs/1105.1694 . Sato and Kanazawa (opening pages): https://arxiv.org/abs/2411.13965 . Mechanical impact (abstract): https://arxiv.org/abs/2502.16246
**Adverse selection.** Lecture notes, University at Buffalo (read): https://www.acsu.buffalo.edu/~keechung/MGF743/Lecture%20Notes/LN%20-%20Adverse%20selection%20model%20II.docx . The notes do not name Glosten and Milgrom; the attribution rests on note 38 of the SEC staff report 2021. Their 1985 paper was not opened and the page says so.
**Order flow.** Schwarz et al. 2025 (abstract): https://econpapers.repec.org/RePEc:bla:jfinan:v:80:y:2025:i:5:p:2507-2541 . Ernst and Spatt 2022 (abstract): https://www.nber.org/papers/w29883 . Huang et al. 2024 (abstract): https://www.federalreserve.gov/econres/feds/files/2024080pap.pdf
**High-frequency trading (abstracts).** Hendershott, Jones and Menkveld 2011: https://ideas.repec.org/a/bla/jfinan/v66y2011i1p1-33.html . Brogaard et al. 2014: https://ideas.repec.org/a/oup/rfinst/v27y2014i8p2267-2306..html . Aquilina et al. 2022: https://ideas.repec.org/a/oup/qjecon/v137y2022i1p493-564..html . Budish et al. 2015: https://ideas.repec.org/a/oup/qjecon/v130y2015i4p1547-1621.html
**6 May 2010.** CFTC–SEC staff report (read: executive summary and E-Mini section): https://www.cftc.gov/sites/default/files/idc/groups/public/@otherif/documents/ifdocs/staff-findings050610.pdf . Nanex (read): https://nanex.net/FlashCrashFinal/FlashCrashAnalysis_Theory.html . Kirilenko et al. 2014 draft (opening): https://www.cftc.gov/sites/default/files/idc/groups/public/@economicanalysis/documents/file/oce_flashcrash0314.pdf . Aldrich et al. 2016 draft (abstract): https://www.findknowdo.com/sites/default/files/news/attachments/2016/01/ssrn-id2721922.pdf . Menkveld and Yueshen 2019 (abstract): https://ink.library.smu.edu.sg/lkcsb_research/7285 (the earlier RePEc address gives a 404; the reviewer saw the abstract only through a search summary) . CFTC 7156-15 (read): https://www.cftc.gov/PressRoom/PressReleases/7156-15 . CFTC 7486-16, consent order and guilty plea (read): https://www.cftc.gov/PressRoom/PressReleases/7486-16

**Left out for want of a source:** thresholds and dates of China's 2016 circuit breaker; registration and settlement fees in China and Hong Kong; lot and fee rules for US stocks.

## Status 2026-12-24 (writer)

Written and checked in zh and en; not registered and not committed. Rules quoted here change: recheck the US order protection rule after 21 June 2027, Hong Kong lots and tick sizes, and settlement dates before any later edit.

## Status 2026-12-24 (reviewer)

Verdict: READY for registration. Corrections, zh and en together:

- ch3: the 2%-or-ten-ticks rule is for main-board shares in continuous trading (STAR has 2% only).
- ch5: every tie-breaking step of Shanghai 3.5.2 and Shenzhen 3.4.3 is now in the text. For more than two tied prices, "middle price" as halfway between the lowest and highest is labelled as this page's reading; the rule and the drafting note do not settle it.
- ch5 table: main-board ST shares 5% to 10% from 6 July 2026; closing-price trading 15:05-15:30; a Beijing line; Nasdaq now rests on Rule 4754 as quoted in the Federal Register of 3 March 2021.
- ch6: the Buffalo notes do not name Glosten and Milgrom; the attribution rests on the SEC staff report 2021, note 38.
- ch7: the SEC adopted (the release gives no vote) a final rule; Rule 610(e) goes too; nothing replaces them; the national best quote keeps only automated quotes; it can still be changed by a court, Congress or the SEC (general law, not a statement in the release).
- ch9: the 2016 consent order added to the 2015 allegation (CFTC 7486-16); Brogaard and co-authors also looked at the most volatile days.
- ch10: the 12.6% option spread is in chapter 10 of a-fair-price-for-a-bet, not 11.
- tests: a check that compared a constant with itself was replaced by a Shenzhen auction calculation.

Not verified: the Beijing exchange's own rule text; Nasdaq's current rule book; whether Shanghai's "middle price" means the midpoint of the extremes; Menkveld and Yueshen seen only through a search summary.

Recheck: around 21 June 2027 (Rule 611), Hong Kong lots, T+1 dates in Hong Kong and the EU.

Verified-By: Claude Code (claude-opus-5-6), independent reviewer in a separate session (did not write the page). Scope: both editions read in full and compared; numbers of the labs in ch4, ch5, ch6 and ch10 re-derived without models.js, and the ch3 matching code and its second engine read; exchange rules, SEC, CFTC and HKEX documents and paper abstracts reopened; links and concept ids against the registry; build, model test, browser test (1280, 390, 320, reduced motion), canvas sweep.
