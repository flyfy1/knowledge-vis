import json, random, sqlite3
from pathlib import Path
root=Path(__file__).parents[1]
sql=root/'solution.sql'; mirror=root/'sql-code.js'
source=sql.read_text(); assert json.loads(mirror.read_text().split('=',1)[1].strip().rstrip(';'))==source

def oracle(players,matches):
    totals={p[0]:(p[1],0) for p in players}
    for _,a,b,sa,sb in matches:
        ga=totals[a][0]; totals[a]=(ga,totals[a][1]+sa)
        gb=totals[b][0]; totals[b]=(gb,totals[b][1]+sb)
    out=[]
    for g in sorted({g for _,g in players}):
        c=[(pid,t) for pid,(gg,t) in totals.items() if gg==g]
        if c: out.append((g,min(c,key=lambda x:(-x[1],x[0]))[0]))
    return out

def run(players,matches):
    c=sqlite3.connect(':memory:'); c.executescript('create table Players(player_id int primary key,group_id int); create table Matches(match_id int primary key,first_player int,second_player int,first_score int,second_score int);')
    c.executemany('insert into Players values (?,?)',players); c.executemany('insert into Matches values (?,?,?,?,?)',matches)
    return sorted(c.execute(source).fetchall())
base=[(15,1),(25,1),(30,1),(45,1),(10,2),(35,2),(50,2),(20,3),(40,3)]
ms=[(1,15,45,3,0),(2,30,25,1,2),(3,30,15,2,0),(4,40,20,5,2),(5,35,50,1,1)]
assert run(base,ms)==oracle(base,ms)==[(1,15),(2,35),(3,40)]
assert run([(8,4),(11,4),(13,4)],[(1,8,11,2,2),(2,8,13,2,2)])==[(4,8)]
for seed in range(50):
 r=random.Random(seed); players=[(i,r.randint(1,4)) for i in range(1,10)]; matches=[]
 for j in range(1,16):
  a,b=r.sample([p[0] for p in players],2); matches.append((j,a,b,r.randint(0,5),r.randint(0,5)))
 assert run(players,matches)==oracle(players,matches)
print('oracle + SQLite execution: pass; source parity: pass')
