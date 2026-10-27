'use strict';
window.TournamentLesson=(()=>{
 const presets=[
  {key:'official', players:[[15,1],[25,1],[30,1],[45,1],[10,2],[35,2],[50,2],[20,3],[40,3]], matches:[[1,15,45,3,0],[2,30,25,1,2],[3,30,15,2,0],[4,40,20,5,2],[5,35,50,1,1]]},
  {key:'tie', players:[[8,4],[11,4],[13,4]], matches:[[6,8,11,2,2],[7,8,13,2,2]]},
  {key:'solo', players:[[3,9],[7,9]], matches:[[8,3,7,0,0]]}
 ];
 function frames(p){
  const f=[{kind:'start',rows:[],totals:[],result:null}]; const rows=[];
  p.matches.forEach(m=>{rows.push({group:p.players.find(x=>x[0]===m[1])[1],player_id:m[1],score:m[3],match_id:m[0],side:'first'}); rows.push({group:p.players.find(x=>x[0]===m[2])[1],player_id:m[2],score:m[4],match_id:m[0],side:'second'});});
  for(let i=1;i<=rows.length;i++){const rs=rows.slice(0,i);const totals=Object.values(rs.reduce((a,r)=>{const k=r.group+'-'+r.player_id;(a[k]??={group:r.group,player_id:r.player_id,total:0});a[k].total+=r.score;return a;},{}));f.push({kind:'normalize',rows:rs,totals,result:null});}
  const totals=Object.values(rows.reduce((a,r)=>{const k=r.group+'-'+r.player_id;(a[k]??={group:r.group,player_id:r.player_id,total:0});a[k].total+=r.score;return a;},{}));
  const ranked=totals.map(x=>({...x})).sort((a,b)=>a.group-b.group||b.total-a.total||a.player_id-b.player_id); const winners={}; ranked.forEach(x=>{if(winners[x.group]==null) winners[x.group]=x.player_id;});
  f.push({kind:'aggregate',rows,totals,ranked,result:null}); f.push({kind:'winner',rows,totals,ranked,result:Object.entries(winners).map(([group,player_id])=>({group,player_id}))}); return f;
 }
 return {presets,frames};
})();
