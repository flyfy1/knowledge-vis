// Flat map of a scene: the same places seen from the first camera position, drawn as one SVG. It is the first
// picture while the 3D code loads, and the whole map in low-power mode or without WebGL.
import {defaultCamera,projector,pick,specks,priorities,PATH_COLOR} from 'galaxy/view';
const NS='http://www.w3.org/2000/svg';
export function createFlat({host,labels,onSelect}){
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','flat');svg.setAttribute('aria-hidden','true');host.prepend(svg);
  let scene=null,selection={id:null,neighbours:new Set(),path:[]},points=[],on=true;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),f=v=>v.toFixed(1);
  function draw(){
    if(!scene||!on)return;const width=host.clientWidth,height=host.clientHeight;if(!width||!height)return;
    const at=projector(defaultCamera(scene,width,height),width,height),rank=priorities(scene,selection);
    points=scene.nodes.map(n=>{const q=at(n.p);return {id:n.id,n,x:q.x,y:q.y,visible:q.visible,sr:n.r*q.k,nebula:n.kind==='nebula',priority:rank(n)};});
    const html=[],hit=new Map(points.map(q=>[q.id,q]));svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
    const colors=[...new Set(scene.nodes.filter(n=>n.kind==='nebula').map(n=>n.color))];
    if(colors.length)html.push('<defs>'+colors.map((c,i)=>`<radialGradient id="neb${i}"><stop offset="0" stop-color="${c}" stop-opacity=".5"/><stop offset=".5" stop-color="${c}" stop-opacity=".18"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')+'</defs>');
    // One path per colour and strength keeps a subject of 600 concepts to a handful of elements for its lines.
    const strokes=new Map(),add=(key,d)=>strokes.set(key,(strokes.get(key)||'')+d);
    for(const e of scene.edges){const a=hit.get(e.a),b=hit.get(e.b),lit=selection.id&&(e.a===selection.id||e.b===selection.id);
      add(lit?'#e7f8ff|.85|'+(e.width||1):e.color+'|'+e.alpha+'|'+(e.width||1),`M${f(a.x)} ${f(a.y)}L${f(b.x)} ${f(b.y)}`);}
    for(const [key,d]of strokes){const [c,o,w]=key.split('|');html.push(`<path d="${d}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}"/>`);}
    let trace='';for(let i=1;i<selection.path.length;i++){const a=hit.get(selection.path[i-1]),b=hit.get(selection.path[i]);if(a&&b)trace+=`M${f(a.x)} ${f(a.y)}L${f(b.x)} ${f(b.y)}`;}
    for(const q of points){const n=q.n,dim=selection.id&&q.priority>=0&&n.kind==='concept'?.45:1;
      if(n.kind==='nebula'){html.push(`<circle cx="${f(q.x)}" cy="${f(q.y)}" r="${f(q.sr*1.35)}" fill="url(#neb${colors.indexOf(n.color)})"/><path d="${specks(n).map(p=>{const s=at(p);return `M${f(s.x)} ${f(s.y)}h.01`;}).join('')}" stroke="${n.color}" stroke-width="1.7" stroke-linecap="round" stroke-opacity=".9"/>`);}
      else if(n.kind==='gate')html.push(`<circle cx="${f(q.x)}" cy="${f(q.y)}" r="${f(Math.max(6,q.sr))}" fill="${n.color}" fill-opacity=".18" stroke="${n.color}" stroke-dasharray="3 3"/>`);
      else html.push(`<circle cx="${f(q.x)}" cy="${f(q.y)}" r="${f(Math.max(2.4,q.sr))}" fill="${esc(n.color)}" fill-opacity="${dim}"${n.id===selection.id?' stroke="#d3f5ff" stroke-width="2"':''}/>`);}
    if(trace)html.push(`<path d="${trace}" fill="none" stroke="${PATH_COLOR}" stroke-width="2" stroke-dasharray="6 4"/>`);
    svg.innerHTML=html.join('');svg.dataset.firstPicture=scene.key;
    labels.place(points,width,height,width<500?14:36);
  }
  svg.addEventListener('click',e=>{const box=svg.getBoundingClientRect(),id=pick(points,e.clientX-box.left,e.clientY-box.top,matchMedia('(pointer:coarse)').matches);if(id)onSelect(id);});
  const observer=new ResizeObserver(draw);observer.observe(host);
  return {setScene(next){scene=next;draw();},setSelection(next){selection=next;draw();},redraw:draw,
    show(value){on=value;svg.toggleAttribute('hidden',!value);if(value)draw();else svg.innerHTML='';},
    project(id){const q=points.find(p=>p.id===id);return q?{x:q.x,y:q.y}:null;}};
}
