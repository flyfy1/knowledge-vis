import itertools, random, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from solution import Solution

def valid(order,n,group,before):
    if not order: return False
    pos={v:i for i,v in enumerate(order)}
    if set(order)!=set(range(n)): return False
    for v,pre in enumerate(before):
        if any(pos[u]>=pos[v] for u in pre): return False
    for g in set(group):
        inds=[i for i,x in enumerate(order) if group[x]==g]
        if inds and inds != list(range(min(inds),max(inds)+1)): return False
    return True

def oracle(n,m,group,before):
    for p in itertools.permutations(range(n)):
        if valid(p,n,group,before): return list(p)
    return []

s=Solution()
cases=[(8,2,[-1,-1,1,0,0,1,0,-1],[[],[6],[5],[6],[3,6],[],[],[]]),(8,2,[-1,-1,1,0,0,1,0,-1],[[],[6],[5],[6],[3],[],[4],[]])]
for c in cases:
    got=s.sortItems(*c); assert (not got)==(not oracle(c[0],c[1],c[2],c[3])); assert not got or valid(got,c[0],c[2],c[3])
for seed in range(40):
    r=random.Random(seed); n=r.randint(1,6); m=r.randint(1,n); g=[r.randrange(-1,m) for _ in range(n)]; before=[[] for _ in range(n)]
    for v in range(n):
      for u in range(n):
        if u!=v and r.random()<.18: before[v].append(u)
    got=s.sortItems(n,m,g,before); ref=oracle(n,m,g,before)
    assert (not got)==(not ref), (n,m,g,before,got,ref)
    if got: assert valid(got,n,g,before)
print('self-check ok')
