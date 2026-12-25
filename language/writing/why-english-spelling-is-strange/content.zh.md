---
lang: zh
title: 英语单词为什么不按发音拼写 · 一篇可以动手的长文
desc: 英语单词为什么不按发音拼写？多数字母记的是六百年前的读音，后来元音整排挪了位，拼法却定住了；还有些字母是照着拉丁文添的，从来没人读过。五个可以动手的模型，看规则到底管得住多少词。
---

::: strings
nav.back: ← 知识图谱
nav.lang: 语言
toc.label: 目录
toc.title: 目录
u.pct: {v}%
u.ways: {v} 种
u.of200: {v} / 200
u.of7: {v} / 7
u.pairs: {v} 对
u.words: {v} 个
u.groups: {v} 组
u.year: {v} 年
u.letters: {v} 个字母
:::

# 英语单词为什么不按发音拼写 {#hero}

::: strings
kicker: 语言 · 文字 · 一篇可以动手的长文
:::

though、through、tough，结尾都写 ough，读音却是三样。<br>这几个字母到底在记什么？ {.sub}

**它们记的多半是从前的读音。** 英语的拼法大体照着六百年前的读音写成，十六到十八世纪慢慢定住。可是读音没有停：knight 开头的 k 不读了，中间的 gh 也不读了，长元音还整排挪了位置。另有一些字母，像 debt 里的 b，是后人照着拉丁文添的，英语里从来没人读过。再加上几百年来从法语、拉丁语、希腊语借词，连拼法一起借，就成了今天的样子。**它难，却不是乱写：七条规则就能读对最常用的 200 个单音节词里的 {=r.n} 个，同一张表里，少见些的词反而更守规矩。** 第 1 章先数一数乱到什么程度，第 2 到 7 章讲字母是怎么留下来、添进去的，第 8、9 章用真实的词表试规则、试改革，第 10 章看自动改错，第 11 章是一张猜读音的单子。 {.lead}

这篇文章是 AI 写的。来源列在文末；只读到摘要、或者从别处转引的，会在说到的地方讲明。读音用国际音标，标在斜线里；没有特别说明的，是美国通用口音，照卡内基梅隆大学发音词典的记法。用它，是因为这份数据可以自由使用，不是说别的口音不对。 {.note}

## 英语拼写真的没有规律吗？ {#ch1}

::: strings
toc: 真的没有规律吗
:::

有规律，但不是一音一形。一个音有好几种写法，一种写法有好几个音。 {.law}

先认一下符号。英语只有五六个元音字母，元音却有十几个，字母不够用，所以语言学家另用一套符号，一个符号只记一个音，这就是国际音标。不熟也没关系，记住旁边的例词就行。

::: diagram dg-key keys=dg.key
cap: 图 1　本文用到的符号，每个配一个例词。金色是符号，白色是含有这个音的词。冒号一样的 ː 表示长音。美国通用口音；不少美国人的 /ɑ/ 和 /ɔ/ 是同一个音。
aria: 十八个音标和例词的对照表：iː 如 see，ɪ 如 sit，eɪ 如 say，ɛ 如 bed，æ 如 cat，ɑ 如 car，ɔ 如 law，oʊ 如 go，ʊ 如 book，uː 如 too，ʌ 如 cup，ɝ 如 bird，aɪ 如 my，aʊ 如 now，ɔɪ 如 boy，ʃ 如 ship，θ 如 thin，ð 如 this。
:::

下面用真的词来数。词表是一份公开的常用词表 NGSL，我取了其中全部 {=n.all} 个单音节词。

::: lab ch1-model
model.title: 一个音有几种写法，一种写法有几个音
model.how: 先选方向，再点一个音或一种写法。横条是它的各种搭档，数字是词数，下面是例词。
ctl.dir: 方向
ctl.sound: 选一个元音
ctl.spell: 选一种写法
opt.s: 听到音，写成字
opt.v: 看到字，读出音
read.ways: 有几种搭档
read.top: 最常见的那种占
read.spell: 每次都猜最常见的写法，写对
read.read: 每次都猜最常见的读音，读对
say.s: <em>{k}</em> 这个元音出现在 {tot} 个词里，有 {n} 种写法，最常见的是 {top}，{m} 个词。
say.v: <em>{k}</em> 这种写法出现在 {tot} 个词里，有 {n} 种读法，最常见的是 {top}，{m} 个词。
:::

默认的 /iː/，也就是 see 里的元音，有 {=ee.ways} 种写法。反过来，写成 ea 的 {=ea.n} 个词有 {=ea.ways} 种读法，其中 {=ea.top} 个读 /iː/。

两个方向难度不同。只看元音，每次都猜最常见的搭档，读能对 {=n.read}%，写只能对 {=n.spell}%。所以“认得、念得出、写不对”，在这些词里很正常：看着 rain 猜读音不难，听到 /reɪn/ 却要在 rain、rane、rayne 里挑一个。

这个数法有它的局限：只有单音节词，只比元音，词尾不发音的 e 算作写法的一部分（a–e 就是 make 里的那种），gh 也跟着元音算。换成长词，结果会不同，第 8 章就有一个相反的例子。NGSL 是按词条收的，was、said、does 归在 be、say、do 名下，不单独出现；它们恰好都是不守规矩的词。 {.take}

## 英语为什么有不发音的字母？从 knight 说起 {#ch2}

::: strings
toc: 为什么有不发音的字母
:::

很多不发音的字母，从前是读的。音没了，字母还留着。 {.law}

knight 在古英语里写作 cniht，意思是男孩、少年。c 读 /k/，h 是一个从舌面挤出来的擦音，有点像普通话“喜”开头的那个音。五个音，五段字母，一个不多。

::: diagram dg-knight keys=dg.knight
cap: 图 2　同一个词，两个时代。上排是大约 1400 年的读音，下排是今天的。字母没动，金色两格的音没了，中间的 i 变成了 /aɪ/。上排是示意的重建，不是录音。
aria: knight 拆成 k、n、i、gh、t 五格。上排古音依次为 k、n、i、ç、t；下排今音只有 n、aɪ、t，k 和 gh 下面画叉。
then: 大约 1400 年，每段都读
now: 今天
:::

没有录音，怎么知道？靠当时人写下的证词：讲发音的书、押韵，还有同音词表。丹麦语言学家叶斯柏森 1909 年把这些证词排在一起：

- **kn 的 k**：十七世纪后期开始消失。1679 年的一份同音词表已经把 knight 和 night、knot 和 not、knave 和 nave 并在一起。 {#li1}
- **wr 的 w**：十七世纪中叶消失。1640 年前后的作者还没提到，1679 年的表里 wry 和 rye 已经同音。 {#li2}
- **gh**：十五、十六世纪里，light 有读擦音和不读擦音的两种说法并存。到 1633 年，有人列出“有时读得像 f”的几个词，正是 laugh、cough、tough、enough；另一些，像 plough、right，已经不出声。 {#li3}
- **mb 的 b**：1621 到 1633 年间，已经有人说 comb、lamb 的 b 不读。 {#li4}

这就回答了开头的问题。同一个词，从前有不同的形式：gh 在词尾时，有的变成了 /f/，于是有了 rough、tough、enough；后面还跟着词尾时，擦音丢了，plough、bough、dough 是从那一类形式来的。though 和 through 呢，叶斯柏森认为，主要是因为在句子里通常不重读，擦音也丢了；十八世纪还有不少人把 though 的结尾读成 /f/。一个词最后留下哪一种，要一个一个地看，没有一条规则能全管住。

网上常说，按英语的拼法，fish 可以写成 **ghoti**：gh 照 enough，o 照 women，ti 照 nation。这个笑话常挂在萧伯纳名下，可是语言学博客 Language Log 找到过一封 1855 年 12 月的信，写信人说这是自己儿子威廉的发明，那时萧伯纳还没出生。笑话也不公平：gh 只有跟在元音后面才可能读 /f/，在词首从来不读。卡内基梅隆发音词典里，以 gh 开头的词有 52 个，没有一个读成 /f/。照英语的习惯，ghoti 大概会读得像 goatee。 {.take}

相关的一条普遍规律：读音变起来，往往是同一个位置的音一起变，不是一个词一个词地坏掉。见[[how-languages-change#ch2|《语言为什么会变》第 2 章]]。

## 元音大推移是什么？ {#ch3}

::: strings
toc: 元音大推移
:::

大约从 1400 年到 1700 年，英语的长元音整排往上挪了一格，最高的两个没处可去，变成了滑动的双元音。 {.law}

学过拼音的人看英语会奇怪：a、e、i 为什么读成 /eɪ/、/iː/、/aɪ/？在多数用拉丁字母的语言里，i 读得像“衣”，英语从前也是。bite 从前的元音是长的 /iː/，beet 的是 /eː/。后来声音挪了，字母没挪。

“高”和“低”说的是舌头的位置：念“衣”时舌头高，念“啊”时舌头低，嘴张得大。想先摸一摸这张图，可以去[[vowel-space#step1|元音空间那一课]]。

::: diagram dg-shift keys=dg.shift
cap: 图 3　七个词在三个时代的读音，据叶斯柏森 1909 年的表，沿用他的记号（ei、ou 就是今天的 /eɪ/、/oʊ/）。beat 比别的词多走一步：先到 /eː/，后来才和 beet 合在一起。
aria: 七行三列的表。bite：biːtə、beit、bait。beet：beːtə、biːt、biːt。beat：bɛːtə、beːt、biːt。abate：abaːtə、əbɛːt、əbeit。foul：fuːl、foul、faul。fool：foːl、fuːl、fuːl。foal：fɔːlə、foːl、foul。
h0: 词
h1: 约 1400 年
h2: 约 1600 年
h3: 今天
:::

整排一起动，听上去很玄。下面让你一个一个地挪，看会出什么事。

::: lab ch3-model
model.title: 挪动七个长元音
model.how: 勾选要挪的元音。图上左边是舌头靠前，上边是舌头抬高。红点表示两个词撞成了同音。
btn.none: 都不挪
btn.one: 只挪 beet
btn.all: 整排都挪
btn.late: 再加后来的一步
ctl.moves: 要挪的元音
ctl.late: 后来：beat 再升到 /iː/
cv.aria: 元音图。左为舌位靠前，上为舌位高。七个长元音各是一个点，挪动后用虚线连着新位置；撞在一起的点变红
cv.front: 舌前
cv.back: 舌后
cv.glide: 双元音（滑动）
read.moved: 挪动的元音
read.pairs: 五组词里撞成同音的
read.which: 哪几对
say.none: 大约 1400 年的样子：七个元音七个位置，五组词里没有一对同音。
say.clash: 挪了 {k} 个，撞出 <em>{n}</em> 对同音词：升上去的元音，占了还没走的那个的位置。
say.gap: 挪了 {k} 个，没有撞车：前面的位置已经腾出来了，后面有的位置空着。
say.step: 七个一起挪，<em>一对都不撞</em>。每个词都换了读音，词和词的区别却全保住了。
say.late: 后来 beat 又升了一步，追上 beet，撞出 <em>{n}</em> 对。今天 heel 和 heal、meet 和 meat 同音，拼法还记得它们从前不同。
:::

所以拼法里的 ee 和 ea 不是随便写的，它们记着两个从前不同的元音。这五组词凑得出 {=v.pairs} 对，整排挪完一对不撞，后来的一步才撞了 {=v.late} 对。叶斯柏森 1909 年也说过：大推移没有造成混淆，因为各个元音之间的距离保住了。同一对拼法的另一组例子，见[[how-languages-change#ch1|《语言为什么会变》第 1 章]]。

模型只管一件事：位置和撞车。它不说明声音为什么要挪，也不说明先后；真实的变化拖了几百年，各地不同步。选的词是为了凑成对，图上的高低是示意。 {.take}

**谁先动的，还没有定论。** 叶斯柏森认为最高的两个先让开，下面的跟着被“拉”上来；同时代的卢伊克认为中间的先升，把上面的“推”走。英格兰北部的方言给了推的一方一条证据：那里 foul 一类的词没有变，因为北部的 /oː/ 早已挪到前面，没有东西去推。也有学者，如斯托克韦尔和明科娃，认为“一次大推移”是后来的语言学家回头看时拼出来的一幅图。（以上争论据普里查德 2014 年谈北部方言的论文。）

别的语言也有成排挪动的例子，见[[how-languages-change#ch2|格林定律]]。

## 是印刷工把拼写定住的吗？ {#ch4}

::: strings
toc: 印刷和词典怎么把拼法定住
:::

拼法定住的时候，读音还在走。至于是谁定住的，没有一个人，也没有一个行当说得清。 {.law}

::: diagram dg-time keys=dg.time
cap: 图 4　读音的变化（青）和拼法的定型（金），1400 到 1800 年。年代取整，起止都是约数。
aria: 时间轴。元音推移约 1400 到 1700 年；gh 失音约 1450 到 1640 年；wr 失去 w 约 1630 到 1680 年；kn 失去 k 约 1670 到 1720 年；拼法趋于统一约 1550 到 1755 年；1476 年卡克斯顿在威斯敏斯特开印；1755 年约翰逊词典出版。
vow: 长元音挪位
gh: gh 不读了
wr: wr 的 w 不读了
kn: kn 的 k 不读了
set: 拼法趋于统一
press: 1476 开始印书
dict: 1755 约翰逊词典
:::

在那以前，同一个人写同一个词，两次可以不一样。叶斯柏森说得好：中世纪的习惯是同一个音写成同一个样子，今天的习惯是同一个词写成同一个样子。伊丽莎白一世的私人书信里，need 写成 nid，speech 写成 spiche，正好露出她嘴里的元音已经升到了 /iː/。

**流行的说法是：卡克斯顿 1476 年开了英国第一家印刷所，印刷工把拼法冻住了。** 时间对得上，因果却还在争：

- 有研究者认为主要是印刷工，也有人认为主要是编语法、编词典的学者。孔多雷利 2022 年的专著开头就说，这个问题根本没有定论。 {#li1}
- 伯格和阿罗诺夫查了七个词在早期印刷书里的写法。像 cutte、madde 这种多余的写法，从 1550 年前后开始减少，到 1640 至 1660 年间消失，每个词走自己的路。他们认为没有人指挥：印刷工猜读者喜欢什么，学者把已有的习惯写下来，秩序就这样长出来了。语言学家桑普森不同意，认为词源加读音就足以解释。（我读的是论文的作者稿。） {#li2}
- “排字工为了把一行排齐，随手加减字母”这个说法，舒特比较了卡克斯顿第二版《坎特伯雷故事集》里的诗和散文，因为只有散文需要把一行排满：排字工并没有为此改拼法，倒是多用了缩写。（据摘要，而且只是一本书。） {#li3}

1755 年约翰逊的词典没有发明多少拼法，主要是给已有的习惯登记。他在序言里说，每种语言都有自己的不规则之处，它们 “require only to be registered, that they may not be increased”（只需登记下来，免得再增多）。他也承认自己常常向习惯让步，所以写 deceit 不带 p，写 receipt 却带。

还有两个常被讲得太满的故事。 {.sub3 #sub}

**ghost 的 h 是荷兰排字工带来的吗？** 卡克斯顿在低地国家住过多年，他印的书里 gh 很多，还有 ghoos（鹅）这样的写法。《牛津英语词典》第一版说 ghost 的 gh 最早见于他的书，“大概”受了佛兰芒语 gheest 的影响；可是这个写法到十六世纪中叶都少见，1590 年前后才站稳。所以来源有根据，只是“大概”；至于为什么一百年后偏偏留下 ghost 而没有留下 ghoos，这个故事并没有解释。

**son、love、come 的 o，是抄写员怕看花眼改的吗？** 中世纪的字体里 u、n、m、v 都是一排竖笔，叶斯柏森认为把 u 写成 o，是为了好认。后来有人拿 son、some 等八个词去核对 111 种文献，结论是找不到一条处处适用的规则：各词改的时间和地区都不同。（这项 2014 年的研究我是从一个语言史博客的引文里读到的。）好认也许是原因之一，不能当成全部。 {.take}

## debt 里的 b 是谁加的？ {#ch5}

::: strings
toc: debt 里的 b 是谁加的
:::

有些不发音的字母从来没有读过。它们是读书人添的，为了让词看起来像它的拉丁祖先，有时还认错了祖先。 {.law}

中古英语向法语借来 dette，没有 b，也没人读 b。拉丁文是 debitum。法国人在十三到十六世纪间有时把它写成 debte，英国人跟着写，十六世纪起 debt 成了通行的拼法。法语后来又把 b 去掉了，英语留着。doubt 也是这样。没有哪一个人可以指认，这是一代读书人的风气。

这种照词源改拼法的做法叫**词源改写**。它有时会改错：

- **island** 在古英语里写 iland，前半截本来就是“岛、水中的地”的意思。十五世纪起，人们把它和法语来的 isle（岛）连在一起；isle 添了 s，island 也跟着添。其实两个词没有关系。 {#li1}
- **delight** 来自法语 delit，和 light 毫不相干。十六世纪有人照着 light 写它，1575 年前后占了上风。 {#li2}
- **receipt** 添了 p，跟它同类的 deceit、conceit 却没有。 {#li3}
- **fault** 原来是 faute，添了 l。蒲柏和斯威夫特还拿它和 thought 押韵；约翰逊 1755 年说，平常谈话里 l 一般不读。今天大家都读 l：**拼法反过来改了读音。** {#li4}

::: lab ch5-model
model.title: 哪些字母有人读过
model.how: 拖动年份，看十二个词当时的写法。金色字母从前读过、后来不读了；紫色字母在英语里从来没人读过。
ctl.y: 年份
st.none: 英语里还没有这个词
st.on: 写的都读
st.lost: 从前读，现在不读
st.never: 写上去就没人读过
st.back: 先写上去，后来才读
lg.was: 读过，后来丢了
lg.never: 从来没读过
read.quiet: 有哑字母的词
read.was: 其中：读过的
read.never: 其中：没读过的
say.a: 写的大体就是说的。这时候的拼法各地各人不同，但字母多半有声音。
say.b: 从法语来的 hour 已经写上了 h，那是拉丁文的 h，法语里早就不读了。别的字母还有声音。
say.c: 读书人开始往词里添字母。<em>{never}</em> 个词带着没人读过的字母。同时，老字母的声音开始一个个丢掉。
say.d: 十二个词里 <em>{q}</em> 个有哑字母：{was} 个是声音丢了，{never} 个是字母添了。光看拼法，两种分不出来。
:::

年代据《牛津英语词典》第一版和叶斯柏森，取整到十年或更粗；真实的改变要拖几十年，新旧并存。每个时期只显示一种主要写法，词尾不读的 e 没有标出。 {.take}

汉字里也有类似的事：[[how-chinese-characters-work#ch3|形声字的声旁]]当初是照着读音选的，音变之后，有的还准，有的已经对不上。

## 外来词为什么不改成英语的拼法？ {#ch6}

::: strings
toc: 外来词带着自己的拼法来
:::

英语借词，常常连拼法一起借。同样两个字母，要看这个词是哪年从哪里来的。 {.law}

::: diagram dg-loan keys=dg.loan
cap: 图 5　同样的字母，三种来历。school 在中古英语里写 scole，后来照拉丁文改成 sch；machine、routine 是元音推移之后才从法语来的，i 没赶上那趟车。
aria: 两行。ch：church 读 tʃ，school 读 k，machine 读 ʃ。i：bite 读 aɪ，routine 读 iː。
a: 本来就有
b: 希腊、拉丁
c: 较晚的法语
:::

叶斯柏森举过一串词：machine、magazine、marine、routine。它们进英语的时候，bite 的 i 已经读成双元音了，所以这些词保留了法语的 /iː/。**一个 i 怎么读，等于告诉你它有没有赶上元音推移。**

中文读者对此并不陌生。日语把汉字连形带音借过去，因为传去的时间和地方不同，同一个字常有好几种从汉语来的读音。英语做的是差不多的事，只是借的单位是字母串。

保留原拼法有代价，读的人得多记一套；也有好处，懂法语、西班牙语或者学过拉丁词根的人，一眼能认出熟人。这一章的“三种来历”是粗分，真实的词还有从意大利语、印地语、日语来的，各带各的规矩。 {.take}

## 拼写有没有在表示意思？ {#ch7}

::: strings
toc: 拼写有时在表示意思
:::

有。英语拼写常常宁可读音不准，也要让同一家的词长得像。 {.law}

::: diagram dg-morph keys=dg.morph
cap: 图 6　上：元音变了，拼法不变，一家人仍看得出来。下：过去式的 ed 有三种读音，一种写法。
aria: 上半部分三对词：heal 读 hiːl，health 读 hɛlθ；steal 读 stiːl，stealth 读 stɛlθ；deal 读 diːl，dealt 读 dɛlt。下半部分：missed 的 ed 读 t，loved 的读 d，ended 的读 ɪd。
h1: 一家人，元音不同
h2: 一个词尾，三种读音
:::

missed、loved、ended 的词尾，读起来是 /t/、/d/、/ɪd/。要是照读音写成 mist、luvd、endid，“这是过去的事”这个信号就散了。写成同一个 ed，眼睛一下就认得。

这里有一笔交换：拼法越贴着读音，同一个意思的写法就越散；越贴着意思，读音就越难猜。心理语言学家拉斯尔在 2019 年的一篇综述里说，英语拼写的一部分不规则，正和它在词的构件（词根、词尾）上的规则直接相关。乌利切娃等人 2020 年的研究也发现，同一个词尾读音的几种拼法，往往各有专门表示的意思，熟练的读者对此很敏感。（两篇我都只读到摘要。）伯格和阿罗诺夫举的例子最清楚：同样的尾音，形容词写 -ous，如 nervous；结尾读音相同的名词（至少在美国音里相同）就不这么写，如 service。

汉字走得更远：一个字既记一个音节，也记一个意思，同音的“在”和“再”写法不同（见[[how-chinese-characters-work#ch1|讲汉字的那篇第 1 章]]）。英语 right 和 write、meet 和 meat 做的是同一类事，只是英语多半是碰巧留下的，汉字是成系统的。两种文字都在读音和意思之间找位置，谈不上谁更合理。 {.take}

单复数的 s 也是一种写法两种音，见[[phonemes#step3|音位那一课]]。

## 拼写规则到底能管住多少词？ {#ch8}

::: strings
toc: 规则能管住多少词
:::

管得住大半。管不住的，偏偏集中在最常用的那些词里。 {.law}

::: lab ch8-model
model.title: 用七条规则去读 200 个常用词
model.how: 这是词表里最常用的 200 个单音节词。勾选规则，金色是整个词都读对的。滑块是另外死记的词，从最常用的记起。
ctl.rules: 读音规则
ctl.heart: 死记几个词
btn.none: 一条都不用
btn.all: 全用
rule.pair: 两个字母一个音：ch、sh、th、ck、ng；c 在 e、i 前读 s
rule.magic: 词尾 e 不读，前面的元音读字母名：make
rule.open: 元音在词尾，读字母名：go、be
rule.team: 两个元音字母合成一个音：see、rain、boat
rule.r: 元音加 r 是一组：car、for、here
rule.gone: 丢了音的字母不读：kn、wr、igh、mb
rule.family: 小家族：all、old、find、work、book
lg.rule: 规则读对
lg.heart: 死记的
lg.miss: 还不对
read.n: 200 个里读对
read.first: 最常用的 100 个，规则读对
read.last: 最不常用的 500 个，规则读对
read.all: 全部 966 个，规则读对
say.none: 一条规则都不用，只按字母的短音读，200 个里对 <em>{n}</em> 个。
say.some: {k} 条规则，读对 <em>{n}</em> 个，还差 {r} 个。
say.all: 七条全用，读对 <em>{n}</em> 个，还差 {r} 个。再看看最不常用的 500 个词：它们更守规矩。
say.heart: 规则读对 {n} 个，加上死记的 {h} 个，一共 <em>{m}</em> 个，还差 {r} 个。
:::

七条全用，200 个里对 {=r.n} 个。规则是我看着这张表写的，分数可能偏高。为了核对，我又拿表外大约 3,500 个单音节词试了一遍，其中很多是生僻词：读对 84%，这张表的全部词是 {=r.all}%。这里没有算带 -s、-ed 词尾的形式，表里没有它们，规则也不管；算上的话是 74%。最常用的 100 个词，规则只管得住 {=r.first}%；最不常用的 500 个，管得住 {=r.last}%。**规则管多数词，死记管少数词，而那少数词天天见。** 这解释了为什么初学的人觉得英语毫无规律：最先碰到的 one、do、come、said、have，正好是最不守规矩的一批。

为什么常用的词更怪？一个说得通的解释是，天天用的词，靠记忆就能维持自己的老样子；另见[[why-a-few-words-do-most-of-the-work#ch3|《为什么少数的词干了大部分的活》]]。

分数还受两个选择影响。th 一律按 thin 的音读，this、that 这批因此算错。反过来，词典里列出的任何一种美式读法都算对，/ɑ/ 和 /ɔ/ 不区分。这也不是一套教学方法：怎么教孩子识字，本文没有读到可以下结论的材料，不提建议。教孩子自然拼读，实验里效果怎样，见[[how-children-learn-to-read#ch3|《孩子是怎么学会认字和阅读的》第 3 章]]。 {.take}

反过来，从读音写出拼法呢？1966 年，美国的汉纳等人拿 {=h.n} 个词做过一次大规模的计算。

::: diagram dg-hanna keys=dg.hanna
cap: 图 7　汉纳等，1966：计算机按规则从读音写出 17,009 个词。按比例。
aria: 一条横条分四段：全对 8,483，错一处 6,195，错两处 1,941，错三处以上 390。
right: 整个词写对
one: 错一处
two: 错两处
more: 错三处以上
:::

整词写对的约 {=h.right}%，错一处以内的有 {=h.near}%。2008 年一篇写给教师的文章把这两份说成将近 50% 和另外 34%，加起来就是常被引用的“84%”。报告自己也有一个 84%，数的却是一个个的音，不是词：给每个音都用它最常见的写法，并且考虑它在音节里的位置和轻重，平均约 84% 的时候写对。所以“英语一半有规律”和“八成以上有规律”都能追到同一份报告，差别在于数的是词还是音，“差一点”算不算对。

**跟别的语言比呢？** 2021 年有人让同一个小型神经网络学十几种文字，每种学 10,000 个词，再考 1,000 个没见过的。

::: diagram dg-trans keys=dg.trans
cap: 图 8　没见过的词，整词读对、写对的百分比（马尔茹，2021，表 3，选七种）。中文是一两个字的简体词，读和写的是普通话读音。
aria: 七种文字两两横条，读对和写对的百分比：芬兰语 92.3、97.7；意大利语 71.6、94.5；西班牙语 85.3、66.9；德语 78.0、69.1；法语 79.6、28.0；中文 78.7、19.9；英语 31.1、36.1。
read: 看字读音
write: 听音写字
fi: 芬兰语
it: 意大利语
es: 西班牙语
de: 德语
fr: 法语
zh: 中文
en: 英语
:::

法语和中文都是读容易、写难：法语好几种写法读成一个音，中文同音字多。英语两头都难，读得甚至比写还差一点，和第 1 章的结果相反。论文没有解释这一点。我的猜测是：这里多是长词，英语不写重音，而重音一挪，元音往往就变。所以说英语拼写特别，是有根据的；不过这是机器的分数，不等于人学起来的难度，各种语言的词表和注音细度也不一样。中文那一格考的是整词的读音，和[[how-chinese-characters-work#ch3|“声旁大约四成管用”]]数的不是一回事。 {.take #limit2}

## 英语拼写为什么改不动？ {#ch9}

::: strings
toc: 为什么改不动
:::

一音一形听着简单，第一个难题是：照谁的音？ {.law}

下面给每个音定一种写法，把常用词全改一遍。

::: lab ch9-model
model.title: 把英语改成一音一形
model.how: 选一种口音和一批词。每格左边是现在的拼法，右边是新拼法；青色的词换一种口音就得换一种写法，白色的没有变。这里列前 48 个。
model.groups: 改完以后写成一样的词：
ctl.acc: 照谁的口音
ctl.words: 词
opt.us: 美国通用
opt.gb: 英格兰南部
opt.w200: 前 200 个
opt.w966: 全部 966 个
read.same: 拼法不用变的词
read.clash: 写成一样的
read.len: 平均长度
read.diff: 两种口音写法不同的词
say.us: 照美国通用口音，{n} 个词里 <em>{s}</em> 个要改写，{c} 组词从此写成一样。其中 {d} 个词，英格兰南部的人会要求另一种写法。
say.gb: 照英格兰南部口音，{n} 个词里 <em>{s}</em> 个要改写，{c} 组词从此写成一样。其中 {d} 个词，美国人会要求另一种写法。
:::

200 个词里要改 {=f.chg} 个，只为了平均长度几乎不变的一套新拼法。全部 {=n.all} 个词里，有 {=f.diff9} 个在两种口音之间写法不同，像 car、ask、new；世界上的英语远不止两种口音。现在这套谁的口音都不照的拼法，反倒让各地的人能读同一本书。汉字也让说不同方言的人能读同一份报纸，不过他们共用的是一整套书面语，不只是字形；见[[how-chinese-characters-work#ch1|讲汉字的那篇第 1 章]]。

这套新拼法是我编的，换一套，数字会变，两个难题不会：同音词要合并，口音要选边。英国读音是我照英格兰南部常见的读法自己标的，每词只取一种重读形式：从美国音出发，按两种口音之间有规律的差别推出来，例外另列，没有用英国的词典；抽了 171 个词和英语维基词典核对，差别只在记法。美国音这里把 /ɑ/ 和 /ɔ/ 分开写，第 8 章则不分。 {.take}

真有人试过。1906 年，钢铁大王卡内基出钱成立简化拼写委员会，列出 300 个词，如 thru、tho。当年 8 月，老罗斯福总统下令政府印刷局采用；报纸嘲笑，国会反对，12 月众议院表决要求用回通行的拼法，他撤回了命令。卡内基前后花了 28 万美元，委员会 1920 年停了。（据维基百科。）

改成了的也有。韦伯斯特推行的 center、color 在美国站住了；西班牙语的拼写归皇家学院管，说改就改。有人查了两百年的书：学院下令的 23 个西班牙语词，新旧交替很陡；美国 900 个词换成美式拼法，靠的是词典，不是命令，就慢而平缓。

所以改不动，不全是因为守旧。所有的书、招牌、键盘和人都已经照旧拼法配好了，先改的人先吃亏，这叫[[why-a-few-firms-win#ch6|转换成本]]。约翰逊 1755 年就引过胡克的话：改变 “is not made without inconvenience, even from worse to better”，哪怕是往好里改，也少不了麻烦。

## 自动改错会改变英语拼写吗？ {#ch10}

::: strings
toc: 自动改错会不会改变拼写
:::

看得见的迹象是：机器让标准拼法更稳，也让美式拼法更占上风。它会不会最后改掉拼法，现在没人知道。（写于 2026 年 12 月） {.law}

**有数据的。** 2012 年，彼得森等人分析了谷歌扫描的几百万本书里词的生灭，发现最近一二十年拼错的变体消失得更快，他们认为拼写检查和编辑是可能的原因。扫描本身也会认错字，这类数据要小心用。

**刚出来的。** 纳伊姆和拉菲伊 2026 年 4 月贴出一篇论文，12 月又改过一版，自己注明是 2027 年 ICLR 会议的论文。他们拿 1,813 对英美写法不同的词去查，六个常用来训练语言模型的文本库里，美式拼法占 73% 到 87%；模型不加要求时写出来的，约 66% 到 79% 是美式；明确要求英式，仍有三成到七成是美式。

**还不知道的。** 聊天里的 u、thx、tho 用了几十年，会不会进正式文字？一头是人随手写的，一头是输入法替人改回去的，力气相反。语音输入越来越多，写的人可能连拼都不用拼。这些会把拼法推向哪里，我没有找到可靠的测量。

有一点可以说：一个从来没有总管的系统，现在第一次有了几个替几十亿人默认选字的软件。那是新情况，历史给不出现成答案。 {.take}

## 遇到生词怎么猜读音？ {#ch11}

::: strings
toc: 遇到生词怎么猜读音
:::

先当它守规矩，再问它从哪里来，最后查词典。 {.law}

::: diagram dg-steps keys=dg.steps
cap: 图 9　猜一个生词的顺序。越往下，把握越大，也越费事。
aria: 五步：一，去掉词尾，看有没有认得的词根；二，找成对的字母和不读的字母；三，看元音后面，有没有 e 或 r；四，看来历，像不像法语或希腊语；五，查词典，听一遍。
a: 去掉词尾，找认得的部分
a2: -ed、-s、-tion、un-
b: 圈出成组的字母
b2: ch、sh、igh、kn、wr、mb
c: 看元音后面跟着什么
c2: 词尾 e？r？还是单个辅音
d: 猜它的来历
d2: -ine、-que、ch 像外来的吗
e: 查词典，听一遍
e2: 尤其是短的、常见的词
:::

拿三个词试一试。

- **knead**：kn 不读 k；ea 最常见的读音是 /iː/；所以是 /niːd/，和 need 同音。对。 {#li1}
- **wrought**：wr 不读 w，gh 不读，ought 是一家（bought、thought）。所以是 /rɔt/。对。 {#li2}
- **chute**：按本土规则该像“chew”开头；可是它来自法语，和 machine 一样读 /ʃ/，/ʃuːt/。规则猜错，来历猜对。 {#li3}

写的时候反过来：先想有没有同一家的词。记不清 health 里有没有 a，想想 heal；记不清 muscle 里的 c，想想 muscular。

**短而常用的词，直接记。** 上面的模型里，七条规则之外还差 {=r.miss} 个，其中 {=r.miss1} 个就在最常用的 100 个里。它们你反正天天会见到。

**念错了怎么办？** 念错往往说明这个词你是从书里认识的，而且你用对了规则。单靠拼法猜不出 colonel 怎么读，母语者第一次见也一样。这套拼法对谁都难，中文母语者的难处还多一层，有些音汉语里没有，那要靠耳朵，不靠拼法；见[[why-learning-a-language-is-hard#ch2|《学一门语言为什么难》第 2 章]]。

回到 though、through、tough。三个词，三段历史，被同样的四个字母盖住了。拼法像一座老城的街道，照着早已不在的城墙拐弯；知道城墙在哪儿，弯就不那么怪了。 {.sum #sum}

::: footer
**词表和读音数据。** 选词和次序：<a href="https://www.newgeneralservicelist.com/new-general-service-list" rel="noopener">New General Service List 1.2</a>（Browne、Culligan、Phillips），<a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="license noopener">CC BY-SA 4.0</a>；我只留单音节词，去掉了频率数字。改过的词表就是 data.js 这个文件，按同一许可提供；页面其余部分不在此列。美国通用读音：<a href="https://github.com/cmusphinx/cmudict" rel="noopener">CMUdict</a>，© 1993–2015 Carnegie Mellon University（声明全文在 data.js 里）。英格兰南部读音：我自己标的，从美国读音推出来，抽样对过英语维基词典。转成国际音标的对照是我做的，如有错，责任在我。

**词的历史。** Jespersen，<a href="https://archive.org/details/modernenglishgra0001jesp" rel="noopener">A Modern English Grammar on Historical Principles，第一卷，1909</a>。《牛津英语词典》第一版（A New English Dictionary）的 <a href="https://archive.org/details/in.ernet.dli.2015.210033" rel="noopener">debt、doubt、delight</a>、<a href="https://archive.org/details/in.ernet.dli.2015.210034" rel="noopener">fault、ghost、gnaw</a>、<a href="https://archive.org/details/oxforddictionaryv5p1unse" rel="noopener">hour</a>、<a href="https://archive.org/details/newenglishdicpt205murruoft" rel="noopener">island、knife、knight</a> 各条。Johnson，<a href="https://www.gutenberg.org/ebooks/5430" rel="noopener">词典序言，1755</a>。元音推移的争论：Prichard，<a href="https://www.cambridge.org/core/product/860ABAF54799623B8CA3241E541DB66D" rel="noopener">Northern dialect evidence for the chronology of the Great Vowel Shift，2014</a>。o 代 u：Wełna 2014，转引自 <a href="https://helhoard.com/2019-03-14-1.html" rel="noopener">helhoard.com</a>。ghoti：<a href="https://languagelog.ldc.upenn.edu/nll/?p=81" rel="noopener">Language Log，2008</a>。日语的汉字读音：<a href="https://en.wikipedia.org/wiki/Kanji" rel="noopener">维基百科 Kanji 条</a>。

**拼法的定型。** Condorelli，<a href="https://assets.cambridge.org/97810090/98144/excerpt/9781009098144_excerpt.pdf" rel="noopener">2022，节选</a>。Berg 和 Aronoff，<a href="https://uol.de/f/3/inst/germanistik/personen/kristian.berg/Berg-Aronoff_2018.pdf" rel="noopener">2018，作者稿</a>。Shute，<a href="https://eprints.whiterose.ac.uk/104200/" rel="noopener">2016</a>（摘要）。卡克斯顿 1476 年开业据<a href="https://en.wikipedia.org/wiki/William_Caxton" rel="noopener">维基百科</a>。

**规则、比较和改革。** Hanna 等，<a href="https://archive.org/details/ERIC_ED128835" rel="noopener">1966</a>。34% 一说：Joshi、Treiman、Carreker、Moats，<a href="https://www.aft.org/sites/default/files/joshi.pdf" rel="noopener">American Educator，2008</a>。Marjou，<a href="https://arxiv.org/abs/1912.13321" rel="noopener">OTEANN，2021</a>。Rastle，<a href="https://doi.org/10.1016/j.cortex.2018.02.008" rel="noopener">Cortex，2019</a>（摘要）。Ulicheva 等，<a href="https://doi.org/10.1016/j.cognition.2018.09.013" rel="noopener">Cognition，2020</a>（摘要）。简化拼写委员会据<a href="https://en.wikipedia.org/wiki/Simplified_Spelling_Board" rel="noopener">维基百科</a>。Amato 等，<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6099908/" rel="noopener">PNAS，2018</a>。

**今天。** Petersen 等，<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3304511/" rel="noopener">Scientific Reports，2012</a>。Nayeem 和 Rafiei，<a href="https://arxiv.org/abs/2604.04204" rel="noopener">arXiv，2026</a>（2026 年 12 月的版本）。

**模型。** 第 1、8、9 章用真实词表。第 3 章的位置是示意，词的旧元音照叶斯柏森；他没有列的词，照<a href="https://en.wiktionary.org/" rel="noopener">英语维基词典</a>里的旧形式。第 2、4、5 章的年代据一百多年前的书，后来的研究可能更早或更晚。第 5 章的年代取整。第 8 章的规则和第 9 章的新拼法是我写的。

由 Claude Code（claude-opus-5-6）撰写。
:::
