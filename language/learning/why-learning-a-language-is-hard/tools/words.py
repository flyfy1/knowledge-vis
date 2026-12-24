"""Makes ../words.js, the small table behind the word labs. The raw inputs are not in the repository:
  freq   https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/en/en_full.txt   (CC BY-SA 4.0,
         counted from OpenSubtitles 2018)
  lemma  infl.txt in https://downloads.sourceforge.net/wordlist/agid-2016.01.19.zip   (AGID by Kevin Atkinson, free use with notice:
         see AGID-NOTICE.txt beside this file; no AGID entry is copied into words.js)
  book   https://www.gutenberg.org/cache/epub/1661/pg1661.txt   (The Adventures of Sherlock Holmes, public domain)
  web2 and propernames: the word lists in /usr/share/dict on macOS (web2: Webster 1934, copyright lapsed); lower-case entries only
Run by hand:  python3 -I tools/words.py FREQ LEMMA BOOK
Not a page.json generator: a build must not need these files.

Two ways to count what a person has to learn:
  strict  only first names on the list and interjections (uh, hmm) come free; every other token that no dictionary
          knows (places, brands, surnames, slang, typing errors) is a separate thing to learn
  loose   every token that no dictionary knows comes free
The truth is between them, so the page prints both."""
import bisect, collections, json, os, re, sys

FREQ, LEMMA, BOOK = sys.argv[1:4]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'words.js')
WORD = re.compile(r"^'?[a-z]+(?:'[a-z]+)?$")
F = {}
for line in open(FREQ, encoding='utf8'):
    p = line.split()
    if len(p) == 2 and WORD.match(p[0]): F[p[0]] = int(p[1])
names = {x.strip().lower() for x in open('/usr/share/dict/propernames')}
web = {x.strip() for x in open('/usr/share/dict/web2')}; web = {x for x in web if x.islower()}

PIECE = {"'s": 'be', "'re": 'be', "'m": 'be', "'ve": 'have', "'ll": 'will', "'d": 'would', "n't": 'not', "'t": 'not', "'em": 'they', "'cause": 'because',
         'cannot': 'can', 'don': 'do', 'didn': 'do', 'doesn': 'do', 'isn': 'be', 'aren': 'be', 'wasn': 'be', 'weren': 'be', 'ain': 'be', 'hasn': 'have', 'haven': 'have',
         'hadn': 'have', 'couldn': 'can', 'wouldn': 'would', 'shouldn': 'should', 'mustn': 'must', 'needn': 'need', 'could': 'can', "y'all": 'you', 'gonna': 'go',
         'wanna': 'want', 'gotta': 'get', 'im': 'be', 'am': 'be', 'is': 'be', 'are': 'be', 'was': 'be', 'were': 'be', 'been': 'be', 'being': 'be', 'me': 'i', 'my': 'i',
         'his': 'he', 'him': 'he', 'her': 'she', 'them': 'they', 'their': 'they', 'us': 'we', 'our': 'we', 'your': 'you', 'an': 'a',
         'kinda': 'kind', 'fuckin': 'fuck', 'goin': 'go', 'doin': 'do', 'nothin': 'nothing', 'outta': 'out', "'clock": 'clock', "'am": 'madam', "'all": 'all',
         "'mon": 'come', 'lt': 'it', 'lf': 'if', "'ii": 'will', 'anymore': 'anymore', 'goddamn': 'goddamn', 'per': 'per', 'mrs': 'mrs', 'the': 'the'}
PIECE.update({'these': 'this', 'those': 'that', 'would': 'would', 'should': 'should', 'll': 'will', 've': 'have', 'd': 'would', 'm': 'be', 'dont': 'do', 'mr': 'mr', 'dr': 'dr', 'ms': 'ms', 'after': 'after', 'upper': 'upper', 'inner': 'inner', 'outer': 'outer'})
INTJ = re.compile(r'^(u+h+|h+m+|m+h*m+|o+h+|a+h+|s+h+|h+e+h+|h+a+h?|e+h+|w+h*o+a+h?|y+e+a+h+|n+a+h+|h+u+h+|u+g+h+|a+w+|o+w+|p+f+t+|b+r+|y+a+y+|w+o+w+)$')

# AGID lines: "word POS: form, form 1 | form {sense}". Left out: capitalised and one-letter headwords, guesses (marked ~ < ! ?), rare variants (level 2),
# and a "comparative" that is a noun or verb of its own (off, offer; own, owner). A first name that AGID also lists as a noun (john) stays a name.
cand, lem, comp, nv = collections.defaultdict(set), set(), [], set()
for line in open(LEMMA, encoding='utf8'):
    m = re.match(r"^([a-z]{2,}) ([VNA]): (.*)$", line)
    if not m or (m[1] in names and m[1] not in web): continue
    lem.add(m[1])
    if m[2] != 'A': nv.add(m[1])
    for f in re.split(r' \| |, ', m[3]):
        g = re.match(r"^([a-z]+)(?: ([0-9.]+))?(?: \{.*\})?$", f.strip())
        if not g or float(g[2] or 0) >= 2 or m[1] in ('us', 'her'): continue
        if m[2] == 'A' and g[1][:2] == m[1][:2]: comp.append((g[1], m[1]))
        else: cand[g[1]].add(m[1])
for f, a in comp:
    if f not in nv or f in ('more', 'most'): cand[f].add(a)

def lemma(w):
    if w in PIECE: return PIECE[w]
    c = set(cand.get(w, ()))
    if w in lem: c.add(w)
    return max(sorted(c), key=lambda x: (F.get(x, 0), x == w)) if c else w

known, granted, tail = collections.Counter(), 0, collections.Counter()
for w, n in F.items():
    if w in PIECE or w in lem or w in cand or (w in web and w not in names): known[lemma(w)] += n
    elif w in names or INTJ.match(w): granted += n
    else: tail[w] += n
N = sum(F.values()); strict = known + tail

def curve(counter, base):
    s, out = base, []
    for _, n in counter.most_common(): s += n; out.append(s / N)
    return out
S, L, A = curve(strict, granted), curve(known, granted + sum(tail.values())), curve(collections.Counter(F), 0)
ranks = sorted({int(round(10 ** (i / 20))) for i in range(0, 91)} | {1000 * i for i in range(1, 21)} | {25000, 30000})
rank_of = {w: i + 1 for i, (w, _) in enumerate(known.most_common())}
order = [n for _, n in known.most_common()]
band = [round(sum(order[a:a + 1000]) / 1000 / N * 1e6, 3) for a in range(0, 15000, 1000)]

text = open(BOOK, encoding='utf-8-sig').read(); a = text.find('*** START'); text = text[text.find('***', a + 5) + 3:text.find('*** END')]
text = text.replace('\u2019', "'").replace('_', ''); TOK = r"[A-Za-z]+(?:'[A-Za-z]+)?"
low = collections.Counter(w.lower() for w in re.findall(TOK, text) if w[0].islower())
def rank(w):  # 0 = a name: always capitalised in this book, and in no dictionary list or a first name
    x = w.lower()
    if not low[x] and x not in PIECE and x not in PIECE.values() and "'" not in x and (x in names or x == 'sherlock' or (x not in lem and x not in cand)): return 0
    if "'" in x:
        h, t = x.split("'", 1)
        if t == 't' and h.endswith('n'): return max(rank_of.get(PIECE.get(h, h), 99999), rank_of['not'])
        return max(rank_of.get(lemma(h), 99999), rank_of.get(PIECE.get("'" + t, t), 99999))
    return min(rank_of.get(lemma(x), 99999), 99999)
rk = sorted(rank(w) for w in re.findall(TOK, text))
i = text.find('To Sherlock Holmes she is always'); passage = re.sub(r'\s+', ' ', text[i:text.find('a sneer.', i)] + 'a sneer.')
piece = [[t, rank(t)] if re.match(TOK, t) else [t, -1] for t in re.findall(TOK + r'|[^A-Za-z]+', passage)]
data = {'tokens': N, 'free': round(granted / N, 5), 'unclassified': round(sum(tail.values()) / N, 5), 'ranks': ranks,
        'forms': [round(A[r - 1], 5) for r in ranks], 'strict': [round(S[r - 1], 5) for r in ranks], 'loose': [round(L[r - 1], 5) for r in ranks],
        'book': [round(bisect.bisect_right(rk, r) / len(rk), 5) for r in ranks], 'bookWords': len(rk),
        'need': {str(q): [bisect.bisect_left(A, q) + 1, bisect.bisect_left(L, q) + 1, bisect.bisect_left(S, q) + 1] for q in (0.9, 0.95, 0.98)},
        'band': band, 'passage': piece}
js = ('/* GENERATED by tools/words.py from outside data; do not edit.\n'
      '   Licence of this file: CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/\n'
      '   Adapted from FrequencyWords by Hermit Dave (counted from OpenSubtitles 2018), CC BY-SA 4.0, https://github.com/hermitdave/FrequencyWords\n'
      '   Changes: entries with other characters dropped, word forms merged, only coverage shares and ranks kept.\n'
      '   Word forms were merged with AGID, Copyright 2000-2014 by Kevin Atkinson, http://wordlist.aspell.net (notice: tools/AGID-NOTICE.txt);\n'
      '   none of its entries are in this file. Passage: The Adventures of Sherlock Holmes, public domain.\n'
      '   ranks: vocabulary sizes. forms, strict, loose: share of running words covered (see the tool). book: the same for the Holmes book.\n'
      '   band: occurrences per million of one average dictionary word in each thousand. passage: [text, rank], 0 a name, -1 not a word. */\n'
      '(function (r, d) { if (typeof module === "object" && module.exports) module.exports = d; else r.LangWords = d; })(typeof self !== "undefined" ? self : this, ')
open(OUT, 'w', encoding='utf8').write(js + json.dumps(data, separators=(',', ':')) + ');\n')
print(data['need'], 'free', data['free'], 'unclassified', data['unclassified'], 'passage words', sum(1 for p in piece if p[1] >= 0)); print(passage)
print([p for p in piece if p[1] > 1500]); print({r: (data['forms'][i], data['strict'][i], data['loose'][i], data['book'][i]) for i, r in enumerate(ranks) if r in (1000, 2000, 3000, 5000, 7000, 8000, 10000, 15000, 20000)}); print(band)
