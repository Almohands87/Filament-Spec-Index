"""Assemble v2.1 on the generated v2.0 HTML. All edits are checked."""
from pathlib import Path

HERE = Path(__file__).resolve().parent


def upgrade(page):
    def src(filename):
        return (HERE / filename).read_text(encoding='utf-8')

    def edit(old, new, count=1):
        nonlocal page
        assert page.count(old) == count, (old, page.count(old))
        page = page.replace(old, new)

    def before(anchor, code):
        edit(anchor, code + '\n' + anchor)

    def after(anchor, code):
        edit(anchor, anchor + '\n' + code)

    edit("statusText(run)+(run.excluded?' · Excluded':'')", "qualityText(run)")
    edit('Break detected. Ending the recording…','Force dropped. Ending the recording…',2)
    edit('اكتُشف الكسر. جارٍ إنهاء التسجيل…','انخفضت القوة. جارٍ إنهاء التسجيل…')
    edit('Break detected, recording stopped automatically. Stop the motor. The test is available in Saved tests.', 'Force dropped. Recording stopped automatically. Stop the motor and review the specimen.',2)
    edit('اكتُشف الكسر وتوقف التسجيل تلقائيًا. أوقف المحرك. الاختبار متاح في «الاختبارات المحفوظة».','انخفضت القوة وتوقف التسجيل تلقائيًا. أوقف المحرك وراجع العيّنة.')
    edit('Recording ended. The test is available in Saved tests.', 'Recording ended. Inspect the specimen and save your review.',2)
    edit('انتهى التسجيل. الاختبار متاح في «الاختبارات المحفوظة».','انتهى التسجيل. افحص العيّنة واحفظ المراجعة.')
    before('</style>', src('bench.css'))
    before('I18N.start();', src('ar.js'))
    before('function inputs(){', src('quality.js') + '\n' + src('bench.js'))
    before('<div class="result-actions"><small id="traceInfo">', src('review.html'))
    before('<details class="help calx" open="" id="setupHelp"', src('verification.html'))
    before('<label>Calibrated force tolerance ± N<input id="forceTolerance"', '''<label>Minimum peak for averages (N)<input type="number" id="minPeak" min="0.001" required step="any" value="2"></label>
<label>Original area tolerance ± mm²<input type="number" id="areaTolerance" min="0" step="any" placeholder="Unspecified"></label>
<p class="small">Enter both tolerances for worst-case stress bounds. The minimum peak does not change the pull clock.</p>''')
    before('configureBench();init();', 'configureQuality();')
    edit('return {...data,pullStartForce:readPullStart()', 'return {...data,...reviewSettings(Number(area.toFixed(4))),pullStartForce:readPullStart()')
    after("  $('pullStart').disabled=locked||!db;", """  for(const id of qInputIds)$(id).disabled=locked||!db;
  $('qSave').disabled=$('qOutcome').disabled=locked||storageFailed||!db;
  verifyControls();
  if(verification.capture){$('start').disabled=true;$('tare').disabled=true;}""")
    edit("if(Number.isFinite(val))showLive(val);return;", "if(Number.isFinite(val)){showLive(val);observeLive(val);}return;")
    edit("if(mode==='NEED_ZERO'||mode==='ZEROING')showLive(null);","if(mode==='NEED_ZERO'||mode==='ZEROING'){showLive(null);resetVerification();}")
    edit("device='NEED_ZERO';showLive(null);refreshControls();return;", "device='NEED_ZERO';showLive(null);resetVerification();refreshControls();return;")
    edit('connecting=false;showLive(null);refreshControls();','connecting=false;showLive(null);resetVerification();refreshControls();')
    after("  if(line==='# TENSILE_BENCH 1'){","    resetVerification();")
    after("  const original=current&&legacyName(current);", "  renderReview();")
    edit("return !run.excluded&&run.status==='Completed'&&run.count>0&&Number.isFinite(run.peakN)&&Number.isFinite(run.peakStress);",
         "return run.count>0&&Number.isFinite(run.peakN)&&!Q.reason(run);")
    edit('return {...metadata,pullStartForce:r.pullStartForce', 'return {...metadata,...validReviewMeta(r,rows,bad),pullStartForce:r.pullStartForce')
    edit("if(statusText(x)!=='Completed'||x.excluded)addText(nc,'small',statusText(x)+(x.excluded?' · Excluded':''));",
         "if(!eligible(x))addText(nc,'small',qualityText(x),'qFlag');")
    edit("stc.textContent=statusText(x)+(x.excluded?' · Excluded':'');","stc.textContent=qualityText(x);")
    after("if(s.inc.length!==s.runs.length)addText(tc,'small',s.inc.length+' in averages');",
          "        if(s.runs.some(x=>x.fracture==='pending'&&x.status==='Completed'))addText(nc,'small','Review required','qFlag');")
    edit("statusText(r)!=='Completed'?statusText(r):'',r.excluded?'Excluded from statistics':''", "qualityText(r),!eligible(r)?'Excluded from statistics':''")
    after("const section=docSection(host,'Remarks'),list=document.createElement('ul');list.className='doc-remarks';section.append(list);",
          """  for(const r of runs){
    const limits=limitsText(r);
    if(limits)addText(list,'li',reportLabel(r,groups)+' · A₀ '+r.area+' ± '+r.areaTolerance+' mm² · '+limits);
  }""")
    edit("'excluded_from_average',...printColumns", "'excluded_from_average',...printColumns,...reviewColumns")
    edit("'time_from_pull_s',...printColumns", "'time_from_pull_s',...printColumns,...reviewColumns")
    edit("!!r.excluded,...printValues(r)]", "!eligible(r),...printValues(r),...reviewValues(r)]")
    edit("!!r.excluded,r.pullStartForce", "!eligible(r),r.pullStartForce")
    edit("const tail=','+printValues(r).map(csv)", "const tail=','+[...printValues(r),...reviewValues(r)].map(csv)")
    edit("...printValues(first)]", "...printValues(first),...reviewColumns.map(()=>'')]")
    before("    rows.push(['mean',...prefix", "    if(!Q.equalArea(averaged))peaks[0]='';")

    # Shared comparison policy for both curves and series summaries.
    for prefix in ('mean','compare'):
        original = f'<button aria-pressed="true" id="{prefix}Force">Force</button><button aria-pressed="false" id="{prefix}Stress">Stress</button></div></div>'
        replacement = original.replace('true', 'FALSE').replace('false', 'true').replace('FALSE', 'false')
        edit(original, replacement+f'<p class="small areaWarning" id="{prefix}AreaNote"></p>')
    edit("let meanField='peakN';","let meanField='peakStress';")
    edit('compareRequest=0,compareQuantity=3','compareRequest=0,compareQuantity=4')
    before("  $('comparison').hidden=!ids.length;", "  comparisonMode('compare',ids.map(id=>saved.get(id)));")
    after("  const host=$('meanResults'); host.replaceChildren();", "  const allowForce=comparisonMode('mean',selected.flatMap(s=>s.runs));")
    before("  addText(host,'h3',isForce?", """  const ref=referenceControls(host,rows);
  if(new Set(rows.map(r=>JSON.stringify([r.sample.orientation,r.sample.printer,profileKey(r.sample)]))).size>1)
    addText(host,'p','Check preparation and orientation before comparing.','areaWarning');""")
    edit("'SD (MPa)','σ/ρ (kN·m/kg)'", "'SD (MPa)','Difference (%)','95% CI ('+unit+')','σ/ρ (kN·m/kg)'")
    edit("number(s.force.mean),number(s.force.sd),number(s.stress.mean),number(s.stress.sd),(li=>",
         "allowForce?number(s.force.mean):'—',allowForce?number(s.force.sd):'—',number(s.stress.mean),number(s.stress.sd),deltaMean(isForce?s.force:s.stress,isForce?ref.force:ref.stress),meanCI(isForce?s.force:s.stress),(li=>")
    edit("inc,force:repeatStats(inc,'peakN')","inc,force:Q.equalArea(inc)?repeatStats(inc,'peakN'):null")
    edit("inc=runs.filter(eligible),f=repeatStats(inc,'peakN')","inc=runs.filter(eligible),f=Q.equalArea(inc)?repeatStats(inc,'peakN'):null")
    edit("if(included.length>=2){", "if(included.length>=2&&Q.equalArea(included)){")
    edit("docRow(body,['Mean','',number(f.mean)", "const allowForce=Q.equalArea(included);\n    docRow(body,['Mean','',allowForce?number(f.mean):'—'")
    edit("docRow(body,['SD','',number(f.sd)", "docRow(body,['SD','',allowForce?number(f.sd):'—'")
    edit("docRow(body,['CV','',number(f.sd/f.mean*100,1)+' %'", "docRow(body,['CV','',allowForce?number(f.sd/f.mean*100,1)+' %':'—'")
    before("  const isForce=meanField==='peakN',unit=isForce?'N':'MPa',section=", """  const allowForce=comparisonMode('mean',runs);""")
    edit("String(r.force.n),number(r.force.mean),number(r.force.sd),cv(r.force),","String(r.force.n),allowForce?number(r.force.mean):'—',allowForce?number(r.force.sd):'—',allowForce?cv(r.force):'—',")
    after("  const rows=selected.map(s=>({s,force:repeatStats(s.runs,'peakN'),stress:repeatStats(s.runs,'peakStress')}));", """  if(!allowForce)addText(section,'p','Different specimen areas. Compare stress in MPa.','doc-note');
  const ref=rows.find(r=>r.s.key===qRef)||rows[0],stat=r=>isForce?r.force:r.stress;
  addText(section,'p',I18N.tr('Reference series')+' · '+ref.s.label,'doc-note');
  const diff=docTable(section,[['Series'],['Difference','%',1],['95% CI ('+unit+')','',1]],'results');
  rows.forEach((r,i)=>docRow(diff,['Series '+(i+1),deltaMean(stat(r),stat(ref)),meanCI(stat(r))],[1,2]));""")
    edit('tr.insertCell().textContent=a;tr.insertCell().textContent=b;', "tr.insertCell().textContent=Q.equalArea(completed)?a:'—';tr.insertCell().textContent=b;")
    edit("get:s=>s.force.mean,sd:s=>s.force.sd", "get:s=>Q.equalArea(s.runs)?s.force.mean:null,sd:s=>Q.equalArea(s.runs)?s.force.sd:null")
    edit("['Mean peak force '+number(s.force.mean)", "[!Q.equalArea(s.runs)?I18N.tr('Different specimen areas. Compare stress in MPa.'):'Mean peak force '+number(s.force.mean)")
    before('    const v=completed.reduce((sum,r)=>sum+r[field],0)/n;', "    if(field==='peakN'&&!Q.equalArea(completed))continue;")
    edit("const inc=runs.filter(eligible),st=repeatStats(inc,'peakStress');", "const inc=runs.filter(r=>r.source==='nano'&&eligible(r)),st=repeatStats(inc,'peakStress');")
    edit("const all=mapSeries(),pts=all.filter", "const pts=all.filter")
    before("  const xm=mapMetrics.find(m=>m.key===$('mapX').value)", '''  const all=mapSeries(),allowForce=Q.equalArea(all.flatMap(s=>s.runs));
  for(const axis of ['X','Y']){
    const select=$('map'+axis);
    select.querySelector('option[value="force"]').disabled=!allowForce;
    if(!allowForce&&select.value==='force'){
      select.value='stress';
      $('mapRef'+axis).value='';
    }
  }''')
    edit('{all,pts,xm,ym}', '{all,pts,xm,ym,allowForce}', 2)
    after("  $('mapInfo').textContent=!all.length?'Record and complete tests to build the map. Excluded pulls are left out.':", "    !allowForce?I18N.tr('Different specimen areas. Compare stress in MPa.')+' · '+pts.length+' / '+all.length:")
    edit('library.html?embed=1&tab=map&theme=', 'library.html?embed=1&tab=browse&theme=')
    return page.replace('v2.0.0','v2.1.0')


if __name__ == '__main__':
    import sys
    Path(sys.argv[2]).write_text(upgrade(Path(sys.argv[1]).read_text(encoding='utf-8')),encoding='utf-8')
