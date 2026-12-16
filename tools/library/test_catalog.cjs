// Dependency-free smoke and regression checks against the generated standalone page.
// The DOM stub exercises string renderers and event handlers, not browser layout.
const fs = require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||__dirname+'/../../docs/library.html','utf8');
const script=html.split('<script>\n').pop().split('</script>')[0];
const events={},nodes={},memory=new Map();
function element(key){
  if(!nodes[key])nodes[key]={dataset:{},innerHTML:'',children:[{},{}],classList:{add(){},toggle(){}},
    addEventListener:(type,fn)=>{(events[type]??=[]).push(fn)},getAttribute:()=>'',setAttribute(){},
    querySelector:element,querySelectorAll:()=>[element('a'),element('b'),element('c')],
    append(){},appendChild(){},closest(){return null},focus(){},click(){},scrollIntoView(){}};
  return nodes[key];
}
const document=Object.assign(element('document'),{body:element('body'),documentElement:element('html'),
  getElementById:element,createElement:element});
const window={addEventListener(){},scrollTo(){}};
const ctx={assert,console,document,window,URL,URLSearchParams,Blob,history:{replaceState(){},pushState(){}},
  location:new URL('https://example.org/docs/library.html'),requestAnimationFrame(){},clearTimeout(){},setTimeout(){},
  localStorage:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},events,element,memory};
vm.runInNewContext(script+'\n('+checks.toString()+')()',ctx,{filename:'library.js'});
function checks(){
  const app=element('app'), click=(act,v)=>events.click.forEach(fn=>fn({target:{closest:()=>({dataset:{act,v},closest:()=>null})}}));
  const items=allItems();
  assert.equal(items.length,166);
  assert.equal(new Set(items.map(i=>i.key)).size,items.length);
  assert.equal(S.tab,'browse');assert.equal(S.ck.length,0);assert.match(app.innerHTML,/labtable/);
  const good=h=>{const bad=h.match(/.{0,65}(undefined|NaN|Infinity|\[object Object\]).{0,65}/);assert(!bad,bad?.[0])};
  for(const l of ['en','ar']){
    setLang(l);
    for(const units of ['si','imp']){
      S.units=units;
      for(const tab of TAB_IDS){S.tab=tab;render();good(app.innerHTML);}
      for(const chart of Object.keys(CHD)){S.mchart=chart;good(vMap());}
      for(const k of Object.keys(CK)){S.calc.kind=k;S.calc.mat='g:polylitepla';good(vCalc());good(calcOut(calcRun()));}
      for(const m of metrics()){catalog.sort=m.id;good(catalogRows());}
      for(let i=0;i<items.length;i+=8){S.ck=items.slice(i,i+8).map(it=>it.key);good(vCmp());}
      for(const e of ENG){S.eopen=e.id;good(engCard(e));}
      for(const m of M){S.open=m.id;good(card(m));}
    }
  }
  S.units='si';setLang('en');click('cmpclear');click('tab','browse');
  click('lab:group','grade');click('lab:sort','uts');assert.equal(catalog.asc,false);
  assert.equal(catalogRows().match(/data-act="lab:pick" data-v="([^"]+)/)[1],'g:fiberonpa6cf20annealed');
  click('lab:page','1');assert.equal(catalog.page,1);
  click('lab:reset');click('lab:pick','f:pla');click('lab:pick','f:petg');
  click('tab','compare');click('cmpref','f:petg');assert.equal(S.ck[0],'f:petg');
  click('cmprm','f:pla');assert.equal(S.ck.length,1);
  assert.equal(memory.get(savedKey),'f:petg');
  S.ck=items.slice(0,8).map(it=>it.key);
  const prior=S.ck.join(',');assert.equal(addKey(items[8].key),false);assert.equal(S.ck.join(','),prior);
  assert.equal(readKeys('u:3,f:pla,f:pla,unknown').join(','),'f:pla');
  const r={status:'Completed',peakStress:30,materialType:'PETG-CF',orientation:'Flat',brand:'TINMORRY',count:4};
  const backup={format:'TensileBench/1',tests:[{run:r,rows:[1,2,3,4].map(n=>[n,n*100])},{run:{...r,peakStress:50}},{...r,excluded:true},{...r,fracture:'pending',peakN:156,minPeak:2},{...r,fracture:'slip',peakN:156,minPeak:2},{...r,source:'demo'},
    {...r,orientation:'Upright'},{...r,print:{layerMm:0.2}},{...r,batch:'B'},{...r,anneal:{done:true}}]};
  const groups=seriesFromBackup(backup);assert.equal(groups.length,5);assert.equal(groups[0].mean,40);
  assert.equal(groups[0].n,2);assert(Math.abs(groups[0].sd-Math.sqrt(200))<1e-8);
  setUser(groups,'backup');S.ck=['u:0','g:polylitepla'];render();good(app.innerHTML);
  assert.equal(publicKeys().join(','),'g:polylitepla');setUser([],'');assert.equal(S.ck.length,1);
  assert(matchQ(items.find(i=>i.key==='g:fiberonpetgrcf08'),'fiberon petg'));
  assert.equal(readKeys('g:polylitepla,e:al6061t4').length,2);
  assert.equal(provOf(items.find(i=>i.key==='e:al6061t4'),'ys').v,130);
  const grade=allItems().find(i=>i.key==='g:polylitepla');
  assert.equal(provOf(grade,'hdt045').v,60);assert.equal(provOf(grade,'z'),null);
  assert.equal(provOf(grade,'E'),null);assert.equal(selGet(items.find(i=>i.sb==='flex'),'uts'),null);
  catalog.metric='uts';assert.match(spotlight([{...grade,uts:40},{...grade,uts:50}]),/\+25%/);
  console.log('Passed: 166 entries, 8 tabs, EN/AR, SI/US, charts, calculators, selection, backup and comparison');
}
