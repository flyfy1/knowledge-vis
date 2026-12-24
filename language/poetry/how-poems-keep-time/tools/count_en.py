"""Counts behind chapters 3, 7 and 8 (English half). Prints the numbers stored in models.js (HAND, PROSE.alice, PROSE.sonnets).
Usage: python3 count_en.py <cmudict.dict> <dir with For Better For Verse Shakespeare XML files> <corpus.en.js> <gutenberg-1041.txt>
Only totals leave this script: the hand scansions themselves are not stored or shown. Sources and licences: BRIEF.md."""
import collections, glob, re, sys
import xml.etree.ElementTree as E
D = collections.defaultdict(list)
for l in open(sys.argv[1], encoding='utf8'):
    w, *p = l.split('#')[0].split(); w = re.sub(r'\(\d\)$', '', w); s = ''.join(x[-1] for x in p if x[-1].isdigit())
    if s not in D[w]: D[w].append(s)
FN = set("a an the and but or nor for so yet if as than that this these those of to in on at by with from up into unto upon till not no i me my mine thou thee thy thine ye you your he him his she her it its we us our they them their who whom whose which what when where why how is am are art was were be been do does did doth dost has have had hath hast shall will would should could can may might must shalt wilt let there then o oh nor some any such while though through 'tis 't too more".split())
norm = lambda w: w.lower().replace('’', "'").strip("'").strip()
def parse(f):
    t = re.sub(r'<!DOCTYPE.*?>\s*(?=<TEI)', '', open(f, encoding='utf8', errors='replace').read(), flags=re.S)
    r = E.fromstring(re.sub(r'<note.*?</note>', '', re.sub(r'<(/?)(\w+:)', r'<\1', t), flags=re.S)); out = []
    for l in r.iter():
        if l.tag.split('}')[-1] != 'l': continue
        txt = re.sub(r'\s+', ' ', ''.join(re.sub(r'\s*\n\s*', '', x) if x.strip() else ('' if '\n' in x else ' ') for x in l.itertext())).strip()
        out.append((txt, re.sub(r'[^-+]', '', l.get('met') or ''), re.sub(r'[^-+]', '', l.get('real') or l.get('met') or '')))
    return out
C = collections.Counter(); pos = [0] * 10; seen = set()   # the archive holds Juliet's soliloquy twice, under two spellings; each line counts once
for f in sorted(glob.glob(sys.argv[2] + '/Shakes*.xml'), reverse=True):
    for txt, met, real in parse(f):
        k = re.sub(r'\W', '', txt.lower())
        if len(met) not in (10, 11) or k in seen: continue
        seen.add(k); C['lines'] += 1; C['strict'] += real[:10] == '-+' * 5; C['turned'] += real[:2] == '+-'
        for i in range(10): pos[i] += real[i:i + 1] == '+'
        W = [norm(w) for w in re.findall(r"[A-Za-z’']+", txt) if norm(w)]; V = [D.get(w) or D.get(w.replace("'d", 'ed')) for w in W]
        if None in V: continue
        S = [[]]
        for w, v in zip(W, V): S = [s + [(w, x)] for s in S for x in {len(y): y for y in v}.values()]
        S = [s for s in S if sum(len(x) for _, x in s) == len(real)]
        if not S: continue
        i = 0
        for w, x in S[0]:
            for c in x:
                h = real[i] == '+'; i += 1
                if len(x) == 1: C['mono'] += 1; C['mono differ'] += (w not in FN) != h
                else: C['poly'] += 1; C['poly differ'] += (c == '1' and not h) or (c == '0' and h)
print(dict(C), pos)
def look(w):
    v = D.get(w)
    if not v and w.endswith("'d"): v = D.get(w[:-2] + 'ed') or D.get(w[:-1])
    if not v and w.endswith('s'): v = D.get(w[:-1])
    return None if not v else v[0] if len(v[0]) != 1 else '0' if w in FN else '1'
strict = lambda s: all(s[i] in ('02' if i % 2 == 0 else '12') for i in range(10))
def usual(s):
    if s[0] == '1' and s[1] != '1': s = '01' + s[2:]
    return all(s[i] in '02' for i in range(0, 10, 2))
st = [look(w) for w in re.search(r'var T = "(.*?)"', open(sys.argv[3], encoding='utf8').read(), re.S)[1].split()]; n = a = b = 0
for i in range(len(st)):
    s = ''; j = i
    while j < len(st) and st[j] and len(s) < 10: s += st[j]; j += 1
    if len(s) == 10: n += 1; a += strict(s); b += usual(s)
known = [x for x in st if x]; print('alice', n, 'strict', a, 'usual', b, 'share strong', round(sum(x.count('1') for x in known) / sum(map(len, known)), 3))
T = open(sys.argv[4], encoding='utf8').read(); T = T[T.index('From fairest'):T.index('*** END')]; n = a = b = 0
for l in (l.strip() for l in T.split('\n') if len(l.split()) > 3):
    v = [look(norm(w)) for w in re.findall(r"[A-Za-z’']+", l) if norm(w)]
    if None in v or len(''.join(v)) != 10: continue
    s = ''.join(v); n += 1; a += strict(s); b += usual(s)
print('sonnets', n, 'strict', a, 'usual', b)
