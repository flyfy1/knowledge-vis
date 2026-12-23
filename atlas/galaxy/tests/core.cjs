'use strict';
// The generated galaxy files hold the whole graph once: every concept in exactly one subject file, every relation
// inside one subject or as a stub on both sides, and places that are finite, spread out and in line with the graph.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const atlas=path.join(__dirname,'../..'),dir=path.join(atlas,'galaxy/data'),read=n=>JSON.parse(fs.readFileSync(path.join(dir,n+'.json'),'utf8'));
const {stressLayout,buildGalaxy}=require('../../../scripts/lib/galaxy-data.cjs');
const box={window:{}};vm.runInNewContext(fs.readFileSync(path.join(atlas,'data.js'),'utf8'),box);const G=JSON.parse(JSON.stringify(box.window.ATLAS));
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++;},same=(a,b,m)=>{assert.deepEqual(a,b,m);checks++;};
const O=read('overview'),types=Object.keys(O.types),files=O.subjects.map(s=>read(s.id)),group=new Map(G.nodes.map(n=>[n.id,n.group]));
same([O.counts.nodes,O.counts.edges],[G.nodes.length,G.edges.length],'counts');
same(fs.readdirSync(dir).sort(),[...O.subjects.map(s=>s.id),'map','overview','search'].map(n=>n+'.json').sort(),'one file per subject and three shared ones');
// Concepts: each once, in its own subject, with both titles.
const seen=new Map();for(const f of files)for(const [id,zh,en]of f.nodes){assert.ok(!seen.has(id),id+' twice');seen.set(id,f.id);const n=G.nodes.find(x=>x.id===id);assert.ok(n&&n.group===f.id&&n.title.zh===zh&&n.title.en===en,id);}
ok(seen.size===G.nodes.length,'every concept is in a subject file');
// Relations: inside once, or a stub on both sides with the same direction and type.
const inside=[],stubs=new Map();
for(const f of files){for(const [a,b,y]of f.edges)inside.push([f.nodes[a][0],f.nodes[b][0],types[y]].join('>'));
 for(const [other,rows]of Object.entries(f.out))for(const [i,id,y,starts,zh,en]of rows){assert.equal(group.get(id),other);assert.ok(zh&&en);const key=(starts?[f.nodes[i][0],id]:[id,f.nodes[i][0]]).concat(types[y]).join('>');stubs.set(key,(stubs.get(key)||0)+1);}}
ok([...stubs.values()].every(n=>n===2),'a relation between subjects shows on both sides');
same([...inside,...stubs.keys()].sort(),G.edges.map(e=>[e.from,e.to,e.type].join('>')).sort(),'every relation is there once');
for(const [a,b,n]of O.links)assert.equal(files[a].out[O.subjects[b].id].length,n);ok(O.links.reduce((s,l)=>s+l[2],0)===stubs.size,'link counts between subjects add up');
O.subjects.forEach((s,i)=>assert.deepEqual([s.id,s.n,s.e,s.pages],[files[i].id,files[i].nodes.length,files[i].edges.length,files[i].pages.length]));checks++;
// Pages: live pages only; every concept with an own page points at it.
box.window.location={};vm.runInNewContext(fs.readFileSync(path.join(atlas,'../pages.config.js'),'utf8'),box);const live=new Set(box.window.KNOWLEDGE_PAGES.map(p=>p.path));
for(const f of files){for(const [p,zh,en,n]of f.pages){assert.ok(live.has(p)&&zh&&en,p);assert.equal(f.nodes.filter(x=>x[6]>=0&&f.pages[x[6]][0]===p).length,n,p);}for(const x of f.nodes){const src=G.nodes.find(n=>n.id===x[0]).source;assert.equal(x[6]>=0?'../'+f.pages[x[6]][0]+x[7]:x[7],src,x[0]);if(x[6]<0)assert.ok(/^https:/.test(src),x[0]+' has no page: '+src);}}checks++;
// Direct links, paths and search cover everything.
const M=read('map'),ids=M.ids.flatMap(r=>r.split(' '));same(ids,G.nodes.map(n=>n.id),'map ids');same(M.edges.split(' ').map(x=>ids[parseInt(x,36)]).join(),G.edges.flatMap(e=>[e.from,e.to]).join(),'map relations');
same(read('search').map(rows=>rows.map(r=>r[0]).join(' ')),M.ids,'search ids');
for(const rows of read('search'))for(const [id,zh,en,extra]of rows){const n=G.nodes.find(x=>x.id===id),text=(zh+'\n'+en+'\n'+extra).toLowerCase();for(const a of [...(n.aliases?.zh||[]),...(n.aliases?.en||[])])assert.ok(text.includes(a.toLowerCase()),id+' alias '+a);}checks++;
// Places: finite, not on top of each other, farther apart with more steps between them.
const buckets={};
for(const f of files){const p=f.nodes.map(n=>n.slice(3,6));assert.ok(p.flat().every(Number.isFinite));for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)assert.ok(Math.hypot(...p[i].map((v,k)=>v-p[j][k]))>.6,f.id+' '+f.nodes[i][0]+' on '+f.nodes[j][0]);
 const near=f.nodes.map(()=>[]);for(const [a,b]of f.edges){near[a].push(b);near[b].push(a);}
 f.nodes.forEach((_,s)=>{const d=new Map([[s,0]]),queue=[s];for(const i of queue)for(const j of near[i])if(!d.has(j)){d.set(j,d.get(i)+1);queue.push(j);}for(const [j,h]of d)if(j>s&&h<5)(buckets[h]??=[]).push(Math.hypot(...p[s].map((v,k)=>v-p[j][k])));});}
checks+=2;const mean=k=>buckets[k].reduce((a,b)=>a+b,0)/buckets[k].length;for(let k=1;k<4;k++)ok(mean(k)<mean(k+1),'mean distance grows with '+k+' → '+(k+1)+' steps');
for(let i=0;i<O.subjects.length;i++)for(let j=i+1;j<O.subjects.length;j++){const a=O.subjects[i],b=O.subjects[j];assert.ok(Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1])>a.r+b.r,a.id+' overlaps '+b.id);}checks++;
const edges=G.edges.filter(e=>group.get(e.from)==='waves'&&group.get(e.to)==='waves').map(e=>[e.from,e.to]),names=files.find(f=>f.id==='waves').nodes.map(n=>n[0]);
same([...stressLayout([...names].reverse(),[...edges].reverse())],[...stressLayout(names,edges)],'input order does not move anything');
same([...stressLayout(['a'],[]).values()],[[0,0,0]],'a single concept is centred');ok(stressLayout([],[]).size===0,'empty subject');
ok(buildGalaxy({groups:[],types:{},nodes:[],edges:[],trails:[],detailHashes:{},pageOf:()=>null}).files.size===3,'empty graph builds');
// What a first visit and an opened subject cost (bytes before compression).
const size=n=>fs.statSync(path.join(dir,n+'.json')).size;ok(size('overview')<8000,'overview stays under 8 kB');for(const s of O.subjects)ok(size(s.id)<200000,s.id+' stays under 200 kB; split the subject or trim its file');
console.log(JSON.stringify({checks,nodes:G.nodes.length,edges:G.edges.length,subjects:O.subjects.length,meanDistanceBySteps:Object.fromEntries([1,2,3,4].map(k=>[k,+mean(k).toFixed(2)]))}));
