// Shared by acquisition, reports and the standalone backup importer.
// Completion is a transport state. Acceptance is an operator decision.
const BenchQuality=(()=>{
  const labels={pending:'Awaiting review',gauge:'Gauge fracture',layer:'Layer separation in gauge',
    grip:'Grip fracture',slip:'Specimen slipped',aborted:'No fracture / stopped early',other:'Other invalid test',legacy:'Legacy result'};
  function reason(r){
    if(r.status!=='Completed')return 'Recording incomplete';
    if(r.excluded)return 'Excluded manually';
    if(r.sampleGap)return 'Missing samples';
    if(!Number.isFinite(r.peakStress)||r.peakStress<=0||r.count===0)return 'No positive peak';
    if(r.fracture==null)return r.peakN!=null&&!(r.peakN>0)?'No positive peak':'';
    if(!(r.count>=2)||!Number.isFinite(r.peakN)||!(r.peakN>0))return 'Insufficient samples';
    if(!Number.isFinite(r.minPeak)||r.minPeak<=0||r.peakN<r.minPeak)return 'Peak below minimum';
    if(!['gauge','layer'].includes(r.fracture))return labels[r.fracture]||'Awaiting review';
    return '';
  }
  function equalArea(runs){
    return !runs.length||runs.every(r=>r.area>0&&Number.isFinite(r.area)&&r.area===runs[0].area);
  }
  function timing(rows){
    if(rows.length<2)return null;
    const span=rows.at(-1)[1]-rows[0][1];
    let max=0,missing=rows[0][0]!==1;
    for(let i=1;i<rows.length;i++){
      max=Math.max(max,rows[i][1]-rows[i-1][1]);
      if(rows[i][0]!==rows[i-1][0]+1)missing=true;
    }
    return {max,missing,hz:span>0?(rows.length-1)*1000/span:null,irregular:span<=0||max>2*span/(rows.length-1)};
  }
  // Conservative limits, not a statistical confidence interval.
  function bounds(r){
    const {peakN:f,area:a,areaTolerance:da,forceTolerance:df}=r;
    if(![f,a,da,df].every(Number.isFinite)||f<=0||df<0||da<0||a<=da)return null;
    return [Math.max(0,f-df)/(a+da),(f+df)/(a-da)];
  }
  function calibration(points){
    if(points.length<3||new Set(points.map(p=>p.mass)).size<3)return null;
    let xx=0,xy=0;
    for(const p of points){
      if(!Number.isFinite(p.mass)||!Number.isFinite(p.force)||p.mass<=0||p.force<=0)return null;
      const n=p.mass*9.80665;
      xx+=n*n;xy+=n*p.force;
    }
    const gain=xy/xx;
    if(!(gain>0)||!Number.isFinite(gain))return null;
    const maxError=Math.max(...points.map(p=>Math.abs(p.force/gain-p.mass*9.80665)));
    return {gain,maxError};
  }
  return {labels,reason,equalArea,timing,bounds,calibration};
})();
