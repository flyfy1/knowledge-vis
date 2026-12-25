// Knowledge galaxy, loaded in steps (specs/atlas-galaxy.md "Staged loading"): the subjects first, one subject's
// concepts when it is opened, explanations when a concept is read, the search index on the first search.
import {createLabels} from 'galaxy/view';
import {createFlat} from 'galaxy/flat';
const STR={
 en:{readingStart:"Optional start: {concept} →",readingTry:"Check with the existing projection experiment →",readingSource:"OpenStax University Physics15.3 · circular projection and harmonic motion ↗",routeLink:"Try {concept} on the guided signal route →",routeNote:"Questions and existing experiments. Suggested exploration, without mastery tracking.",skip:'Skip to the list',back:'← Knowledge Atlas',title:'Ideas become stars.\nConnections become constellations.',intro:'Start with a subject. Open it to see its concepts, and follow a connection into the next one.',mapTitle:'All subjects',lowPowerReason:'This is the flat map, which this device starts with to stay responsive. Every subject and concept opens here too. Turn on 3D when you want to rotate the view.',failureReason:'The 3D view could not start, so this is the flat map. Every subject, concept, relationship and source is still available.',zoomIn:'＋ Zoom in',zoomOut:'− Zoom out',focus:'Focus selected',reset:'Reset view',drift:'Slow rotation',help:'Click a nebula or a concept to open it. Drag to rotate · right-drag to pan · Ctrl + scroll to zoom. Keyboard: arrows rotate, +/− zoom, 0 resets, Esc goes back. Page scrolling stays free.',semantics:'In the first view, a nebula is a subject and each speck in it is one concept; subjects with many connections sit closer. Inside a subject, nearness approximates fewer connections between concepts. Neither is an exact measure.',layoutTitle:'How to read this space',layoutBody:'Inside a subject, each planet is one atlas concept, all the same size; planets in the same shade come from the same page. Lines are documented relationships: bright lines touch your selection, and a dashed amber line traces a shortest connection path. The dashed labels around the edge are other subjects, with the number of relationships that lead there; choose one to open it. The layout uses undirected shortest paths and fits them approximately in 3D. It is neither orbital physics nor a required learning order. Perspective changes apparent distance and size, so use the connection count for an exact graph measure. Background specks outside the nebulae are decoration.',choose:'CHOOSE A SUBJECT',overviewTitle:'{g} subjects, one graph',overviewBody:'Each subject opens on its own, with its concepts, its pages and its links to the others.',subjectTag:'SUBJECT',conceptTag:'SELECTED CONCEPT',all:'All subjects',backAll:'← All subjects',backSubject:'← {name}',catalogue:'YOUR NEXT CONNECTION',explore:'Find your next idea',lowPower:'Use the flat map',enable3d:'Turn on 3D',map2d:'Open 2D atlas ↗',search:'Find a concept in any subject',group:'Subject',empty:'No concept matches. Try another word, or clear the search.',scope:'A growing editorial atlas, not the whole of knowledge. All explanations and sources come from the existing atlas.',index:'Browse all learning pages →',placeholder:'Fourier, light, uncertainty…',counts:'{n} concepts · {e} connections · {g} subjects',countsIn:'{n} concepts · {e} connections inside · {p} pages',resultsSubjects:'{n} subjects',results:'{n} concepts',found:'{n} matches',foundMore:'{n} matches, the first {m} shown',searching:'Loading the search index…',searchFailed:'The search index did not load. Check the connection and try again.',concepts:'{n} concepts',connections:'{n} direct connections',links:'{n} connections',mostLinked:'Most connected with {names}',otherSubjects:'Connections to other subjects',pages:'Pages in this subject ({n})',pick:'Choose a concept in the map or in the list below.',live:'3D',flat:'FLAT MAP',loading3d:'LOADING 3D',failed:'FLAT MAP · 3D UNAVAILABLE',opening:'Opening {name}…',openFailed:'{name} did not load. Check the connection and try again.',retry:'Try again',startFailed:'The map did not load. The 2D atlas and the learning pages remain available.',textLoading:'Loading the explanation…',textFailed:'The explanation did not load. Check the connection and try again.',lesson:'Open interactive lesson →',external:'Read external textbook ↗',pin:'Trace connections from here',unpin:'Clear path origin',pathFrom:'Path origin: {name}',pathLoading:'Finding the shortest path…',hopOne:'1 connection · shortest undirected path',hop:'{n} connections · shortest undirected path',noPath:'No connection path is recorded between these concepts.',pathHint:'Choose another concept, in any subject, to trace a shortest path. Connections are not required learning steps.',neighbors:'Direct connections',isolated:'No direct connection is recorded for this concept yet.',evidence:'Why this connection?',source:'Read supporting source ↗',touch:'Rotate and zoom',touchDone:'Done · resume page scrolling',touchHelp:'Tap a nebula or a concept to open it. To turn the view, tap “Rotate and zoom”, then drag with one finger or use two to zoom and pan. Tap Done to return to page scrolling.',sceneLabel:'Interactive map of the knowledge graph. Arrow keys rotate; plus or minus zoom; zero resets; Escape goes back. Everything in it can also be chosen from the lists.',pathLegend:'Shortest path (when traced)',gateLegend:'Another subject',reduced:'Slow rotation is off for reduced motion.',stopped:'Pause rotation'},
 zh:{readingStart:"可先看：{concept} →",readingTry:"用已有的投影实验核对 →",readingSource:"OpenStax大学物理15.3 · 圆周投影与简谐振动 ↗",routeLink:"进入信号学习路线的「{concept}」一站 →",routeNote:"带着问题走进已有实验。建议探索顺序，不记录掌握状态。",skip:'跳到列表',back:'← 知识地图',title:'知识成星，\n联系成图。',intro:'先选一个主题。打开后能看到它的概念，再沿一条联系走进下一个主题。',mapTitle:'全部主题',lowPowerReason:'这是平面地图，这台设备默认用它来保持流畅。主题和概念在这里同样可以打开；想旋转视角时，再开启 3D。',failureReason:'3D 视图没能启动，现在显示的是平面地图。全部主题、概念、关系与依据仍然可用。',zoomIn:'＋ 放大',zoomOut:'− 缩小',focus:'聚焦当前概念',reset:'重置视角',drift:'缓慢旋转',help:'点一团星云或一个概念就能打开。拖动旋转 · 右键拖动平移 · Ctrl + 滚轮缩放。键盘：方向键旋转，+/− 缩放，0 重置，Esc 返回。普通滚动仍可浏览页面。',semantics:'在第一层，一团星云是一个主题，里面每个光点是一个概念；联系多的主题靠得近。进入主题后，距离近似表示概念之间隔着几条联系。两者都不是精确的度量。',layoutTitle:'怎样读懂这片空间',layoutBody:'进入一个主题后，每颗星球是地图中的一个概念，大小都相同；同一种深浅的星球来自同一个页面。连线是有依据的关系：亮线连接当前选择，琥珀色虚线是最短联系路径。边缘带虚线框的名字是其他主题，数字表示有多少条关系通向那里，点一下就能打开。布局按无向的最短路径近似放入三维空间，与天体轨道无关，也不暗示必修先后。透视会改变看上去的距离与大小，精确的图上距离请看连接条数。星云以外的背景星点仅是装饰。',choose:'选一个主题',overviewTitle:'{g} 个主题，同一张图',overviewBody:'每个主题单独打开，里面有它的概念、页面，以及通向其他主题的联系。',subjectTag:'主题',conceptTag:'当前概念',all:'全部主题',backAll:'← 全部主题',backSubject:'← {name}',catalogue:'寻找下一条联系',explore:'下一站，探索什么？',lowPower:'切换平面地图',enable3d:'开启 3D',map2d:'打开二维知识地图 ↗',search:'在全部主题中寻找概念',group:'主题',empty:'没有匹配的概念。换一个词，或清空搜索。',scope:'这是一张持续扩充的人工知识地图，尚未覆盖全部知识。概念解释与依据均来自已有地图。',index:'浏览全部学习页面 →',placeholder:'傅里叶、光、不确定性……',counts:'{n} 个概念 · {e} 条关系 · {g} 个主题',countsIn:'{n} 个概念 · 内部 {e} 条关系 · {p} 个页面',resultsSubjects:'{n} 个主题',results:'{n} 个概念',found:'{n} 个匹配',foundMore:'{n} 个匹配，显示前 {m} 个',searching:'正在载入搜索索引……',searchFailed:'搜索索引没有载入。请检查网络后再试。',concepts:'{n} 个概念',connections:'{n} 条直接联系',links:'{n} 条联系',mostLinked:'联系最多：{names}',otherSubjects:'通向其他主题',pages:'这个主题的页面（{n}）',pick:'在图中或下方列表里选一个概念。',live:'3D',flat:'平面地图',loading3d:'正在载入 3D',failed:'平面地图 · 3D 不可用',opening:'正在打开「{name}」……',openFailed:'「{name}」没有载入。请检查网络后再试。',retry:'再试一次',startFailed:'地图没有载入。二维知识地图和全部学习页面仍然可用。',textLoading:'正在载入解释……',textFailed:'解释没有载入。请检查网络后再试。',lesson:'打开交互课程 →',external:'阅读外部教材 ↗',pin:'从此处追踪联系',unpin:'清除路径起点',pathFrom:'路径起点：{name}',pathLoading:'正在寻找最短路径……',hopOne:'1 条连接 · 最短无向路径',hop:'{n} 条连接 · 最短无向路径',noPath:'地图中尚未记录这两个概念之间的连接路径。',pathHint:'再选择一个概念（任何主题都可以），查看最短联系路径。这些连接不代表必修步骤。',neighbors:'直接联系',isolated:'这个概念目前没有记录直接联系。',evidence:'为什么相连？',source:'查看解释依据 ↗',touch:'旋转与缩放',touchDone:'完成 · 恢复页面滚动',touchHelp:'点一团星云或一个概念就能打开。想转动视角，先点“旋转与缩放”，再单指旋转、双指缩放或平移；点“完成”恢复页面滚动。',sceneLabel:'可操作的知识图谱地图。方向键旋转，加减键缩放，0 重置，Esc 返回。图中内容都可以从列表中选择。',pathLegend:'最短路径（追踪时）',gateLegend:'其他主题',reduced:'减弱动态模式下已关闭缓慢旋转。',stopped:'暂停旋转'}
};
const $=id=>document.getElementById(id),overviewURL=$('galaxy-overview').href;
const palette=['#a9adff','#8ee5e1','#6fb0ff','#f4a85e','#e48fd0','#6fd08a','#c9ea6c','#c08bff','#ff9a8f','#ffd45e','#d9c7b0','#7fd6b4'];
const edgeColors={foundation:'#9cc9ff',representation:'#d0b7ff',application:'#ffc27d',connection:'#8be4d2'};
let lang;try{lang=localStorage.getItem('knowledge-lang');}catch{}
if(!['zh','en'].includes(lang))lang=navigator.language.startsWith('zh')?'zh':'en';
{const asked=new URLSearchParams(location.search).get('lang');if(['zh','en'].includes(asked))lang=asked;document.documentElement.lang=lang==='zh'?'zh-CN':'en';}
const t=(key,values={})=>Object.entries(values).reduce((s,[k,v])=>s.replace('{'+k+'}',v),STR[lang][key]||key);
const make=(tag,className,text)=>{const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;};
const button=(text,fn,cls)=>{const e=make('button',cls,text);e.type='button';e.addEventListener('click',fn);return e;};
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),coarse=matchMedia('(pointer:coarse)');
const connection=navigator.connection,lowByDevice=!!connection?.saveData||(navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=2);
// The same rule as the site's offline sync: nothing is fetched ahead on Save-Data, 2g or a mobile network.
const mayPreload=()=>navigator.onLine!==false&&!connection?.saveData&&!/(^|-)2g$/.test(connection?.effectiveType||'')&&connection?.type!=='cellular';
const idle=fn=>window.requestIdleCallback?requestIdleCallback(fn,{timeout:4000}):setTimeout(fn,600);

/* ---------- data: each file once, kept in memory ---------- */
let O=null,subjects=new Map();                       // overview.json; subject id → its row
const concepts=new Map(),clusters=new Map(),jobs=new Map(),texts=new Map(),reasons=new Map();
let searchRows=null,graph=null;
function once(key,load){if(!jobs.has(key))jobs.set(key,load().catch(error=>{jobs.delete(key);throw error;}));return jobs.get(key);}
async function json(url){const r=await fetch(url);if(!r.ok)throw new Error(r.status+' '+url);return r.json();}
const dataFile=name=>json(new URL(name+'.json?v='+O.files[name],overviewURL));
const know=(id,zh,en,group)=>{if(!concepts.has(id))concepts.set(id,{id,title:{zh,en},group});return concepts.get(id);};
const loadCluster=id=>once('cluster.'+id,async()=>{
  const d=await dataFile(id),types=Object.keys(O.types),list=d.nodes.map(([key,zh,en,x,y,z,page,place])=>Object.assign(know(key,zh,en,id),{p:[x,y,z],page,source:page<0?place:'../'+d.pages[page][0]+place,relations:[]}));
  for(const [a,b,type]of d.edges){const e={id:list[a].id+':'+list[b].id,from:list[a].id,to:list[b].id,type:types[type]};list[a].relations.push(e);if(a!==b)list[b].relations.push(e);}
  for(const [group,rows]of Object.entries(d.out))for(const [i,other,type,starts,zh,en]of rows){know(other,zh,en,group);const from=starts?list[i].id:other,to=starts?other:list[i].id;list[i].relations.push({id:from+':'+to,from,to,type:types[type],out:group});}
  const cluster={id,list,d,color:colors[id],pages:d.pages.map(([path,zh,en,n])=>({path,title:{zh,en},n}))};clusters.set(id,cluster);return cluster;});
// Explanations and reasons are the atlas page's own detail files (atlas/details/<subject>.<kind>.js).
// The same words as on the atlas page (specs/links.md), in the same order. `show` arrives with the reasons.
const SHOWS={foundation:'first',application:'used',representation:'same'};
const kindOf=(e,id)=>{const s=reasons.get(e.id)?.show||SHOWS[e.type];return !s?'related':s==='same'||s==='contrast'?s:s==='uses'?'used'+(e.from===id?'.to':'.from'):s+(e.to===id?'.to':'.from');};
const byKind=n=>{const order=Object.keys(O.words),place=e=>order.indexOf(kindOf(e,n.id))*2+(reasons.get(e.id)?.say?0:1);return [...n.relations].sort((a,b)=>place(a)-place(b));};
window.ATLAS={addDetails(id,parts){for(const [k,v]of Object.entries(parts.nodes||{}))texts.set(k,v);for(const [k,v]of Object.entries(parts.edges||{}))reasons.set(k,v);}};
const loadText=(group,kind)=>once(group+'.'+kind,()=>new Promise((done,fail)=>{const key=group+'.'+kind;if(!O.details[key])return done();const s=document.createElement('script');s.src=new URL('../../details/'+key+'.js?v='+O.details[key],overviewURL);s.onload=()=>{s.remove();done();};s.onerror=()=>{s.remove();fail(new Error(key));};document.head.append(s);}));
const loadMap=()=>once('map',async()=>{
  const m=await dataFile('map'),ids=[],groupOf=new Map();m.ids.forEach((row,i)=>{for(const id of row.split(' ')){ids.push(id);groupOf.set(id,O.subjects[i].id);}});
  const near=new Map(ids.map(id=>[id,[]])),ends=m.edges?m.edges.split(' ').map(x=>ids[parseInt(x,36)]):[];
  for(let i=0;i<ends.length;i+=2){near.get(ends[i]).push(ends[i+1]);near.get(ends[i+1]).push(ends[i]);}
  for(const [id,list]of near)near.set(id,[...new Set(list)].sort());graph={groupOf,near};return graph;});
const loadSearch=()=>once('search',async()=>{const rows=await dataFile('search');searchRows=rows.flatMap((list,i)=>list.map(([id,zh,en,extra])=>{const n=know(id,zh,en,O.subjects[i].id);return {n,titles:[zh.toLowerCase(),en.toLowerCase()],extra:extra.toLowerCase()};}));});
function shortest(from,to){
  if(!graph?.near.has(from)||!graph.near.has(to))return [];const queue=[from],previous=new Map([[from,null]]);
  for(let i=0;i<queue.length&&!previous.has(to);i++)for(const id of graph.near.get(queue[i]))if(!previous.has(id)){previous.set(id,queue[i]);queue.push(id);}
  if(!previous.has(to))return [];const out=[];for(let id=to;id!==null;id=previous.get(id))out.unshift(id);return out;
}

/* ---------- state and address ---------- */
let colors={},state=null,view=null,flat=null,labels=null,shown=null,scene=null,busy=null,failed=null,route=[],routeKey='';
let loading3d=false,mounted=false,failure=false,rotating=false,touch=false,generation=0,turn=0,destroyed=false;
function read(){const p=new URLSearchParams(location.search);if(['zh','en'].includes(p.get('lang')))lang=p.get('lang');return {node:p.get('node'),origin:p.get('from'),q:(p.get('q')||'').slice(0,160),group:subjects.has(p.get('group'))?p.get('group'):null,low:p.has('low')?p.get('low')==='1':lowByDevice};}
function save(push=false,includeLang=false){const u=new URL(location.href),keepLang=includeLang||['zh','en'].includes(u.searchParams.get('lang')),named=!state.node||u.searchParams.has('group');u.search='';for(const [k,v]of Object.entries({lang:keepLang?lang:null,node:state.node,from:state.origin,q:state.q,group:named?state.group:null,low:state.low?'1':lowByDevice?'0':null}))if(v)u.searchParams.set(k,v);try{history[push?'pushState':'replaceState']({...history.state,galaxyScene:shown,galaxyCamera:view?.snapshot()||(history.state?.galaxyScene===shown?history.state.galaxyCamera:undefined)},'',u);}catch{}}
function cameraSave(camera){try{history.replaceState({...history.state,galaxyScene:shown,galaxyCamera:camera},'');}catch{}}
const name=id=>subjects.get(id)?.label[lang]||id,savedCamera=()=>history.state?.galaxyScene===shown?history.state.galaxyCamera:null;

/* ---------- scenes ---------- */
function shade(hex,i){ // concepts of one page share a shade of the subject's colour
  if(i<0)return hex;const c=[1,3,5].map(k=>parseInt(hex.slice(k,k+2),16)),f=[1,.78,1.12,.9,.68,1.04][i%6],turnTo=[[0,0,0],[18,-8,-14],[-16,8,14],[8,14,-16],[-10,-6,20]][i%5];
  return '#'+c.map((v,k)=>Math.max(40,Math.min(255,Math.round(v*f+turnTo[k]))).toString(16).padStart(2,'0')).join('');
}
function overviewScene(){
  const nodes=O.subjects.map((s,i)=>({id:s.id,kind:'nebula',p:s.p,r:s.r,n:s.n,color:colors[s.id],rank:i/100-s.n/1e4})),top=O.links[0]?.[2]||1,most=new Set();
  O.subjects.forEach((_,i)=>O.links.filter(l=>l[0]===i||l[1]===i).slice(0,2).forEach(l=>most.add(l)));
  const edges=O.links.filter(l=>most.has(l)||l[2]>=20).map(([a,b,n])=>({a:O.subjects[a].id,b:O.subjects[b].id,color:'#9cc9ff',alpha:.26+.5*n/top,width:1+3*n/top}));
  return {key:'overview',nodes,edges,tilt:.08};
}
function clusterScene(c){
  const nodes=c.list.map(n=>({id:n.id,kind:'concept',p:n.p,r:1.25,color:shade(c.color,n.page),rank:1+1/(1+n.relations.length)})),at=new Map(c.list.map(n=>[n.id,n]));
  const alpha=c.d.edges.length>400?.2:.34,edges=c.d.edges.map(([a,b,type])=>({a:c.list[a].id,b:c.list[b].id,color:edgeColors[Object.keys(O.types)[type]]||'#6b89b1',alpha}));
  // Other subjects stand around this one, each in its direction of the first view, as stubs that open them.
  const far=Math.max(18,...c.list.map(n=>Math.hypot(n.p[0],n.p[1])))+10,own=subjects.get(c.id),gates=Object.entries(c.d.out).map(([id,rows])=>({id,rows,angle:Math.atan2(subjects.get(id).p[1]-own.p[1],subjects.get(id).p[0]-own.p[0])})).sort((a,b)=>a.angle-b.angle);
  // Keep the stubs in order but at least `gap` apart, starting after the widest empty stretch.
  const gap=Math.min(.55,Math.PI*1.8/Math.max(1,gates.length));let first=0,widest=-1;
  gates.forEach((g,i)=>{const before=gates[(i+gates.length-1)%gates.length].angle-(i?0:Math.PI*2);if(g.angle-before>widest){widest=g.angle-before;first=i;}});
  gates.push(...gates.splice(0,first).map(g=>({...g,angle:g.angle+Math.PI*2})));
  for(let round=0;round<200;round++)for(let i=1;i<gates.length;i++){const miss=gap-(gates[i].angle-gates[i-1].angle);if(miss>0){gates[i-1].angle-=miss/2;gates[i].angle+=miss/2;}}
  for(const g of gates){const id='@'+g.id;nodes.push({id,kind:'gate',subject:g.id,count:g.rows.length,p:[far*Math.cos(g.angle),far*.86*Math.sin(g.angle),0],r:2.2,color:colors[g.id],rank:0});
    const seen=new Set();for(const [i]of g.rows)if(!seen.has(i)){seen.add(i);edges.push({a:c.list[i].id,b:id,color:colors[g.id],alpha:.1});}}
  return {key:c.id,nodes,edges,tilt:.16,at};
}
function sceneLabels(){labels.set(scene.nodes.map(n=>n.kind==='nebula'?{id:n.id,text:name(n.id),sub:t('concepts',{n:n.n}),kind:'nebula'}:n.kind==='gate'?{id:n.id,text:name(n.subject)+' · '+n.count,kind:'gate'}:{id:n.id,text:concepts.get(n.id).title[lang],kind:'body'}));}
function selection(){
  if(!shown||!state.node||!scene.at?.has(state.node))return {id:null,neighbours:new Set(),path:inScene(route)};
  const near=new Set(scene.at.get(state.node).relations.map(e=>e.out?'@'+e.out:e.from===state.node?e.to:e.from));return {id:state.node,neighbours:near,path:inScene(route)};
}
const inScene=ids=>shown?ids.map(id=>scene.at.has(id)?id:'@'+(graph?.groupOf.get(id)||'')).filter((id,i,all)=>id!==all[i-1]):[];
function showScene(animate){
  scene=shown?clusterScene(clusters.get(shown)):overviewScene();sceneLabels();flat.setScene(scene);
  if(view){view.setScene(scene,{camera:savedCamera(),animate});rotating=false;}
  select3d();
}
function select3d(){const s=selection();labels.select(s.id);flat.setSelection(s);view?.setSelection(s);}

/* ---------- moving around ---------- */
// Everything goes through here: the address says where we are, the data for it is fetched, then it is drawn.
async function go(next,{push=true,focus=false,scroll=false}={}){
  const ticket=++turn;Object.assign(state,next);
  if(state.node&&!concepts.has(state.node)){ // a direct link: find the one subject that holds the concept
    busy='';status();if(state.group)try{await loadCluster(state.group);}catch{} // the address usually names it
    if(!concepts.has(state.node))try{await loadMap();}catch{}if(ticket!==turn)return;
    if(concepts.has(state.node))state.group=concepts.get(state.node).group;else if(graph&&!graph.groupOf.has(state.node))state.node=null;else if(graph)state.group=graph.groupOf.get(state.node);
  }else if(state.node)state.group=concepts.get(state.node).group;
  const target=state.group;failed=null;
  if(target&&!clusters.has(target)){
    busy=target;status();renderDetail();
    try{await loadCluster(target);}catch(error){if(ticket!==turn)return;busy=null;failed=target;console.info('Galaxy:',error.message);if(push)save(true);render();return;}
    if(ticket!==turn)return;
  }
  busy=null;const moved=shown!==target||!scene;if(push&&(moved||next.node!==undefined||next.origin!==undefined)){if(!moved)save(true);else{const old=shown;shown=target;const camera=view;view=null;save(true);view=camera;shown=old;}}
  shown=target;if(moved)showScene(push);render();
  if(state.node&&!concepts.get(state.node)?.relations)state.node=null;
  if(focus)$('detail-title')?.focus({preventScroll:true});if(scroll)$(matchMedia('(max-width:760px)').matches?'detail':'scene').scrollIntoView({behavior:'instant',block:'start'});
  if(state.node)explain(state.node);trace();ahead();
}
const openSubject=(id,options)=>go({group:id,node:null},{focus:true,...options}),openConcept=(id,options)=>state.node===id&&shown?undefined:go({node:id},options);
const back=()=>{if(state.node)go({node:null},{focus:true});else if(shown){const from=shown;go({group:null,node:null}).then(()=>document.querySelector('#detail [data-subject="'+from+'"]')?.focus({preventScroll:true}));}};
function chosen(id){if(id[0]==='@')openSubject(id.slice(1));else if(shown)openConcept(id);else openSubject(id);}
function explain(id){const {group}=concepts.get(id),again=()=>{if(state.node===id)renderDetail();};
  loadText(group,'nodes').then(again,again);loadText(group,'edges').then(again,again);}
function trace(){ // shortest path from the pinned concept, across subjects
  const key=state.origin&&state.node?state.origin+'>'+state.node:'';if(key===routeKey)return;routeKey=key;route=[];
  if(!key){select3d();return;}
  Promise.all([loadMap(),loadSearch()]).then(()=>{if(routeKey!==key)return;if(!graph.groupOf.has(state.origin)){state.origin=null;routeKey='';}route=state.origin?shortest(state.origin,state.node):[];select3d();renderDetail();},()=>{if(routeKey===key){routeKey='';renderDetail();}});
}
// While the reader looks around, fetch the subject they are most likely to open next; the 3D code goes first.
function ahead(){if(!mounted||loading3d||!mayPreload())return;const i=shown?O.subjects.findIndex(s=>s.id===shown):-1,next=shown?O.links.find(l=>l[0]===i||l[1]===i):null,id=shown?next&&O.subjects[next[0]===i?next[1]:next[0]].id:[...O.subjects].sort((a,b)=>b.n-a.n)[0]?.id;
  idle(()=>{if(id&&mayPreload())loadCluster(id).catch(()=>{});if(shown&&mayPreload())loadText(shown,'nodes').catch(()=>{});});}
// A visited galaxy opens every subject offline too: the site's worker stores the remaining files in the background,
// under the same data-saving rule. Nothing runs on this page for it.
function keepOffline(){if(mayPreload()&&navigator.serviceWorker)idle(()=>navigator.serviceWorker.ready.then(r=>r.active?.postMessage({type:'cache-urls',urls:Object.keys(O.files).map(name=>new URL(name+'.json?v='+O.files[name],overviewURL).href)})).catch(()=>{}));}
const hint=(el,id)=>{for(const type of ['pointerenter','focus'])el.addEventListener(type,()=>{if(mayPreload())loadCluster(id).catch(()=>{});},{once:true});return el;};

/* ---------- panels ---------- */
function status(){
  const word=busy?t('opening',{name:name(busy)}):busy===''?t('opening',{name:'…'}):state.low?t('flat'):failure?t('failed'):loading3d?t('loading3d'):view?t('live'):t('flat');
  $('render-status').textContent=(shown&&busy===null?name(shown)+' · ':'')+word;$('scene').toggleAttribute('data-busy',busy!==null);$('scene').setAttribute('aria-busy',busy!==null);
  $('back').hidden=!shown;$('back').textContent=state.node&&shown?t('backSubject',{name:name(shown)}):t('backAll');
}
const subjectButton=(id,note)=>{const b=button('',()=>openSubject(id),'subject');b.dataset.subject=id;b.style.setProperty('--color',colors[id]);b.append(make('strong','',name(id)),make('small','',note));return hint(b,id);};
function renderDetail(){
  const target=$('detail-content'),kept=target.contains(document.activeElement)?document.activeElement:null,key=kept&&(kept.id?'#'+kept.id:kept.dataset.neighbor?'[data-neighbor="'+kept.dataset.neighbor+'"]':null),open=new Set([...target.querySelectorAll('details[open]')].map(d=>d.dataset.key));
  target.replaceChildren();
  const heading=text=>{const h=make('h2','',text);h.id='detail-title';h.tabIndex=-1;return h;};
  if(failed){$('detail-tag').textContent=t('subjectTag');target.append(heading(name(failed)),make('p','notice',t('openFailed',{name:name(failed)})),button(t('retry'),()=>go({},{push:false})));}
  else if(busy!==null){$('detail-tag').textContent=t('subjectTag');target.append(heading(busy?name(busy):'…'),make('p','notice',t('opening',{name:busy?name(busy):'…'})));}
  else if(state.node&&shown)conceptDetail(target,heading);
  else if(shown)subjectDetail(target,heading);
  else{$('detail-tag').textContent=t('choose');target.append(heading(t('overviewTitle',{g:O.subjects.length})),make('p','',t('overviewBody')));const list=make('div','subjects');for(const s of [...O.subjects].sort((a,b)=>b.n-a.n))list.append(subjectButton(s.id,t('concepts',{n:s.n})));target.append(list);}
  for(const d of target.querySelectorAll('details'))if(open.has(d.dataset.key))d.open=true;
  if(key)target.querySelector(key)?.focus({preventScroll:true});
}
function subjectDetail(target,heading){
  const c=clusters.get(shown);$('detail-tag').textContent=t('subjectTag');target.append(heading(name(shown)),make('p','',t('countsIn',{n:c.list.length,e:c.d.edges.length,p:c.pages.length})),make('p','',t('pick')));
  const out=Object.entries(c.d.out).sort((a,b)=>b[1].length-a[1].length);
  if(out.length){target.append(make('h3','',t('otherSubjects')));const list=make('div','subjects');for(const [id,rows]of out)list.append(subjectButton(id,t('links',{n:rows.length})));target.append(list);}
  if(c.pages.length){const d=make('details','pages');d.dataset.key='pages';d.append(make('summary','',t('pages',{n:c.pages.length})));const list=make('ul');for(const p of [...c.pages].sort((a,b)=>a.title[lang].localeCompare(b.title[lang],lang))){const li=make('li'),a=make('a','',p.title[lang]);a.href='../'+p.path;li.append(a);list.append(li);}d.append(list);target.append(d);}
}
function conceptDetail(target,heading){
  const n=concepts.get(state.node),text=texts.get(n.id);$('detail-tag').textContent=t('conceptTag');
  const tag=make('p','group-tag',name(n.group));tag.style.setProperty('--color',colors[n.group]);target.append(tag,heading(n.title[lang]));
  if(text)target.append(make('p','definition',text.description[lang]));
  else if(jobs.has(n.group+'.nodes'))target.append(make('p','definition notice',t('textLoading')));
  else target.append(make('p','definition notice',t('textFailed')),button(t('retry'),()=>{explain(n.id);renderDetail();}));
  const href=n.source;
  if(href){const lesson=make('a','lesson-link',t(href.startsWith('https:')?'external':'lesson'));lesson.href=href;lesson.id='lesson-link';target.append(lesson);}
  if(O.signal?.nodes.includes(n.id)){
   const entry=make('div','route-entry'),link=make('a','route-link',t('routeLink',{concept:n.title[lang]}));
   link.id='signal-route-link';link.href='./?'+new URLSearchParams({trail:'signal',node:n.id,view:'list',lang}).toString()+'#route-task-title';
   link.addEventListener('click',()=>save(false,true));entry.append(link,make('p','route-note',O.signal.title[lang]),make('p','route-note',t('routeNote')));target.append(entry);
  }
  const tools=make('div','path-tools'),pin=button(t(state.origin===n.id?'unpin':'pin'),()=>{state.origin=state.origin===n.id?null:n.id;routeKey='';save(true);trace();renderDetail();});pin.id='pin';tools.append(pin);
  if(state.origin){
   if(concepts.has(state.origin))tools.append(make('p','path-note',t('pathFrom',{name:concepts.get(state.origin).title[lang]})));
   if(state.origin===n.id)tools.append(make('p','',t('pathHint')));
   else if(!graph||!searchRows)tools.append(make('p','',t('pathLoading')));
   else if(!route.length)tools.append(make('p','',t('noPath')));
   else{tools.append(make('p','path-note',t(route.length===2?'hopOne':'hop',{n:route.length-1})));const steps=make('div','path-steps');route.forEach((id,i)=>{const b=button((i+1)+'. '+concepts.get(id).title[lang],()=>openConcept(id));b.style.borderColor=colors[concepts.get(id).group];steps.append(b);});tools.append(steps);}
  }
  target.append(tools,make('h3','',t('neighbors')+' · '+n.relations.length));
  const related=make('div','neighbors');if(!n.relations.length)related.append(make('p','',t('isolated')));
  for(const e of byKind(n)){const other=e.from===n.id?e.to:e.from,box=make('div','relation'),why=reasons.get(e.id);
   box.append(make('span','relation-type',O.words[kindOf(e,n.id)][lang]+(e.out?' · '+name(e.out):'')));
   const b=button(concepts.get(other).title[lang]+' →',()=>openConcept(other,{focus:true}));b.dataset.neighbor=other;if(e.out)hint(b,e.out);box.append(b);
   if(why){box.append(make('p','',(why.say?why.say[e.to===n.id?'to':'from']:why.reason)[lang]));
    const d=make('details');d.dataset.key=e.id;d.append(make('summary','',t('evidence')),make('p','',why.say?why.reason[lang]:concepts.get(e.from).title[lang]+' → '+concepts.get(e.to).title[lang]+': '+why.label[lang]));const a=make('a','',t('source'));a.href=why.source;d.append(a);if(why.reading)d.append(reading(e.id,why.reading));box.append(d);}
   related.append(box);
  }target.append(related);
}
function reading(id,r){
  const section=make('section','relation-reading'),start=concepts.get(r.startNode);section.dataset.readingEdge=id;
  section.append(make('h4','',r.title[lang]),make('p','',r.meaning[lang]),make('p','',r.startHint[lang]));
  if(start){const first=make('a','reading-link',t('readingStart',{concept:start.title[lang]})),source=start.source||texts.get(start.id)?.source;first.href=source||'?node='+encodeURIComponent(start.id);section.append(first);if(!source)loadText(start.group,'nodes').then(()=>{first.href=texts.get(start.id)?.source||first.href;},()=>{});}
  const experiment=make('a','reading-link',t('readingTry'));experiment.href='./?'+new URLSearchParams({trail:r.trail,node:r.tryNode,view:'list',lang}).toString()+'#motion-title';experiment.addEventListener('click',()=>save(false,true));
  const citation=make('a','reading-link',t('readingSource'));citation.href=r.source;section.append(experiment,make('p','',r.bounds[lang]),citation);return section;
}
const LIMIT=80;
function conceptCard(n,note){const b=button('',()=>openConcept(n.id,{focus:true,scroll:true}),'concept');b.dataset.node=n.id;b.style.setProperty('--color',colors[n.group]);b.setAttribute('aria-pressed',n.id===state.node);b.append(make('strong','',n.title[lang]),make('small','',note));return b;}
function renderList(){
  const list=$('node-list'),q=state.q.trim().toLowerCase(),cards=[];let message='',none=false;
  if(q){
   if(!searchRows){message=t(jobs.has('search')?'searching':'searchFailed');}
   else{
    const words=q.split(/\s+/),rank=r=>{if(r.titles.includes(q))return 0;if(r.titles.some(x=>x.startsWith(q)))return 1;if(r.titles.some(x=>x.includes(q)))return 2;const all=r.titles.join(' ')+' '+r.extra+' '+(texts.get(r.n.id)?Object.values(texts.get(r.n.id).description).join(' ').toLowerCase():'');return words.every(w=>all.includes(w))?3:9;};
    const hits=searchRows.map(r=>({n:r.n,score:rank(r)+(r.n.group===shown?-.5:0)})).filter(h=>h.score<8).sort((a,b)=>a.score-b.score);
    for(const h of hits.slice(0,LIMIT))cards.push(conceptCard(h.n,name(h.n.group)));none=!hits.length;message=t(hits.length>LIMIT?'foundMore':'found',{n:hits.length,m:LIMIT});
   }
  }else if(shown){for(const n of clusters.get(shown).list)cards.push(conceptCard(n,t('connections',{n:n.relations.length})));message=t('results',{n:cards.length});}
  else{O.subjects.forEach((s,i)=>{const near=O.links.filter(l=>l[0]===i||l[1]===i).slice(0,2).map(l=>name(O.subjects[l[0]===i?l[1]:l[0]].id));const b=subjectButton(s.id,t('concepts',{n:s.n})+(near.length?' · '+t('mostLinked',{names:near.join(lang==='zh'?'、':', ')}):''));b.classList.add('concept');cards.push(b);});message=t('resultsSubjects',{n:O.subjects.length});}
  list.replaceChildren(...cards);$('empty').hidden=!none;$('results-status').textContent=message;
}
function search(){if(!state.q.trim()||searchRows){renderList();return;}const job=loadSearch();renderList();job.then(renderList,renderList);}
function render(){
  document.documentElement.lang=lang==='zh'?'zh-CN':'en';document.querySelectorAll('[data-t]').forEach(e=>{const value=t(e.dataset.t);if(e.tagName==='H1'){e.replaceChildren();value.split('\n').forEach((line,i)=>{if(i)e.append(document.createElement('br'));e.append(document.createTextNode(line));});}else e.textContent=value;});document.querySelectorAll('[data-lang]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.lang===lang));
  $('search').placeholder=t('placeholder');if(document.activeElement!==$('search'))$('search').value=state.q;
  $('group').replaceChildren(...[[null,t('all')],...O.subjects.map(s=>[s.id,name(s.id)])].map(([id,text])=>{const option=make('option','',text);option.value=id||'all';return option;}));$('group').value=shown||'all';
  const own=shown&&subjects.get(shown);$('map-name').textContent=own?name(shown):t('mapTitle');$('counts').textContent=own?t('countsIn',{n:own.n,e:own.e,p:own.pages}):t('counts',{n:O.counts.nodes,e:O.counts.edges,g:O.subjects.length});
  const key=(text,color,cls)=>{const el=make('span',cls,text),dot=make('i');dot.style.setProperty('--color',color);el.prepend(dot);return el;};
  $('legend').replaceChildren(...(shown?[...Object.entries(O.types).map(([id,type])=>key(type[lang],edgeColors[id]||'#6b89b1','edge-key')),key(t('gateLegend'),'transparent','gate-key'),make('span','','┄ '+t('pathLegend'))]:[]));
  $('map2d').href='./?view=graph'+(state.node?'&node='+encodeURIComponent(state.node):'');$('atlas-link').href='./'+(state.node?'?node='+encodeURIComponent(state.node):'');
  if(coarse.matches)document.querySelector('[data-t=help]').textContent=t('touchHelp');
  controlsState();status();renderDetail();renderList();view?.setLabel(t('sceneLabel'));
}
function controlsState(){
  const off=state.low||failure;$('mode').textContent=t(off?'enable3d':'lowPower');$('mode').setAttribute('aria-pressed',off);$('mode').disabled=loading3d;
  $('fallback-note').textContent=state.low?t('lowPowerReason'):failure?t('failureReason'):'';$('fallback-note').hidden=!off;
  for(const id of ['zoom-in','zoom-out','reset'])$(id).disabled=!view;$('focus').disabled=!view||!state.node;
  $('drift').disabled=!view||reduced.matches;$('drift').textContent=t(rotating?'stopped':'drift');$('drift').setAttribute('aria-pressed',rotating);$('drift').title=reduced.matches?t('reduced'):'';
  $('touch-toggle').hidden=!coarse.matches||!view;$('touch-toggle').textContent=t(touch?'touchDone':'touch');
}

/* ---------- 3D on top of the flat map ---------- */
function unmount(){if(view){cameraSave(view.snapshot());view.destroy();view=null;}rotating=false;touch=false;flat?.show(true);}
async function mount(){
  const ticket=++generation;unmount();destroyed=false;loading3d=false;
  if(!state.low&&O.subjects.length){
   failure=false;loading3d=true;status();controlsState();
   const fail=()=>{failure=true;view?.destroy();view=null;rotating=false;flat.show(true);};
   try{const {createRenderer}=await import('galaxy/renderer');if(ticket!==generation)return;
    view=createRenderer({host:$('scene'),labels,onSelect:chosen,onCamera:cameraSave,onBack:back,onReset:()=>{rotating=false;touch=false;view?.setTouch(!coarse.matches);controlsState();},onFailure:()=>{fail();render();},reduced:reduced.matches});
    view.setScene(scene,{camera:savedCamera()});view.setLabel(t('sceneLabel'));select3d();flat.show(false);performance.mark('galaxy-3d');}
   catch(error){if(ticket!==generation)return;fail();console.info('Galaxy flat map:',error.message);}
   loading3d=false;
  }
  if(!mounted)keepOffline();mounted=true;status();controlsState();ahead();
}
function wire(){
  $('search').addEventListener('focus',()=>loadSearch().then(()=>{if(state.q)renderList();},()=>{}));
  $('search').addEventListener('input',e=>{state.q=e.target.value;save();search();});
  $('group').addEventListener('change',e=>{state.q='';$('search').value='';go({group:e.target.value==='all'?null:e.target.value,node:null});});
  $('back').addEventListener('click',back);
  for(const b of document.querySelectorAll('[data-lang]'))b.addEventListener('click',()=>{lang=b.dataset.lang;try{localStorage.setItem('knowledge-lang',lang);}catch{}save(false,true);sceneLabels();select3d();render();});
  $('focus').addEventListener('click',()=>view?.focus());$('zoom-in').addEventListener('click',()=>view?.zoom(.83));$('zoom-out').addEventListener('click',()=>view?.zoom(1.2));$('reset').addEventListener('click',()=>view?.reset());
  $('drift').addEventListener('click',()=>{rotating=!rotating;view?.rotate(rotating);controlsState();});
  $('touch-toggle').addEventListener('click',()=>{touch=!touch;view?.setTouch(touch);controlsState();});
  $('mode').addEventListener('click',()=>{state.low=failure?false:!state.low;save();mount();});
  reduced.addEventListener('change',()=>{view?.setReduced(reduced.matches);if(reduced.matches)rotating=false;controlsState();});
  window.addEventListener('popstate',async()=>{const low=state.low,q=state.q,next=read();state={...state,low:next.low,q:next.q};$('search').value=state.q;routeKey='-';await go({node:next.node,group:next.group,origin:next.origin},{push:false});view?.restore(savedCamera());if(q!==state.q)search();if(low!==state.low)mount();});
  window.addEventListener('pagehide',()=>{generation++;unmount();destroyed=true;});window.addEventListener('pageshow',e=>{if(e.persisted&&destroyed)mount();});
}
async function start(){
  try{O=await json(overviewURL);}catch(error){const box=$('detail-content');box.replaceChildren(make('p','notice',t('startFailed')),button(t('retry'),()=>location.reload()));console.info('Galaxy:',error.message);return;}
  subjects=new Map(O.subjects.map(s=>[s.id,s]));colors=Object.fromEntries(O.subjects.map((s,i)=>[s.id,palette[i%palette.length]]));
  const wanted=read();state={...wanted,node:null,group:null,origin:null};
  labels=createLabels($('labels'));flat=createFlat({host:$('scene'),labels,onSelect:chosen});wire();
  // Without a direct link the subjects are the first picture; a direct link waits for its one subject.
  if(!wanted.node&&!wanted.group){showScene(false);render();}
  else{$('scene').dataset.busy='';}
  await go({node:wanted.node,group:wanted.group,origin:wanted.origin},{push:false});
  if(!scene){showScene(false);render();}
  performance.mark('galaxy-ready');if(state.q)search();
  requestAnimationFrame(()=>setTimeout(mount,0));
}
// Read-only diagnostics make visual/lifecycle tests reproducible without changing scene state.
window.GalaxyDiagnostics={stats:()=>view?.stats()||{disposed:true,frames:0,raf:0},project:id=>view?view.project(id):flat?.project(id),scene:()=>scene&&{key:scene.key,nodes:scene.nodes.length,edges:scene.edges.length},loaded:()=>[...clusters.keys()],state:()=>({...state}),path:()=>[...route]};
start();
