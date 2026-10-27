'use strict';
window.SortItemsCore = (() => {
  const presets = [
    {name:'Official example 1', n:8,m:2,group:[-1,-1,1,0,0,1,0,-1],before:[[],[6],[5],[6],[3,6],[],[],[]]},
    {name:'Official example 2 cycle', n:8,m:2,group:[-1,-1,1,0,0,1,0,-1],before:[[],[6],[5],[6],[3,4],[ ],[4],[]]},
    {name:'Ungrouped become blocks', n:5,m:1,group:[-1,0,-1,0,-1],before:[[],[0],[1],[],[3]]},
    {name:'Inside-group cycle', n:5,m:2,group:[0,0,1,1,-1],before:[[1],[0],[],[],[]]}
  ];
  function build(input){
    const g=input.group.slice(); let m=input.m;
    for(let i=0;i<input.n;i++) if(g[i]===-1) g[i]=m++;
    const ig=Array.from({length:input.n},()=>[]), ii=Array(input.n).fill(0), gg=Array.from({length:m},()=>[]), gi=Array(m).fill(0);
    for(let v=0;v<input.n;v++) for(const u of input.before[v]){ig[u].push(v);ii[v]++;if(g[u]!==g[v]){gg[g[u]].push(g[v]);gi[g[v]]++;}}
    return {g,m,ig,ii,gg,gi};
  }
  function trace(input){
    const b=build(input), members=Array.from({length:b.m},()=>[]); b.g.forEach((x,i)=>members[x].push(i));
    const groupQueue=[]; for(let i=0;i<b.m;i++) if(b.gi[i]===0) groupQueue.push(i);
    const frames=[]; let out=[], processed=0, current=null, itemQueue=[];
    const snapshot=(event)=>frames.push({processed,current,groupQueue:groupQueue.slice(),itemQueue:itemQueue.slice(),out:out.slice(),event,done:processed===b.m});
    snapshot('start');
    while(groupQueue.length){
      current=groupQueue.shift(); itemQueue=members[current].filter(x=>b.ii[x]===0); const local=[];
      while(itemQueue.length){const u=itemQueue.shift();local.push(u);out.push(u);for(const v of b.ig[u]){b.ii[v]--;if(b.g[v]===current&&b.ii[v]===0)itemQueue.push(v);}}
      if(local.length!==members[current].length){snapshot('cycle'); return {b,members,frames,answer:[]};}
      for(const v of b.gg[current]){b.gi[v]--;if(b.gi[v]===0)groupQueue.push(v);}
      processed++; snapshot('group');
    }
    return {b,members,frames,answer:processed===b.m?out:[]};
  }
  return {presets,trace,build};
})();
