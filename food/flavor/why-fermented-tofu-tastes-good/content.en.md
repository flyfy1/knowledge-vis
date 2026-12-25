---
lang: en
---

::: strings
doc.title: Why Fermented Tofu Tastes Good · a long essay you can play with
doc.desc: Tofu has almost no taste, yet mould, salt and a few months make it rich and savoury. A century egg gets somewhere similar with no microbes at all. Seven models you can push: cutting protein chains, two kinds of enzyme, umami synergy, salt and water activity, odour activity values, alkali soaking into an egg, and what you still smell after dilution.
nav.back: ← Knowledge index
nav.lang: Language
:::

::: prose hero
Food and flavour · where taste comes from · a long essay you can play with {#hero.kicker .kicker tag=div i18n=text}
:::

# Why fermented tofu tastes good {#hero.title}

::: prose hero-2
Tofu by itself has almost no taste.<br>Why does it taste better after it has grown mould, been salted and left for months? {#hero.sub .sub}

There is a similar example: century egg (pidan). No microbes work inside it, yet after a few weeks an egg left in its mixture has turned into something else. This essay asks: **is it the same principle at work in both? If only half of it is the same, which half?** Below are seven models you can drag. Each one matches a published result, and the numbers come from the studies listed at the foot of the page. {#hero.lead .lead}

An AI wrote this page. The models are small-scale simplifications made to see the mechanisms clearly. **Wherever a value is marked as a “tuned parameter”, it was chosen to fit the measured results, not measured directly**; the text repeats this where the values are used. Where the page discusses sodium, biogenic amines and lead, it covers only the mechanisms and current standards, and **is not dietary advice**. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: Big molecules have no taste
ch2.title: The mould is there to do a job
ch3.title: Umami
ch4.title: Salt decides who can live
ch5.title: Aroma
ch6.title: Century egg: alkali, not mould
ch7.title: The same principle?
ch8.title: Why some people find it smelly
ch9.title: What to watch, and what is still unclear
:::

::: prose ch1
The tongue can taste single amino acids. Once amino acids link into long chains to form proteins, the tongue can no longer taste them. {#ch1.law .law}

Most of the dry matter in a block of tofu is protein. Han et al. measured it: each gram of dry tofu contains about 547 mg of amino acids, but only 1.3 mg of them are **free**, not attached to a chain, about 0.24%. The rest is locked inside long protein chains. The binding pocket of the umami receptor T1R1/T1R3 is built for small molecules such as a single glutamate, and a chain several hundred amino acids long cannot fit into it. The Umami Information Center in Japan puts it bluntly: proteins are too big to taste. {#ch1.p1}

First, the names. **Sufu** (<span lang="zh-Hans">腐乳</span>, furu or doufuru in Mandarin, and in northern China often **jiang doufu**, “sauce tofu”) is one food under several names: blocks of tofu grown with mould, salted, and kept for months in a seasoned brine. The brine gives three kinds. Sufu coloured with **red yeast rice** (rice fermented by the mould <i>Monascus</i>, whose pigment gives the red) is **red sufu** (hongfang). Sufu left uncoloured, in the tofu's own colour, is **white sufu** (baifang). Sufu steeped in a special brine, grey-green and very pungent, is **grey sufu** (qingfang), also called stinky sufu. In this essay “sufu” means all three; where specific data are used, the text says which kind. {#ch1.p2}
:::

::: prose ch1-2
### Cutting a protein chain at random {#ch1.model.title}

Each box is an amino acid, and the gaps between boxes are peptide bonds. Drag “cut fraction”: each peptide bond is cut with this probability. <span class="gold">Gold</span> boxes have both of their bonds cut: they are free amino acids, the kind you can taste. The rest are still attached to fragments. “New batch” draws a new set of cuts. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Eight protein chains (40 amino acids each on wide screens, 20 on narrow ones), cut at random at the chosen fraction; free amino acids are shown in gold
ch1.ctl.p: Cut fraction
ch1.btn.reseed: New batch
ch1.read.free: Free in these chains
ch1.read.theory: From the formula (long chains)
ch1.read.len: Average fragment length
ch1.read.need: Cuts needed for a quarter to be free
:::

::: prose ch1-3
This is the random-chain-breaking result that Montroll and Simha gave in 1940: each bond breaks independently with probability p, and in a long chain the fraction of free monomers approaches **p²**. The exact expression is (2p + (N−2)p²)/N; the two end amino acids need only one side broken. Because the relation is quadratic, cutting half the bonds frees only about a quarter of the amino acids. {#ch1.p3}

Measured sufu falls in this range. The red sufu that Han et al. made, aged 80 days in 8% salt, rose from 28 mg to 88 mg of free amino acids per gram of dry matter. The salted blocks held about 351 mg of amino acids in total, so about 25% were free. If every cut were random (endopeptidase only), the relation above would put that at about 50% of the peptide bonds cut; the next chapter shows that when exopeptidases trim from the chain ends, far fewer cuts are needed. Commercial sufu in another study had about 18–24 g/kg of free amino acids out of about 281–294 g/kg in total, only about 6%–8.5% free, which on the same random-cut reckoning means about 25%–29% of the bonds cut. The processes differ a lot, but every one is tens to a hundred times above tofu's 0.24%. {#ch1.p4}

Limits of this model: real enzymes do not cut at random; each has preferred cut sites. Here the free share is counted by number of molecules, whereas the measurements are by mass; the two differ only because amino acids have different molecular weights. Not everything that gets freed is tasty: as Chapter 3 explains, only a few amino acids taste of umami. The tongue picks up only five basic tastes, and spicy is not one of them; see <a href="../why-spicy-is-not-a-taste/#ch1">Why Spicy Is Not a Taste, chapter 1</a>. {#ch1.limit .take}
:::

::: strings
ch1.say: With <em>{p}</em> of the peptide bonds cut, on average only <em>{f}</em> of the amino acids in long chains are free. An amino acid counts as free only when <strong>both</strong> of its bonds are broken, so the free share is roughly the square of the cut fraction.
:::

::: prose ch2
The mould grows for only two days and produces the enzymes that cut proteins; over the following months, these enzymes do the slow cutting in the brine. {#ch2.law .law}

The first step in making sufu is to grow mould on the tofu blocks. The moulds commonly used are <i>Actinomucor elegans</i> and several <i>Mucor</i> species; some processes use <i>Rhizopus</i>. Han et al. found the best conditions to be 25 °C and 95–97% relative humidity for 48 hours. The mould-covered blocks (pehtze) contain, per gram, about 108 units of protease activity, about 172 of lipase and about 176 of glutaminase. In these two days alone, free amino acids per gram of dry matter rose from 1.3 mg to 15.6 mg. The blocks are then salted for about two days and put into the seasoned brine for 3–6 months. During those months, **mainly the enzymes left by the mould** do the work. {#ch2.p1}

Enzymes cut in two ways. **Endopeptidases** cut at any point along the middle of a chain, breaking a long chain into shorter ones. **Exopeptidases** can only snip off amino acids one at a time from the two ends of a chain. Exopeptidases release free amino acids directly, but they can only work at the ends, and an intact protein has only two ends. For how enzymes speed up reactions, see the page <a href="../../../biology/cells/enzymes/">Enzymes · Catalysts of the Living World</a>; here we only look at what happens when the two kinds work together. {#ch2.p2}
:::

::: prose ch2-2
### Two enzymes: cutting separately and together {#ch2.model.title}

A chain of 200 amino acids is left in the seasoned brine for 90 days. Choose endopeptidase only, exopeptidase only, or both together, and watch how the share of free amino acids grows. The grey lines show the results of the other two choices, for comparison. The rate constants are **tuned parameters**: they were chosen so that, with both together, about a quarter is free by day 80, the same order of magnitude as the measured red sufu. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Share of free amino acids over days, one line for each way of cutting; below, the distribution of fragment lengths at the current time
ch2.model.aria2: Number of fragments of each length at the current time
ch2.ctl.mode: Which enzymes
ch2.mode.endo: Endo only
ch2.mode.exo: Exo only
ch2.mode.both: Both together
ch2.btn.replay: Replay from the start
ch2.read.day: Day
ch2.read.free: Free amino acids
ch2.read.mean: Average length of the remaining peptides
ch2.read.frags: Number of pieces per chain
:::

::: prose ch2-3
On day 80, endopeptidase alone has freed about 2.3% and exopeptidase alone about 1.8%, less than 5% between them; both together free 25%, about 6 times the sum. That multiple depends on the two tuned rate constants: halving or doubling either one moves it to between about 4 and 7 times. What does not depend on the tuning is that, in the model, the two together always free more than the two separately, and the gap grows the longer they work. The endopeptidase-only line is exactly Chapter 1's Montroll–Simha p² relation: with endopeptidase alone the model can be solved exactly, and the tests check that the two agree. The same “cut inside first, then trim the ends” teamwork appears in other foods. In dry-cured ham, the muscle's own cathepsins first cut muscle protein into peptides, and then aminopeptidases snip off the amino acids one by one. {#ch2.p3}

**Texture comes from the same process.** Tofu is a springy block because the soy proteins form a network. Endopeptidase cuts the long chains that make up that network. In the model, by day 10 the average length of the remaining peptides has already dropped from 200 to about 41 amino acids. Once the network is cut up, sufu becomes as smooth as cream and can be spread. Salt slows this down. Han et al. found that red sufu at 14% salt was twice as firm as low-salt sufu and 18% more elastic. In electrophoresis, protein subunits that were no longer visible after 60 days at 8% and 11% salt were still present at 14%. Glutaminase is also worth mentioning: it converts glutamine into glutamate, and this step matters directly for the umami in the next chapter. {#ch2.p4}

Limits of this model: the two rate constants are tuned, not measured. Real enzymes lose activity and are inhibited by salt (Chapter 4), whereas here they are assumed to keep working at the same speed. Soy protein comes in more than one chain length, but here a single 200-amino-acid chain stands in for all of it. {#ch2.limit .take}
:::

::: strings
ch2.cv.x: Day
ch2.cv.y: Free amino acids
ch2.cv.len: Fragment length (number of amino acids)
ch2.cv.share: Share of all amino acids
ch2.say.run: Day {day} ({mode}): <em>{free}</em> of the amino acids are already free, and the remaining peptides average {mean} amino acids long.
ch2.say.endo: After 90 days, only <em>{free}</em> is free. Endopeptidase cuts the chains into many short pieces, but as Chapter 1 showed, an amino acid counts as free only when both of its bonds are broken. With random cutting alone, the free share creeps up in line with the square of the cut fraction.
ch2.say.exo: After 90 days, only <em>{free}</em> is free. Exopeptidase is not slow at snipping, but each chain has only two ends to snip from, so the chains stay nearly intact, with an average length of still {mean} amino acids.
ch2.say.both: After 90 days, <em>{free}</em> is free. Each cut by endopeptidase creates two new ends, giving exopeptidase many more places to work. The result with both together far exceeds the sum of the two alone.
:::

::: prose ch3
Umami comes mainly from glutamate. When it meets inosinate from meat, the umami is not added together but multiplied. {#ch3.law .law}

**MSG** is sodium glutamate. The umami receptor T1R1/T1R3 on the tongue has a structure like a Venus flytrap: when glutamate lands in it, the two “leaves” close and the signal is sent. Nucleotides such as inosinate (IMP) and guanylate (GMP) bind at a separate site beside it, where they make the closed state more stable. So nucleotides on their own taste only weakly, yet they can amplify glutamate's umami many times over. {#ch3.p1}

The taste threshold of glutamate is about 30 mg per 100 g. One study measured free glutamate in three kinds of sufu at 1.29–1.76 g per kg, that is 129–176 mg per 100 g, about 4.3–5.9 times the threshold. The authors concluded that glutamate is the source of sufu's umami. Incidentally, glutamate makes up 14–22% of all the amino acids in sufu, but only a small part of it is free; most remains in peptides. {#ch3.p2}
:::

::: prose ch3-2
### The umami of sufu in pork {#ch3.model.title}

Red sufu is often used to braise meat. Drag “share of sufu” to mix sufu (rich in free glutamate; no nucleotides were measured) with pork (little glutamate, lots of inosinate) by weight. Yamaguchi's equivalent umami concentration formula then gives how savoury the mix is, in units of “grams of MSG equivalent per 100 g”. The <span class="cyan">blue line</span> is the result from the formula; the grey dashed line is what you would get if the umami only added up. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Equivalent umami concentration against the share of sufu: a multiplicative curve, and a straight line for simple addition
ch3.ctl.w: Share of sufu
ch3.read.glu: Umami amino acids (per 100 g)
ch3.read.nuc: Nucleotides (per 100 g)
ch3.read.euc: Equivalent umami concentration
ch3.read.add: If simply added
:::

::: prose ch3-3
The formula was fitted by Yamaguchi et al. in 1971 from taste-panel experiments: EUC = Σaᵢbᵢ + 1218·(Σaᵢbᵢ)(Σaⱼbⱼ), with concentrations in grams per 100 g. The first term is the concentration of each umami amino acid multiplied by its relative umami strength (glutamate counts as 1, aspartate 0.077). The second term is the product of the amino-acid sum and the nucleotide sum, multiplied by 1218. On this basis sufu works out to about 0.16 g and pork to about 2.81 g. Mixed 1:4 (20% sufu), the result is 8.92 g, whereas simple addition would give only 2.28 g. In the model, the most savoury ratio is at about 47% sufu. This is probably one reason red sufu braised with pork tastes so good: the sufu brings glutamate and the meat brings nucleotides. The 47% itself is only the shape of the formula (a parabola in the mixing share), not a recipe. {#ch3.p3}

Limits of this model: the formula was fitted in dilute solutions, so applied to a whole food the absolute numbers are only good to the right order of magnitude; the direction and the multiples are what can be trusted. Glutamate and nucleotides are also lost during cooking. The sufu data used include no nucleotide measurement, so zero is assumed here, which makes the sufu-alone figure a lower bound. MSG on its own is not especially pleasant; Beauchamp's review points out that it is liked only when it is in food. {#ch3.limit .take}
:::

::: strings
ch3.cv.x: Share of sufu in the mix
ch3.cv.y: Equivalent umami g/100 g
ch3.unit.mg: {v} mg
ch3.unit.g: {v} g
ch3.say.zero: Pork alone: lots of inosinate, but only 10 mg of glutamate per 100 g. The formula multiplies the two, so the umami is held back by the glutamate.
ch3.say.one: Sufu alone: lots of glutamate, but no nucleotides to pair it with. The formula keeps only its first term, and the equivalent umami is just <em>{euc}</em> g of MSG.
ch3.say.mix: With sufu at {w}: the formula gives the equivalent of <em>{euc}</em> g of MSG per 100 g, which is <em>{x}</em> times the simple-addition result ({add} g).
:::

::: prose ch4
Salt does not kill microbes directly. It ties up the water, so most harmful bacteria cannot get at it. But the same salt also slows the enzymes that do the work. {#ch4.law .law}

The mould-covered block is wet and rich in protein, and left at room temperature for months it would give spoilage bacteria plenty of chances to grow. What holds them back is mainly salt. Microbes need water they can “use”, and the measure of this is **water activity** a<sub>w</sub>: pure water is 1, and the more salt is dissolved, the more the ions hold on to water molecules and the lower a<sub>w</sub> becomes. For the physics of dissolving, see <a href="../../../chemistry/solutions/dissolution-saturation/">Dissolution &amp; Saturation</a>; for why water moves toward the more concentrated side, see <a href="../../../biology/cells/membrane-transport/">Membrane Transport · From Gradient to Flux</a>. {#ch4.p1}
:::

::: prose ch4-2
### More salt, who can still grow; and how much slower the enzymes get {#ch4.model.title}

Drag the mass fraction of sodium chloride in the brine. Top chart: a<sub>w</sub> calculated with the Pitzer model (<span class="cyan">blue line</span>). The dashed horizontal lines are the lowest a<sub>w</sub> at which each pathogen can grow; lines below the current brine (gold dot) turn red, meaning that organism can still grow there. Bottom chart: how much free amino acid Han et al. measured in red sufu each day over 80 days (three points). The straight line is our fit to those three points, and the dashed part is extrapolation. The horizontal axis of the bottom chart is the salt content of the finished product, so the same number on the slider is read here as finished-product salt. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Water activity of sodium chloride brine against concentration, and the lowest water activity for growth of each pathogen
ch4.leg.aw: a<sub>w</sub> of the brine
ch4.leg.grow: Can still grow
ch4.leg.stop: Cannot grow
:::

::: prose ch4-3
Pathogens in the table and the lowest a<sub>w</sub> each can grow at (bright ones can still grow in the current brine) {#ch4.orgs .how style="margin:12px 0 6px"}
:::

::: strings
ch4.model.aria2: Ripening speed of red sufu against salt content: three measured points and a fitted straight line
ch4.ctl.w: Salt in the brine
ch4.read.m: Molality
ch4.read.aw: Water activity a<sub>w</sub>
ch4.read.grow: Pathogens in the table that can still grow
ch4.read.rate: Daily rise in free amino acids (from the fit)
ch4.read.days: Days needed to gain a further 32 mg/g
:::

::: prose ch4-4
The Pitzer and Mayorga (1973) ion-interaction model gives the osmotic coefficient of sodium chloride solutions up to about 6 mol/kg. The page's test compares it point by point with the measured values compiled by Hamer and Wu, and the error is below 0.005. On this model, the a<sub>w</sub> of 8% brine is 0.950, and at 14% it is 0.902. Compare the Institute of Food Technologists' report for the US Food and Drug Administration (its table comes from the International Commission on Microbiological Specifications for Foods): Salmonella needs at least 0.94; Clostridium botulinum types A/B, with sodium chloride as the solute, need 0.94; Listeria needs 0.92. At 0.902, the only organism in the table that can still grow is Staphylococcus aureus; to produce toxin it needs 0.88, which corresponds to about 16.3% brine. {#ch4.p2}

But salt also slows the enzymes. Han et al.'s three batches of red sufu rose in free amino acids per day over 80 days by 0.75 mg/g (8% salt), 0.44 mg/g (11%) and 0.20 mg/g (14%). A straight-line fit to these three points has the rate fall to zero at about 16% salt. By the fit, gaining a further 32 mg/g would take about 43 days at 8% salt, about 69 days at 11%, and about 171 days at 14%. Han et al. also concluded that 8% salt shortens ripening to about 40 days, while if the salt falls to 5% or below, sufu turns sour. So the amount of salt is a compromise between two problems: too little and it cannot hold back the spoilage bacteria; too much and the enzymes cannot do their work. {#ch4.p3}

Limits of this model: Han et al. report the salt content of the finished product, whereas a<sub>w</sub> is set by the salt dissolved in the water. The finished product also contains protein and fat, so the salt concentration in the water phase is higher than the finished-product salt content, and the real a<sub>w</sub> is lower than the same percentage would suggest. The alcohol in the seasoned brine (commonly about 12%) lowers microbial activity further; that is not calculated here. The lowest a<sub>w</sub> values in the table apply when all other conditions are most favourable. The straight-line fit to three points is credible only between 8% and 14%; anything beyond is extrapolation. {#ch4.limit .take}
:::

::: strings
ch4.unit.m: {v} mol/kg
ch4.unit.rate: {v} mg/g
ch4.unit.days: {v} days
ch4.unit.none: none grow
ch4.unit.out: outside the measured range
ch4.unit.grow: {n}
ch4.say: Brine with {w} salt: a<sub>w</sub> = <em>{aw}</em>. Pathogens in the table that can still grow: {list}.
ch4.say.sat: At 26.4% brine it is saturated, and no more salt will dissolve; a<sub>w</sub> stops at about {aw}.
ch4.say.none: None of them
ch4.cv.aw: Water activity
ch4.cv.salt: Salt in brine %
ch4.cv.rate: mg/g/day
ch4.cv.psalt: Salt in finished product %
ch4.org.campy: Campylobacter
ch4.org.botE: Clostridium botulinum type E
ch4.org.ecoli: Enterohaemorrhagic E. coli
ch4.org.salm: Salmonella
ch4.org.botAB: Clostridium botulinum types A/B
ch4.org.bcer: Bacillus cereus
ch4.org.list: Listeria
ch4.org.saurT: Staphylococcus aureus (toxin production)
ch4.org.saur: Staphylococcus aureus (growth)
:::

::: prose ch5
What you smell depends not on which molecule is most abundant, but on how many times its concentration exceeds its own threshold. {#ch5.law .law}

Part of sufu's aroma develops only with ageing. The mould's lipase splits the fats in the beans into fatty acids. Han et al. measured free fatty acids rising quickly over the first 30–40 days and then more slowly, because they start to combine with the alcohol in the brine to form esters, most of which smell fruity. Xiao et al. identified the key molecules in sufu's smell with an omission method, removing one component at a time to see whether the smell is still recognisable: ethyl butyrate, ethyl 2-methylbutanoate, ethyl hexanoate, (E,E)-2,4-decadienal and 2,6-dimethylpyrazine. {#ch5.p1}

I have not found published data that give both concentrations and thresholds for these sufu molecules, so the model below uses a relative, **stinky tofu**. One study kept stinky tofu for 13 days and measured, day by day, the concentrations of sixty volatile compounds, and gave odour thresholds for some of them; all 28 compounds that have both are plotted below. So the numbers in this chapter are about stinky tofu, not sufu. It also serves for the chapter on bad smells (Chapter 8). {#ch5.p2}
:::

::: prose ch5-2
### The most abundant molecule is not necessarily the one you smell first {#ch5.model.title}

Choose the number of days in storage, then choose the sort order. “By concentration” shows how much the instrument measured. “By odour activity value” is the concentration divided by the molecule's odour threshold in water (OAV); it is noticeable only when greater than 1. The horizontal axis is logarithmic, with each step a tenfold difference. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Horizontal bar chart of stinky tofu volatile compounds, sorted by concentration or by odour activity value as chosen
ch5.leg.fat: Fatty aldehydes
ch5.leg.green: Grassy, mushroomy
ch5.leg.stink: Sour, stinky, phenolic
ch5.leg.fruit: Fruity, sweet
ch5.ctl.day: Day of storage
ch5.d1: 1
ch5.d3: 3
ch5.d5: 5
ch5.d7: 7
ch5.d10: 10
ch5.d13: 13
ch5.ctl.sort: Sort by
ch5.sort.conc: Concentration
ch5.sort.oav: Odour activity value
ch5.read.topc: Highest concentration
ch5.read.topo: Highest odour activity value
ch5.read.ratio: Its odour activity value
ch5.read.n: Noticeable (of 28)
:::

::: prose ch5-3
The odour activity value was proposed by Rothe and Thomas in 1963: a molecule's contribution to smell is judged by how many times it exceeds its threshold. On day 7, the compound present at the highest concentration in the table was butanoic acid, at 4.17 mg/kg, with a threshold of 0.204, giving an odour activity value of about 20. (E,E)-2,4-decadienal was only 0.298 mg/kg, but its threshold is only 0.000027, giving an odour activity value of about 11,037. It is a product of fat oxidation, and the paper describes its smell as “spicy, geranium-like”. By day 13 esters begin to appear: hexyl acetate at 1.862 mg/kg, with an odour activity value of about 931, smelling fruity. As with sufu, the esters appear only after some time in storage. {#ch5.p3}

Limits of this model: thresholds were measured in water, whereas the fat and protein in tofu capture some molecules, so real thresholds shift. When several molecules are present together they can reinforce or mask one another, which the odour activity value cannot capture. In addition, many entries in this paper's own OAV table do not match its concentration table (for example 1-octen-3-ol, p-cresol on the later days, and 2-nonenal, which the concentration table reports only on day 5 but the OAV table lists on almost every day). Here all values are recalculated from the definition, concentration divided by threshold. Acetic acid is at very high concentration, but the paper gives no threshold for it, so it is not included; hexanal has a threshold but no concentration, so it is not included either. {#ch5.limit .take}
:::

::: strings
ch5.cv.nd: Not detected
ch5.say: Day {day}: the highest concentration is {topc} ({cc} mg/kg), but its odour activity value is only {oc}. The highest odour activity value is {topo}, whose concentration is about {frac} of the former's, with an odour activity value of <em>{oo}</em>.
ch5.unit.d: Day {v}
ch5.cv.conc: Concentration mg/kg (log)
ch5.cv.oav: Odour activity value (log)
ch5.cv.one: Threshold
ch5.cmp.decadienal: 2,4-decadienal
ch5.cmp.nonenal: 2-nonenal
ch5.cmp.decenal: 2-decenal
ch5.cmp.nonadienal: 2,4-nonadienal
ch5.cmp.nonanal: nonanal
ch5.cmp.octenol: 1-octen-3-ol
ch5.cmp.cresol: p-cresol
ch5.cmp.butanoic: butanoic acid
ch5.cmp.mebutanoic: isovaleric acid
ch5.cmp.hexylacetate: hexyl acetate
ch5.cmp.ethylacetate: ethyl acetate
ch5.cmp.phenethylacetate: phenethyl acetate
ch5.cmp.hexanol: 1-hexanol
ch5.cmp.pentylfuran: 2-pentylfuran
ch5.cmp.methylbutanol: isoamyl alcohol
ch5.cmp.heptanol: 1-heptanol
ch5.cmp.octenol2: 2-octen-1-ol
ch5.cmp.dodecanol: 1-dodecanol
ch5.cmp.ethylpropanoate: ethyl propanoate
ch5.cmp.pentylacetate: pentyl acetate
ch5.cmp.hexylpropanoate: hexyl propanoate
ch5.cmp.ethylbenzaldehyde: 4-ethylbenzaldehyde
ch5.cmp.octenal: 2-octenal
ch5.cmp.heptenal: 2-heptenal
ch5.cmp.decanal: decanal
ch5.cmp.mebutanoic2: 2-methylbutyric acid
ch5.cmp.acetophenone: acetophenone
ch5.cmp.guaiacol: guaiacol
:::

::: prose ch6
No microbes work inside century egg. Alkali seeps in from the shell, unpicks the structure of the protein, and then lets it knit back together into a gel. {#ch6.law .law}

To begin with: century egg is **not a fermented food**. Duck eggs are coated in or soaked in a mixture of alkali, salt, tea leaves and a small amount of metal salt, and left at room temperature for 4–6 weeks. The traditional mixture uses quicklime and soda ash, which react in water to produce sodium hydroxide: Ca(OH)₂ + Na₂CO₃ → CaCO₃ + 2NaOH. It is this strong alkali that does the work. The metal salt (formerly lead, now copper or zinc) forms insoluble sulphides in the pores of the shell, which block the pores and control how fast the alkali gets in. The claim that the eggs are steeped in horse urine is false; the recipe contains no such ingredient. {#ch6.p1}

Once the alkali gets in, the protein structure in the egg white is unfolded (denatured), and the molecules then link together into a network, so the white turns from a liquid into a transparent gel. The pH of the white rose from 9.78 to about 11.43 in the first 6 days; the pH of the yolk rose from 6.40 to about 10.28 over 18 days, after which both stayed largely unchanged. For what pH is and why one unit means a tenfold difference, see <a href="../../../chemistry/solutions/ph-scale/">The pH Scale</a>. {#ch6.p2}
:::

::: prose ch6-2
### Alkali seeping in from the shell {#ch6.model.title}

The egg is treated as a sphere, with the alkali concentration outside the shell held constant. Crank's exact solution for diffusion in a sphere gives how the alkali is distributed inside. The circle is a cross-section of the egg; the brighter the colour, the more alkali; the dashed circle is the boundary of the yolk. The curves show the average alkali content of the white and the yolk against days; the gold band is the range in which the white forms a good gel. The diffusion coefficient, and the share of the alkali in the bath that reaches the surface of the white, are **tuned parameters**. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: Distribution of alkali in a cross-section of century egg, and the average alkali content of white and yolk over time
ch6.leg.white: Egg white average
ch6.leg.yolk: Yolk average
ch6.leg.gel: Gel range 0.5–1.0%
ch6.ctl.bath: Sodium hydroxide in the bath
ch6.ctl.g: Egg weight
ch6.btn.replay: Replay from the start
ch6.read.day: Day
ch6.read.white: Average alkali in the white
ch6.read.yolk: Average alkali in the yolk
ch6.read.phase: White now
:::

::: prose ch6-3
Here we use equation 6.18 from Crank's The Mathematics of Diffusion: when the concentration at the surface of a sphere is constant, the concentration inside is a sum of sine terms, each multiplied by a decaying exponential term. We fitted it to the pH data above. Making the average for the white reach 80% of the surface level at about 6 days, and the yolk at about 18 days, gives an effective diffusion coefficient of about 7×10⁻¹¹ m²/s. By the Nernst–Hartley relation, the diffusion coefficient of sodium hydroxide in water is about 2.12×10⁻⁹ m²/s, about 30 times faster than this. The alkali has to pass through the shell and shell membrane, and it is neutralised by the protein on the way, so it travels slowly. Time scales with the square of the egg's radius, so larger eggs need longer. {#ch6.p3}

The second parameter is concentration. Researchers added sodium hydroxide directly to beaten liquid egg: below 0.5% it did not gel, above 1.0% the gel melted again, and 0.8% worked best. The model assumes the alkali at the surface of the white is one fifth of the alkali in the bath. That fraction was chosen precisely so that the common 4% bath holds the white at 0.8%, so “4% is just right” is a result of the tuning, not a finding of the model. With these parameters a 6% bath crosses 1.0% on day 7.3. The diffusion coefficient is tuned too: if it were half as large, that day would double, to about 14.6, because the time scales inversely with it. **Too much alkali does harm**: it keeps breaking the proteins' disulphide bonds and hydrolysing peptide bonds, and the gel turns back into an amber liquid, which the literature calls alkali-induced liquefaction. {#ch6.p4}

The colours and patterns have other origins. The alkali breaks down sulphur-containing amino acids to release sulphide ions, which combine with the iron bound to phosvitin (a phosphorus-rich protein in the yolk) to form iron sulphide, turning the yolk dark green. In the white, sugars and amino acids undergo the Maillard reaction in the alkaline conditions, turning it from yellow to tea-brown. The pine-branch “pine flowers” on the surface of the white are crystals. An older, widely repeated account says they are amino acid salts. The two analyses I found both say they are mainly magnesium hydroxide: Ma Li and colleagues (2001) compared infrared spectra, and Zhang Lei and colleagues (2024) characterised the crystals by X-ray diffraction, infrared spectroscopy and energy-dispersive spectroscopy; the magnesium is thought to come from the shell and its membranes. I have read only the abstracts and second-hand accounts of these studies, not the full papers, so I mark this **fairly sure, not settled**. {#ch6.p5}

Limits of this model: in reality the alkali is buffered and used up by proteins on the way, whereas here it is treated as diffusing without being consumed. The gel forms as proteins unfold and then aggregate, which has its own rate; the model only tells you when there is enough alkali. In measurements, a visible gel appears around week 2, later than the point at which the model says there is enough alkali. Some studies also saw a 4% bath break down locally at weeks 3–6, showing that soaking too long also overshoots. The “one fifth” and the diffusion coefficient are tuned, and the egg density and yolk size are rounded approximations. {#ch6.limit .take}
:::

::: strings
ch6.phase.liquid: Not enough alkali to gel
ch6.phase.gel: Within the gel range
ch6.phase.over: Too much alkali; it will liquefy
ch6.unit.pct: {v}%
ch6.unit.g: {v} g
ch6.unit.d: Day {v}
ch6.cv.days: Days
ch6.cv.naoh: NaOH equivalent %
ch6.cv.white: White
ch6.cv.yolk: Yolk
ch6.cv.gel: Gel range
ch6.say.wait: Day {day}: the average alkali content of the white is <em>{w}</em> and still rising. With {bath} of alkali in the bath, the white will eventually settle at about {cs}.
ch6.say.gel: With {bath} of alkali in the bath, the white will eventually reach about {cs} of alkali, within the gel range (0.5–1.0%). The white's average alkali content enters this range on day {dg}; a visible gel forms much later, see below.
ch6.say.over: With {bath} of alkali in the bath, the white will eventually reach about {cs}, above 1.0%: it crosses the upper limit on day {do}. Excess alkali breaks apart a gel once it has formed, and the white thins back into a liquid. Egg makers call this “alkali damage”.
ch6.say.low: With {bath} of alkali in the bath, the white reaches at most about {cs}, which is not enough to get to 0.5%, so the white will not set.
:::

::: prose ch7
Half the same: both dismantle the protein's original structure, and both rely on a harsh environment to keep spoilage microbes out. The other half differs, and it decides the taste: sufu's enzymes cut protein into plenty of free amino acids the tongue can taste; the alkali in century egg cuts too, but in the measurements available it does not produce umami you can taste. {#ch7.law .law}

Before writing this, I assumed the answer was “half and half”: one uses the mould's enzymes to cut protein, the other uses alkali, and they arrive at the same place by different routes. The data changed that guess. In sufu, free amino acids rose several-fold to dozens of times over. For century egg, the only study I found that tracked the umami substances throughout measured only the **yolk**: over 35 days of pickling, total free amino acids in the yolk fell from 140.72 mg per 100 g to 106.92 mg, glutamate fell from 17.45 mg to 13.14 mg, and inosinate fell too, while peptides soluble in trichloroacetic acid increased. The authors' explanation is that the alkali hydrolyses protein into peptides while deamination, decarboxylation and Maillard reactions use up amino acids. **The white is different**: another study found that free amino acids in duck-egg white rose significantly once the eggs were made into century eggs. So the alkali does cut some protein down to free amino acids; but I found no data on glutamate in the white, so I cannot say whether there is enough to taste. The comparison below can only use the yolk. {#ch7.p1}
:::

::: prose ch7-2
### Comparing with the Chapter 3 thresholds: what tastes umami {#ch7.model.title}

Using the taste thresholds from Chapter 3, calculate a “taste activity value” for each umami substance (concentration divided by threshold; it must be above 1 to be tasted). Choose a substance and see how much of it there is in sufu and in century-egg yolk. For sufu, the data give a range across three products. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Taste activity values of umami substances in sufu, fresh duck egg yolk and century-egg yolk, on a logarithmic scale
ch7.ctl.what: Which substance
ch7.what.glu: Glutamate
ch7.what.succ: Succinate
ch7.read.sufu: Sufu
ch7.read.fresh: Fresh duck egg yolk
ch7.read.pres: Century-egg yolk (35 days)
ch7.read.th: Threshold (per 100 g)
:::

::: prose ch7-3
So, on the data available, what makes century egg good to eat is mainly not umami but **texture and smell**: a transparent, springy egg-white gel, and a yolk set on the outside around a soft core, together with the ammonia the alkali releases as the protein breaks down; in one study ammonia was century egg's most prominent smell. The yolk's umami comes mainly from succinate, which the yolk already contained. The authors also suggest that some of the peptides the alkali cuts may taste umami; that is not settled. {#ch7.p2}

Put the same question to other foods: **who does the cutting? What is being cut? What holds back the spoilage bacteria?** {#ch7.p3}
:::

::: strings
ch7.th.food: Food
ch7.th.who: Who does the cutting
ch7.th.what: What is cut
ch7.th.guard: What holds back spoilage bacteria
ch7.r.sufu: Sufu
ch7.r.sufu.who: Enzymes left by the moulds (Actinomucor, Mucor, Rhizopus)
ch7.r.sufu.what: Soy protein, fat
ch7.r.sufu.guard: Salt, the alcohol in the brine, and the mould that covers the blocks first
ch7.r.egg: Century egg
ch7.r.egg.who: No organisms, only alkali
ch7.r.egg.what: Egg-white and yolk protein (the yolk gains peptides but loses free amino acids; free amino acids in the white rise)
ch7.r.egg.guard: Very high pH, salt
ch7.r.soy: Soy sauce
ch7.r.soy.who: Enzymes of Aspergillus oryzae and Aspergillus sojae
ch7.r.soy.what: Soy and wheat protein, starch
ch7.r.soy.guard: 17–20% brine
ch7.r.cheese: Cheese
ch7.r.cheese.who: Rennet, lactic acid bacteria and enzymes native to milk
ch7.r.cheese.what: Casein, milk fat
ch7.r.cheese.guard: Acid, salt, low moisture
ch7.r.ham: Dry-cured ham
ch7.r.ham.who: The pig's own tissue cathepsins and aminopeptidases
ch7.r.ham.what: Muscle protein
ch7.r.ham.guard: Salt and air-drying
ch7.r.fish: Fish sauce
ch7.r.fish.who: Enzymes from the fish's own viscera, plus salt-tolerant bacteria
ch7.r.fish.what: Fish protein
ch7.r.fish.guard: A large amount of salt
ch7.r.natto: Natto
ch7.r.natto.who: Bacillus subtilis natto
ch7.r.natto.what: Soy protein
ch7.r.natto.guard: Not salt: a heavy dose of starter culture, which at 40 °C takes over within a day, ahead of anything else
ch7.r.stinky: Stinky tofu
ch7.r.stinky.who: Lactic acid bacteria, enterococci and others in the brine
ch7.r.stinky.what: Tofu protein and fat (steeped only for hours to days)
ch7.r.stinky.guard: Microbes that fill the brine first; shelf life of only about 5–13 days
:::

::: prose ch7-4
In this table, every row except century egg is enzymes brought by living things doing the cutting, and what holds back spoilage is mostly salt, followed by acid, alcohol, or whichever microbes get there first. By the model of Chapter 4, the a<sub>w</sub> of 17–20% soy-sauce brine is about 0.87–0.84, drier than sufu's brine. Century egg is the exception in this table. What it borrows is mainly the step of “unpicking the protein structure”, with alkali in place of enzymes, and once unpicked, the protein knits back into a gel. The alkali does release some small molecules, but in the measurements available it does not pile umami substances up above their thresholds the way sufu does. For why cheese gains flavour with age, see [[how-cheese-is-made#ch8|How Is Cheese Made?, chapter 8]]. {#ch7.p4}

Limits of this comparison: the sufu and egg-yolk data come from different studies using different methods. The sufu study did not measure succinic acid or nucleotides; the century-egg study of umami substances measured only the yolk, and for the white there is only a rise in total free amino acids, with no data on individual amino acids. The “holds back spoilage” column lists only the one or two main factors for each food; in practice methods differ from producer to producer. {#ch7.limit .take}
:::

::: strings
ch7.cv.sufu: Sufu
ch7.cv.fresh: Fresh yolk
ch7.cv.pres: Century-egg yolk
ch7.cv.x: Taste activity value (log)
ch7.cv.nd: Not measured
ch7.unit.mg: {v} mg
ch7.unit.nd: Not detected
ch7.say.glu: Glutamate: sufu is <em>{s}</em> times the threshold. Before curing, the egg yolk had only {f}; after 35 days it fell further, to {p}. Neither can be tasted.
ch7.say.succ: Succinate: century-egg yolk is <em>{p}</em> times the threshold, but fresh yolk is already {f} times. The yolk's umami comes mainly from this, and it is not produced by the alkali. The sufu data do not include this item.
:::

::: prose ch8
Smell and stench often come from the same batch of molecules. The difference lies in how far away you are, how concentrated they are, and whether you have eaten it before. {#ch8.law .law}

The same block of stinky tofu smells appetising to some people and only foul to others. In Chapter 5's stinky-tofu data, butanoic acid, described as “sour, like cheese”, p-cresol, described as “phenolic, sour”, decadienal, “spicy”, and the fruity esters are all mixed together. The combination that remains differs depending on whether you smell it from a distance or bring it right up to your nose. {#ch8.p1}
:::

::: prose ch8-2
### What you can still smell after dilution {#ch8.model.title}

Using the odour activity values from Chapter 5, dilute the sample by a given factor. A molecule can still be smelled as long as its odour activity value is not smaller than the dilution factor. This is the approach of Ullrich and Grosch's “aroma extract dilution analysis”. Drag the dilution factor to see which molecules are the last to disappear. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Odour activity values of volatile compounds compared with the current dilution factor; those above the line can still be smelled
ch8.ctl.fd: Dilution factor
ch8.ctl.day: Day of storage
ch8.read.n: Still noticeable
ch8.read.lead: The strongest group among them
ch8.read.stink: Sour, stinky, phenolic: how many remain
:::

::: prose ch8-3
A day-7 sample diluted 100 times still shows only four noticeable compounds: 2,4-decadienal, 2-decenal, 1-octen-3-ol and p-cresol. Diluted 1000 times, only decadienal remains. In other words, at different concentrations you smell different combinations. This study did not detect indole or skatole, often considered the core of stinky tofu's stench; the authors suggest this has to do with the process, the raw materials and where the tofu was made. So there is still no answer to “which molecule makes it stink” that holds for every sample. {#ch8.p2}

The other half lies in people. In animal experiments, a smell that was originally neutral becomes preferred once it has appeared a few times alongside a nutritious food. This “smell–nutrient” association learning has been confirmed repeatedly. Beauchamp's review also notes that MSG alone is not appealing; it is liked when it is placed in food, and infants behave the same way. One plausible explanation is this: for someone who has grown up with a strong-smelling fermented food, the smell has long been linked with “rich and fragrant”. For a first-time eater, it is simply an unfamiliar and intense signal. {#ch8.p3}

Limits of this model: smelling in air and diluting in water are not exactly the same; molecules can mask or reinforce one another. The data used here are from stinky tofu rather than grey sufu. Both are steeped in brine and very pungent, but they are not the same thing. {#ch8.limit .take}
:::

::: strings
ch8.unit.n: {v}
ch8.unit.fd: {v}×
ch8.say: Diluted {fd} times, still noticeable ({n}): {list}.
ch8.say.none: Diluted {fd} times: every molecule in the table is now below its threshold.
:::

::: prose ch9
The things that let sufu and century egg keep and taste good (salt, amino acids, alkali and metal salts) are also the things that need watching. {#ch9.law .law}

What follows covers only mechanisms and current standards, and is not dietary advice. {#ch9.p1 .take}

**Sodium.** One survey tested 81 sufu products on the Chinese market. The median sodium content was 3500 mg per 100 g, with an interquartile range of 3000–3851, a minimum of 2080 and a maximum of 5859. For comparison, the World Health Organization recommends that adults consume less than 2000 mg of sodium a day. Why is low-salt sufu hard to make? By Chapter 4's model, even 8% brine has an a<sub>w</sub> of 0.950, at which six of the nine pathogens in the table can still grow when every other condition suits them; with less salt, a<sub>w</sub> rises above 0.95 and more of them can. Sufu keeps not by salt alone but also thanks to the alcohol in the brine and the mould that covers the blocks first. Han et al. also observed that sufu with 5% salt or less turns sour. Lower salt would need something else (alcohol, acid, refrigeration) to take over salt's role. {#ch9.na}

**Biogenic amines.** Microbes remove the carboxyl group from free amino acids, turning them into biogenic amines: tyrosine becomes tyramine, and histidine becomes histamine. The more free amino acids there are, the more raw material there is. One study of grey sufu measured total biogenic amines at 396.80 mg per kg on day 35, of which tyramine was 297.78 mg, more than three-quarters. The often-quoted “total biogenic amines not above 900 mg per kg” is a proposed value, not an official standard. The European Food Safety Authority gives reference values for healthy people for a single intake: 50 mg for histamine and 600 mg for tyramine. The same study notes that alcohol in the brine reduces the formation of biogenic amines. {#ch9.amine}

**Lead.** Traditional century-egg recipes used litharge (lead oxide): the lead forms lead sulphide in the pores of the shell and plugs them, so alkali gets in more slowly and the white is less likely to liquefy. Producers now mainly use copper or zinc salts instead. “Lead-free” on a package means no lead compound was added in processing, not that the egg tests at zero; the finished egg is still held to the national lead limit. The limits: GB 2762-2017 set lead in eggs and egg products at no more than 0.2 mg per kg, but allowed 0.5 for century eggs and century-egg sausage. GB 2762-2022 (in force from 30 June 2023) removed that exception, so century eggs are also held to 0.2; the same edition tightened bean products (excluding soy milk; sufu belongs here) from 0.5 to 0.3. GB 2762-2025, issued in September 2025, replaced the 2022 edition on 2 September 2026 and left both limits unchanged. {#ch9.lead}

### Still unclear {#ch9.unk.title .sub3}

- What the “pine flower” crystals on century egg are. Two analyses point to magnesium hydroxide, but I have read only their abstracts and second-hand accounts; for the older “amino acid salt” account I found no original analysis. {#ch9.u1}
- Which molecules matter most to sufu's aroma. Few “omission” studies exist, and no data giving both concentrations and thresholds have been found, which is why Chapter 5 borrowed from stinky tofu. {#ch9.u2}
- How accurately the Yamaguchi formula can be applied to a whole food. It was fitted in solution, so applied to food it can only indicate direction and multiples. {#ch9.u3}
- The tuned parameters on this page: the two enzyme rates in Chapter 2 (the “about 6 times” depends on them), the diffusion coefficient and the “one fifth” in Chapter 6 (“4% is just right” and “day 7.3” depend on them), and the straight line through three measured points in Chapter 4. They make the models match the measurements, but they were not measured directly. {#ch9.u4}

### Three questions to ask next time you eat a fermented food {#ch9.use.title .sub3}

{.plain .qs}
1. **Who is doing the cutting?** Living microbes, enzymes the food carries itself, or just chemical conditions as with century egg? Only cutting down to single amino acids produces umami (Chapters 1–2). {#ch9.q1}
2. **What did the cutting release?** Glutamate gives umami, and paired with nucleotides from meat or mushrooms the umami multiplies (Chapter 3). Fat cut into fatty acids that combine with alcohol to form esters, giving fruity aromas (Chapter 5). {#ch9.q2}
3. **What holds back the spoilage bacteria, and at what cost?** Most often it is salt: it lowers water activity, and it also slows the enzymes (Chapter 4). The “sodium” on the nutrition label shows how much was used. For how salt, sugar, acid and drying work together, see [[why-food-goes-bad#ch5|Why Does Food Spoil?, chapter 5]]. {#ch9.q3}

Sufu tastes good because in two days the mould produces *two enzymes that work together*. In the brine, these enzymes spend months cutting protein that has no taste into *glutamate* that does, and turning fat into aromatic esters. Salt decides *who can live and how fast the enzymes can cut*. Century egg borrows only the step of “unpicking the protein structure”, with alkali in place of the enzymes, and what it gains is mainly *texture* and smell; in the measurements available, its umami does not go up. {#ch9.sum .sum tag=div}

Related pages: <a href="../../../biology/cells/enzymes/">Enzymes · Catalysts of the Living World</a> · <a href="../../../chemistry/reactions/reaction-rates/">Reaction Rates · Counting Successful Collisions</a> · <a href="../../../chemistry/solutions/dissolution-saturation/">Dissolution &amp; Saturation</a> · <a href="../../../biology/cells/membrane-transport/">Membrane Transport · From Gradient to Flux</a> · <a href="../../../chemistry/solutions/ph-scale/">The pH Scale</a> · <a href="../../../chemistry/solutions/acid-base-equilibrium/">Acid–Base Equilibrium · Molecules Move Both Ways</a> {#ch9.links style="margin-top:2em"}
:::

::: prose footer
<p>**Main sources** (for the source of each figure and what was checked, see BRIEF.md in this directory): Han et al., <i>J Food Compos Anal</i> 2004 (amino acids during sufu ripening); Han et al., <i>J Sci Food Agric</i> 2003 (effect of salt on sufu ripening and texture); Han et al., <i>Food Chem</i> 2003 (best culture conditions for raw blocks, and enzyme activity); <i>Food Sci Nutr</i> 2021 (amino acids in sufu, PMC8358361); Xiao et al., <i>Nat Prod Res</i> 2015 (key aroma compounds of sufu); Montroll &amp; Simha 1940 (random chain scission); Ziff &amp; McGrady 1985 (fragmentation equation); Zhang et al., <i>PNAS</i> 2008 and Li et al., <i>PNAS</i> 2002 (umami receptor); Yamaguchi et al. 1971 (equivalent umami concentration); Gao et al., <i>Front Nutr</i> 2022 (umami substances in century-egg yolk); Zhao et al., <i>Poult Sci</i> 2014 (free amino acids in century-egg white); Ma et al. 2001 and Zhang et al. 2024 (pine-flower crystals); Pitzer &amp; Mayorga 1973 and Hamer &amp; Wu 1972 (sodium chloride solutions); IFT/FDA, <i>Evaluation and Definition of Potentially Hazardous Foods</i> (2001), chapter 3 (minimum water activity); <i>Foods</i> 2023 (volatiles in stinky tofu, PMC10093793); Crank, The Mathematics of Diffusion; <i>Poult Sci</i> 2023 review (century egg, PMC9876998) and several studies of century-egg pH and gel formation; survey of sodium content in sufu (PMC10609505); biogenic amines in grey sufu (PMC10379170); GB 2762-2017/2022/2025.</p><p>This page was written by Claude Code (claude-opus-5-5); a separate Claude Code (claude-opus-5-5) session reviewed it independently, checking the central conclusion, the models, the sources and the English version (see BRIEF.md).</p> {#footer .wrap tag=div}
:::

::: strings
list.sep: ", "
:::
