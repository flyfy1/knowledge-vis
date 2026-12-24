---
lang: zh
---

::: strings
docTitle: 语音与音位 · 从口腔到对立
back: ← 知识索引
pageTitle: 语音与音位 · 从口腔到对立
tagline: 把“听起来像什么”拆成三层：发音动作、音位对立、语境中的实际变体。拖动、点击、替换，观察一个细小的特征怎样改变意义。
foot: knowledge.integ.life · 语音与音位 Phonology — 一步一交互系列
:::

## 同一个声道，改变一个开关就换了音 {#step0 h2=s0t}

::: strings
nav0: 0 发音动作
:::

第 0 步 · 发音动作 {#s0k .step-kicker i18n=text}

这一层问：**发音器官**怎样把气流塑形成一个音？点选下面的音，观察舌头、嘴唇、声带和气流箭头。**清/浊**不是“音量大小”，而是声带是否振动。 {#s0e .explain}

::: html step0-1
mouthLabel: 口腔侧视图 · 舌位与声带
featuresTitle: 特征面板
:::

先看动作再记符号：**发音部位**说“在哪里”，**发音方式**说“怎样阻挡气流”，**清浊**说“声带是否振动”。同一个特征可以在很多语言里形成对立。 {#s0hint .hint}

::: html step0-2
next: 继续：寻找最小对立 ↓
:::

## 只改一个特征，词义就能换轨 {#step1 h2=s1t}

::: strings
nav1: 1 音位对立
:::

第 1 步 · 音位对立 {#s1k .step-kicker i18n=text}

两个词只差一个音、意义却不同，这组词叫**最小对立**（minimal pair）。切换词对，找出哪一个特征变了；下方连线把“声音差异”对应到“意义差异”。小时候听过的音，长大后还分得出来吗？见[[how-a-home-language-gets-lost#ch1|《母语会忘吗》第 1 章]]。 {#s1e .explain}

::: html step1-1
:::

音位不是某一次录音的“声音颗粒”，而是能在这门语言里**区分意义的抽象类别**。/p/ 与 /b/ 的清浊差异，在 pat/bat 中有区分作用。 {#s1hint .hint}

::: html step1-2
next2: 继续：拆开一个音节 ↓
:::

## 音节不是一团声音：它有可见的槽位 {#step2 h2=s2t}

::: strings
nav2: 2 音节骨架
:::

第 2 步 · 音节骨架 {#s2k .step-kicker i18n=text}

选择一个词，再点它的音段。一个典型音节由**起首**、**核**、**韵尾**组成：核是必需的峰值，另外两格可以为空。外语里的音为什么有时听不出差别，见[[why-learning-a-language-is-hard#ch2|《学会一门外语要多久，成年人为什么学得慢》第 2 章]]。 {#s2e .explain}

::: html step2-1
onset: 起首 Onset
nucleus: 核 Nucleus
coda: 韵尾 Coda
onsetLegend: 起首：核之前的辅音
nucleusLegend: 核：音节的峰值
codaLegend: 韵尾：核之后的辅音
:::

“音节”是结构，不只是时长。英语 splash 的 /spl/ 都在核 /æ/ 前面，所以一起属于起首；/ʃ/ 在核后，属于韵尾。点击音段，让结构和解释同步出现。 {#s2hint .hint}

::: html step2-2
next3: 继续：看语境怎样改写表面音 ↓
:::

## 规则把同一个后缀，送到不同的表面位置 {#step3 h2=s3t}

::: strings
nav3: 3 语境变体
:::

第 3 步 · 语境变体 {#s3k .step-kicker i18n=text}

选择词根的末音，观察英语复数后缀的**同化**。底层后缀可记作 /s/ 或 /z/；在浊音后，声带状态会把它实现为 [z]，在清音后实现为 [s]。相邻的音这样互相拉扯，时间长了会让整个语言的读音成规律地改变，见[[how-languages-change#ch2|《语言为什么会变》第 2 章]]。英语复数读音有两种，却都写成 s，见[[why-english-spelling-is-strange#ch7|《英语单词为什么不按发音拼写》第 7 章]]。 {#s3e .explain}

::: html step3-1
rootLabel: 词根最后一个音
root_cat: cat /k/（清音）
root_dog: dog /g/（浊音）
suffixLabel: 复数后缀的底层形式
suffix_s: /s/
suffix_z: /z/
replay: ▶ 重放规则
:::

方括号 [ ] 记录**实际发出的表面音**，斜线 / / 记录音位类别。规则没有创造新词义，只让相邻音段在语境中更容易连贯发音。 {#s3hint .hint}

::: html step3-2
next4: 继续：自测 ↓
:::

::: strings
underlying: 底层：
assimilation: 浊音同化：
surface: 表面：
plural_cat: cats
plural_dog: dogs
ruleClear: 清音后保留 [s]；浊音后变为 [z]。
q1: 哪一组是最小对立？
q1a: pat / bat
q1b: cat / cats
q1c: splash / spring
q1ok: 正确：只改变 /p/ ↔ /b/ 的清浊，词义也随之改变。
q1no: 再看一眼：最小对立要求只差一个音位，并且意义不同。
q2: 在 splash 中，/æ/ 属于哪个槽位？
q2a: 起首 Onset
q2b: 核 Nucleus
q2c: 韵尾 Coda
q2ok: 正确：/æ/ 是音节的响度峰值，所以是核。
q2no: 提示：先找音节的峰值，再判断前后的辅音。
q3: 浊音 /g/ 后，复数后缀 /s/ 通常实现为？
q3a: [s]
q3b: [z]
q3c: [ʃ]
q3ok: 正确：相邻浊音让后缀也带上声带振动，实现为 [z]。
q3no: 提示：看第 3 步，先问词根末音的声带状态。
correct: "✓ "
wrong: "✗ "
:::

## 把“特征 → 对立 → 变体”说完整 {#step4 h2=s4t}

::: strings
nav4: 4 自测
:::

第 4 步 · 自测 {#s4k .step-kicker i18n=text}

先独立作答，再看反馈。每道题只考一个关键关系：哪一项是最小对立、哪一个槽位是音节核、哪个后缀表面音受浊音同化。 {#s4e .explain}

::: html step4-1
newQuiz: 换一道题
takeawayTitle: 三句话带走
take1: **发音动作**描述身体怎样做；特征束把动作压缩成可比较的标签。
take2: **音位对立**描述哪些差异能区分意义；最小对立把抽象类别钉在词义上。
take3: **语境变体**描述同一类别在邻近音影响下怎样落地；/ / 与 [ ] 的层级不要混。
:::

::: strings
sound_p: 双唇清塞音
sound_b: 双唇浊塞音
sound_m: 双唇鼻音
sound_t: 齿龈清塞音
sound_s: 齿龈清擦音
place: 发音部位
manner: 发音方式
voicing: 清浊
voiced: 浊音 · 声带振动
voiceless: 清音 · 声带不振动
place_bilabial: 部位：双唇
place_alveolar: 部位：齿龈
manner_stop: 方式：塞音（先完全阻断）
manner_nasal: 方式：鼻音（气流走鼻腔）
manner_fricative: 方式：擦音（狭缝摩擦）
airflow: 气流
voicingOn: 声带在振动
voicingOff: 声带静止
listenHint: 点选其他音，比较只改一个特征的路径。
pair_pb: pat ↔ bat
pair_ss: sip ↔ zip
pair_tt: tea ↔ key
pair_mm: map ↔ nap
word_pat: pat
word_bat: bat
word_sip: sip
word_zip: zip
word_tea: tea
word_key: key
word_map: map
word_nap: nap
contrastFeature: 变化的特征
meaningA: 轻拍
meaningB: 蝙蝠
meaningSip: 啜饮
meaningZip: 拉链
meaningTea: 茶
meaningKey: 钥匙
meaningMap: 地图
meaningNap: 小睡
word_cat: cat
word_splash: splash
word_spring: spring
catExplain: cat = /k/ + /æ/ + /t/：起首、核、韵尾各一格。
splashExplain: splash = /spl/ + /æ/ + /ʃ/：三个辅音一起站在核前。
springExplain: spring = /spr/ + /ɪ/ + /ŋ/：起首很长，但核仍只有一个。
:::
