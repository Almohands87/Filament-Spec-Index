// Review and diagnostic controls share the same run object as the raw trace.
const Q=BenchQuality;
const qInputIds=['minPeak','areaTolerance'];
let qRef='',qRun=null,qCount=-1,qTiming=null;
function reviewSettings(area){
  const minPeak=$('minPeak').valueAsNumber, tol=$('areaTolerance');
  if(!$('minPeak').checkValidity()||!(minPeak>0)){
    $('minPeak').reportValidity();throw new Error(I18N.tr('Set a positive minimum peak.'));
  }
  const areaTolerance=tol.value===''&&!tol.validity.badInput?null:tol.valueAsNumber;
  if(areaTolerance!==null&&(!Number.isFinite(areaTolerance)||areaTolerance<0||areaTolerance>=area)){
    throw new Error(I18N.tr('Area tolerance must be smaller than the original area.'));
  }
  return {fracture:'pending',minPeak,areaTolerance};
}
function qualityText(run){
  if(run.status!=='Completed')return statusText(run);
  const reason=Q.reason(run),label=Q.labels[run.fracture??'legacy'];
  return [label,reason&&reason!==label?reason:''].filter(Boolean).map(x=>I18N.tr(x)).join(' · ');
}
function limitsText(run){
  const b=Q.bounds(run);
  return b?I18N.tr('Stress bounds')+' '+number(b[0])+'–'+number(b[1])+' MPa':'';
}
function renderReview(){
  const r=current, panel=$('quality');
  panel.hidden=!r||r.source!=='nano';
  if(panel.hidden){qRun=null;return;}
  const changed=qRun!==r;
  if(changed||qCount!==samples.length){
    qTiming=Q.timing(samples);qCount=samples.length;
    if(changed){
      qRun=r;
      $('qOutcome').replaceChildren();
      for(const [value,label] of Object.entries(Q.labels)){
        if(value==='legacy'&&r.fracture!=null)continue;
        const opt=document.createElement('option');opt.value=value;opt.textContent=I18N.tr(label);$('qOutcome').append(opt);
      }
      $('qOutcome').value=r.fracture??'legacy';
    }
  }
  const hold=!!Q.reason(r),warning=qTiming?.irregular||qTiming?.missing;
  panel.dataset.state=active?'record':hold?'hold':warning?'warn':'ok';
  $('qState').textContent=active?I18N.tr('Sampling'):qualityText(r);
  $('qTiming').textContent=qTiming?[I18N.tr('Longest interval')+' '+qTiming.max+' ms',warning?I18N.tr('Check sample timing'):''].filter(Boolean).join(' · '):'';
  $('qLimits').textContent=limitsText(r);
  $('qReview').hidden=active||r.status!=='Completed';
  $('qNote').textContent=active?'':[I18N.tr(hold?'Outside averages':'Included in averages'),
    r.minPeak!=null?I18N.tr('Minimum peak')+' '+r.minPeak+' N':'',
    r.excluded?I18N.tr('Change manual exclusion in Edit details.'):'',
    r.fracture==='pending'?I18N.tr('Inspect the specimen before accepting this pull.'):''].filter(Boolean).join(' · ');
}
function validReviewMeta(r,rows,bad){
  const out={};
  if(r.fracture!=null){
    if(typeof r.fracture!=='string'||!Object.hasOwn(Q.labels,r.fracture)||r.fracture==='legacy'||!Number.isFinite(r.minPeak)||r.minPeak<=0)bad();
    out.fracture=r.fracture;out.minPeak=r.minPeak;
  }
  if(r.areaTolerance!=null){
    if(!Number.isFinite(r.areaTolerance)||r.areaTolerance<0||r.areaTolerance>=r.area)bad();
    out.areaTolerance=r.areaTolerance;
  }
  if(r.sampleGap===true||Q.timing(rows)?.missing)out.sampleGap=true;
  if(r.autoStopped===true)out.autoStopped=true;
  return out;
}
const reviewColumns=['fracture','included_in_statistics','minimum_peak_N','area_tolerance_mm2','stress_low_MPa','stress_high_MPa'];
const reviewValues=r=>[r.fracture??'legacy',eligible(r),r.minPeak,r.areaTolerance,...(Q.bounds(r)??[null,null])];
function comparisonMode(prefix,runs){
  const force=$(prefix+'Force'), stress=$(prefix+'Stress'),equal=Q.equalArea(runs);
  force.disabled=!equal;
  if(!equal){if(prefix==='mean')meanField='peakStress';else compareQuantity=4;}
  const useForce=prefix==='mean'?meanField==='peakN':compareQuantity===3;
  force.setAttribute('aria-pressed',String(useForce));stress.setAttribute('aria-pressed',String(!useForce));
  $(prefix+'AreaNote').textContent=equal?'':I18N.tr('Different specimen areas. Compare stress in MPa.');
  return equal;
}
function referenceControls(host,rows){
  if(!rows.some(r=>r.key===qRef))qRef=rows[0].key;
  const panel=document.createElement('div');panel.className='refTools';
  const label=addText(panel,'label','Reference series'), select=document.createElement('select');
  select.id='meanReference';label.append(select);
  rows.forEach((r,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=r.label;o.selected=r.key===qRef;select.append(o);});
  select.onchange=()=>{qRef=rows[Number(select.value)].key;renderMeans();$('meanReference')?.focus({preventScroll:true});};
  addText(panel,'small','Differences use the selected reference. The 95% interval estimates each mean from independent pulls and requires at least two tests.');
  host.append(panel);
  return rows.find(r=>r.key===qRef);
}
function deltaMean(stats,ref){
  if(!ref||!(ref.mean>0))return '—';
  const d=(stats.mean/ref.mean-1)*100;return (d>0?'+':'')+number(d,1)+'%';
}
function meanCI(stats){
  if(stats.n<2)return '—';
  const h=tQuantile(.975,stats.n-1)*stats.sd/Math.sqrt(stats.n);
  return number(stats.mean-h)+' – '+number(stats.mean+h);
}
const verification={points:[],capture:null,live:null,at:0,timer:null};
function canVerify(){return !!port&&device==='READY'&&!active&&!pending&&!fault&&!busy&&!changePending&&!connecting;}
function verifyControls(){
  const v=verification;
  $('vCapture').disabled=!canVerify()||!!v.capture||v.live==null||performance.now()-v.at>1500;
  $('vMass').disabled=!!v.capture;
  $('vUndo').disabled=!v.points.length||!!v.capture;
  $('vExport').disabled=!v.points.length||!!v.capture;
  $('vReset').disabled=!v.points.length&&!v.capture;
}
function stopCapture(){
  clearTimeout(verification.timer);verification.capture=null;verifyControls();refreshControls();
}
function resetVerification(){
  stopCapture();verification.points=[];verification.live=null;
  $('vLive').textContent='— N';drawVerification();
}
function verificationRows(){
  return verification.points.map(p=>{
    const ref=p.mass*9.80665,d=p.force-ref;
    return [p.mass,ref,p.force,d,100*d/ref,p.sd];
  });
}
function drawVerification(){
  const v=verification;
  $('vTable').hidden=!v.points.length;$('vRows').replaceChildren();
  for(const values of verificationRows()){
    const row=$('vRows').insertRow();
    values.forEach((x,i)=>row.insertCell().textContent=i?number(x,3):String(x));
  }
  const fit=Q.calibration(v.points);
  $('vFit').textContent=fit?I18N.tr('Factor multiplier')+' × '+number(fit.gain,6)+' · '+I18N.tr('Largest fitted residual')+' '+number(fit.maxError,3)+' N':'';
  $('vHelp').textContent=I18N.tr(v.points.some(p=>p.force<=0)?'Check load direction and tare.':fit?'Verify with a separate load.':'Use three distinct positive reference masses.');
  verifyControls();
}
function observeLive(force){
  const v=verification;
  if(!canVerify()||!Number.isFinite(force))return;
  v.live=force;v.at=performance.now();$('vLive').textContent=number(force,3)+' N';
  const c=v.capture;
  if(!c){verifyControls();return;}
  c.values.push(force);
  $('vHelp').textContent=I18N.tr('Capturing')+' '+c.values.length+' / 8';
  if(c.values.length===8){
    const stats=repeatStats(c.values.map(x=>({x})),'x');
    v.points.push({mass:c.mass,force:stats.mean,sd:stats.sd});
    stopCapture();drawVerification();
  }
}
function configureQuality(){
  $('minPeak').value=readPref('minPeak','2');
  $('minPeak').onchange=()=>{if($('minPeak').checkValidity())writePref('minPeak',$('minPeak').value);};
  $('qSave').onclick=guarded(async()=>{
    if(active||pending||busy||changePending||storageFailed||!current||qRun!==current||current.status!=='Completed')return;
    const choice=$('qOutcome').value;
    if(!Object.hasOwn(Q.labels,choice)||choice==='legacy'||choice===current.fracture)return;
    busy=true;refreshControls();
    try{
      // Legacy records acquire an explicit review gate only on opt-in.
      if(current.fracture==null)current.minPeak=0.001;
      current.fracture=choice;qRun=null;dirty=true;
      await flush();await updateComparison();renderHistory();renderReview();
      if(!storageFailed)message(I18N.tr('Review saved.')+' '+qualityText(current));
    }finally{busy=false;refreshControls();}
  });
  $('vCapture').onclick=()=>{
    const v=verification,mass=$('vMass').valueAsNumber;
    if(!canVerify()||v.capture||v.live==null||performance.now()-v.at>1500)return;
    if(!Number.isFinite(mass)||mass<=0){$('vMass').reportValidity();$('vHelp').textContent=I18N.tr('Enter a positive mass.');return;}
    v.capture={mass,values:[]};refreshControls();
    v.timer=setTimeout(()=>{stopCapture();$('vHelp').textContent=I18N.tr('Capture timed out. Check the connection.');},6000);
  };
  $('vReset').onclick=resetVerification;
  $('vUndo').onclick=()=>{verification.points.pop();drawVerification();};
  $('vExport').onclick=()=>{
    const rows=[['mass_kg','reference_N','measured_N','error_N','error_percent','sample_sd_N'],...verificationRows()];
    downloadBlob(new Blob([rows.map(r=>r.map(csv).join(',')).join('\r\n')],{type:'text/csv'}),'Bench-verification.csv');
  };
  document.addEventListener('tb-lang',()=>{qRun=null;dirty=true;drawVerification();if(db)renderHistory();});
  drawVerification();
}
