// 3D view of one scene at a time (specs/atlas-galaxy.md). A scene is a handful of draw calls whatever its size:
// one instanced mesh for the bodies, one point cloud for glows and specks, one line set, one path, one ring, one sky.
import * as THREE from 'three';
import {OrbitControls} from 'three/orbit-controls';
import {FOV,PATH_COLOR,defaultCamera,pick,specks,priorities} from 'galaxy/view';

export function createRenderer({host,labels,onSelect,onCamera,onFailure,onReset=()=>{},onBack=()=>{},reduced=false}) {
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,matchMedia('(max-width:760px)').matches?1.25:1.7));
  renderer.setClearColor(0x080d19,0);renderer.outputColorSpace=THREE.SRGBColorSpace;
  const canvas=renderer.domElement;canvas.tabIndex=0;canvas.style.opacity='0';host.prepend(canvas);
  const world=new THREE.Scene(),camera=new THREE.PerspectiveCamera(FOV,1,.1,900);
  const controls=new OrbitControls(camera,canvas);controls.enableDamping=false;controls.enableZoom=false;controls.maxPolarAngle=Math.PI-.12;controls.minPolarAngle=.12;
  const mobile=matchMedia('(pointer:coarse)').matches;controls.enabled=!mobile;canvas.style.touchAction='pan-y';
  const abort=new AbortController(),signal=abort.signal;
  let disposed=false,raf=0,frames=0,visible=true,rotating=false,last=0,scene=null,group=null,parts=null,points=[],fit=120,enter=null;
  let selection={id:null,neighbours:new Set(),path:[]};
  world.add(new THREE.AmbientLight(0xb8d4ff,2.6));
  const key=new THREE.DirectionalLight(0xffffff,3.5);key.position.set(-30,50,65);world.add(key);
  const rim=new THREE.DirectionalLight(0x7196ff,2.5);rim.position.set(40,-30,-30);world.add(rim);
  // Decorative background stars: seeded, never knowledge nodes and never selectable.
  {const stars=[];let seed=7043;const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
   for(let i=0;i<(mobile?280:620);i++)stars.push((random()-.5)*460,(random()-.5)*320,-90-random()*150);
   const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(stars,3));
   world.add(new THREE.Points(geometry,new THREE.PointsMaterial({color:0xb8d1ef,size:.3,transparent:true,opacity:.6,sizeAttenuation:true})));}
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.95,.05,6,64),new THREE.MeshBasicMaterial({color:0xd3f5ff,transparent:true,opacity:.9,depthTest:false}));ring.visible=false;world.add(ring);
  const glow=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{scale:{value:1}},
    vertexShader:'attribute vec4 tint;attribute float size;varying vec4 c;uniform float scale;void main(){c=tint;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=max(1.5,size*scale/-p.z);gl_Position=projectionMatrix*p;}',
    fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=c.a*pow(1.-d,2.);gl_FragColor=vec4(c.rgb,a);\n#include <colorspace_fragment>\n}'});
  const tmp=new THREE.Color(),matrix=new THREE.Matrix4(),v=new THREE.Vector3();
  const rgb=c=>{tmp.set(c);return [tmp.r,tmp.g,tmp.b];};
  function drop(){if(!group)return;world.remove(group);group.traverse(o=>{o.geometry?.dispose();if(o.isInstancedMesh)o.dispose();if(o.material&&o.material!==glow)o.material.dispose();});group=null;parts=null;}
  function setScene(next,{camera:saved=null,animate=false}={}){
    drop();scene=next;group=new THREE.Group();const byId=new Map(scene.nodes.map((n,i)=>[n.id,i])),count=scene.nodes.length;
    const bodies=new THREE.InstancedMesh(new THREE.SphereGeometry(1,count>250?14:22,count>250?10:14),new THREE.MeshStandardMaterial({roughness:.53,metalness:.23}),count);
    const pos=[],tint=[],size=[];
    scene.nodes.forEach((n,i)=>{
      const r=n.kind==='nebula'?n.r*.13:n.r;bodies.setMatrixAt(i,matrix.makeScale(r,r,r).setPosition(...n.p));bodies.setColorAt(i,tmp.set(n.color));
      const c=rgb(n.color),put=(p,a,s)=>{pos.push(...p);tint.push(...c,a);size.push(s);};
      if(n.kind==='nebula'){put(n.p,.62,n.r*3.4);put([n.p[0]-n.r*.35,n.p[1]+n.r*.2,n.p[2]],.34,n.r*2.4);put([n.p[0]+n.r*.4,n.p[1]-n.r*.15,n.p[2]],.34,n.r*2.2);for(const p of specks(n))put(p,1,.95);}
      else put(n.p,n.kind==='gate'?.5:.55,n.r*(n.kind==='gate'?4.6:5.4));
    });
    const cloud=new THREE.BufferGeometry();cloud.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));cloud.setAttribute('tint',new THREE.Float32BufferAttribute(tint,4));cloud.setAttribute('size',new THREE.Float32BufferAttribute(size,1));
    const halos=new THREE.Points(cloud,glow);halos.frustumCulled=false;group.add(bodies,halos);
    // Each relation is a slightly bowed line of STEPS segments inside one geometry.
    const STEPS=scene.edges.length>400?6:12,line=new Float32Array(scene.edges.length*STEPS*6),color=new Float32Array(scene.edges.length*STEPS*8),curves=[];
    scene.edges.forEach((e,i)=>{
      const a=new THREE.Vector3(...scene.nodes[byId.get(e.a)].p),b=new THREE.Vector3(...scene.nodes[byId.get(e.b)].p),middle=a.clone().add(b).multiplyScalar(.5);middle.z+=Math.min(a.distanceTo(b)*.12,3);
      const curve=new THREE.QuadraticBezierCurve3(a,middle,b).getPoints(STEPS);curves.push(curve);
      for(let k=0;k<STEPS;k++){curve[k].toArray(line,(i*STEPS+k)*6);curve[k+1].toArray(line,(i*STEPS+k)*6+3);}
    });
    const lines=new THREE.BufferGeometry();lines.setAttribute('position',new THREE.BufferAttribute(line,3));lines.setAttribute('color',new THREE.BufferAttribute(color,4));
    const web=new THREE.LineSegments(lines,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}));web.frustumCulled=false;group.add(web);
    parts={bodies,web,STEPS,curves,byId,trace:null};world.add(group);
    const start=new THREE.Vector3(...defaultCamera(scene,host.clientWidth||600,host.clientHeight||450));fit=start.length();
    controls.minDistance=Math.min(20,fit*.2);controls.maxDistance=fit*1.9;controls.target.set(0,0,0);camera.position.copy(start);
    if(!restore(saved)&&animate&&!reduced)enter={from:start.clone().multiplyScalar(1.45),to:start,begin:0};
    controls.update();setSelection({id:null,neighbours:new Set(),path:[]});request();
  }
  function setSelection(next){selection=next;if(!parts)return;const rank=priorities(scene,selection);
    scene.nodes.forEach((n,i)=>{const lit=!selection.id||n.kind!=='concept'||rank(n)<0;parts.bodies.setColorAt(i,tmp.set(n.color).multiplyScalar(n.id===selection.id?1.5:lit?1.1:.4));});parts.bodies.instanceColor.needsUpdate=true;
    const color=parts.web.geometry.attributes.color;
    scene.edges.forEach((e,i)=>{const lit=selection.id&&(e.a===selection.id||e.b===selection.id),[r,g,b]=rgb(lit?'#e7f8ff':e.color),a=lit?.9:selection.id?e.alpha*.6:e.alpha;for(let k=0;k<parts.STEPS*2;k++)color.setXYZW(i*parts.STEPS*2+k,r,g,b,a);});color.needsUpdate=true;
    if(parts.trace){group.remove(parts.trace);parts.trace.geometry.dispose();parts.trace.material.dispose();parts.trace=null;}
    const trace=[];for(let i=1;i<selection.path.length;i++){const a=selection.path[i-1],b=selection.path[i],at=scene.edges.findIndex(e=>(e.a===a&&e.b===b)||(e.a===b&&e.b===a));if(at>=0)for(let k=0;k<parts.STEPS;k++)trace.push(parts.curves[at][k],parts.curves[at][k+1]);}
    if(trace.length){parts.trace=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(trace),new THREE.LineDashedMaterial({color:PATH_COLOR,dashSize:.65,gapSize:.38,depthTest:false,transparent:true}));parts.trace.computeLineDistances();parts.trace.frustumCulled=false;group.add(parts.trace);}
    request();
  }
  function request(){if(!disposed&&!raf&&visible&&!document.hidden)raf=requestAnimationFrame(draw);}
  function draw(time){
    raf=0;if(disposed||!scene||!visible||document.hidden)return;
    if(enter){enter.begin||=time;const t=Math.min(1,(time-enter.begin)/420),k=1-(1-t)**3;camera.position.lerpVectors(enter.from,enter.to,k);controls.update();if(t>=1)enter=null;}
    if(rotating&&!reduced){const dt=Math.min((time-last)||16,40);orbit(dt*.000055,0,false);}last=time;
    camera.updateMatrixWorld();
    const width=host.clientWidth,height=host.clientHeight,scale=height/2/Math.tan(FOV*Math.PI/360),rank=priorities(scene,selection);
    glow.uniforms.scale.value=scale*renderer.getPixelRatio();
    const at=selection.id&&parts.byId.get(selection.id);ring.visible=at!==undefined&&at!==null&&!!selection.id;if(ring.visible){const n=scene.nodes[at];ring.position.set(...n.p);ring.scale.setScalar(n.r/1.25);ring.quaternion.copy(camera.quaternion);}
    points=scene.nodes.map(n=>{v.set(...n.p).applyMatrix4(camera.matrixWorldInverse);const depth=-v.z;v.applyMatrix4(camera.projectionMatrix);return {id:n.id,x:(v.x*.5+.5)*width,y:(-v.y*.5+.5)*height,sr:n.r*scale/Math.max(.1,depth),visible:depth>1&&Math.abs(v.x)<1&&Math.abs(v.y)<1,nebula:n.kind==='nebula',priority:rank(n)};});
    renderer.render(world,camera);frames++;
    labels.place(points,width,height,width<500?14:36);
    if(frames===1)canvas.style.opacity='';
    if(enter||(rotating&&!reduced))request();
  }
  function resize(){if(disposed)return;const width=host.clientWidth,height=host.clientHeight;if(!width||!height)return;renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();request();}
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);
  const intersection=new IntersectionObserver(entries=>{visible=entries.at(-1).isIntersecting;if(!visible){cancelAnimationFrame(raf);raf=0;}else request();});intersection.observe(host);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else request();},{signal});
  controls.addEventListener('change',request);controls.addEventListener('start',()=>{enter=null;});controls.addEventListener('end',()=>onCamera(snapshot()));
  function orbit(dx,dy,notify=true){const offset=camera.position.clone().sub(controls.target),s=new THREE.Spherical().setFromVector3(offset);s.theta+=dx;s.phi=Math.max(.12,Math.min(Math.PI-.12,s.phi+dy));camera.position.copy(controls.target).add(offset.setFromSpherical(s));controls.update();request();if(notify)onCamera(snapshot());}
  function zoom(factor){enter=null;const offset=camera.position.clone().sub(controls.target);offset.setLength(Math.max(controls.minDistance,Math.min(controls.maxDistance,offset.length()*factor)));camera.position.copy(controls.target).add(offset);controls.update();request();onCamera(snapshot());}
  canvas.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();zoom(e.deltaY>0?1.08:.92);}},{passive:false,signal});
  canvas.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const keys={ArrowLeft:[.13,0],ArrowRight:[-.13,0],ArrowUp:[0,-.13],ArrowDown:[0,.13]};if(keys[e.key]){e.preventDefault();enter=null;orbit(...keys[e.key]);}else if(['+','=','-','0'].includes(e.key)){e.preventDefault();if(e.key==='0')reset();else zoom(e.key==='-'?1.15:.85);}else if(e.key==='Escape')onBack();},{signal});
  // A press that does not move selects what is under it, by finger too: only turning the scene needs "Interact with 3D".
  let down=null;const active=new Set();
  canvas.addEventListener('pointerdown',e=>{active.add(e.pointerId);down=active.size===1?{x:e.clientX,y:e.clientY}:null;},{signal});
  canvas.addEventListener('pointercancel',e=>{active.delete(e.pointerId);down=null;},{signal});
  canvas.addEventListener('pointerup',e=>{active.delete(e.pointerId);if(!down||e.button!==0||Math.hypot(e.clientX-down.x,e.clientY-down.y)>6)return;down=null;const box=canvas.getBoundingClientRect(),id=pick(points,e.clientX-box.left,e.clientY-box.top,e.pointerType==='touch');if(id)onSelect(id);},{signal});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();onFailure();},{signal});
  function snapshot(){return {position:camera.position.toArray(),target:controls.target.toArray()};}
  function restore(value){if(!value||[...value.position||[],...value.target||[]].length!==6||![...value.position,...value.target].every(Number.isFinite))return false;enter=null;camera.position.fromArray(value.position);controls.target.fromArray(value.target);controls.update();request();return true;}
  function reset(){rotating=false;enter=null;controls.target.set(0,0,0);camera.position.set(...defaultCamera(scene,host.clientWidth,host.clientHeight));controls.update();request();onCamera(snapshot());onReset();}
  function focus(){const i=parts?.byId.get(selection.id);if(i===undefined)return;enter=null;const offset=camera.position.clone().sub(controls.target).normalize().multiplyScalar(Math.min(fit*.55,mobile?75:65));controls.target.set(...scene.nodes[i].p);camera.position.copy(controls.target).add(offset);controls.update();request();onCamera(snapshot());}
  function setTouch(value){controls.enabled=value;controls.enableZoom=mobile&&value;canvas.style.touchAction=mobile&&value?'none':'pan-y';}
  function destroy(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);raf=0;abort.abort();resizeObserver.disconnect();intersection.disconnect();controls.dispose();drop();world.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});glow.dispose();renderer.dispose();renderer.forceContextLoss();canvas.remove();}
  resize();setTouch(!mobile);
  return {setScene,setSelection,setTouch,focus,zoom,reset,restore,snapshot,destroy,redraw:request,setLabel:text=>canvas.setAttribute('aria-label',text),
    rotate(value){rotating=!!value&&!reduced;request();},setReduced(value){reduced=value;if(value){rotating=false;enter=null;}request();},
    stats:()=>({frames,raf,disposed,rotating,visible,scene:scene?.key,geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures,drawCalls:renderer.info.render.calls,dpr:renderer.getPixelRatio()}),
    project(id){const q=points.find(p=>p.id===id);return q?{x:q.x,y:q.y}:null;}};
}
