---
lang: en
title: How Search Engines Rank Pages · A Hands-on Essay
desc: Why does a good page get no visitors? How search engines find, crawl, index, match and rank pages, how clicks fall by position, and what AI answers change.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.days: {v} days
u.never: never
u.pos: position {v}
u.page: page {v}
u.dirs: {v} kept
na: —
:::

# How Search Engines Rank Pages, and Why a Good Page Gets No Visitors {#hero}

::: strings
kicker: Computing · How Software Works · A hands-on essay
:::

The page is published and it is good.<br>Why has nobody come? {.sub}

Because six gates stand between publishing and a visitor. The page has to be found, crawled, indexed, matched to a search, ranked where someone will see it, and clicked. **Every gate loses pages, and nobody tells you when it loses yours.** People often rewrite a title over and over when the page is not in the index at all, or conclude that a page was never indexed when it sits at position 30. This essay follows the chain. For each gate it explains how the thing works, how to tell from the outside that a page is stuck there, and what is known to change it. Chapters 4 and 5 rank twelve tiny pages by hand, Chapter 9 looks at how position and title affect clicks, Chapter 10 covers the AI answers that now sit above the results, and the last chapter is a checklist. {.lead}

This essay was written by AI. Every site and page used as an example is invented. Unless it says otherwise, everything below is about Google: most public evidence concerns it, and most click data comes from searches in the United States and in English. Bing and Baidu have also published outlines of how they work. The broad steps of crawling, indexing and ranking are similar, but the requirements and tools differ, and the end of Chapter 7 compares them. Do not assume that a rule of Google's applies elsewhere. Nobody can promise you a ranking, and nothing here is a way to deceive a search engine. No programming is needed. {.note}

## What happens after you publish a page? {#ch1}

::: strings
toc: From published to visited
:::

Visits are a string of rates multiplied together. If one of them is zero, the answer is zero, however good the rest are. {.law}

Suppose you open a noodle shop in an alley that is not on any map. How good the noodles are matters once someone sits down. Before that, the alley has to be on the map, the map has to say there is a noodle shop there, your shop has to be among the first few when somebody searches for noodles nearby, and that person has to want to look. A web page is in the same position. Quality is a condition for some of the gates, not for all of them.

::: diagram dg-chain keys=dg.chain
cap: Figure 1. Six gates between publishing and a visitor, with what is lost at each one on the right. Illustrative; the widths are not real proportions.
aria: Diagram: seven boxes from top to bottom, published, found, crawled, indexed, matched, seen, clicked, each narrower than the last, with the reason pages are lost at each gate on the right
s0: Published
s1: Found
s2: Crawled
s3: Indexed
s4: Matched
s5: Seen
s6: Clicked
l1: no link points to it
l2: queue, error, blocked
l3: duplicate, thin, noindex
l4: nobody searches that
l5: ranked too low
l6: seen, not clicked
:::

Google itself splits the process into three stages, crawling, indexing and serving results, and says it does not guarantee any of them, even for a page that follows all its rules. Nor can you pay to be crawled more often or ranked higher. <span class="ev d">documented</span>

So how many pages get lost? In 2023 Ahrefs, a company that sells SEO tools, looked at about 14 billion pages in its own database and estimated that 96.55% of them get no visits from Google. <span class="ev s">study</span> The figure is widely quoted and widely misread. The traffic is an estimate, rare searches missing from the keyword database do not count, and the pages were a filtered selection, not a fair sample of the web. It shows that having no search traffic is ordinary. It does not show that a good page has a 96.55% chance of failing.

::: lab ch1-model
model.title: A hundred pages: how many visits come out?
model.how: Drag the four rates and the number of searches. Every number here is a starting point I made up, not an industry average, so put in your own guesses. The bars show what visits would become if just one gate improved by 10 percentage points.
ctl.crawl: Found and crawled
ctl.index: Indexed once crawled
ctl.search: Matching searches per page, monthly
ctl.shown: Ranked where it is seen
ctl.click: Clicked once seen
read.pages: Published
read.crawled: Crawled
read.indexed: Indexed
read.shown: Seen, per month
read.visits: Visits, per month
bars.title: Monthly visits if only this gate improves by 10 points
bar.crawl: Crawled
bar.index: Indexed
bar.shown: Seen
bar.click: Clicked
say.line: <em>{v}</em> visits a month as things stand. The same 10 points do most at the gate “{k}”, where visits would become {w}.
say.zero: One gate is at zero, so visits are <em>0</em>. Improving the others does nothing until that gate opens.
:::

With the starting settings, {=ch1.indexed} of the hundred pages are indexed, they are seen {=ch1.shown} times a month and visited {=ch1.visits} times. Raise crawling by 10 points and visits become {=ch1.upCrawl}. Raise clicking by the same amount and they become {=ch1.upClick}. The reason is plain arithmetic: the lower a rate is, the larger a multiple the same 10 points make. That holds for any set of numbers you choose.

Two things separate the model from life. Ten points are not equally hard to win at each gate, and the model counts no cost. It also treats the gates as independent, while in practice a well-made page tends to do a little better at all of them. Use it to decide which gate to look at first, not to forecast traffic.

From here on, each important claim carries a small label saying where it comes from.

{.tags}
- <span class="ev d">documented</span> Published by the search company itself. Reliable, but it chooses what to say. {#t1}
- <span class="ev c">court record</span> The opinions in the United States antitrust case against Google, and exhibits made public in it. What the judge found, what a witness said and what is in an exhibit do not weigh the same, so the text says which it is. {#t2}
- <span class="ev l">leak</span> Internal Google interface documents that became public in 2024. Genuine, but how the items are used is unknown. {#t3}
- <span class="ev s">study</span> A paper, an experiment or a company's own statistics; the text names who and when. {#t4}
- <span class="ev t">trade view</span> Widely believed in SEO (search engine optimisation), with little or no public evidence. {#t5}

The label tells you the source, not whether the claim is true. A claim can have a solid source and still mean something quite narrow. {.take}

## How do search engines find a new page? {#ch2}

::: strings
toc: Found and crawled
:::

There is no master list of web pages. A search engine learns of new pages mainly by rereading old ones and looking for links it has not seen before. {.law}

Someone new in town meets people through people they already know. If none of them has ever mentioned you, you can live next door and never be known. A **crawler**, the program that reads web pages automatically, works the same way. It holds a list of known addresses, reads a page, notes the links on it, and goes on to read those.

Google says that the vast majority of the new pages it finds each day are found through links. <span class="ev d">documented</span> The other route is a **sitemap**, a list of addresses supplied by the site. It helps, but Google states that being on the list does not guarantee being crawled or indexed. <span class="ev d">documented</span>

::: diagram dg-links keys=dg.links
cap: Figure 2. A small invented site. The crawler starts at the home page and follows the arrows. No arrow reaches the new page at the lower right, which makes it an orphan page; only the sitemap (dashed) mentions it. Illustrative.
aria: Diagram: the home page links to two section pages, which link to old pages; the new page at the lower right has no solid arrow, only a dashed one from the sitemap
home: Home
a: Section A
b: Section B
o1: Old page
o2: Old page
new: New page
map: Sitemap
orphan: no link points to it
:::

Crawlers do not visit every page equally often. Google explains that addresses that are more popular on the internet are crawled more often to keep the index fresh, and that it slows down when a server becomes slow or returns errors. <span class="ev d">documented</span> The court record contains similar testimony: a popular site such as the New York Times is worth recrawling more often than a site few people visit. <span class="ev c">court record</span> So the same link is noticed much sooner on a page people read every day than at the bottom of a three-year-old post.

::: lab ch2-model
model.title: On which day does the crawler see your new page?
model.how: Tick the pages that link to the new page, then drag how often the crawler rereads the home page. The curve shows the chance that the page has been seen by each day. The ratios are mine: section pages are reread at 5 times the home page's interval, old pages at 30 times, the sitemap at 3 times.
ctl.every: Home page reread every
src.home: Linked from the home page
src.section: Linked from a section page
src.old: Linked from an old page
src.sitemap: Listed in the sitemap
cv.aria: Line chart: days since publishing on the horizontal axis, the chance that the crawler has seen the new page on the vertical axis, rising towards 100 per cent
cv.x: Days since publishing
cv.y: Chance it has been seen
read.med: Even chance by
read.p90: 90% chance by
read.last: At the latest
say.none: No page mentions it and it is not in the sitemap. However long you wait, <em>the crawler does not know it exists</em>.
say.one: Only one place mentions it. It will be seen within {l} at the latest, with an even chance by <em>{m}</em>.
say.many: {n} places mention it, and whichever is reread first counts. There is an even chance by <em>{m}</em>.
:::

When a single old page links to it, it takes {=ch2.oldMed} days to reach an even chance of being seen. Add a link from the home page and that falls to about {=ch2.homeMed}. Change the interval and the number of days changes, but the order does not: one link on a page that is reread often beats several links buried deep.

Knowing the address is not enough. The crawler still has to **fetch** the content. That fails if the server returns an error, the network breaks, or the site's robots.txt file does not allow it in. If the text is assembled by scripts, Google also has to [[how-chromium-renders-a-web-page#ch1|render the page]] as a browser would, which can mean waiting in a queue. And it only follows standard links that carry an address; it cannot walk through a button that a script merely makes look like a link. <span class="ev d">documented</span>

**How to tell a page is stuck here.** Search Console, Google's free tool for site owners, has a page indexing report. “Discovered - currently not indexed” means the address is known and has not been crawled yet. If even that is missing, the page has probably not been found. Without the tool, check whether you can reach the page from the home page by clicking alone.

**What is known to change it.** Plain links from pages that are crawled often, an entry in the sitemap, and fixing server errors. You can also request indexing in Search Console, with a daily limit and no promise. Bing and several others support IndexNow, which lets a site announce changes, again with no guarantee of being indexed. <span class="ev d">documented</span> As for “crawl budget”, Google says its guide is mainly for three kinds of site: those with a million or more pages, those with ten thousand or more that change daily, and those with a large share of addresses stuck at “Discovered - currently not indexed”. A site with a few dozen pages can usually ignore it.

The model covers only when a link is seen. It leaves out the wait before the page is fetched and assumes the visits are independent. Real intervals vary from site to site, and outsiders cannot look them up. {.take}

## Why is my page crawled but not indexed? {#ch3}

::: strings
toc: Indexed
:::

Crawled means it was read. Indexed means it was kept. Search engines read many pages and decide not to keep them. {.law}

A library receives far more books than it shelves. It does not shelve a third copy of the same book, a cover with nothing inside, or a book whose author has written “do not shelve” on it. Readers will never find those books in the catalogue, and by then it no longer matters how well they were written.

Google is direct about this: not every page it processes will be indexed. <span class="ev d">documented</span> The 2025 court opinion adds detail. Google has crawled trillions of pages, many of them spam or duplicates; it gives crawled pages a score and tries to keep those without value to users out of its index. <span class="ev c">court record</span>

There are four common reasons for not being indexed.

- **It is a duplicate.** When several addresses hold much the same content, the engine picks one to represent them, the **canonical** page, and does not list the others separately. The same page with different parameters, or with and without www, creates duplicates. Google says this is inefficient but not something it punishes. {#r1}
- **It says not to.** The page carries a noindex instruction, often left over from when the site was being built. {#r2}
- **It looks empty.** The page loads, but what it shows reads like “not found”. This is called a soft 404. {#r3}
- **It was read and left out for now.** The status is “Crawled - currently not indexed”. Google does not tell you why; its documentation only lists low content quality among the common problems. {#r4}

One misunderstanding deserves a picture. Many people think that blocking a page in robots.txt keeps it out of search. It only keeps the crawler from reading it. If other sites link to that address, the address can still be indexed, without its content. And once the crawler is kept outside, it cannot read a noindex note posted inside. <span class="ev d">documented</span>

::: diagram dg-doors keys=dg.doors
cap: Figure 3. Two ways of saying no that do different things. On the left the crawler is stopped at the door and never reads the content, yet the address may still be listed. On the right it is let in, reads “do not index”, and leaves the page out. Illustrative.
aria: Diagram: on the left a barred door labelled robots.txt, with the result that the address may still appear; on the right an open door with a noindex note inside, with the result that it does not appear
left: robots.txt
right: noindex
l1: do not come in
r1: read, do not list
l2: content not read
r2: note is read
l3: may still appear
r3: does not appear
:::

**How to tell a page is stuck here.** The most reliable way is URL Inspection in Search Console, which says whether an address is in the index and which page represents it. Anyone can search for “site:” followed by the address. If it appears, it is indexed. If it does not, that is only a hint, because Google says site: does not necessarily list every indexed page. <span class="ev d">documented</span>

**What is known to change it.** Remove a stray noindex, merge duplicate addresses into one, and make the main text readable without elaborate scripts. For “crawled, currently not indexed” there is no dependable switch. The usual advice is to combine several thin pages into one solid page, or to link to it from important pages on the site. That sounds reasonable <span class="ev t">trade view</span>, but in several searches I found no public controlled experiment showing how much it helps. That does not mean there is none.

Being indexed is not permanent; pages drop out again. Nor does it mean being shown. When Google says a URL is on Google, it means the page is eligible to appear, not that it will. {.take}

## How does a search engine find pages with your words? {#ch4}

::: strings
toc: The inverted index
:::

Nobody reads web pages at the moment you search. The answer is already written in lists arranged by word, and searching means pulling a few lists and comparing them. {.law}

The index at the back of a thick book lists the pages on which each word appears. To find yeast, you turn to the line for yeast, see pages 31 and 80, and need not read from the beginning. A table of contents goes from pages to words. An index goes the other way, from words to pages, which is why this structure is called an **inverted index**.

The next three chapters share twelve invented pages, some about bicycle brakes, some about bread, others about cars and doors. Each is stored as a list of words, with words like “the” and “to” already removed. The English and Chinese editions use the same lists, so the scores agree.

::: diagram dg-index keys=dg.index
cap: Figure 4. Four lines of the inverted index for the twelve pages; the numbers are page numbers. A search for “bike brake” needs only the two gold lines. Pages 1, 11 and 12 are on both (green). The numbers are computed by this page's code.
aria: Diagram: four words on the left, bike, brake, bicycle and noise, and on the right the numbers of the pages containing each; pages 1, 11 and 12, which contain both bike and brake, are green
head: word
pages: appears on pages
w1: bike
w2: brake
w3: bicycle
w4: noise
:::

“Bike” is on {=ch4.nBike} pages, “brake” is also on {=ch4.nBrake}, and only {=ch4.both} are on both lines. With billions of pages the method is the same: take a few lists and compare them. Finding the right list first is a job for [[hashing#step0|hashing]] or a sorted dictionary. New words never stop turning up, but they come more and more slowly, so the dictionary grows far more slowly than the pages do. That is [[why-a-few-words-do-most-of-the-work#ch2|Heaps' law]], and Heaps was asking exactly this question about library indexes.

Now look at the line for “bicycle”. Page 2 is about bicycle brake noise, yet it is missing from the line for “bike”. To these lists, “bike” and “bicycle” are simply two different words. Chapter 6 comes back to that.

**How to tell a page is stuck here.** If the page is indexed but never shown, probably nobody searches with your words. The performance report in Search Console lists the searches for which a page appeared. If the ones you expected are missing, you did not match them.

**What is known to change it.** Explain the thing in words your readers would use. If your page speaks of “anomalous acoustic phenomena in braking systems”, people searching for “squeaky brakes” will rarely meet it. That does not mean piling up words. The next chapter shows why that is both insufficient and risky.

A real index also records where in the page each word appears and whether it is in the title, and it is compressed and spread over many machines. The principle is the same. {.take}

## How is a page scored? BM25 worked out by hand {#ch5}

::: strings
toc: Scoring the words
:::

The rarer a word, the more a match is worth. Each extra repetition of a word is worth less than the one before. And the longer the page, the less a given number of matches means. {.law}

You ask a group chat who can fix a bicycle. “I can” tells you little, because everyone says “I” and “can”. “I have bled hydraulic brakes” tells you whom to call. Rare words carry more information.

The best-known scoring formula in information retrieval is **BM25**, developed by Stephen Robertson and colleagues in the 1990s and still the standard starting point in textbooks and open-source search software. I use it because it is public and can be worked by hand. It also has a link to Google: notes of a 2025 call, made public as an exhibit in the antitrust case, say that Google's traditional approach to ranking was in the style of BM25, with machine learning added later. <span class="ev c">court record</span> I found no public statement of how much that part still counts.

Each word scores the product of two parts:

**weight of the word = ln(1 + (N − n + 0.5) / (n + 0.5))**

**weight of the count = count × (k + 1) / (count + k × (1 − b + b × page length / average length))**

N is the number of pages and n the number containing the word. k sets how fast repetition loses value, and b how much length matters. A 2009 review by Robertson and Zaragoza says that k between 1.2 and 2 and b between 0.5 and 0.8 work reasonably well in many circumstances. <span class="ev s">study</span> Here I use the defaults of the open-source search library Lucene, k = 1.2 and b = 0.75.

The “1 +” in the first line also comes from Lucene and is not in the original formula. Without it, a word found on more than half of the pages would cost points: “how” would weigh {=ch5.idfHow0}. Adding it changes the size of the scores, but not which page comes first in the two searches of this chapter. The “× (k + 1)” on top of the second line is a common addition. It enlarges every score by the same factor and leaves the order alone.

Now work out the score of page 1, “How to fix squeaky bike brakes”, for the search “bike brake”.

- There are {=ch5.N} pages, and “bike” and “brake” are each on {=ch4.nBike}, so both words weigh ln(1 + 7.5 / 5.5) = {=ch5.idf}. {#w1}
- Page 1 is stored as {=ch5.len1} words: how, fix, squeak, bike, brake, brake, pad, clean. The average is {=ch5.avg}, so the length term is 1.2 × (0.25 + 0.75 × 8 / 8.25) = {=ch5.K1}. {#w2}
- “Bike” appears once: 1 × 2.2 / (1 + {=ch5.K1}) = {=ch5.g1}, times {=ch5.idf} gives {=ch5.s1}. {#w3}
- “Brake” appears twice: 2 × 2.2 / (2 + {=ch5.K1}) = {=ch5.g2}, times {=ch5.idf} gives {=ch5.s2}. Twice the count earns less than twice the score. {#w4}
- The total is {=ch5.total1}. {#w5}

Compare two more words. “How” is on {=ch5.nHow} pages and weighs only {=ch5.idfHow}; “squeak” is on one page and weighs {=ch5.idfSq}. Common words fill much of any text, since [[why-a-few-words-do-most-of-the-work#ch1|a few words do most of the work]], so matching them says little.

::: diagram dg-sat keys=dg.sat
cap: Figure 5. The weight of the count when a word appears 1, 2, 4, 8 and 16 times, for a page of average length with k = 1.2. Bars are to scale. The dashed line at 2.2 is never reached.
aria: Bar chart: 1 appearance gives 1, 2 give 1.38, 4 give 1.69, 8 give 1.91, 16 give 2.05, with a dashed ceiling at 2.2
x: times the word appears
top: ceiling 2.2
:::

::: lab ch5-model
model.title: A tiny search engine over twelve pages
model.how: Type a few words or press an example. Each result shows how much every word contributed. Then drag b and watch long and short pages change places. It only knows the words on these twelve pages.
ctl.q: Search
ctl.b: How much length matters (b)
ctl.k: How slowly repetition fades (k)
btn.q1: fix squeak bike brake
btn.q2: bike brake
btn.q3: repair noise bicycle
btn.q4: how fix
res.none: No page contains any of these words.
res.len: {n} words
res.part: {w}: {idf} × {g} = {s}
res.bar: Total score
unk: Not in the index: {w}
say.top: First is “{t}” with <em>{s}</em> points, most of them from “{w}”. {n} pages contain at least one of the words.
say.stuff: First is “{t}” with <em>{s}</em> points. It does little but repeat one word, yet it beats pages that would help. Counting words is not enough.
say.none: None of the twelve pages contains these words, so there are no results. Try a word such as “brake”, “bread” or “door”.
say.empty: Type a word first, or press one of the examples above.
:::

The opening search, “fix squeak bike brake”, puts page 1 well ahead with {=ch5.q1top} points against {=ch5.q1second} for the next, mostly thanks to the rare “squeak”. Cut the search to “bike brake” and page 11 comes first. It says “bike” {=ch5.stuff} times and scores {=ch5.q2top}, more than page 1's {=ch5.total1}. Fading repetition puts a ceiling on what stuffing can earn; it does not remove it. Drag b to 0, so that length no longer counts, and page 12, which says a little about everything, climbs.

This was the trouble with early search engines. The words are written by the page's author, who can write anything. Google's spam policies list keyword stuffing as a violation, and offending sites may rank lower or not appear at all. <span class="ev d">documented</span> To tell page 1 from page 11 you need evidence the author does not control. That is Chapter 7.

Twelve pages is very few, and these scores cannot be compared with those of real search. Real systems also look at whether words are next to each other, whether they are in the title, and more. People choose k and b, and other choices reorder the middle of the list. {.take}

## Why can a page be found without the exact words? {#ch6}

::: strings
toc: Matching by meaning
:::

Matching words asks whether the word is there. Matching meaning asks how close two things are. The first misses good answers that are worded differently; the second pulls in things that are close but wrong. {.law}

You ask in a hardware shop for “the stuff that stops a door squeaking” and are handed a can of lubricant. You never said lubricant. A search that matches words cannot do that. One that matches meaning may.

The idea is to give every word and page a list of numbers that acts as a position on a map, with similar meanings close together, and to search by comparing directions. The lesson on [[embeddings#step1|word embeddings]] shows how to measure the similarity of two lists of numbers, and [[embeddings#step4|where the numbers come from]]. Underneath is one thought: words that keep the same company usually have related meanings.

::: diagram dg-meaning keys=dg.meaning
cap: Figure 6. Two views of one search. On the left, compared word by word, “bicycle noise” and “bike squeak” share nothing. On the right, placed on a map, they are fairly close, and far from bread. Illustrative; the positions are not computed.
aria: Diagram: on the left two cards with no word in common; on the right a scatter plot with bicycle noise and bike squeak fairly close together and bread far away
left: compare words
right: compare places
q: bicycle noise
p: bike squeak
zero: words shared: 0
q2: bicycle noise
p2: bike squeak
far: bread
:::

Let us try it on the same twelve pages with a method called **latent semantic analysis**. Record which words are on which page, find the few directions that best summarise that table, and describe every page with those directions only. Keep few of them and related words are forced together. Keep them all and you are back to comparing word by word. The method is much older and weaker than today's neural networks, but it can be computed exactly in front of you.

::: lab ch6-model
model.title: One search, by words and by meaning
model.how: Choose a search, then drag the number of directions kept. The left list uses the word scores from the last chapter. The right list shows how well directions agree, with 1.00 for a perfect match. Keep an eye on page 1, “How to fix squeaky bike brakes”.
ctl.k: Directions kept
btn.q1: repair noise bicycle
btn.q2: noise bicycle
btn.q3: car
btn.q4: bread sour
col.word: By words
col.mean: By meaning
none: no word matches
say.zero: Keeping all twelve directions is the same as comparing word by word. Page 1 agrees to the extent of <em>{s}</em>.
say.blur: With {k} kept, the pages are squeezed together: {n} of them agree better than 0.90, and <em>nothing separates right from wrong</em>.
say.mid: With {k} directions kept, page 1 has {b} points by words; by meaning it agrees to <em>{s}</em>, at {r}.
:::

For “repair noise bicycle”, page 1 scores 0 by words. It says “fix”, “squeak” and “bike”, so nothing matches, although it is just what the searcher needs. Keep 4 directions and its agreement rises from 0 to {=ch6.p1k4}. Even then it comes only sixth, behind a page about cleaning an oven: being found is not the same as being ranked well. With 5, 6 or 8 the figure changes but stays clearly above 0. Keep all twelve and it is back to {=ch6.p1k12}.

Now the price. With the same 4 directions, page 10, about a door, reaches {=ch6.p10k4}, twice the figure for page 1 and almost level with the leader, page 2 on bicycle brake noise ({=ch6.p2k4}). It really is about fixing a noise, only in a door. For “noise bicycle” the door even comes first. With 2 directions, all the bicycle pages collapse into one clump. Vectors know that things are alike; they do not know that this is the very one. When you search for a model number, a name or an error code, an exact match is often what matters.

Real systems use both. Google has described several of its own: RankBrain and neural matching relate words to concepts, and BERT interprets combinations of words. Its 2019 example was a traveller from Brazil asking about a visa for the United States. The meaning hung on a small “to”, and the older system had returned pages for Americans going to Brazil. <span class="ev d">documented</span> The court found that a model called RankEmbed helps identify the best documents even when a search lacks certain terms. <span class="ev c">court record</span> Newer is not better everywhere. The BEIR benchmark of 2021 tested many methods on fields they had not been trained for; one conclusion was that BM25 remained a robust baseline, while the vector methods of the day often did worse than other approaches. <span class="ev s">study</span>

**What this means if you write.** You need not squeeze in every synonym. Explain one problem properly, in natural words. But do not expect a machine to supply what you left out.

A vocabulary from twelve pages is tiny, and much of the likeness this model learns is accident. With 4 directions “door” sits close to “bicycle” only because two pages both mention noise. Models trained on vast amounts of text make far fewer such mistakes, but they fail in the same way. {.take}

## How are matching pages put in order? {#ch7}

::: strings
toc: Links, clicks and other signals
:::

Millions of pages may match a search. To order them, an engine needs evidence the author does not control: who links to the page, and what searchers did next. {.law}

When you choose a restaurant, “best food in town” on the menu is no help, because the owner wrote it. Two other things are: a friend who knows food recommends it, and people who go there stay and finish their meals.

**Links as votes.** When someone else's page links to yours, it is something like a vote. Votes have weight. One from an important page counts for more, and the more votes a page casts, the less each is worth. That is the idea of [[pagerank#step0|PageRank]]. How it is computed, and why it does not go round in circles, is explained on that page; here I only use the result.

::: diagram dg-votes keys=dg.votes
cap: Figure 7. Three links from pages nobody reads, and one from a page that is itself important. Larger circles matter more and thicker arrows carry more weight. By number of votes the left wins; by weight the right may. Illustrative.
aria: Diagram: on the left a page receives three thin arrows from small circles; on the right a page receives one thick arrow from a large circle
left: 3 light votes
right: 1 heavy vote
a: Page A
b: Page B
:::

Do links still count? Google's guide to its ranking systems still lists link analysis and PageRank, and its starter guide adds that there is much more to search than links. <span class="ev d">documented</span> The 2025 opinion calls PageRank a key quality signal. It quotes notes of a call with a Google engineer, according to which PageRank measures distance from a known good source and is one input to a quality score. <span class="ev c">court record</span> So links help and are not everything, and no public exchange rate turns a number of links into a number of places.

**What searchers do.** Google says publicly that it uses aggregated and anonymised interaction data to assess whether results are relevant to searches. <span class="ev d">documented</span> The trial was more specific. A system called Navboost keeps what amounts to a giant table of which results were clicked after which searches, and is trained on 13 months of data; one witness said it “was considered very important”. <span class="ev c">court record</span> That raises an obvious difficulty: a new page has no clicks. According to the court, newer systems such as RankBrain were designed to fill holes in click data, by generalising from cases with data to cases without. <span class="ev c">court record</span> Nor are clicks everything: the 2025 opinion says that measures of page quality are built largely from sources other than user data. <span class="ev c">court record</span>

**What else has been stated.** Google's broad headings are the meaning of the search, the relevance of the content, its quality, its usability (whether it works on a phone and loads quickly, which counts when other things are about equal), and context such as place and language. For searches that call for recent news, newer pages are favoured. <span class="ev d">documented</span>

**How to tell a page is stuck here.** Search Console shows a fair number of impressions, but the average position is in the teens or beyond. Searching for yourself is unreliable, because results vary with place and language. Be careful with average position too. It blends many different searches, the same kind of trap as [[numbers-lie#c5|averages that reverse when groups are pooled]]. There is another way to misread it. An AI Overview counts as a single position in the report, and every link cited inside it is given that position. <span class="ev d">documented</span> So “position 1” may only mean that an overview cited you, while your ordinary result sits far below.

**What is known to change it.** Content that serves the search better, for example data, pictures or first-hand steps that others lack; links from people who found it useful; and time. Google says some changes take effect in hours and others take months, and suggests waiting a few weeks before judging. <span class="ev d">documented</span> Buying and selling links, mass-producing pages, and showing crawlers something different from what readers see are all on its list of violations.

**What about Bing and Baidu?** Bing publishes its main ranking parameters, listed in general order of importance: relevance, quality and credibility, user engagement, freshness, location and language, and page load time. It says openly that it looks at which results people click, and whether they stay or quickly return. <span class="ev d">documented</span> Baidu's site for webmasters has a guide to how its search engine works, marked as last updated in 2014. The steps are similar: follow links, filter out duplicate and near-empty pages, build an inverted index, then rank by relevance, authority, freshness, importance, richness and popularity. Two points stand out. Content that appears only through JavaScript or AJAX may be treated as empty and dropped, and good pages go into an “important” index that alone answered about 60% of searches at the time. <span class="ev d">documented</span> That account is more than ten years old and I found no equally full newer one, so this essay makes no claim about how Baidu ranks pages today.

I have given no weights for Google's signals because I have seen none published. The court record tells us which broad kinds exist, not how much each counts, and it describes the system as it was at the time. {.take}

## Which ranking factors have evidence, and which are myths? {#ch8}

::: strings
toc: Evidence and myths
:::

For any claim about ranking, ask first where it comes from and then what it actually says. Most arguments begin when “this field exists” is heard as “this matters a lot”. {.law}

There is a rumour that a neighbour is moving out. One person heard it from the neighbour, one saw it in a court filing, one found a removal company's receipt, and one just has a feeling. They may all be talking about the same thing, but their word does not weigh the same.

::: diagram dg-shelves keys=dg.shelves
cap: Figure 8. Four kinds of source, each with its own weakness. The right side says how each is most easily misread.
aria: Diagram: four shelves from top to bottom, documented, court record, leak and trade view, with the limitation of each on the right
a: Documented
b: Court record
c: Leak
d: Trade view
la: says what it chooses
lb: describes the past
lc: names, no weights
ld: mostly correlation
:::

**What the leak showed.** In May 2024 a set of internal Google interface documents was analysed in public: 2,596 modules with 14,014 attributes. <span class="ev l">leak</span> Some fields are called goodClicks and badClicks, and one is called siteAuthority. Google confirmed that the documents were real, and warned against assumptions based on out-of-context, outdated or incomplete information. Mike King, one of the first to analyse them, also wrote that nobody knows how the features are weighted and that some are no longer used. So the leak can prove that Google has had a field by that name. It cannot prove that the field affects ranking today, still less by how much. The part about clicks deserves more weight, because sworn testimony independently said something similar.

**What Google says you can stop worrying about.** Its starter guide names each of these, <span class="ev d">documented</span> and you will still meet them on lists of “ranking factors”.

- The keywords meta tag: Google Search does not use it. {#n1}
- Word count: length alone does not matter for ranking, and there is no ideal number. {#n2}
- Keywords in the domain name or address: hardly any effect beyond appearing in the path shown with the result. {#n3}
- The order and number of headings: out of order is fine for search. A sensible order still helps people who use screen readers. {#n4}
- Whether E-E-A-T (experience, expertise, authoritativeness, trust) is a ranking factor: its answer is “No, it's not.” Another page adds that although it is not a specific factor, Google's systems use a mix of signals to identify such content, and give it more weight on topics such as health, money and safety. {#n5}

**Common in the trade, on thin evidence.** <span class="ev t">trade view</span>

- Reaching a certain “domain authority” gets you ranked. Outside tools compute these scores, and each does it differently. They give a rough comparison of how well linked sites are. They are not a search engine's scores. Trial exhibits show that Google does score page quality internally, under the name Q*, <span class="ev c">court record</span> but outsiders cannot see that score, and it is not the same thing as a tool's. {#b1}
- You must publish so many pieces a week, or changing the date lifts a page. Searches that call for news do favour new content, but it does not follow that a new date does anything. The small public tests disagree. When a travel site added a “last modified” date to the foot of its pages, search traffic fell in France and showed no clear change in Italy or Spain; another test, on only 64 articles, reported a gain. <span class="ev s">study</span> {#b2}
- A certain number of seconds on the page is a pass mark. Notes of a call in a trial exhibit say that the click signal has historically included how long a user stayed before going back to the results, <span class="ev c">court record</span> but I found no published number of seconds. {#b3}

**How correlation passes for cause.** A typical “study” collects the top ten pages and counts what they share: many words, many links, fast loading. But carefully made pages often have all of these, and pages that are seen more also attract more links. Counting features of the top ten cannot tell which is the cause; see [[how-we-know-what-causes-what#ch1|how we know what causes what]].

When Google says it does not use something, that too is only Google's word, and only for the time it was written. I am inclined to believe it on small, specific points like these, because an experiment could easily expose a lie. But there has been a counterexample: press reports say Google representatives had denied that clicks affect ranking, and the court record says plainly that they do. Search ads are a separate matter, placed by auction; see [[how-online-ads-pay-a-page#ch5|How Ad Auctions Work, chapter 5]]. {.take}

## How many clicks does the first result get, and does the title matter? {#ch9}

::: strings
toc: Position and title
:::

The lower the position, the fewer the clicks, in almost every set of published figures. On the actual numbers the studies differ several times over, because they did not measure the same searches. {.law}

The first dishes on a buffet run out first, and not always because they taste best. People start at one end, and by the time their plate is full they stop walking.

Searching is much the same. In 2008 researchers at Microsoft compared several explanations, and for the top few positions the best was the **cascade model**: people read from the top, click when something looks good, and stop. <span class="ev s">study</span> Trust plays a part as well. In a Cornell experiment published in 2005, 16 students looked up answers with Google, and for five of them the first two results were secretly swapped. In the 36 cases where the more relevant result had been put second, only the first was clicked 10 times and only the second 7 times; both were clicked twice, and neither 17 times. <span class="ev s">study</span> The numbers are small and the people were all students, but the direction is clear. Some of the first result's clicks come from its place, not its content.

::: lab ch9-model
model.title: How many clicks four studies say you would get
model.how: Choose a position and a number of monthly searches, then tick the studies you want to see. Each line is one published set of figures; nothing is averaged. SE Ranking published only the first three positions, so it has three points.
ctl.pos: Position
ctl.n: Searches per month
s.sistrix: Sistrix 2020, mobile
s.backlinko: Backlinko, chart dated 2022, device not stated
s.fpsNo: First Page Sage 2026, no AI answer
s.fpsAi: First Page Sage 2026, AI answer shown
s.seMob: SE Ranking 2026, mobile, median
s.seDesk: SE Ranking 2026, desktop, median
cv.aria: Line chart: position 1 to 10 on the horizontal axis and click-through rate on the vertical axis; most lines fall with position but their heights differ greatly
cv.x: Position
cv.y: Click-through rate (%)
read.lo: Lowest estimate
read.hi: Highest estimate
read.ratio: Apart by
u.clicks: {v} clicks
u.times: {v}×
say.line: Position {p}, {n} searches a month. The lowest study implies about {lo} clicks and the highest {hi}, a difference of <em>{r} times</em>.
say.one: Position {p}, {n} searches a month. Only one of the chosen studies covers this position: <em>{hi}</em> clicks.
say.none: None of the chosen studies published a figure for position {p}.
:::

All these figures are printed on the companies' own charts or tables. I copied them to one decimal place, so the copying error is at most 0.05 points. That hardly matters near the top, but at positions 9 and 10, where some figures are down to 0.1%, rounding alone can change “several times apart” a great deal. The larger uncertainty lies in the samples, and I saw no margin of error on any of these pages.

Why so far apart? It becomes clear once you see what each one measured.

- **Sistrix, published July 2020.** More than 80 million keywords, searches of every purpose together, mobile only, from the Search Console accounts of partner sites. The first position averages 28.5% and the tenth 2.5%. That same first position gets 34.2% when the page has only plain links, and 13.7% when it carries a shopping box. {#c1}
- **Backlinko, with data supplied by Semrush.** Four million search results, including searches for brand names; the first position gets 27.6%. The article first appeared in 2019 and its chart files are dated August 2022. It does not state the device or the period of the data. {#c2}
- **First Page Sage, March to August 2026.** 1,184 domains that a marketing company manages or can see, mobile and desktop combined, weighted to United States searches and including searches for a site by name. The first position gets 22.6% without an AI answer and 3.6% with one. Its report a year earlier said 39.8%. {#c3}
- **SE Ranking, May to August 2026.** 33,553 sites in five countries, brand names excluded, reporting medians rather than averages. The first position gets 15.2% on mobile and only 2.1% on desktop, which is below the 2.4% for the second desktop position, the one exception in the chart. One of its main explanations is the way positions are counted. A link cited in an AI Overview is given the overview's position, often the first, and such links collect many impressions and few clicks, with more of them showing on desktop. So the 2.1% is not purely the click rate of the first ordinary result. An outside specialist it quotes also suspects non-human impressions from AI tools, which is unconfirmed. {#c4}

So “the first result takes about three clicks in ten” holds for some searches, on some devices, in some years. Forecast your own traffic from one average curve and you can easily be several times out. Your own Search Console data is a better guide than any of these lines, as long as you look at mobile and desktop separately and remember how AI Overviews are counted (Chapter 7).

### How much does the title matter? {#h.title .sub3}

Once your result is seen, the reader has a title, a line or two of summary and an address. A 2007 paper used the logs of a commercial search engine to find odd cases, where the lower of two neighbouring results got more clicks than the one above it, and then compared how the two were written. Where the titles differed in how many of the search words they contained, the upper title contained fewer in 58.8% of the odd cases, against 48.5% of normal ones. <span class="ev s">study</span> People want to see in the title what they just asked. The difference is real, and it is not huge.

Many title tricks have no such support. In Backlinko's data, titles phrased as questions and titles that were not differed by only 0.8 points (15.5% against 16.3%), which was not significant.

Nor is the title you write always the title shown. Google generates that line automatically from the title tag, the main heading, the text and the wording of links to the page. In 2021 it said it used the title tag around 87% of the time. <span class="ev d">documented</span> In early 2022 an SEO company compared 80,959 titles with desktop results and reported that 61.6% had been changed. <span class="ev s">study</span> The two need not conflict. The second counts even small edits such as a changed separator, and the company says many of the changes were minor; the first says only whether the title tag was used.

**How to tell a page is stuck here.** It has plenty of impressions and a high position, but clearly fewer clicks than your other pages get at similar positions. **What is known to change it.** A title that says what the page answers, contains the words that matter, is different for every page and matches the content. An exaggerated title may win a click. The reader is soon gone, and will not trust you next time.

Click rates also depend on what the search is for. In Sistrix's data, when the first result comes with a set of links into the site, which usually means people were looking for that site, it gets 46.9%. When they ask today's date, the answer is on the page and nobody needs to click. Before comparing two pages' click rates, make sure they come from the same kind of search. {.take}

## What do AI answers above the search results change? {#ch10}

::: strings
toc: AI answers and open questions
:::

AI answers have not removed the earlier gates: to be cited, a page still has to be crawled and indexed. They change the last one, because many people read the answer and do not click. {.law}

You used to ask a librarian and be pointed to three books. Now the librarian reads them for you, gives you a paragraph, and adds where it came from. If the paragraph is enough, you never open the books. They are still on the shelf, but fewer people come to them.

::: diagram dg-serp keys=dg.serp
cap: Figure 9. The results page for one search, without an AI answer on the left and with one on the right. Your page is still first among the ordinary results but sits much lower on the screen. Illustrative, not to scale.
aria: Diagram: two phone screens; on the left the first result is at the top, on the right a large AI answer is at the top and the first result is pushed to the bottom of the screen
before: No AI answer
after: AI answer shown
ai: AI answer
src: sources cited
r1: Position 1
r2: Position 2
r3: Position 3
fold: edge of screen
:::

**How it works.** Google says AI Overviews and AI Mode use its core ranking systems to fetch relevant pages from the index, then write an answer from them and attach links. This is [[what-a-frontier-model-takes#ch10|retrieval-augmented generation]]. They may also split one question into several related searches run at once. To be eligible, a page must be indexed and allowed to appear with a snippet, and the site must be included under the generative AI setting in Search Console. Google says no special file or markup is needed, and that there is no need to chop an article into tiny pieces. <span class="ev d">documented</span>

**How many clicks are lost?** Some of the evidence is stronger than the rest, so take it one piece at a time.

- **Observation.** The Pew Research Center examined 68,879 searches made by 900 American adults in March 2025. An ordinary result was clicked on 8% of visits with an AI summary and 15% of visits without one; links inside the summary were clicked on 1%. But long questions trigger summaries more often, so the two sets of searches were not alike. {#a1}
- **Experiment.** In January and February 2026 two researchers paid 1,065 Americans to install a browser extension and divided them at random into three groups. The main comparison is between two of them: 396 people who saw AI Overviews as usual and 374 for whom they were hidden. On searches where an overview would appear, people clicked through to outside sites 0.62 times per search when it was hidden and 0.37 times when it was shown, a cut of 39.8% (the paper works from unrounded figures). In a survey, the two groups showed no measurable difference in how they rated the search. This is the closest thing to causal evidence, but it covers only desktop Chrome and two weeks per person, and it is still a working paper; an earlier draft said 38%. {#a2}
- **Effect on a whole site.** Another working paper compared the English versions of Wikipedia articles with the German and French versions of the same articles, and estimated that AI Overviews cut search traffic to the English ones by 5.45% and 4.82% respectively. It counts all searches, not only those with an overview, and its data stop in December 2024, little more than half a year after the launch, so a much smaller figure is no surprise. {#a3}
- **Google's account.** In August 2025 it said that total organic clicks to websites were relatively stable year on year, with slightly more “quality clicks”, and criticised the methods of outside reports. It published no data. {#a4}

Can all of these be true at once? The key is the share of searches that carry an AI answer.

::: lab ch10-model
model.title: How much of the drop is just more AI answers?
model.how: Choose a loss, either the 39.8% measured in the experiment or the 84% you get by dividing First Page Sage's two columns. Then drag the share of searches with an AI answer. The starting rates are First Page Sage's figures without an AI answer. Applying the experiment's loss at every position is my simplification.
ctl.share: Searches with an AI answer
ctl.pos: Position
ctl.loss: Clicks lost when one appears
opt.exp: 39.8% (randomised)
opt.fps: 84% (unlike searches)
btn.pew: Pew, March 2025: 18%
btn.exp: Experiment, early 2026: 41%
btn.fps: First Page Sage, 2026: 82%
cv.aria: Two falling straight lines: share of searches with an AI answer on the horizontal axis, average click rate on the vertical axis, one for a loss of 39.8 per cent and one for 84 per cent, with a dot at the current setting
cv.x: Searches with an AI answer (%)
cv.y: Average click rate (%)
cv.exp: 39.8% loss
cv.fps: 84% loss
read.base: With no AI answers
read.now: Blended click rate
read.drop: Overall loss
say.line: When {a}% of searches carry an AI answer, the average click rate at position {p} goes from {b}% to <em>{c}%</em>, an overall loss of {d}%.
:::

Choose 84%, drag the share to 82%, and position 1 comes out at {=ch10.blend}%, which differs only by rounding from the blended 7.1% that First Page Sage published. The 82% is its own figure: it says that 81.6% of searches in the United States in 2026 carry an AI answer, counting AI Mode as well. Solving its three columns of click rates for the share also gives {=ch10.implied}%, so the report is consistent with itself.

Other counts are far apart. Among those that watch real people search, Pew saw 18% in March 2025 and the experiment 41% in early 2026. A Similarweb report in July 2026 put it at about 43%. Companies that track fixed lists of searches reported 62% to 84% in autumn 2026. <span class="ev s">study</span> The share is rising, and they are not counting the same searches. For 2026 the most one can say is somewhere between four in ten and more than eight in ten, depending on whom you ask and which searches they count.

Set the slider to the experiment's own 41% and 39.8% and the overall loss is {=ch10.expAll}%. A footnote in the paper also starts from 41% and puts the average loss over all searches at roughly 18.5%. That is of similar size, though the steps are not shown.

First Page Sage's 84% has another weakness: its two columns compare different searches. By the company's own account, the column without AI answers is mostly people returning to sites they already know, who were always likely to click. The randomised experiment avoids that problem, and finds a loss less than half as large.

In the background, many searches never led to a click anyway. SparkToro's figures for “zero-click” searches in the United States are 60.45% in 2024 and 68.01% in the first four months of 2026. <span class="ev s">study</span> They come from two different data companies, Datos and Similarweb, and the author says himself that they are not strictly comparable. Nor do they separate out how much of that is due to AI.

### Still open in December 2026 {#h.open .sub3}

- How many visits a citation in an AI answer brings. The authors of the experiment above say cited links made up about 8% of all clicks. First Page Sage says that on pages with an AI answer, citations take 51% of the clicks. Figures so far apart mean there is no reliable one yet. {#o1}
- If readers benefit from the answer while the people who wrote the pages get no visits, will anyone keep writing? This is the old problem of [[why-a-few-firms-win#ch7|two-sided platforms]], and it is being argued before courts and regulators too. {#o2}
- Whether “optimising” specifically for AI answers brings visits. Laboratory-style tests find that rewriting a page that has already been fetched can change its chance of being cited. But a review from July 2026 says that none of the techniques it examined shows a lasting effect across platforms on being found or on visits. <span class="ev s">study</span> {#o3}

For people who write pages I draw one cautious conclusion. Questions that can be answered in a sentence will bring fewer and fewer clicks, while content that has to be tried, compared, looked at or checked against its sources gives people more reason to come. The second half of that is my judgement. Google said much the same in 2025, but gave no data.

The straight-line model assumes AI answers affect every search equally. In the experiment nearly all of the effect came from searches where the overview sat at the top. Split by purpose, only searches for information showed a clear loss; the other two groups were smaller. The numbers in this chapter will date fastest. For how visits turn into ad income, see [[how-online-ads-pay-a-page#ch7|How Ad Auctions Work, chapter 7]]. Readers who come through recommendations and shares take a different route; see [[why-some-things-go-viral#ch10|Why Do Some Things Go Viral?, chapter 10]]. {.take}

## Where is my page stuck? A checklist {#ch11}

::: strings
toc: A checklist
:::

Check from the beginning and stop at the first “no”. Until that gate is passed, there is no point in changing anything after it. {.law}

::: diagram dg-check keys=dg.check
cap: Figure 10. The order in which to check. Questions on the left; on the right, the chapter to read when the answer is no.
aria: Flowchart: five questions from top to bottom, whether the page can be reached from the home page, has been crawled, is indexed, gets impressions and gets clicks, with the matching chapters on the right
q1: Reachable by clicks?
q2: Crawled?
q3: Indexed?
q4: Any impressions?
q5: Any clicks?
a1: No: Chapter 2
a2: No: Chapter 2
a3: No: Chapter 3
a4: No: Chapters 4, 7
a5: No: Chapters 9, 10
yes: yes
:::

The tools named below are Google's. Bing has its own Webmaster Tools and Baidu a site for webmasters, both of which report on crawling and indexing, but under other names and definitions, so check their own help pages.

Here is an invented case. Robin wrote “Adjusting your own bike brakes” and had no visits for three weeks. URL Inspection says it is indexed. The performance report shows 400 impressions, an average position of 38 and no clicks. So finding, crawling and indexing are done, and the title is not the problem at the moment, because few people read as far as position 38. An “impression” means only that the link was in the part of the results someone had loaded, not that anyone saw it. The thing to do is look at what the top results for “squeaky brakes” answer, ask whether there is something better to offer, and invite a few people who truly find it useful to link to it.

{.qs}
- **First make sure the page can be reached.** Start at the home page and use only clicks. If you cannot get there, add a plain link from a page that is updated often, and put it in the sitemap. {#q1}
- **Use URL Inspection to check indexing.** Look for a stray noindex, and see whether another address was chosen to represent the page. A few days without being indexed is normal; there is no need to resubmit daily. {#q2}
- **Look at the searches it has appeared for.** If there are none, ask whether anyone really searches for this, and in what words. Some good essays answer questions nobody types. They travel by being passed on, not by search. {#q3}
- **Look at position before clicks.** At position 30 or 40, changing the title achieves nothing. If the page is near the top and still not clicked, see whether the title is clear, and whether the results page already gives the answer. {#q4}
- **Change one thing and wait a few weeks.** Change five at once and you will never know which one worked. Visits also rise and fall with the season and with luck. {#q5}
- **When you hear a ranking secret, ask three things.** Who says so? Do they mean that a field exists, or how much it does? Was there a randomised comparison, or did someone count the top ten? {#q6}

There is one thing a checklist cannot help with. Ranking is relative, and there are only ten places in the top ten. Getting every step right means the page gets to compete, not that it wins. Anyone who guarantees you first place is promising something they cannot deliver. {#p.end}

In a sentence: when nobody comes, the page has usually not been judged bad. It has stopped at one of the gates and nobody told you. Find out which one first. {#sum .sum}

::: footer
**Official documents.** Google Search Central: how Search works, starter guide, ranking systems guide, helpful content guide, title links, sitemaps, robots.txt and noindex, crawl budget, JavaScript basics, guide to generative AI features, spam policies. Search Console help: page indexing report, URL Inspection, definitions of impressions and position. Google's “Ranking results” page; Google blog posts on BERT (2019), titles (2021) and AI in Search (August 2025); IndexNow FAQ. Microsoft, “How Bing delivers search results”. Baidu's guide for webmasters to how its search engine works (in Chinese, marked December 2014). All opened in December 2026. {#docs}

**Court and leak.** United States v. Google (D.D.C., 20-cv-3010): the opinion of 5 August 2024, paragraphs 90 to 103, and the remedies opinion of 2 September 2025, on the index, ranking signals and RankEmbed; exhibits PXR0356 and PXR0357, notes of calls with two Google engineers on 18 February and 31 January 2025, partly redacted. Mike King (iPullRank), analysis of the leaked documents, 27 May 2024; Google's reply in The Verge, 29 May 2024. {#court}

**Studies.** Joachims et al. 2005 (SIGIR); Clarke et al. 2007 (SIGIR); Craswell et al. 2008 (WSDM, abstract only); Thakur et al. 2021 (BEIR, abstract); Robertson and Zaragoza 2009, a review of BM25, with the documentation of Lucene's BM25Similarity; Pew Research Center 2025; Agarwal and Sen, working paper of 17 June 2026, with the 8% figure from the authors' article in ProMarket; Khosravi and Yoganarasimhan, version of October 2026 (abstract and introduction); Martinez 2026, a review of generative engine optimisation (abstract); date tests by SearchPilot 2024 and WhitePress 2022; Similarweb's July 2026 figure from TechCrunch and seoClarity's from Search Engine Roundtable; Ahrefs 2023; Sistrix 2020; Backlinko; First Page Sage 2026; SE Ranking 2026; Zyppy 2022; SparkToro 2026. Several of these companies sell SEO tools or services: their figures are useful, and they have an interest. {#studies}

**Models.** The values in Chapters 1 and 2 are mine. The twelve pages in Chapters 4 to 6 are invented; BM25 uses k = 1.2 and b = 0.75, and Chapter 6 uses an exact singular value decomposition. The click rates in Chapters 9 and 10 are copied from the published figures. Addresses and what was checked are in BRIEF.md. This essay was written by Claude Code (claude-opus-5-6). {#models}
:::
