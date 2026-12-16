// Run with node tests/bench_quality.cjs. Exercise the shipped inline code with a simulated Nano.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'../TensileBench.html'),'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
new vm.Script(scripts.join('\n'));
function part(from,to){
  const start=html.indexOf(from),end=html.indexOf(to,start+1);
  assert(start>=0&&end>start,from);
  return html.slice(start,end);
}
const nodes=new Map();
function element(){
  return {value:'',dataset:{},validity:{},children:[],append(x){this.children.push(x)},replaceChildren(){this.children=[]},
    get valueAsNumber(){return this.value===''?NaN:Number(this.value)},checkValidity(){return true},reportValidity(){},
    setAttribute(k,v){this[k]=v},insertRow:element,insertCell:element};
}
const document={createElement:element,addEventListener(){},querySelectorAll:()=>[],getElementById(id){
  if(!nodes.has(id)){assert(html.includes('id="'+id+'"'),id);nodes.set(id,element())}
  return nodes.get(id);
}};
const noop=()=>{},blank=()=>'',reports=[];
let file;
const context=vm.createContext({assert,document,crypto:require('node:crypto'),Blob,performance,TextEncoder,setTimeout,clearTimeout,clearInterval,
  profileKey:blank,profileShort:blank,profileFull:blank,I18N:{tr:x=>x},readPref:(k,v)=>v,guarded:fn=>fn,
  selectedSeries:()=>({materialType:'PETG-CF',material:'PETG-CF',orientation:'Flat'}),readProfile:()=>({}),readPullStart:()=>2,
  optionalTolerance:()=>1,flush:async()=>{},updateComparison:noop,renderHistory:noop,showLive:noop,checkAutoStop:noop,message:noop,
  traceTitle:()=> 'Coupon',pullClock:()=>({setting:{mode:'record'}}),downloadBlob:b=>{file=b},readCsv:async()=> (await file.text()).trim().split('\r\n').map(line=>line.replaceAll('"','').split(',')),
  reports,docSection:noop,docTable:noop,docRow:(_,cells)=>reports.push(cells),addText:noop,
});
const code=[
  part('const $ = id =>','const cap=text=>'),
  part('const hasNumber=run=>','\n'),part('let meanField=', 'let meanCurveKey='),
  part('function statusText(r){','const materialGroup='),
  part('const printColumns=','function condition(run){'),
  part('const BenchQuality=', 'function downloadBlob('),
  part('function validateEntry(entry){','async function restoreBackup'),
  part('function parseLine(line){','async function readPort(p)'),
  part('function repeatStats(runs,key){','// ---------- Lightweight design'),
  part('function lnGamma(z){','// Compare one property'),
  part('function resultsSection(host,groups','function conditionsSection('),
  part('function updateMap(){','let mapFrame='),
  'function drawMap(){return {all:[{runs:[run]}],pts:[],allowForce:false,xm:{name:"x"},ym:{name:"y"}}} const run={};',
  'let inquiry=0,lastPacket=0,compareQuantity=3,comparedTraces=[];'
].join('\n');
vm.runInContext(code,context);
async function checks(){
  db={};port={};device='READY';configureQuality();
  $('area').value='5.2';$('areaTolerance').value='5.2';assert.throws(inputs);
  $('areaTolerance').value='0.1';
  const pull=(peak,seq=2)=>{
    pending=inputs();parseLine('# RUN 5.2000 44250.0000 0');
    parseLine('1,100,0,0,0');parseLine(seq+',200,123,'+peak+','+peak/5.2);
    parseLine('# END 2');renderReview();return current;
  };
  const review=async v=>{$('qOutcome').value=v;await $('qSave').onclick()};
  const weak=pull(0.1);await review('gauge');assert.equal(Q.reason(weak),'Peak below minimum');
  const gap=pull(100,3);assert.equal(gap.status,'Incomplete');assert(!eligible(gap));
  const run=pull(260);assert.equal(run.peakStress,50);assert(!eligible(run));assert.equal(meanSeries().length,0);
  for(const outcome of ['slip','grip','aborted','other','pending']){
    await review(outcome);assert(!eligible(run));assert.equal($('quality').dataset.state,'hold');
  }
  await review('layer');assert(eligible(run));await review('gauge');assert.equal(meanSeries()[0].runs.length,1);
  assert(!eligible({...run,excluded:true}));assert(eligible({...run,fracture:undefined,minPeak:undefined}));
  const restored=validateEntry(JSON.parse(JSON.stringify({run,rows:samples})));
  assert(eligible(restored));assert.equal(restored.fracture,'gauge');
  assert.throws(()=>validateEntry({run:{...run,fracture:'unknown'},rows:samples}));
  assert(!eligible(validateEntry({run,rows:[samples[0],[3,...samples[1].slice(1)]]})));
  assert.deepEqual(Q.bounds(restored),[259/5.3,261/(5.2-0.1)]);
  assert.equal(Q.timing(samples).hz,10);assert(Q.timing([[1,0],[2,10],[3,20],[4,130]]).irregular);
  updateMap();assert($('mapInfo').textContent.includes('Different specimen areas'));
  const mixed=[run,{...run,area:4,peakN:240,peakStress:60}];
  meanField='peakN';comparisonMode('mean',mixed);comparisonMode('compare',mixed);
  assert.equal(meanField,'peakStress');assert.equal(compareQuantity,4);assert($('meanForce').disabled&&$('compareForce').disabled);
  comparisonMode('mean',[run,run]);assert(!$('meanForce').disabled);
  assert.equal(deltaMean({mean:60},{mean:50}),'+20.0%');assert.equal(meanCI({mean:50,n:1}),'—');
  assert.equal(meanCI({mean:50,n:3,sd:1}),'47.52 – 52.48');
  resultsSection(null,[{runs:[...mixed,weak]}],[],new Set(),{mode:'record'});
  assert(reports[2][7].includes('Excluded'));assert.equal(reports[3][2],'—');assert.equal(reports[3][3],'55.00');
  exportSeries([...mixed,weak],mixed);
  const [header,first,second,low,mean]=await readCsv();
  for(const row of [first,second,low,mean])assert.equal(row.length,header.length);
  assert.equal(low[header.indexOf('included_in_statistics')],'false');
  assert.equal(mean[header.indexOf('peak_force_N')],'');assert.equal(mean[header.indexOf('peak_stress_MPa')],'55');
  downloadCsv();const [cols,row]=await readCsv();assert.equal(cols.length,row.length);assert.equal(row[cols.indexOf('fracture')],'gauge');
  parseLine('# STATE READY');
  for(const mass of [1,2,3]){
    const line='# LIVE '+(mass*9.80665*1.1);
    parseLine(line);$('vMass').value=String(mass);$('vCapture').onclick();
    assert($('start').disabled&&$('tare').disabled);
    for(let i=0;i<8;i++)parseLine(line);
    assert(!verification.capture&&!$('start').disabled);
  }
  const fit=Q.calibration(verification.points);assert(Math.abs(fit.gain-1.1)<1e-8&&fit.maxError<1e-8);
  $('vExport').onclick();assert.equal((await readCsv()).length,4);
  parseLine('# STATE ZEROING');assert.equal(verification.points.length,0);
}
vm.runInContext('('+checks.toString()+')()',context).then(()=>console.log('Bench recording, review, statistics, report, CSV, restore and verification passed.')).catch(err=>{console.error(err);process.exitCode=1});
