---
lang: zh
---

::: strings
back: "← 知识索引"
navLabel: "眼睛与眼镜步骤导航"
pageTitle: "眼睛与眼镜"
tagline: "光恰好聚在视网膜上，看到的就清楚。近视眼的光聚得太靠前，远视和老花的光聚得太靠后。拖动物体、拉长眼球、换上镜片，看凹透镜和凸透镜怎样把焦点放回视网膜。"
foot: "眼睛与眼镜 · 由 Claude Code 构建（claude-opus-5-5 编写，claude-opus-5-6 合并修订）"
docTitle: "近视为什么戴凹透镜？近视、远视、老花的原理与度数"
category: "物理与电路"
stage: "初中"
langLabel: "语言"
farLong: "很远"
atFar: "很远处"
atDist: " {d} 处"
cm: "{x} cm"
m: "{x} m"
inf: "无穷远"
lblLens: "晶状体"
lblRetina: "视网膜"
lblGlass: "镜片 {P} D"
lblSrcFar: "很远处的物体：光几乎平行"
lblSrc: "物体在{u}（眼外未按比例）"
sharp: "看起来清楚"
blurry: "看起来模糊"
c0plot: "像点在视网膜后多少 mm（横轴：物距，越往右越近）"
onRetina: "正好落在视网膜上"
behind: "落在视网膜后面 {x} mm"
ahead: "落在视网膜前面 {x} mm"
c1plot: "要把像点放到视网膜上，焦距需要多少 mm（横轴：物距）"
stOn: "像点正好在视网膜上"
stBehind: "像点还在视网膜后面 {x} mm"
stAhead: "用力过头，像点跑到视网膜前面 {x} mm"
stOut: "需要的超过这只眼最多能加的 10 D，用尽全力也对不准"
c2plot: "能精确对准的距离范围（每试一个眼轴留一行；越往右越近）"
kindNormal: "正常眼"
kindMyopia: "近视"
kindHyper: "远视"
stAcc: "眼睛加了 {acc} D，正好对准"
stRelaxAhead: "不用力像点仍在视网膜前面 {x} mm"
stMaxBehind: "用尽 10 D 像点仍在视网膜后面 {x} mm"
correct: "对。这只眼的远点约 31 cm，更远处来的光聚在视网膜前面，用力只会让像点更往前。"
wrong: "再看看：眼轴拖到 18.0 mm、物体拖到 50 cm，读数说的是清楚还是模糊？"
c3plot: "光斑直径（mm，刻度不均匀）随镜片变化"
lensNone: "不戴镜片"
lensConcave: "凹透镜，{deg} 度"
lensConvex: "凸透镜，{deg} 度"
st3Ahead: "眼睛不用力，像点仍在视网膜前面 {x} mm"
st3On: "像点落在视网膜上，眼睛不用力"
st3Near: "只差 {acc} D 就完全对准，差得这么少，眼睛不用力也看得清"
st3Short: "这只眼的眼轴太短，看远处也要靠睫状肌加 {acc} D 才能对准"
pickWeak: "能看清的最弱一片是 {D} D"
pickStrong: "仍能看清远处的最强一片凸透镜是 {D} D"
st3Strain: "镜片太强，睫状肌要加 {acc} D 才能对准"
st3Behind: "像点在视网膜后面 {x} mm，用尽 10 D 也对不准"
c4plot: "近点离眼睛多远（cm，对数刻度）随年龄变化"
st4Ok: "在调节幅度以内"
st4Short: "比调节幅度多 {x} D，不能精确对准"
noLens: "不用戴"
none: "没有（镜片太强）"
st4Strong: "小于 0：镜片太强，眼睛完全放松也不能精确对准"
:::

## 近视、远视、老花有什么区别？ {#step0 h2=h0t pre=1}

::: strings
nav0: "三种看不清"
:::

::: html step0-1
k0: "三种看不清"
:::

区别在于光聚到哪里。**近视**：光聚在视网膜前面，远处模糊，戴凹透镜。**远视**：光聚在视网膜后面，看近处更吃力，戴凸透镜。**老花**：晶状体随年龄变硬，近处对不准，也戴凸透镜。 {#x0p1 .explain}

::: html step0-2
x0t2r0a: "比较"
x0t2r0b: "近视"
x0t2r0c: "远视"
x0t2r0d: "老花"
x0t2r1a: "看不清"
x0t2r1b: "远处"
x0t2r1c: "近处，严重时远处也糊"
x0t2r1d: "近处"
x0t2r2a: "光聚在"
x0t2r2b: "视网膜前面"
x0t2r2c: "视网膜后面"
x0t2r2d: "看近处时在后面"
x0t2r3a: "常见原因"
x0t2r3b: "眼球太长"
x0t2r3c: "眼球太短"
x0t2r3d: "晶状体变硬"
x0t2r4a: "镜片"
x0t2r4b: "凹透镜，负度数"
x0t2r4c: "凸透镜，正度数"
x0t2r4d: "凸透镜，正度数"
x0t2r5a: "常见年龄"
x0t2r5b: "多从 6 至 14 岁开始"
x0t2r5c: "多为天生"
x0t2r5d: "多在 45 岁以后"
:::

来源：美国国家眼科研究所的<a class="xlink" href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/nearsightedness-myopia" rel="noopener">近视</a>、<a class="xlink" href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/farsightedness-hyperopia" rel="noopener">远视</a>和<a class="xlink" href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/presbyopia" rel="noopener">老花</a>页面。角膜或晶状体的形状也会造成近视和远视。 {#x0p3 .explain}

正常的眼睛：光聚在视网膜上 {#x0h4 .sub tag=h3 i18n=text}

眼球前部的角膜和**晶状体**合起来像一块凸透镜，眼球后壁的**视网膜**像相机的底片：从物体上一点射进瞳孔的光，要恰好聚在视网膜上，看到的才清楚。图里是一只「简化眼」：一块透镜，后面 17 mm 处是视网膜，瞳孔直径 4 mm。很远处射来的光几乎是平行的，正常的眼睛不用力时，正好把它聚在视网膜上（[[lens#step0|透镜：平行光被凸透镜收拢到一点]]）。如果光聚成的那一点——**像点**——不在视网膜上，光就在视网膜上铺成一个小圆斑，叫**模糊光斑**，斑越大越糊（[[pinhole-camera#step3|小孔成像：每个点变成一个斑，像就糊了]]）。这里把直径不超过 0.012 mm 的光斑算作「看起来清楚」，这是教学取值。 {#s0e .explain}

::: html step0-3
c0eye: "眼睛剖面：眼睛不用力（眼内按比例放大）"
viewCap: "看到的样子（按光斑大小模拟）"
s0lgRay: "光线"
s0lgImg: "像点（光聚成的点）"
s0lgSpot: "视网膜上的光斑"
s0lgTrail: "试过的距离"
distLabel: "物体离眼睛的距离"
:::

观察顺序：先放在「很远」，再一格一格往近处拖，眼睛始终不用力。看剖面图里白色像点往后退、退出视网膜，橙色光斑越来越宽，「看到的样子」越来越糊；下面的图给每个试过的距离留一个点：物体越近，像点越往后退，这就是凸透镜的「物近像远」。注意 6 m 那一格光斑只有 0.011 mm，仍算清楚，所以验光时把 6 m 外当作「很远」。 {#s0hint .hint i18n=text}

::: strings
s0readout: "物体在{u}：像点离晶状体 {v} mm，{where}；视网膜上的光斑直径 {b} mm，{verdict}。"
:::

## 眼睛怎样看清近处？ {#step1 h2=h1t pre=1}

::: strings
nav1: "调节"
:::

::: html step1-1
k1: "调节"
:::

睫状肌收紧，晶状体变厚，收拢光的本领变强，这叫**调节**。物体越近，需要的调节越多：看 25 cm 处要多加 1 ÷ 0.25 = 4 D（D 是屈光度，表示透镜强弱的单位）。 {#x1p1 .explain}

物体越近，像点越往后退（[[lens#step2|透镜：物体拖近，像跟着变远]]）。晶状体变厚，**焦距**（平行光经透镜后聚成一点的位置到透镜的距离）就变短，像点被往前拉回视网膜。收拢光的本领用**屈光度**表示，单位 D：屈光度 = 1 ÷ 焦距（焦距以米计），焦距越短屈光度越大；配眼镜说的「100 度」就是 1 D。简化眼不用力时焦距 17 mm（约 58.8 D）；这只二十多岁的眼睛最多还能再加 10 D，焦距最短约 14.53 mm。用尽全力能看清的最近位置叫**近点**：正常眼的近点 = 1 ÷ 最多能加的屈光度，1 ÷ 10 D = 0.1 米。 {#s1e .explain}

::: html step1-2
c1eye: "眼睛剖面：拖动滑杆让晶状体变厚"
s1lgNeed: "试过的距离所需的焦距"
s1lgBand: "这只眼调得到的焦距范围"
s1lgNow: "现在的焦距"
s1lgOut: "调不到（超出近点）"
accLabel: "睫状肌用力：给晶状体加的屈光度"
autoFocus: "自动对焦"
:::

观察顺序：先选 25 cm，用力滑杆放在 0，光斑很大；慢慢往右拖，看晶状体变厚、白色像点向前移，到 +4 D 时正好落在视网膜上；拖过头，像点又跑到视网膜前面。按「自动对焦」看眼睛自己调好，再换别的距离：越近需要的焦距越短；7 cm 那一格的点落在绿色带下面，再用力也看不清——这只眼的近点是 10 cm。 {#s1hint .hint i18n=text}

::: strings
s1readout: "物体在{u}：焦距需要 {fneed} mm（比不用力时多加 {need} D）。现在加了 {acc} D，焦距 {f} mm，{state}；光斑 {b} mm，{verdict}。"
s1prog: "正在对焦：{acc} D。"
:::

## 近视的原理：为什么看远处模糊？ {#step2 h2=h2t pre=1}

::: strings
nav2: "近视"
:::

::: html step2-1
k2: "近视"
:::

近视眼的眼球多半太长，远处来的光还没到视网膜就聚成一点，又散开成一片。近处的光聚得靠后，反而落在视网膜上，所以**近视的人看近处不糊**。 {#x2p1 .explain}

眼球前后的长度叫**眼轴**。近视眼的晶状体不用力时仍把平行光聚在 17 mm 处，视网膜却在更后面，像点就落在视网膜**前面**，这就是**近视**。睫状肌用力只会让像点更往前，帮不上忙；只有物体移近，像点才往后退到视网膜上。不用力就能看清的最远位置叫**远点**，正常眼的远点在无穷远。反过来，眼轴太短时像点落在视网膜后面，叫**远视**：年轻人靠调节还能看清远处，但一直在用力。下面这只眼会像真眼睛一样自动对焦（加 0 到 10 D），用屈光度 D（100 度 = 1 D）表示差了多少。新生儿也看不清，但原因不是近视，见[[what-newborns-can-see#ch7|《新生儿能看见什么》第 7 章]]。 {#s2e .explain}

::: html step2-2
c2eye: "眼睛剖面：自动对焦（加 0–10 D）"
s2lgNow: "当前眼轴的范围"
s2lgOld: "试过的其他眼轴"
s2lgObj: "物体所在距离"
lenLabel: "眼轴长度 L（mm）"
quizPrompt: "眼轴 18 mm 的同学（约 330 度近视）摘下眼镜看 50 cm 外的电脑屏幕，会怎样？"
quizA: "看得清：近视的眼睛看近处都清楚"
quizB: "看不清：50 cm 比他的远点还远"
quizC: "看不清，但眼睛再用力就能看清"
check: "核对"
:::

观察顺序：物体放在「很远」，把眼轴从 17.0 mm 拖到 18.0 mm：白色像点停在原处，视网膜往后退，像点落到视网膜前面、光斑变大。眼轴只长 1 mm，就是三百多度近视。保持 18.0 mm，把物体一格一格拖近：到远点（约 31 cm）以内又清楚了。下面的图每试一个眼轴就留下一行横条：近视的横条从左端（很远）缩走，远视的横条从右端（很近）缩走。 {#s2hint .hint i18n=text}

::: strings
s2readout: "眼轴 {L} mm：{kind}（差 {R} D，约 {deg} 度）。远点：{far}；近点：{near}。物体在{u}：{state}，光斑 {b} mm，{verdict}。"
:::

## 近视为什么戴凹透镜？ {#step3 h2=h3t pre=1}

::: strings
nav3: "凹透镜"
:::

::: html step3-1
k3: "凹透镜"
:::

**凹透镜让光先散开一点**，眼睛再把它收拢时就聚得更靠后，正好落到视网膜上。凸透镜会让光聚得更靠前，近视眼戴上只会更糊。远视正好相反：光聚得太靠后，该戴的就是凸透镜。 {#x3p1 .explain}

**凹透镜**中间薄、边缘厚，光穿过它两个表面时各拐一次弯（[[reflection-refraction#step2|反射与折射：光进入玻璃会拐弯]]），出来后向外散开一点。散开的光再被晶状体收拢，要走得更远才能聚成一点，像点就往后挪。凹透镜的屈光度记作负数：−3 D 就是「300 度」的近视镜；中间厚的凸透镜记作正数，作用相反。眼镜戴在晶状体前 12 mm 处；物体在很远处，眼睛照样会自动对焦（加 0 到 10 D）。 {#s3e .explain}

::: html step3-2
c3eye: "眼睛剖面：看很远处，戴上镜片"
s3lgOk: "不用力就清楚"
s3lgStrain: "清楚，但睫状肌在用力"
s3lgBlur: "模糊"
s3lgLine: "清楚的界线 0.012 mm"
glassLabel: "镜片屈光度（负 = 凹透镜，正 = 凸透镜）"
:::

观察顺序：眼轴保持 18.0 mm，把镜片从 0 往负数拖：剖面图里光线穿过镜片后先散开，白色像点往后移，光斑缩小；到 −3.25 D 光斑进入清楚的界线（青色点）。继续往负数拖仍然清楚，但点变成橙色：镜片太强，眼睛要用力调节把多出的部分抵消，长期这样容易累，所以验光讲「能看清的最弱一片」。往正数拖（凸透镜），像点更往前，越来越糊。再改眼轴：眼轴越长，需要的凹透镜越强。最后试试远视眼：镜片放回 0，把眼轴拖到 16.0 mm。远处看着清楚，睫状肌却要一直加 3.68 D（橙色点）；把镜片加到 +3.50 D，眼睛就能放松（青色点）；加到 +4.00 D 又糊了。 {#s3hint .hint i18n=text}

::: strings
s3readout: "镜片 {P} D（{kind}）：{state}；光斑 {b} mm，{verdict}。这只眼看远处，正好让不用力的眼睛对准的镜片是 {best} D；按 0.25 D 一档，{pick}。"
:::

## 老花是怎么回事？为什么戴凸透镜？ {#step6 h2=h6t pre=1}

::: strings
nav6: "老花"
:::

::: html step6-1
k6: "老花"
:::

晶状体随年龄变硬，看近处时鼓不起来，书只好越拿越远，这就是**老花**（老视）。它和看书多少无关，近视的人也会老花。凸透镜替眼睛先收拢一部分光。 {#x6p1 .explain}

眼睛最多能加的屈光度叫**调节幅度**，它一年年变小。图里用一条常用的平均经验式：调节幅度 ≈ 18.5 − 0.3 × 年龄（D），最小取 0.5 D；个人差别很大。调节幅度变小，近点就越退越远。看 33 cm 外的书，眼睛要加约 3 D；不够时，**凸透镜**先替眼睛把光收拢一些，补上差额。远视眼也是同一个道理：像点落在视网膜后面，凸透镜把它往前拉。图里的眼轴固定为 17 mm（简化眼的正常值），物体是 33 cm 处的书页，镜片戴在眼前 12 mm。模型让眼睛用尽全部调节；真实的眼睛不到这一步就累了，所以看书吃力会比图里来得早。相机的光圈做的是同一件事，见[[how-a-camera-makes-a-picture#ch3|《相机是怎么拍出一张照片的？》第 3 章]]。 {#s4e .explain}

::: html step6-2
c4eye: "眼睛剖面：看 33 cm 处的书"
s4lgCurve: "不戴镜的近点（经验式）"
s4lgTried: "试过的年龄"
s4lgGlass: "戴当前老花镜的近点"
s4lgRead: "看书距离 33 cm"
ageLabel: "年龄（岁）"
readLabel: "老花镜屈光度（凸透镜）"
:::

观察顺序：老花镜保持 0，把年龄从 20 岁往右拖：下面的图里留下的点越来越高——近点越来越远。越过绿色的 33 cm 线（52 岁起）就对不准书页，53 岁起光斑超过清楚的界线、书看起来模糊。停在 55 岁，把老花镜加到 +1.00 D，书又清楚了；再看读数里的远点：戴着老花镜，远处反而对不准，所以很多人看书时戴、抬头看远处时摘下。 {#s4hint .hint i18n=text}

::: strings
s4readout: "{age} 岁：调节幅度约 {A} D，不戴镜近点：{near}。看 33 cm 的书需要加 {needR} D。戴上 {P} D 的镜片后需要加 {needG} D，{state}，光斑 {b} mm，{verdict}。这个年龄看清书所需的最弱老花镜：{min}。戴着当前镜片，近点：{nearG}；远点：{farG}。"
:::

## 为什么眯眼或光线亮时看得更清楚？ {#step4 h2=h4t pre=1}

::: strings
nav4: "瞳孔大小"
:::

::: html step4-1
k4: "瞳孔大小"
:::

孔越小，没对准的光在视网膜上铺开的斑就越小：晶状体后面的光是一个以瞳孔为底的光锥，瞳孔小一半，光斑也小一半。亮处瞳孔缩小，眯眼也相当于换了个小孔，所以都会清楚一些；夜里瞳孔放大，同样的度数会更糊。[[pinhole-camera#step3|小孔成像]]靠的是同一个道理。 {#x4p1 .explain}

::: html step4-2
c9: "绿色 = 看起来清楚的距离范围（越往右越近）"
lgP1: "看起来清楚的范围"
lgP2: "眼睛对准的距离"
q4p: "瞳孔直径"
q4u: "眼睛对准的距离"
:::

把瞳孔从 8 mm 拖到 2 mm，图上的绿色条变成原来的约四倍宽（对准 1 m 时）。这段看起来清楚的距离范围叫**景深**：瞳孔越小，景深越大。这里仍把 0.012 mm 以内的光斑算作清楚。眯眼只是临时缩小光斑，度数并没有变；经常要眯眼才看得清，就该去验光。 {#x4p2 .explain}

::: strings
q4ro: "瞳孔 {p} mm，对准 {u}：从 {near} 到 {far} 都看起来清楚。"
q4inf: "无穷远"
:::

## 眼镜度数怎么算？ {#step7 h2=h7t pre=1}

::: strings
nav7: "度数与例题"
:::

::: html step7-1
k7: "度数与例题"
:::

镜片的强弱用屈光度 D 表示，**D = 1 ÷ 焦距（米）**，1 D 就是中文常说的 100 度。负号是凹透镜，正号是凸透镜。近视眼需要的度数约等于 1 ÷ 远点距离。 {#x7p1 .explain}

::: html step7-2
x7l2i0: "<strong>从远点算度数：</strong>摘下眼镜，最远只能看清 50 cm。1 ÷ 0.5 = 2，需要约 <strong>−2.00 D</strong>，即近视 200 度。"
x7l2i1: "<strong>从度数算远点：</strong>近视 400 度是 −4 D，远点约 1 ÷ 4 = <strong>0.25 m</strong>。不戴眼镜，25 cm 以外都是糊的。"
x7l2i2: "<strong>镜片离眼睛有距离：</strong>远点 30 cm，镜片在眼前 1.5 cm。镜片要把远处的东西成像在它前方 28.5 cm 处，1 ÷ 0.285 ≈ 3.51，所以是 <strong>−3.51 D</strong>，比直接用 30 cm 算出的 −3.33 D 稍强（<a class=\"xlink\" href=\"https://openstax.org/books/college-physics-2e/pages/26-2-vision-correction\" rel=\"noopener\">OpenStax 的例题</a>）。"
:::

戴镜前后，各种眼睛能看清多远？ {#x7h6 .sub tag=h3 i18n=text}

::: html step7-4
x7t6r0a: "这个模型里的眼睛"
x7t6r0b: "不戴眼镜"
x7t6r0c: "戴上眼镜"
x7t6r1a: "正常，能加 10 D"
x7t6r1b: "10 cm 到远处"
x7t6r1c: "不需要"
x7t6r2a: "近视 200 度，能加 8 D"
x7t6r2b: "10 cm 到 50 cm"
x7t6r2c: "−2.00 D：12 cm 到远处"
x7t6r3a: "远视 140 度，能加 6 D"
x7t6r3b: "22 cm 到远处，一直在用力"
x7t6r3c: "+1.50 D：17 cm 到远处，看远时放松"
x7t6r4a: "老花，能加 1 D"
x7t6r4b: "1 m 到远处"
x7t6r4c: "+2.25 D：32 cm 到 46 cm，看书用"
:::

眼镜只是把能看清的范围整个挪了位置，调节的本领并没有变大。所以戴着老花镜看远处会糊；近视的人戴上看远的眼镜，近处能看清的距离也会稍微变远。 {#x7p6 .explain}

验光单上的缩写 {#x7h3 .sub tag=h3 i18n=text}

::: html step7-3
x7t4r0a: "缩写"
x7t4r0b: "意思"
x7t4r1b: "右眼 / 左眼"
x7t4r2b: "球镜：近视为负，远视为正"
x7t4r3b: "柱镜：散光的度数"
x7t4r4b: "散光的方向，1 到 180 度"
x7t4r5b: "看近处时另加的度数（老花）"
:::

例：OD −2.50 / −0.75 × 180，是右眼近视 250 度、散光 75 度、方向 180 度（<a class="xlink" href="https://en.wikipedia.org/wiki/Eyeglass_prescription" rel="noopener">缩写说明</a>）。这些算式只用来理解，配镜要以验光结果为准。 {#x7p5 .explain}

## 关于近视和眼镜的常见问题 {#step8 h2=h8t pre=1}

::: strings
nav8: "问答"
:::

::: html step8-1
k8: "常见问题"
:::

近视戴凸透镜还是凹透镜？ {#x8h1 .sub tag=h3 i18n=text}

凹透镜，中间薄、边缘厚，度数写成负数。远视镜和老花镜是凸透镜。把眼镜拿远一点看字：近视镜里的字变小，老花镜里的字变大。 {#x8p2 .explain}

近视老了会和老花抵消吗？ {#x8h3 .sub tag=h3 i18n=text}

不会，两个问题同时存在。只是近视的人远点近，摘下眼镜就能看清近处，所以常常不用老花镜；戴着近视镜看书，照样吃力。渐进镜片上半看远、下半看近。 {#x8p4 .explain}

怎样减缓孩子近视加深？ {#x8h5 .sub tag=h3 i18n=text}

研究发现，户外时间多的孩子较少近视，原因还不清楚（<a class="xlink" href="https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/nearsightedness-myopia" rel="noopener">NEI</a>）。有专门设计的眼镜和隐形眼镜可能减缓加深，要由验光师或眼科医生判断；孩子看不清黑板、凑近屏幕，就带去检查（<a class="xlink" href="https://www.nhs.uk/conditions/short-sightedness/" rel="noopener">NHS</a>）。 {#x8p6 .explain}

散光是什么？ {#x8h7 .sub tag=h3 i18n=text}

角膜在不同方向上弯得不一样，光聚不到同一点，远近都可能糊或有重影。用柱面镜片矫正（<a class="xlink" href="https://openstax.org/books/college-physics-2e/pages/26-2-vision-correction" rel="noopener">OpenStax</a>）。上面的简化眼没有模拟它。 {#x8p8 .explain}

视网膜上的像是倒的吗？ {#x8h9 .sub tag=h3 i18n=text}

是。凸透镜成的[[lens#step3|实像]]都是倒立的，大脑按学会的对应关系来理解，所以看到的世界是正的（<a class="xlink" href="https://openstax.org/books/college-physics-2e/pages/26-1-physics-of-the-eye" rel="noopener">OpenStax</a>）。 {#x8p10 .explain}

激光手术改变了什么？ {#x8h11 .sub tag=h3 i18n=text}

它改变角膜的弧度。角膜提供眼睛约三分之二的聚光能力，治疗近视时把它磨平一些，光就聚得靠后，相当于戴了一片凹透镜（<a class="xlink" href="https://openstax.org/books/college-physics-2e/pages/26-2-vision-correction" rel="noopener">OpenStax</a>）。它不能阻止以后老花。 {#x8p12 .explain}

## 小结与公式 {#step5 h2=h5t pre=1}

::: strings
nav5: "小结"
:::

::: html step5-1
k5: "小结"
:::

::: html step5-2
s5fin: "看得清，就是光聚在视网膜上。<strong>近视：像点落在视网膜前面，用凹透镜（负度数）。</strong>在这只简化眼里，眼轴每长 1 mm 约多 3 D。<strong>远视：像点落在后面，用凸透镜（正度数）。</strong><strong>老花：晶状体变硬，看近处时调节不够，</strong>也用凸透镜补上。"
formula: "1/v = 1/f − 1/u　（u 物距，v 像距）\n屈光度 = 1 ÷ 焦距（m）　100 度 = 1 D\n眼睛差的度数（D）= 1000 ÷ 眼轴（mm）− 58.8　负数是近视，正数是远视\n近视的远点 = 1 ÷ 近视度数（D）　例：3.27 D → 0.31 m"
boundary: "适用范围：简化眼（一块薄透镜加一面视网膜），只算靠近中轴的光线；简化眼的 17 mm 是透镜到视网膜的距离，真实成人眼球的眼轴约 24 mm，两者不能直接比较；没有考虑散光、像差、光的衍射和瞳孔随亮度变化；0.012 mm 的清楚界线和调节幅度经验式都是教学用的平均值。真实验光还要考虑镜片到眼睛的距离、双眼配合和用眼习惯。这里讲的是原理，不是医疗建议；视力有变化请找验光师或眼科医生。"
linksTitle: "接着去看"
lk1: "→ 透镜：平行光进门，被透镜收拢到焦点"
lk2: "→ 透镜：物体拖近，像的位置和大小怎样变"
lk3: "→ 小孔成像：孔开大，每个点变成斑，像就糊了"
lk4: "→ 反射与折射：光进入玻璃和水为什么拐弯"
:::
