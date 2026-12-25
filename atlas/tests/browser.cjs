'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const base=process.env.ATLAS_BASE_URL||'http://127.0.0.1:18769';
const output=process.env.ATLAS_EVIDENCE||'/tmp/math-physics-atlas-evidence';fs.mkdirSync(output,{recursive:true});
let checks=0;function ok(v,m){assert.ok(v,m);checks++;}
(async()=>{
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 const errors=[],requests=[];
 try{
  const context=await browser.newContext({viewport:{width:1512,height:1100},locale:'en-US'});
  const p=await context.newPage();p.on('pageerror',e=>errors.push(String(e)));
  p.on('request',r=>{if(r.frame()===p.mainFrame()&&p.url().includes('/atlas/'))requests.push(r.url());});
  await p.goto(base+'/atlas/');
  // 2026-11-11 contract (specs/atlas-search-index.md): the page loads atlas-index.js up front and
  // details/<region>.<kind>.js on demand. First load must not fetch every chunk, nor data.js/questions.js;
  // the full graph is then read through the page's own loader.
  const firstLoad=await p.evaluate(()=>({chunks:Object.keys(ATLAS.chunks).length,scripts:[...document.scripts].map(s=>s.src)}));
  ok(firstLoad.scripts.filter(s=>s.includes('/details/')).length<firstLoad.chunks,'details load on demand, not all up front');
  ok(!firstLoad.scripts.some(s=>/\/atlas\/(data|questions)\.js/.test(s)),'full graph files are not loaded by the atlas page');
  // 2026-12-23 (index format v5): titles are per language and region; the parser loads the default concept's region in the reader's language.
  const parserTitles=await p.evaluate(()=>[...document.querySelectorAll('head script[defer][src*="/titles."],head script[defer][src*="details/titles."]')].map(s=>s.getAttribute('src')));
  ok(parserTitles.length===1&&/^details\/titles\.en\.waves\.js\?v=[0-9a-f]{10}$/.test(parserTitles[0]),'only one region\'s titles load with the index: '+parserTitles);
  ok(await p.evaluate(()=>ATLAS.chunks['titles.en.waves']===document.querySelector('head script[src^="details/titles."]').getAttribute('src')),'title loader URL is the hashed chunk URL');
  ok(await p.evaluate(()=>ATLAS.nodes.filter(n=>n.group==='waves').every(n=>n.title.en)),'the default region has its English titles');
  // Columns start closed: only the concept in play and its neighbours show, all with titles, and no other title file was fetched.
  const settled=()=>p.waitForFunction(()=>[...document.querySelectorAll('.node:not([hidden]) strong,.result:not([hidden]) strong,#detailTitle')].every(e=>e.textContent.trim()&&e.textContent!=='…'));
  await settled();
  const start=await p.evaluate(()=>{const near=new Set(['fourier']);for(const e of ATLAS.edges)if(e.from==='fourier'||e.to==='fourier'){near.add(e.from);near.add(e.to);}
   const regions=new Set([...near].map(id=>ATLAS.nodes.find(n=>n.id===id).group));
   return {near:[...near].sort(),shown:[...document.querySelectorAll('.node:not([hidden])')].map(e=>e.dataset.node).sort(),regions:[...regions].sort(),titles:[...document.scripts].map(s=>(s.getAttribute('src')||'').match(/^details\/titles\.(\w+)\.(\w+)\.js/)).filter(Boolean).map(m=>m[1]+'.'+m[2]).sort(),paths:document.querySelectorAll('#connections .edge-path').length,edges:ATLAS.edges.filter(e=>e.from==='fourier'||e.to==='fourier').length};});
  assert.deepEqual(start.shown,start.near,'closed map shows the concept and its neighbours');checks++;
  assert.deepEqual(start.titles.filter(t=>t.startsWith('en.')),start.regions.map(r=>'en.'+r),'title files: only the regions on screen');checks++;
  ok(start.titles.filter(t=>t.startsWith('zh.')).every(t=>start.regions.includes(t.slice(3))),'the other language is fetched for the regions on screen only');
  assert.equal(start.paths,start.edges,'every relation is drawn');checks++;
  // Opening a column shows all of its concepts and fetches its titles; closing it returns to the concepts in play.
  const far=await p.evaluate(on=>ATLAS.groups.map(g=>g.id).find(g=>!on.includes(g)),start.regions),toggle=p.locator(`[data-region-toggle=${far}]`);
  assert.equal(await toggle.getAttribute('aria-expanded'),'false');await toggle.focus();await p.keyboard.press('Enter');await settled();
  assert.equal(await p.locator(`.region[data-group=${far}] .node:not([hidden])`).count(),await p.evaluate(g=>ATLAS.nodes.filter(n=>n.group===g).length,far),'open column shows all its concepts');checks++;
  assert.equal(await toggle.getAttribute('aria-expanded'),'true');ok(await p.evaluate(g=>document.activeElement.dataset.regionToggle===g,far),'focus stays on the column button');
  await p.keyboard.press('Enter');assert.equal(await p.locator(`.region[data-group=${far}] .node:not([hidden])`).count(),0,'closed again');checks++;
  // A direct link to a concept elsewhere shows its title without the default region's file in the head.
  const direct=await context.newPage();direct.on('pageerror',e=>errors.push(String(e)));await direct.goto(base+'/atlas/?node=bayes');
  ok((await direct.locator('#detailTitle').innerText()).length>3,'direct link title');ok(!(await direct.locator('head script[src*="titles.en.waves"]').evaluateAll(a=>a.filter(s=>s.defer).length)),'a direct link does not load the default region first');
  // A search ranks titles of regions that were never opened.
  await direct.locator('#search').fill('photosynthesis');await direct.waitForSelector('[data-result=photosynthesis]:not([hidden])');ok(/hotosynthesis/.test(await direct.locator('[data-result=photosynthesis] strong').innerText()),'search reaches an unopened region');await direct.close();
  // 2026-12-02: question titles are details/question-list.js, requested by the first render (not in the index).
  await p.waitForSelector('#questions [data-question]');ok(!(await p.locator('#questions [data-details-wait]').count()),'question list arrives after first paint');
  const data=await p.evaluate(async()=>{await ATLAS.loadDetails();return JSON.parse(JSON.stringify(ATLAS));});
  assert.ok(data.nodes.length>=39);assert.ok(data.edges.length>=51);
  assert.equal(new Set(data.nodes.map(n=>n.id)).size,data.nodes.length);
  for(const e of data.edges){ok(data.nodes.some(n=>n.id===e.from)&&data.nodes.some(n=>n.id===e.to),'edge endpoints');ok(e.reason.en&&e.reason.zh&&e.source,'edge evidence');}
  for(const r of data.trails)for(let i=1;i<r.nodes.length;i++)ok(data.edges.some(e=>[e.from,e.to].includes(r.nodes[i-1])&&[e.from,e.to].includes(r.nodes[i])),'route adjacent concepts are connected');
  // Validate actual internal section destinations independently of UI selection.
  const top=[];for(const href of new Set([...data.nodes,...data.edges].map(x=>x.source).filter(x=>x.startsWith('../')))){
   const u=new URL(href,base+'/atlas/'),response=await p.request.get(u.href.split('#')[0]);ok(response.ok(),'source HTTP '+href);
   if(u.hash)ok((await response.text()).includes('id="'+u.hash.slice(1)+'"'),'source anchor '+href);else if(/id="(step|ch)\d+"/.test(await response.text()))top.push(href);
  }
  ok(!top.length,'concepts and relations land on a step, not at the top of a page that has steps: '+top.join(', '));
  // Main user loop, actual navigation to evidence, and Back restoration.
  await p.locator('#search').fill('Fourier');await p.locator('[data-result=fourier]').click();
  assert.equal(await p.locator('#detailTitle').innerText(),'Fourier analysis');
  await p.locator('[data-edge="fourier:convolution"] .evidence-link').click();
  ok(p.url().endsWith('/signal/systems/convolution/#step6'),'source opens convolution theorem');
  ok(await p.locator('#step6').count(),'actual lesson section');await p.goBack();
  assert.equal(await p.locator('#search').inputValue(),'Fourier');
  await p.locator('[data-target=convolution]').click();
  assert.equal(await p.locator('#detailTitle').innerText(),'Convolution');
  assert.equal(await p.locator('#search').inputValue(),'');
  await p.goBack();assert.equal(await p.locator('#detailTitle').innerText(),'Fourier analysis');assert.equal(await p.locator('#search').inputValue(),'Fourier');
  // Every concept and relation is present in both languages with a usable destination.
  for(const lang of ['en','zh']){
   await p.locator(`[data-lang=${lang}]`).click();
   for(const n of data.nodes){
    await p.goto(base+'/atlas/?node='+n.id+'&view=list');
    assert.equal(await p.locator('#detailTitle').innerText(),n.title[lang]);
    assert.equal(await p.locator('.primary-link').getAttribute('href'),n.source);
    assert.equal(await p.locator('.relation').count(),data.edges.filter(e=>e.from===n.id||e.to===n.id).length);
    ok((await p.locator('#detail .definition').innerText()).length>15,'definition rendered');
   }
  }
  for(const lang of ['en','zh'])for(const width of [320,390,768,1512]){
   await p.evaluate(()=>sessionStorage.removeItem('atlas-open')); // the tab remembers opened fold-outs; every round starts with none
   await p.setViewportSize({width,height:1000});await p.goto(base+'/atlas/');await p.locator(`[data-lang=${lang}]`).click();
   ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no page overflow '+width+' '+lang);
   if(width<700)ok(await p.locator('#listView').isVisible(),'mobile default list');
   await p.locator('[data-trail=waves]').click();await p.locator('#trail button').nth(2).click();
   assert.equal(await p.locator('#detailTitle').innerText(),data.nodes.find(n=>n.id==='fourier').title[lang]);
   await p.locator('[data-view=graph]').click();
   await p.locator('[data-node=sine]').click();
   assert.equal(await p.locator('#detailTitle').innerText(),data.nodes.find(n=>n.id==='sine').title[lang]);
   if(width<=1000){ok((await p.locator('#detailTitle').boundingBox()).y<200,'stacked map selection reaches explanation');assert.equal(await p.evaluate(()=>document.activeElement.id),'detailTitle');}
   await p.locator('#group').selectOption('measurement');ok(await p.locator('#listView').isVisible(),'category shows filtered list');{const nMeasure=data.nodes.filter(n=>n.group==='measurement').length;assert.equal(await p.locator('.result:visible').count(),Math.min(40,nMeasure));if(nMeasure>40)ok(await p.locator('#moreResults').isVisible(),'filtered list offers show all');}
   ok(await p.locator('.outside-note').isVisible(),'outside-selection explanation');
   await p.locator('#search').fill('zzzz-no-match');ok(await p.locator('#empty').isVisible(),'no result');
   // The list shows the first 40 concepts until asked (phone page length); "show all" reveals the rest.
   await p.locator('#emptyReset').click();assert.equal(await p.locator('.result:visible').count(),Math.min(40,data.nodes.length));assert.equal(await p.evaluate(()=>document.activeElement.id),'search');
   if(data.nodes.length>40){await p.locator('#moreResults').click();assert.equal(await p.locator('.result:visible').count(),data.nodes.length);ok(await p.locator('#moreResults').isHidden(),'show-all control retires');assert.equal(await p.evaluate(()=>document.activeElement.dataset.result),data.nodes[40].id);}
   await p.locator('#search').fill(lang==='en'?'卷积':'convolution');ok(await p.locator('[data-result=convolution]').isVisible(),'cross-language search');
   await p.locator('#reset').click();await p.locator('[data-view=graph]').click();
   await p.locator('[data-node=fourier]').focus();await p.keyboard.press('Enter');
   ok(new URL(p.url()).searchParams.get('node')==='fourier','keyboard selection');
   // Native disclosure keyboard access and language state retention.
   const summary=p.locator('[data-edge="sine:fourier"] .relation-reason>summary');await summary.focus();
   await p.keyboard.press('Enter');const opened=await summary.locator('..').getAttribute('open');
   await p.locator(`[data-lang=${lang==='en'?'zh':'en'}]`).click();assert.equal(await p.locator('[data-edge="sine:fourier"] .relation-reason').getAttribute('open'),opened);assert.equal(opened,'','a fold-out opens with the keyboard and stays open');
   {const q=await p.context().newPage();const at=`${base}/atlas/?node=sine&lang=`,box=q.locator('[data-edge="sine:fourier"] .relation-reason');await q.goto(at+'zh');await box.locator('summary').click();await q.waitForFunction(()=>(sessionStorage.getItem('atlas-open')||'').includes('sine:fourier'));await q.goto(at+'en');await box.waitFor();ok(await box.evaluate(e=>e.open),'an opened fold-out is still open on the page of the other language');await q.close();}
   await p.locator(`[data-lang=${lang}]`).click();
   await p.evaluate(()=>scrollTo(0,0));
   if([390,1512].includes(width))await p.screenshot({path:path.join(output,`${lang}-${width}.png`),fullPage:true});
  }
  await p.setViewportSize({width:640,height:1000});await p.goto(base+'/atlas/?node=gaussian&view=list');
  await p.evaluate(()=>document.documentElement.style.fontSize='32px');
  ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'200% text zoom no page overflow');
  await p.evaluate(async()=>{await ATLAS.loadDetails('all',[]);ATLAS.nodes.find(n=>n.id==='gaussian').title.en='A'.repeat(120);});await p.locator('[data-lang=en]').click();
  ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'long unbroken title wraps');
  await p.emulateMedia({forcedColors:'active',reducedMotion:'reduce'});await p.locator('#search').focus();
  ok(await p.locator('#search').evaluate(e=>getComputedStyle(e).outlineStyle!=='none'),'forced-color focus retained');
  const blocked=await browser.newContext({viewport:{width:320,height:800},locale:'zh-CN'});
  await blocked.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('denied');}});});
  const q=await blocked.newPage();q.on('pageerror',e=>errors.push(String(e)));
  await q.goto(base+'/atlas/?node=missing');ok(await q.locator('#invalid').isVisible(),'invalid node notice');await q.locator('[data-lang=en]').click();assert.equal(await q.locator('#detailTitle').innerText(),'Fourier analysis');
  // The list shows 40 results until "Show all"; with 229 concepts sine is past the first 40.
  if(await q.locator('[data-result=sine]').isHidden()&&await q.locator('#moreResults').isVisible())await q.locator('#moreResults').click();
  await q.locator('[data-result=sine]').click();ok(await q.locator('#invalid').isHidden(),'invalid notice clears');
  const nojs=await browser.newContext({javaScriptEnabled:false});const fallback=await nojs.newPage();await fallback.goto(base+'/atlas/');ok(await fallback.locator('noscript').isVisible(),'no JS fallback');
  assert.deepEqual(errors,[]);
  const remote=requests.filter(u=>!u.startsWith(base)&&!u.startsWith('data:'));assert.deepEqual(remote,[]);
  const report={checks,concepts:data.nodes.length,relations:data.edges.length,locales:['en','zh'],widths:[320,390,768,1512],errors,externalRuntimeRequests:remote,limits:['No physical-device or screen-reader speech test','No learning-effect claim'],base};
  fs.writeFileSync(path.join(output,'browser.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
