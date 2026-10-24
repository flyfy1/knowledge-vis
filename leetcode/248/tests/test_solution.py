import importlib.util,itertools,random
spec=importlib.util.spec_from_file_location('s','solution.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
def oracle(lo,hi):
 def ok(x):
  mp={'0':'0','1':'1','6':'9','8':'8','9':'6'}; s=str(x); return all(c in mp for c in s) and ''.join(mp[c] for c in s[::-1])==s
 return sum(ok(x) for x in range(int(lo),int(hi)+1))
sol=m.Solution()
for n in range(0,500):
 hi=n+random.randint(0,80); assert sol.strobogrammaticInRange(str(n),str(hi))==oracle(str(n),str(hi)),(n,hi)
assert sol.strobogrammaticInRange('50','100')==3
assert sol.strobogrammaticInRange('0','0')==1
print('ok')
