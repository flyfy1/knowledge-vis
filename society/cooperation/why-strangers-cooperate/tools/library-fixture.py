# Usage: python library-fixture.py out.json (needs axelrod 4.14.0). Independent check of the ch4 model; note and first1980 in the JSON were added by hand.
import json, sys, warnings
warnings.filterwarnings('ignore')
import axelrod as ax
P = {'tft': lambda: ax.TitForTat(), 'tf2t': lambda: ax.TitFor2Tats(), 'gtft': lambda: ax.GTFT(p=1/3), 'wsls': lambda: ax.WinStayLoseShift(),
     'grim': lambda: ax.Grudger(), 'davis': lambda: ax.FirstByDavis(), 'zdg': lambda: ax.ZDGTFT2(), 'allc': lambda: ax.Cooperator(),
     'joss': lambda: ax.FirstByJoss(), 'feld': lambda: ax.FirstByFeld(), 'extort': lambda: ax.ZDExtort2(), 'rand': lambda: ax.Random(0.5), 'alld': lambda: ax.Defector()}
out = {'source': 'Axelrod Python library ' + ax.__version__ + ' (independent implementation); 200 moves, payoffs 5/3/1/0', 'pairs': []}
ids = list(P); seed = 1
for e in (0, 0.01, 0.05):
    for i, x in enumerate(ids):
        for y in ids[i:]:
            m0 = ax.Match((P[x](), P[y]()), turns=200, noise=e, seed=1)
            sto = m0._stochastic
            n = 300 if sto else 1
            A = []; B = []
            for k in range(n):
                seed += 1
                m = ax.Match((P[x](), P[y]()), turns=200, noise=e, seed=seed); m.play(); s = m.final_score_per_turn(); A.append(s[0]); B.append(s[1])
            mean = lambda v: sum(v) / len(v)
            se = lambda v: (sum((q - mean(v)) ** 2 for q in v) / max(1, len(v) - 1) / len(v)) ** .5
            out['pairs'].append([x, y, e, n, round(mean(A), 5), round(se(A), 5), round(mean(B), 5), round(se(B), 5)])
json.dump(out, open(sys.argv[1], 'w'), separators=(',', ':'))
print('pairs', len(out['pairs']))
