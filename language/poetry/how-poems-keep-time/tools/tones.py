"""Builds data.js: ten poems with a modern tone and a rhyme-book class for every character.
Usage: python3 tones.py <guangyun.csv> <pingshui.wiki.txt> <out data.js>
  guangyun.csv: nk2028/tshet-uinh-data, 韻書/廣韻.csv (CC0 1.0)
  pingshui.wiki.txt: raw wikitext of 平水韻 at zh.wikisource.org (a 13th-century book; transcription CC BY-SA 4.0)
Every class used must be listed for the character in at least one of the two books; the script stops otherwise.
Columns in LINES: simplified, pinyin with tone number, class used here (P level, S rising, Q departing, R entering).
A class followed by * was picked by hand because the books give both a level and an oblique reading."""
import csv, re, sys, json, collections
gy = collections.defaultdict(set)
for r in csv.DictReader(open(sys.argv[1], encoding='utf8')):
    for c in re.sub(r'[｛｝［］〈〉]', '', r['字頭'] or ''):
        if r['音韻地位']: gy[c].add('PSQR'['平上去入'.index(r['音韻地位'][-1])])
ps = collections.defaultdict(set); cur = None; heads = 0
for l in open(sys.argv[2], encoding='utf8'):
    m = re.match(r"^'*(上平聲|下平聲|上聲|去聲|入聲).*?\{\{\+\+\|(.)\}\}", l)
    if m: cur = {'上平聲': 'P', '下平聲': 'P', '上聲': 'S', '去聲': 'Q', '入聲': 'R'}[m[1]]; ps[m[2]].add(cur); heads += 1; continue
    if l.startswith('='): cur = None; continue
    if cur:
        for c in re.sub(r'\{\{.*?\}\}|<.*?>|【.】', '', l):
            if ord(c) >= 0x3400: ps[c].add(cur)
assert heads == 106, heads
TEXT = [
 ('guanque', '登鹳雀楼', '王之涣', '白日依山盡 黃河入海流 欲窮千里目 更上一層樓',
  '白bai2R 日ri4R 依yi1P 山shan1P 尽jin4S 黄huang2P 河he2P 入ru4R 海hai3S 流liu2P 欲yu4R 穷qiong2P 千qian1P 里li3S 目mu4R 更geng4Q* 上shang4S 一yi1R 层ceng2P 楼lou2P'),
 ('jiande', '宿建德江', '孟浩然', '移舟泊煙渚 日暮客愁新 野曠天低樹 江清月近人',
  '移yi2P 舟zhou1P 泊bo2R 烟yan1P 渚zhu3S 日ri4R 暮mu4Q 客ke4R 愁chou2P 新xin1P 野ye3S 旷kuang4Q 天tian1P 低di1P 树shu4Q 江jiang1P 清qing1P 月yue4R 近jin4S 人ren2P'),
 ('baidi', '早发白帝城', '李白', '朝辭白帝彩雲間 千里江陵一日還 兩岸猿聲啼不住 輕舟已過萬重山',
  '朝zhao1P 辞ci2P 白bai2R 帝di4Q 彩cai3S 云yun2P 间jian1P* 千qian1P 里li3S 江jiang1P 陵ling2P 一yi1R 日ri4R 还huan2P 两liang3S 岸an4Q 猿yuan2P 声sheng1P 啼ti2P 不bu4R* 住zhu4Q 轻qing1P* 舟zhou1P 已yi3S 过guo4Q* 万wan4Q 重chong2P* 山shan1P'),
 ('chunwang', '春望', '杜甫', '國破山河在 城春草木深 感時花濺淚 恨別鳥驚心 烽火連三月 家書抵萬金 白頭搔更短 渾欲不勝簪',
  '国guo2R 破po4Q 山shan1P 河he2P 在zai4S 城cheng2P 春chun1P 草cao3S 木mu4R 深shen1P* 感gan3S 时shi2P 花hua1P 溅jian4Q* 泪lei4Q 恨hen4Q 别bie2R 鸟niao3S 惊jing1P 心xin1P 烽feng1P 火huo3S 连lian2P 三san1P* 月yue4R 家jia1P 书shu1P 抵di3S 万wan4Q 金jin1P 白bai2R 头tou2P 搔sao1P 更geng4Q* 短duan3S 浑hun2P* 欲yu4R 不bu4R* 胜sheng1P* 簪zan1P'),
 ('yueye', '月夜', '杜甫', '今夜鄜州月 閨中只獨看 遙憐小兒女 未解憶長安 香霧雲鬟濕 清輝玉臂寒 何時倚虛幌 雙照淚痕乾',
  '今jin1P 夜ye4Q 鄜fu1P 州zhou1P 月yue4R 闺gui1P 中zhong1P* 只zhi3S* 独du2R 看kan1P* 遥yao2P 怜lian2P 小xiao3S 儿er2P 女nv3S 未wei4Q 解jie3S 忆yi4R 长chang2P* 安an1P 香xiang1P 雾wu4Q 云yun2P 鬟huan2P 湿shi1R 清qing1P 辉hui1P 玉yu4R 臂bi4Q 寒han2P 何he2P 时shi2P 倚yi3S 虚xu1P 幌huang3S 双shuang1P 照zhao4Q 泪lei4Q 痕hen2P 干gan1P'),
 ('wusong', '宿五松山下荀媪家', '李白', '我宿五松下 寂寥無所歡 田家秋作苦 鄰女夜舂寒 跪進雕胡飯 月光明素盤 令人慚漂母 三謝不能餐',
  '我wo3S 宿su4R 五wu3S 松song1P 下xia4S 寂ji4R 寥liao2P 无wu2P 所suo3S 欢huan1P 田tian2P 家jia1P 秋qiu1P 作zuo4R 苦ku3S 邻lin2P 女nv3S 夜ye4Q 舂chong1P 寒han2P 跪gui4S 进jin4Q 雕diao1P 胡hu2P 饭fan4Q 月yue4R 光guang1P 明ming2P 素su4Q 盘pan2P 令ling2P* 人ren2P 惭can2P 漂piao3Q* 母mu3S 三san1P* 谢xie4Q 不bu4R* 能neng2P 餐can1P'),
 ('caoyuan', '赋得古原草送别', '白居易', '離離原上草 一歲一枯榮 野火燒不盡 春風吹又生 遠芳侵古道 晴翠接荒城 又送王孫去 萋萋滿別情',
  '离li2P* 离li2P* 原yuan2P 上shang4Q 草cao3S 一yi1R 岁sui4Q 一yi1R 枯ku1P 荣rong2P 野ye3S 火huo3S 烧shao1P* 不bu4R* 尽jin4S 春chun1P 风feng1P 吹chui1P* 又you4Q 生sheng1P 远yuan3S 芳fang1P 侵qin1P 古gu3S 道dao4S 晴qing2P 翠cui4Q 接jie1R 荒huang1P 城cheng2P 又you4Q 送song4Q 王wang2P* 孙sun1P 去qu4Q 萋qi1P 萋qi1P 满man3S 别bie2R 情qing2P'),
 ('denggao', '登高', '杜甫', '風急天高猿嘯哀 渚清沙白鳥飛迴 無邊落木蕭蕭下 不盡長江滾滾來 萬里悲秋常作客 百年多病獨登臺 艱難苦恨繁霜鬢 潦倒新停濁酒杯',
  '风feng1P 急ji2R 天tian1P 高gao1P 猿yuan2P 啸xiao4Q 哀ai1P 渚zhu3S 清qing1P 沙sha1P 白bai2R 鸟niao3S 飞fei1P 回hui2P 无wu2P 边bian1P 落luo4R 木mu4R 萧xiao1P 萧xiao1P 下xia4S 不bu4R* 尽jin4S 长chang2P* 江jiang1P 滚gun3S 滚gun3S 来lai2P 万wan4Q 里li3S 悲bei1P 秋qiu1P 常chang2P 作zuo4R 客ke4R 百bai3R 年nian2P 多duo1P 病bing4Q 独du2R 登deng1P 台tai2P 艰jian1P 难nan2P* 苦ku3S 恨hen4Q 繁fan2P 霜shuang1P 鬓bin4Q 潦liao2S* 倒dao3S 新xin1P 停ting2P 浊zhuo2R 酒jiu3S 杯bei1P'),
 ('saishang', '使至塞上', '王维', '單車欲問邊 屬國過居延 征蓬出漢塞 歸雁入胡天 大漠孤煙直 長河落日圓 蕭關逢候騎 都護在燕然',
  '单dan1P* 车che1P 欲yu4R 问wen4Q 边bian1P 属shu3R 国guo2R 过guo4Q* 居ju1P 延yan2P* 征zheng1P 蓬peng2P 出chu1R 汉han4Q 塞sai4Q 归gui1P 雁yan4Q 入ru4R 胡hu2P 天tian1P 大da4Q 漠mo4R 孤gu1P 烟yan1P 直zhi2R 长chang2P* 河he2P 落luo4R 日ri4R 圆yuan2P 萧xiao1P 关guan1P 逢feng2P 候hou4Q 骑ji4Q* 都du1P 护hu4Q 在zai4S 燕yan1P* 然ran2P'),
 ('huanghe', '黄鹤楼', '崔颢', '昔人已乘黃鶴去 此地空餘黃鶴樓 黃鶴一去不復返 白雲千載空悠悠 晴川歷歷漢陽樹 芳草萋萋鸚鵡洲 日暮鄉關何處是 煙波江上使人愁',
  '昔xi1R 人ren2P 已yi3S 乘cheng2P* 黄huang2P 鹤he4R 去qu4Q 此ci3S 地di4Q 空kong1P* 余yu2P 黄huang2P 鹤he4R 楼lou2P 黄huang2P 鹤he4R 一yi1R 去qu4Q 不bu4R* 复fu4Q 返fan3S 白bai2R 云yun2P 千qian1P 载zai3S 空kong1P* 悠you1P 悠you1P 晴qing2P 川chuan1P 历li4R 历li4R 汉han4Q 阳yang2P 树shu4Q 芳fang1P 草cao3S 萋qi1P 萋qi1P 鹦ying1P 鹉wu3S 洲zhou1P 日ri4R 暮mu4Q 乡xiang1P 关guan1P 何he2P 处chu4Q 是shi4S 烟yan1P 波bo1P 江jiang1P 上shang4Q 使shi3S 人ren2P 愁chou2P'),
]
bad = []; out = []
for pid, title, poet, trad, toks in TEXT:
    chars = trad.replace(' ', ''); T = [re.match(r'(.)([a-z]+)(\d)([PSQR])(\*?)$', x).groups() for x in toks.split()]
    assert len(chars) == len(T), pid; lines = []; k = 0
    for l in trad.split(' '):
        row = []
        for c in l:
            s, p, n, cls, star = T[k]; k += 1; books = ps[c] | gy[c]
            if cls not in books: bad.append((pid, c, cls, books))
            two = 'P' in books and bool(books & set('SQR'))
            if star and not two: bad.append((pid, c, 'needless *', books))
            row.append([s, p, int(n), cls, 1 if star else 0])
            if two and not star: print('second reading, rare or another word, not flagged:', pid, c, sorted(ps[c]), sorted(gy[c]))
        lines.append(row)
    out.append({'id': pid, 'title': title, 'poet': poet, 'lines': lines})
if bad: sys.exit(str(bad))
print(sum(len(l) for p in out for l in p['lines']), 'characters checked in both rhyme books')
open(sys.argv[3], 'w', encoding='utf8').write('/* GENERATED by tools/tones.py. Poems out of copyright. Tone classes: Guangyun (nk2028/tshet-uinh-data, CC0) and Pingshui rhymes (zh.wikisource.org, CC BY-SA 4.0), checked against each other. Each entry: character, pinyin, modern tone, class (P level, S rising, Q departing, R entering), 1 if the books give a second reading that would change it. */\n(function (root, D) { if (typeof module === "object" && module.exports) module.exports = D; else root.PoemData = D; })(typeof self !== "undefined" ? self : this, ' + json.dumps({'poems': out}, ensure_ascii=False, separators=(',', ':')) + ');\n')
