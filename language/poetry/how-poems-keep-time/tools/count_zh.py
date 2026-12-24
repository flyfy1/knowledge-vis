"""Counts behind chapters 5 and 8 (Chinese half). Prints the numbers stored in models.js (TANG and PROSE.cry).
Usage: python3 count_zh.py <guangyun.csv> <pingshui.wiki.txt> <chinese-poetry 全唐诗 dir> <corpus.zh.js>
Needs opencc (simplified to traditional). Sources and licences: BRIEF.md."""
import collections, csv, glob, json, re, sys
gy = collections.defaultdict(set)
for r in csv.DictReader(open(sys.argv[1], encoding='utf8')):
    if r['音韻地位']:
        for c in re.sub(r'[｛｝［］〈〉]', '', r['字頭'] or ''): gy[c].add(r['音韻地位'][-1])
ps = collections.defaultdict(set); cur = None
for l in open(sys.argv[2], encoding='utf8'):
    m = re.match(r"^'*(上平聲|下平聲|上聲|去聲|入聲).*?\{\{\+\+\|(.)\}\}", l)
    if m: cur = (m[1], m[2]); ps[m[2]].add(cur); continue          # the head character belongs to its own group
    if l.startswith('='): cur = None; continue
    if cur:
        for c in re.sub(r'\{\{.*?\}\}|<.*?>|【.】', '', l):
            if '\u3400' <= c <= '\u9fff' or ord(c) > 0x20000: ps[c].add(cur)
assert len({x for v in ps.values() for x in v}) == 106
def P(c): return {'P' if '平' in a else 'Z' for a, _ in ps.get(c, ())} | {'P' if t == '平' else 'Z' for t in gy.get(c, ())}
def fits(line, pat): return all(q == '.' or q in P(c) for c, q in zip(line, pat))
def key(line): return ''.join('P' if P(c) == {'P'} else 'Z' if P(c) == {'Z'} else '?' for c in line)
def regular(ls):
    """second and fourth characters alternate, couplets oppose and adhere; PPZPZ allowed; either reading accepted"""
    def alt(s0):
        for i, l in enumerate(ls):
            a = s0 if (i // 2 + i % 2) % 2 == 0 else 'ZP'[s0 == 'Z']; b = 'Z' if a == 'P' else 'P'
            if a not in P(l[1]) or (b not in P(l[3]) and not (a == 'P' and i % 2 == 0 and fits(l, 'PPZPZ'))) or (i % 2 and 'P' not in P(l[4])): return False
        return True
    return alt('P') or alt('Z')
def rhymes(ls):
    s = None
    for i in (1, 3, 5, 7):
        g = {r for a, r in ps.get(ls[i][4], ()) if '平' in a}; s = g if s is None else s & g
    return bool(s) and all('Z' in P(ls[i][4]) for i in (2, 4, 6))
poems = []
for f in sorted(glob.glob(sys.argv[3] + '/poet.tang.*.json') or glob.glob(sys.argv[3] + '/[0-9]*.json')):   # Tang files only: the same folder holds the Song poems
    for p in json.load(open(f, encoding='utf8')):
        ls = [x for para in p['paragraphs'] for x in re.split('[，。？！；、]', para) if x]
        if len(ls) == 8 and all(re.fullmatch(r'[\u3400-\u9fff]{5}', x) for x in ls): poems.append(ls)
R = [ls for ls in poems if regular(ls) and rhymes(ls)]
B = collections.Counter(); K = collections.Counter()
for ls in R:
    for i, l in enumerate(ls):
        if (i % 2 and 'P' in P(l[4]) and 'P' in P(l[1]) and 'Z' in P(l[3])) or (i == 0 and fits(l, '.P.ZP')): B[key(l)] += 1
        if '?' not in key(l): K[key(l)] += 1
print('all', len(poems), 'poems', len(R)); print('B', {k: v for k, v in B.items() if '?' not in k})
print('a base', K['PPPZZ'] + K['ZPPZZ'], 'special', K['PPZPZ'], 'zzz', K['PPZZZ'] + K['ZPZZZ'])
print('b tail2', K['ZZZPP'] + K['PZZPP'], 'tail3', K['ZZPPP'] + K['PZPPP'])
from opencc import OpenCC
z = OpenCC('s2t').convert(re.search(r'var T = "(.*?)"', open(sys.argv[4], encoding='utf8').read(), re.S)[1])
ok = lambda s: (s[1] == 'Z' and s[3:] == 'PZ') or s in ('PPZZP', 'PPPZP', 'ZPPZP', 'PPZPZ') or (s[1] == 'P' and s[3:] == 'ZZ') or s[1:] == 'ZZPP'
n = a = b = 0
for run in re.findall(r'[\u4e00-\u9fff]+', z):
    for i in range(len(run) - 4):
        s = key(run[i:i + 5])
        if '?' not in s: n += 1; a += s in ('ZZPPZ', 'PPZZP', 'PPPZZ', 'ZZZPP'); b += ok(s)
print('cry', n, 'strict', a, 'usual', b)
