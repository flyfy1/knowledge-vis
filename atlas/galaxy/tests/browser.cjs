'use strict';
// ATLAS_BASE_URL=http://127.0.0.1:<port> node atlas/galaxy/tests/browser.cjs   (NODE_PATH with Playwright)
const {chromium}=require('./playwright.cjs');const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const base=process.env.ATLAS_BASE_URL||'http://127.0.0.1:18783',out=process.env.GALAXY_EVIDENCE||'/tmp/atlas-galaxy-evidence';fs.mkdirSync(out,{recursive:true});
const dir=path.join(__dirname,'../data'),read=n=>JSON.parse(fs.readFileSync(path.join(dir,n+'.json'),'utf8')),O=read('overview');
let checks=0;const ok=(v,m)=>{assert.ok(v,m);checks++;};
const graph={window:{}};require('node:vm').runInNewContext(fs.readFileSync(path.join(__dirname,'../../data.js'),'utf8'),graph);const sourceOf=id=>graph.window.ATLAS.nodes.find(n=>n.id===id).source;
const page='/atlas/galaxy.html',name=(id,l='en')=>O.subjects.find(s=>s.id===id).label[l],count=id=>O.subjects.find(s=>s.id===id).n;
const big=[...O.subjects].sort((a,b)=>b.n-a.n)[0].id;
(async()=>{const browser=await chromium.launch({headless:process.env.PLAYWRIGHT_HEADLESS!=='0',channel:process.env.PLAYWRIGHT_BROWSER||'chrome'}),errors=[],requests=[];const report={};
const watch=p=>{p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>requests.push(r.url()));p.setDefaultTimeout(15000);return p;};
const data=u=>/\/galaxy\/data\/([a-z-]+)\.json/.exec(u)?.[1];
const ready=p=>p.waitForFunction(()=>{const s=window.GalaxyDiagnostics?.stats();return s&&!s.disposed&&s.frames>0;});
const still=async p=>{await p.waitForFunction(async()=>{const a=GalaxyDiagnostics.stats().frames;await new Promise(r=>setTimeout(r,120));return a===GalaxyDiagnostics.stats().frames;});};
const at=(p,key)=>p.waitForFunction(k=>window.GalaxyDiagnostics?.scene()?.key===k&&!document.querySelector('#scene').hasAttribute('data-busy'),key);
const title=p=>p.locator('#detail-title').innerText(),fits=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
try{
 // 1. First view: subjects only, from the small file.
 const context=await browser.newContext({viewport:{width:1280,height:960},locale:'en-US',serviceWorkers:'block'});await context.addInitScript(()=>{window.requestIdleCallback=()=>0;}); // no idle preloading here, so requests show what an action needs
 const p=watch(await context.newPage());const seen=()=>[...new Set(requests.map(data).filter(Boolean))];
 await p.goto(base+page);await ready(p);await still(p);
 assert.deepEqual(seen(),['overview']);checks++;ok(!requests.some(u=>/atlas\/(data|atlas-index)\.js|\/details\//.test(u)),'the complete graph is not loaded');
 ok(await p.locator('#detail .subject').count()===O.subjects.length,'every subject has a button');ok(await p.locator('#node-list .subject').count()===O.subjects.length,'every subject has a card');
 ok(await p.locator('.planet-label.nebula:not([data-off])').count()===O.subjects.length,'every nebula is named on desktop');ok(await p.locator('.page-provenance summary').isVisible(),'attribution');
 await p.screenshot({path:path.join(out,'desktop-first.png')});report.first=await p.evaluate(()=>GalaxyDiagnostics.stats());ok(report.first.drawCalls<=12,'first view draw calls '+report.first.drawCalls);
 // 2. Open a subject by keyboard, with a loading state and a way back; the second visit needs no request.
 let release;const gate=new Promise(r=>release=r);await p.route('**/galaxy/data/'+big+'.json*',async r=>{await gate;await r.continue();});
 await p.locator('#detail [data-subject='+big+']').focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>document.querySelector('#scene').hasAttribute('data-busy'));
 ok((await p.locator('#render-status').innerText()).includes('Opening '+name(big)),'loading state is announced');ok((await p.locator('#detail-content').innerText()).includes('Opening'),'loading state in the panel');release();
 await at(p,big);await still(p);ok(await title(p)===name(big),'subject panel');ok(await p.evaluate(()=>document.activeElement.id)==='detail-title','focus moves to the subject');
 ok(await p.locator('#node-list .concept').count()===count(big),'all its concepts are listed');ok(new URL(p.url()).searchParams.get('group')===big,'address names the subject');ok((await p.evaluate(()=>GalaxyDiagnostics.loaded())).join()===big,'only this subject is loaded');
 const file=read(big);await p.locator('.pages summary').click();ok(await p.locator('.pages a').count()===file.pages.length,'its pages are listed');
 ok(await p.locator('#detail .subject').count()===Object.keys(file.out).length,'links to other subjects are listed');
 report.opened=await p.evaluate(()=>GalaxyDiagnostics.stats());ok(report.opened.drawCalls<=12,'opened view draw calls '+report.opened.drawCalls);await p.locator('#scene').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(out,'desktop-open.png')});
 const before=requests.length;await p.locator('#back').click();await at(p,'overview');ok(await p.evaluate(b=>document.activeElement.dataset.subject===b,big),'focus returns to the subject button');await p.locator('#detail [data-subject='+big+']').click();await at(p,big);ok(requests.slice(before).filter(data).length===0,'second visit is from memory');
 await p.goBack();await at(p,'overview');await p.goForward();await at(p,big);checks+=2;
 // 3. A stub opens the other subject; clicks on the picture work for nebulae, stubs and concepts.
 const other=Object.keys(file.out).sort((a,b)=>file.out[b].length-file.out[a].length)[0];await p.locator('#scene').scrollIntoViewIfNeeded();await still(p);
 const click=async id=>{const q=await p.evaluate(i=>GalaxyDiagnostics.project(i),id),b=await p.locator('#scene').boundingBox();await p.mouse.click(b.x+q.x,b.y+q.y);};
 await click('@'+other);await at(p,other);ok(true,'stub in the picture opens '+other);await p.locator('#back').click();await at(p,'overview');await still(p);await p.locator('#scene').scrollIntoViewIfNeeded();await click('waves');await at(p,'waves');ok(true,'nebula in the picture opens');
 // 4. A concept: explanation, exact lesson link, neighbours, path tracing across subjects, history.
 await p.locator('[data-node=fourier]').click();ok(await title(p)==='Fourier analysis','concept from the list');await p.waitForFunction(()=>document.querySelector('.definition:not(.notice)'));await p.waitForFunction(()=>document.querySelector('.relation summary'));
 ok(await p.locator('#lesson-link').getAttribute('href')===sourceOf('fourier'),'exact lesson link');
 await p.locator('#pin').click();await p.locator('[data-neighbor=convolution]').click();await p.waitForFunction(()=>document.querySelector('.path-steps'));ok(await title(p)==='Convolution','neighbour in another subject');ok((await p.locator('.path-note').last().innerText()).startsWith('1 connection'),'path length');
 ok(await p.evaluate(()=>GalaxyDiagnostics.path().join())==='fourier,convolution','path');await p.locator('#lesson-link').click();ok(p.url().endsWith(sourceOf('convolution').slice(2)),'lesson opens');await p.goBack();await ready(p);await p.waitForFunction(()=>document.querySelector('.path-steps'));ok(await title(p)==='Convolution','Back restores the concept');
 await p.goBack();await p.waitForFunction(()=>document.querySelector('#detail-title')?.textContent==='Fourier analysis');checks++;
 // 5. Search across subjects, in both languages; the index loads on first use.
 await p.goto(base+page);await ready(p);const start=requests.length;await p.locator('#search').fill('卷积');await p.waitForFunction(()=>document.querySelector('[data-node=convolution]'));ok(requests.slice(start).map(data).filter(Boolean).join()==='search','only the search index is fetched');
 await p.locator('#search').fill('impossible-term-xy');ok(await p.locator('#empty').isVisible(),'no match');await p.locator('#search').fill('convolution');await p.locator('[data-node=convolution]').click();await at(p,'systems');ok(await title(p)==='Convolution','search result opens its subject');ok(requests.slice(start).map(data).filter(x=>x&&x!=='search').join()==='systems','and only that one');
 await p.locator('#search').fill('');await p.locator('#group').selectOption('circuits');await at(p,'circuits');ok(await p.locator('#node-list .concept').count()===count('circuits'),'subject menu');
 // 6. Direct links: a concept needs the map file and its own subject; an unknown one falls back.
 const direct=requests.length;await p.goto(base+page+'?node=sine');await ready(p);ok(await title(p)==='Sine & cosine','direct link');assert.deepEqual(requests.slice(direct).map(data).filter(Boolean),['overview','map',await p.evaluate(()=>GalaxyDiagnostics.scene().key)]);checks++;
 await p.goto(base+page+'?node=missing');await ready(p);ok((await p.evaluate(()=>GalaxyDiagnostics.scene().key))==='overview','unknown concept shows the subjects');
 // 7. Camera.
 await p.goto(base+page+'?group=waves');await ready(p);await still(p);await p.locator('#scene').scrollIntoViewIfNeeded();const cam=()=>p.evaluate(()=>JSON.stringify(history.state?.galaxyCamera||null));let c0=await cam();
 await p.locator('#scene canvas').focus();for(const [k,m]of [['ArrowRight','rotate'],['+','zoom']]){await p.keyboard.press(k);const c=await cam();ok(c!==c0,'keyboard '+m);c0=c;}
 await p.locator('#drift').click();ok((await p.evaluate(()=>GalaxyDiagnostics.stats())).rotating,'slow rotation');await p.locator('#scene canvas').focus();await p.keyboard.press('0');ok(await p.locator('#drift').getAttribute('aria-pressed')==='false','reset stops rotation');
 const r=await p.locator('#scene canvas').boundingBox();await p.mouse.move(r.x+90,r.y+90);await p.mouse.down();await p.mouse.move(r.x+160,r.y+125,{steps:5});await p.mouse.up();ok(await cam()!==c0&&await title(p)===name('waves'),'drag rotates without selecting');
 await still(p);const idle=(await p.evaluate(()=>GalaxyDiagnostics.stats())).frames;await p.waitForTimeout(250);ok((await p.evaluate(()=>GalaxyDiagnostics.stats())).frames===idle,'nothing is drawn while idle');
 await p.evaluate(()=>scrollTo(0,200));const y0=await p.evaluate(()=>scrollY),b=await p.locator('#scene canvas').boundingBox();await p.mouse.move(b.x+100,b.y+150);await p.mouse.wheel(0,200);await p.waitForTimeout(200);ok(await p.evaluate(()=>scrollY)>y0,'the page still scrolls over the picture');
 await p.locator('#scene').scrollIntoViewIfNeeded();await p.locator('#scene canvas').focus();await p.keyboard.press('Escape');await at(p,'overview');checks++;
 // 8. Flat map and 3D on and off; GPU memory does not grow; context loss.
 await still(p);const gpu=await p.evaluate(()=>GalaxyDiagnostics.stats().geometries);for(let i=0;i<3;i++){await p.locator('#mode').click();ok(await p.locator('#scene canvas').count()===0&&await p.locator('svg.flat').isVisible(),'flat map');await p.locator('#mode').click();await ready(p);ok(await p.evaluate(()=>GalaxyDiagnostics.stats().geometries)===gpu,'stable GPU resources');}
 for(const id of ['waves','math']){await p.locator('#detail [data-subject='+id+']').click();await at(p,id);await p.locator('#back').click();await at(p,'overview');}await still(p);ok(await p.evaluate(()=>GalaxyDiagnostics.stats().geometries)===gpu,'opening subjects leaks nothing');
 await p.evaluate(()=>document.querySelector('#scene canvas').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());await p.waitForFunction(()=>GalaxyDiagnostics.stats().disposed);ok(await p.locator('svg.flat').isVisible()&&await p.locator('#fallback-note').isVisible(),'context loss falls back to the flat map');await p.locator('#mode').click();await ready(p);
 await p.evaluate(()=>dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true})));ok(await p.locator('#scene canvas').count()===0,'pagehide');await p.evaluate(()=>dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true})));await ready(p);
 // 9. A failed file says so and can be retried.
 let broken=true;await p.route('**/galaxy/data/earth.json*',r=>broken?r.abort():r.continue());await p.mouse.move(2,2);await p.goto(base+page);await ready(p);await p.locator('#detail [data-subject=earth]').click();await p.waitForFunction(()=>document.querySelector('#detail-content .notice')?.textContent.includes('did not load'));broken=false;await p.locator('#detail-content button').click();await at(p,'earth');checks++;
 // 10. Reduced motion, language, widths, large text, forced colours.
 await p.emulateMedia({reducedMotion:'reduce'});await p.waitForFunction(()=>document.querySelector('#drift').disabled);await p.locator('[data-lang=zh]').click();ok(await title(p)===name('earth','zh'),'Chinese panel');ok(await p.locator('h1').innerText()==='知识成星，\n联系成图。','Chinese heading');ok(!/[A-Za-z]{4,}/.test((await p.locator('.toolbar,.legend,#explorer .explore-head').allInnerTexts()).join(' ')),'no English left in the controls');
 for(const url of ['','?group='+big,'?node=fourier'])for(const lang of ['zh','en']){await p.goto(base+page+url);await ready(p);await p.locator('[data-lang='+lang+']').click();for(const width of [320,390,768,1280]){await p.setViewportSize({width,height:900});ok(await fits(p),'no overflow '+[url,lang,width]);}}
 await p.setViewportSize({width:640,height:900});await p.evaluate(()=>document.documentElement.style.fontSize='32px');ok(await fits(p),'200% text');await p.evaluate(()=>document.documentElement.style.fontSize='');
 await p.emulateMedia({forcedColors:'active'});await p.locator('#search').focus();ok(await p.locator('#search').evaluate(e=>getComputedStyle(e).outlineStyle!=='none'),'forced colours focus');await context.close();
 // 11. Phone: taps open things without the 3D mode; page scrolling is free until asked.
 const mctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true,locale:'zh-CN',serviceWorkers:'block'}),m=watch(await mctx.newPage());await m.goto(base+page);await ready(m);await still(m);
 ok(await m.locator('#scene canvas').evaluate(e=>getComputedStyle(e).touchAction)==='pan-y','page scroll first');ok((await m.evaluate(()=>GalaxyDiagnostics.stats())).dpr===1.25,'mobile pixel budget');
 for(const s of await m.locator('#detail .subject').all())assert.ok((await s.boundingBox()).height>=48);checks++;await m.locator('#scene').scrollIntoViewIfNeeded();await m.screenshot({path:path.join(out,'mobile-first.png')});
 const q=await m.evaluate(()=>GalaxyDiagnostics.project('waves')),mb=await m.locator('#scene').boundingBox();await m.touchscreen.tap(mb.x+q.x,mb.y+q.y);await at(m,'waves');await still(m);await m.screenshot({path:path.join(out,'mobile-open.png')});
 await m.locator('#touch-toggle').tap();ok(await m.locator('#scene canvas').evaluate(e=>getComputedStyle(e).touchAction)==='none','rotate mode');const cdp=await mctx.newCDPSession(m),rect=await m.locator('#scene canvas').boundingBox(),x=rect.x+rect.width/2,y=rect.y+rect.height/2,c1=await m.evaluate(()=>JSON.stringify(history.state?.galaxyCamera||null));
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});for(let i=1;i<=6;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+i*10,y:y+i*3,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});ok(await m.evaluate(()=>JSON.stringify(history.state?.galaxyCamera||null))!==c1,'finger rotates');
 await m.locator('#touch-toggle').tap();ok(await m.locator('#scene canvas').evaluate(e=>getComputedStyle(e).touchAction)==='pan-y','scrolling is back');await mctx.close();
 // 12. No WebGL, flat map on request or by device, blocked storage, data saving, no JavaScript.
 for(const mode of ['webgl','low','device-low','storage','saving']){const c=await browser.newContext({viewport:{width:390,height:844},locale:'en-US',serviceWorkers:'block'}),k=watch(await c.newPage()),mark=requests.length;
  await k.addInitScript(mode=>{if(mode==='webgl'){const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...a){return type.startsWith('webgl')?null:get.call(this,type,...a);};}if(mode==='device-low')Object.defineProperty(navigator,'hardwareConcurrency',{value:2});if(mode==='storage')Object.defineProperty(window,'localStorage',{get(){throw Error('blocked');}});if(mode==='saving')Object.defineProperty(navigator,'connection',{value:{saveData:true}});},mode);
  await k.goto(base+page+(mode==='low'?'?low=1':''));await at(k,'overview');
  if(mode==='storage'){await k.locator('[data-lang=zh]').click();ok(await k.locator('html').getAttribute('lang')==='zh-CN','language without storage');}
  else{await k.waitForFunction(()=>!document.querySelector('#fallback-note').hidden);ok(await k.locator('svg.flat').isVisible()&&await k.locator('#scene canvas').count()===0,mode+' flat map');if(mode!=='webgl')ok(!requests.slice(mark).some(u=>/three\.(core|module)/.test(u)),mode+' does not download the 3D code');
   if(mode==='saving'){await k.waitForTimeout(1500);assert.deepEqual(requests.slice(mark).map(data).filter(Boolean),['overview']);checks++;}
   await k.locator('#scene').scrollIntoViewIfNeeded();const f=await k.evaluate(()=>GalaxyDiagnostics.project('waves')),kb=await k.locator('#scene').boundingBox();await k.mouse.click(kb.x+f.x,kb.y+f.y);await at(k,'waves');ok(await k.locator('#node-list .concept').count()===count('waves'),mode+' opens a subject');if(mode==='low')await k.locator('#scene').screenshot({path:path.join(out,'flat-open.png')});}
  if(mode==='device-low'){await k.locator('#mode').click();await ready(k);ok(k.url().includes('low=0'),'3D choice is in the address');}await c.close();}
 const nj=await browser.newContext({javaScriptEnabled:false}),n=await nj.newPage();await n.goto(base+page);ok(await n.locator('noscript').isVisible()&&await n.locator('.page-provenance summary').isVisible(),'no JavaScript');await nj.close();
 assert.deepEqual(errors,[]);ok(requests.every(u=>u.startsWith(base)||u.startsWith('data:')||u.startsWith('blob:')),'no outside requests');
 console.log(JSON.stringify({checks,...report,screenshots:out}));
}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
