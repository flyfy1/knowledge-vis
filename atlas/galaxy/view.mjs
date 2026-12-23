// Shared by the flat map (flat.mjs) and the 3D view (renderer.mjs): the camera, picking and the text labels.
export const FOV=42;
const HALF=Math.tan(FOV*Math.PI/360);
export const PATH_COLOR='#ffca84';

// First camera position of a scene: far enough back for the whole scene to fit, slightly above it.
export function defaultCamera(scene,width,height){
  const aspect=width/height;let x=1,y=1,z=0;
  for(const n of scene.nodes){x=Math.max(x,Math.abs(n.p[0])+n.r);y=Math.max(y,Math.abs(n.p[1])+n.r);z=Math.max(z,n.p[2]);}
  const distance=Math.max(y/HALF,x/(HALF*aspect))*1.1+Math.max(0,z)*.5,tilt=scene.tilt;
  return [0,distance*Math.sin(tilt),distance*Math.cos(tilt)];
}
// Projection of the default camera (it looks at the origin), used by the flat map.
export function projector(position,width,height){
  const distance=Math.hypot(...position),s=position[1]/distance,c=position[2]/distance,scale=height/2/HALF;
  return p=>{const depth=distance-(p[1]*s+p[2]*c),k=scale/Math.max(.1,depth);return {x:width/2+p[0]*k,y:height/2-(p[1]*c-p[2]*s)*k,k,visible:depth>1};};
}
// Nearest drawn item to a click; a finger gets a 24 px reach, a mouse 12 px.
export function pick(points,x,y,coarse){
  let best=null,score=Infinity;
  for(const q of points){const d=Math.hypot(q.x-x,q.y-y),reach=Math.max(q.sr,coarse?24:12);if(q.visible&&d<=reach&&d-q.sr*.5<score){score=d-q.sr*.5;best=q.id;}}
  return best;
}
// Seeded cloud of specks, one per concept of the subject.
export function specks(n){
  let seed=n.n*7919+17;const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;},out=[];
  for(let i=0;i<n.n;i++){const r=n.r*Math.pow(random(),.62),a=random()*Math.PI*2,u=random()*2-1,s=Math.sqrt(1-u*u);out.push([n.p[0]+r*s*Math.cos(a),n.p[1]+r*s*Math.sin(a)*.8,n.p[2]+r*u]);}
  return out;
}
export function createLabels(box){
  let items=new Map(),sizes=new Map();
  function measure(){box.classList.add('measuring');for(const [id,el]of items)sizes.set(id,[el.offsetWidth,el.offsetHeight]);box.classList.remove('measuring');}
  return {
    // Texts are written first and all sizes are read once, so drawing a frame never forces a layout.
    set(list){box.replaceChildren();items=new Map();sizes=new Map();for(const {id,text,sub,kind}of list){const el=document.createElement('div');el.className='planet-label '+kind;el.textContent=text;if(sub){const small=document.createElement('small');small.textContent=sub;el.append(small);}el.dataset.off='';box.append(el);items.set(id,el);}measure();},
    // points: {id,x,y,sr,visible,priority}, smaller priority first. Overlapping labels are left out.
    place(points,width,height,limit){
      const taken=[],shown=new Set();
      for(const q of [...points].sort((a,b)=>a.priority-b.priority)){
        if(shown.size>=limit)break;const size=sizes.get(q.id);if(!size||!q.visible)continue;
        const [w,h]=size,x=Math.max(w/2+4,Math.min(width-w/2-4,q.x));if(Math.abs(x-q.x)>w/2+q.sr)continue;
        for(const y of q.nebula?[q.y-h/2,q.y+q.sr*.55,q.y-q.sr*.55-h]:[q.y+Math.max(8,q.sr*.4),q.y-Math.max(8,q.sr*.4)-h]){
          if(y<(q.nebula?40:width<380?92:62)||y+h>height-6)continue;
          const a={x:x-w/2-3,y:y-2,w:w+6,h:h+4};
          if(taken.some(b=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y))continue;
          taken.push(a);shown.add(q.id);const el=items.get(q.id);el.style.transform=`translate(${Math.round(x-w/2)}px,${Math.round(y)}px)`;el.classList.toggle('faint',q.priority>=2);break;
        }
      }
      for(const [id,el]of items){const off=shown.has(id)?undefined:'';if(el.dataset.off!==off){if(off===undefined)delete el.dataset.off;else el.dataset.off='';}}
    },
    select(id){for(const [key,el]of items)el.classList.toggle('selected',key===id);},
    clear(){box.replaceChildren();items=new Map();sizes=new Map();}
  };
}
// Label order: the selection, then its neighbours and the path, then what the scene says (hubs first).
export function priorities(scene,selection){return n=>n.id===selection.id?-2:selection.path.includes(n.id)||selection.neighbours.has(n.id)?-1:n.rank;}
