/* ================= v2 library: property map + engineering benchmarks ================= */
const QS=new URLSearchParams(location.search);
const EMBED=QS.get('embed')==='1';
if(EMBED) document.body.classList.add('embed');
Object.assign(S,{tab:QS.get('tab')||'map',efam:'all',esort:'spec',eopen:null,
  mprop:'s',mbasis:'yield',morient:'xy',midx:'tie',mhide:[]});
let USER=[], USER_NOTE='', USER_FROM='';

const T2={
en:{tabs:{map:'Property map',finder:'Finder',data:'Filaments',eng:'Metals & composites',compare:'Compare',classes:'Classes'},
  eyebrow:'Tensile Bench · materials library',title:'Materials Library',
  sub:n=>n.f+' printed filaments · '+n.e+' metals, composites and machined plastics · datasheet and specification values',
  mapLede:'Every material on one log–log chart. Each guide line has the slope of a lightweight-design index: materials above it beat the reference for that kind of part. Your own test series appear as white diamonds.',
  prop:'Property',strength:'Strength',stiff:'Stiffness',basis:'Metal and plastic strength',yieldB:'Yield (design)',ultB:'Ultimate',
  orient:'Printed filaments',xy:'Along layers (XY)',z:'Across layers (Z, estimated)',
  idx:'Design for minimum mass as a',tie:'Tie (tension)',beam:'Beam (bending)',panel:'Panel (bending)',
  show:'Groups',you:'Your results',
  idxHelp:{tie:'A rod or strap in tension. Mass for a given load scales as ρ/σ, so rank by σ/ρ.',
    beam:'A beam in bending whose cross-section size you can choose. Rank by σ^(2/3)/ρ.',
    panel:'A plate of fixed width whose thickness you can choose. Rank by σ^(1/2)/ρ: low density wins.'},
  idxHelpE:{tie:'Stiff rod or strap: rank by E/ρ.',beam:'Stiff beam with free section size: rank by E^(1/2)/ρ.',panel:'Stiff panel with free thickness: rank by E^(1/3)/ρ.'},
  refLine:r=>'Dashed line through '+r+'. Above it: lighter than '+r+' for the same job.',
  xAx:'Density ρ (g/cm³) →',yS:'Strength σ (MPa) →',yE:'Young’s modulus E (GPa) →',
  rankT:'Ranking',rank:'#',mat:'Material',grp:'Group',val:'Value',rho:'ρ',index:'Index',vsRef:'vs ref.',
  more:n=>n+' more not shown',
  youEmbed:n=>n?n+' of your test series are on the map (strength along the tested orientation, density assumed from the library).':'No saved test series with a known filament density yet. Run and save a test in the Bench and it appears here.',
  youPublic:'Load a Tensile Bench backup (.json) to put your own test series on the map. The file stays in your browser.',
  load:'Load backup…',clear:'Remove my results',
  loaded:(n,f)=>n+' series from '+f,noRho:l=>'No library density for: '+l+'. Use the library name as the material type to include it.',
  badFile:'That file is not a Tensile Bench backup.',
  famAll:'All',sort:'Sort by',sSpec:'Strength / weight',sStr:'Strength',sRho:'Density',sName:'Name',
  engLede:'Specification minimums are the floor a certified product must meet; typical values are what a coupon usually shows. Composites and plastics are typical values only.',
  specMin:'Spec minimum',typical:'Typical',uts:'UTS',ys:'Yield',E:'Young’s modulus',dens:'Density',elong:'Elongation',sr:'Strength / weight',
  srN:'σ/ρ, kN·m/kg, from typical yield (or minimum)',vs6061:'of 6061-T6',std:'Standard',sources:'Sources',
  form:'Condition',noYield:'no yield: brittle',dash:'—',goodFor:'Good for',open:'Open',
  footX:'<b>Metals</b> show the specification minimum (ASTM, EN, AMS) next to the typical handbook value. Design to the minimum; compare tests to the typical. <b>Composites</b> are laminate values along the fibres unless marked ±45°, and printed fibre filaments behave much more like the off-axis case across layers. On the map, metal whiskers run from the minimum to the typical value.'},
ar:{tabs:{map:'خريطة الخصائص',finder:'المرشد',data:'الفتائل',eng:'معادن ومركبات',compare:'المقارنة',classes:'التصنيف'},
  eyebrow:'Tensile Bench · مكتبة المواد',title:'مكتبة المواد',
  sub:n=>n.f+' فتيلة طباعة · '+n.e+' من المعادن والمواد المركبة والبلاستيك المشغّل · قيم النشرات والمواصفات',
  mapLede:'كل المواد على مخطط لوغاريتمي واحد. لكل خط إرشادي ميل مؤشر من مؤشرات التصميم الخفيف: المواد فوقه تتفوق على المادة المرجعية لذلك النوع من القطع. سلاسل اختباراتك تظهر كمعيّنات بيضاء.',
  prop:'الخاصية',strength:'المقاومة',stiff:'الصلابة',basis:'مقاومة المعادن والبلاستيك',yieldB:'الخضوع (للتصميم)',ultB:'القصوى',
  orient:'الفتائل المطبوعة',xy:'مع الطبقات (XY)',z:'عبر الطبقات (Z، تقدير)',
  idx:'صمّم لأقل كتلة كـ',tie:'عضو شد',beam:'عارضة (انحناء)',panel:'لوح (انحناء)',
  show:'المجموعات',you:'نتائجك',
  idxHelp:{tie:'قضيب أو حزام تحت الشد. الكتلة لحمل معيّن تتناسب مع ρ/σ، فالترتيب حسب σ/ρ.',
    beam:'عارضة تحت الانحناء يمكنك اختيار حجم مقطعها. الترتيب حسب σ^(2/3)/ρ.',
    panel:'لوح بعرض ثابت يمكنك اختيار سماكته. الترتيب حسب σ^(1/2)/ρ: الكثافة المنخفضة تفوز.'},
  idxHelpE:{tie:'قضيب أو حزام صلب: الترتيب حسب E/ρ.',beam:'عارضة صلبة بمقطع حر: الترتيب حسب E^(1/2)/ρ.',panel:'لوح صلب بسماكة حرة: الترتيب حسب E^(1/3)/ρ.'},
  refLine:r=>'الخط المتقطع يمر عبر '+r+'. ما فوقه أخف من '+r+' للمهمة نفسها.',
  xAx:'الكثافة ρ (غم/سم³) ←',yS:'المقاومة σ (ميجاباسكال) ←',yE:'معامل يونغ E (جيجاباسكال) ←',
  rankT:'الترتيب',rank:'#',mat:'المادة',grp:'المجموعة',val:'القيمة',rho:'ρ',index:'المؤشر',vsRef:'مقابل المرجع',
  more:n=>n+' أخرى غير معروضة',
  youEmbed:n=>n?n+' من سلاسل اختباراتك على الخريطة (المقاومة في اتجاه الاختبار، والكثافة مفترضة من المكتبة).':'لا توجد بعد سلاسل محفوظة بكثافة فتيلة معروفة. أجرِ اختباراً واحفظه في المنصة وسيظهر هنا.',
  youPublic:'حمّل نسخة احتياطية من Tensile Bench ‏(.json) لتضع سلاسل اختباراتك على الخريطة. يبقى الملف في متصفحك.',
  load:'تحميل نسخة احتياطية…',clear:'إزالة نتائجي',
  loaded:(n,f)=>n+' سلسلة من '+f,noRho:l=>'لا توجد كثافة في المكتبة لـ: '+l+'. استخدم اسم المكتبة كنوع للمادة لإدراجها.',
  badFile:'هذا الملف ليس نسخة احتياطية من Tensile Bench.',
  famAll:'الكل',sort:'الترتيب حسب',sSpec:'المقاومة / الوزن',sStr:'المقاومة',sRho:'الكثافة',sName:'الاسم',
  engLede:'الحد الأدنى للمواصفة هو ما يجب أن يحققه المنتج المعتمد؛ والقيمة النموذجية هي ما تعطيه العينة عادة. المواد المركبة والبلاستيك قيم نموذجية فقط.',
  specMin:'الحد الأدنى للمواصفة',typical:'نموذجي',uts:'الشد الأقصى',ys:'الخضوع',E:'معامل يونغ',dens:'الكثافة',elong:'الاستطالة',sr:'المقاومة / الوزن',
  srN:'σ/ρ بوحدة كيلونيوتن·م/كغ، من الخضوع النموذجي (أو الأدنى)',vs6061:'من 6061-T6',std:'المواصفة',sources:'المصادر',
  form:'الحالة',noYield:'لا خضوع: هش',dash:'—',goodFor:'مناسب لـ',open:'فتح',
  footX:'<b>المعادن</b> تعرض الحد الأدنى للمواصفة (ASTM وEN وAMS) بجانب القيمة النموذجية. صمّم على الحد الأدنى وقارن الاختبارات بالنموذجي. <b>المواد المركبة</b> قيم رقائق على امتداد الألياف ما لم يُذكر ±٤٥°، والفتائل المطبوعة بالألياف تتصرف عبر الطبقات أقرب بكثير إلى الحالة خارج المحور. في الخريطة يمتد خط المعدن من الحد الأدنى إلى القيمة النموذجية.'}
};
const t2=k=>T2[L][k];
const famOf=id=>ENG_FAMS.find(f=>f.id===id);
const famName=id=>famOf(id)[L==='ar'?'ar':'en'];
const nf=(v,d=0)=>v==null||!isFinite(v)?'—':(+v).toFixed(d);
const engAr=(e,k)=>(L==='ar'&&e.ar&&e.ar[k])?e.ar[k]:e[{p:'pros',c:'cons',u:'use',n:'note'}[k]];

/* strength used on the map / for ranking: yield for metals and plastics (Ashby convention), tensile for composites */
function engS(e,basis){
  if(basis==='ult') return {v:e.uts??e.utsMin,lo:e.uts!=null&&e.utsMin!=null?e.utsMin:null};
  if(e.fam==='cx') return {v:e.uts,lo:null};
  return {v:e.ys??e.ysMin,lo:e.ys!=null&&e.ysMin!=null?e.ysMin:null};
}
const K={s:{tie:1,beam:1.5,panel:2},e:{tie:1,beam:2,panel:3}};
const idxOf=(v,rho,k)=>Math.pow(v,1/k)/rho;

function mapItems(){
  const P=S.mprop, out=[];
  if(!S.mhide.includes('fil')) M.forEach(m=>{
    const v=P==='s'?(S.morient==='z'?m.tensile*m.zRatio:m.tensile):m.modulus/1000;
    if(v>0&&m.density>0) out.push({kind:'fil',id:m.id,name:m.name,fam:'fil',rho:m.density,v,lo:null});
  });
  ENG.forEach(e=>{ if(S.mhide.includes(e.fam)) return;
    const s=P==='s'?engS(e,S.mbasis):{v:e.E,lo:null};
    if(s.v>0) out.push({kind:'eng',id:e.id,name:e.name,fam:e.fam,rho:e.rho,v:s.v,lo:s.lo});
  });
  if(P==='s'&&!S.mhide.includes('you')) USER.forEach((u,i)=>{ if(u.rho>0&&u.mean>0)
    out.push({kind:'you',id:'you'+i,name:u.label,fam:'you',rho:u.rho,v:u.mean,lo:null,sd:u.sd,n:u.n,src:u.rhoSource});});
  return out;
}
function refItem(items){
  const k=K[S.mprop][S.midx];
  const mine=items.filter(i=>i.kind==='you').sort((a,b)=>idxOf(b.v,b.rho,k)-idxOf(a.v,a.rho,k))[0];
  if(mine) return mine;
  const al=ENG.find(e=>e.id==='al6061'), s=S.mprop==='s'?engS(al,S.mbasis):{v:al.E};
  return {kind:'eng',id:'al6061',name:al.name,fam:'al',rho:al.rho,v:s.v};
}

function vMap(){
  const P=S.mprop, k=K[P][S.midx], items=mapItems(), ref=refItem(items), refI=idxOf(ref.v,ref.rho,k);
  const opt=(arr)=>arr.map(([id,l])=>({id,label:l}));
  let h='<div class="view"><p class="lede">'+t2('mapLede')+'</p><div class="mctl">'+
    '<div><div class="lab">'+t2('prop')+'</div>'+chips(opt([['s',t2('strength')],['e',t2('stiff')]]),P,'mprop')+'</div>'+
    '<div><div class="lab">'+t2('idx')+'</div>'+chips(opt([['tie',t2('tie')],['beam',t2('beam')],['panel',t2('panel')]]),S.midx,'midx')+'</div>'+
    (P==='s'?'<div><div class="lab">'+t2('orient')+'</div>'+chips(opt([['xy',t2('xy')],['z',t2('z')]]),S.morient,'morient')+'</div>'+
      '<div><div class="lab">'+t2('basis')+'</div>'+chips(opt([['yield',t2('yieldB')],['ult',t2('ultB')]]),S.mbasis,'mbasis')+'</div>':'')+
    '</div><div class="lab" style="margin-top:12px">'+t2('show')+'</div>'+
    chips(ENG_FAMS.map(f=>({id:f.id,label:f[L==='ar'?'ar':'en']})).concat(P==='s'?[{id:'you',label:t2('you')}]:[]),
      ENG_FAMS.map(f=>f.id).concat(['you']).filter(id=>!S.mhide.includes(id)),'mhide',true)+
    '<p class="idxhelp">'+(P==='s'?t2('idxHelp'):t2('idxHelpE'))[S.midx]+' '+t2('refLine')(esc(ref.name))+'</p>';
  h+='<div class="mapbox" id="mapbox">'+mapSvg(items,ref,k)+'<div class="mtip" id="mtip" hidden></div></div>';
  h+=youBlock();
  h+=rankTable(items,ref,k,refI);
  return h+'</div>';
}

function mapSvg(items,ref,k){
  const P=S.mprop, W=760,H=470,l=60,r=14,tp=14,b=44;
  const xr=[Math.log10(0.5),Math.log10(10)], yr=P==='s'?[Math.log10(5),Math.log10(3000)]:[-2,Math.log10(300)];
  const X=v=>l+(Math.log10(v)-xr[0])/(xr[1]-xr[0])*(W-l-r), Y=v=>H-b-(Math.log10(v)-yr[0])/(yr[1]-yr[0])*(H-b-tp);
  const xt=[0.5,1,2,5,10], yt=P==='s'?[10,30,100,300,1000,3000]:[0.01,0.1,1,10,100];
  let s='<svg viewBox="0 0 '+W+' '+H+'" class="amap" role="img" aria-label="'+esc((P==='s'?t2('yS'):t2('yE'))+' / '+t2('xAx'))+'">';
  s+='<defs><clipPath id="pc"><rect x="'+l+'" y="'+tp+'" width="'+(W-l-r)+'" height="'+(H-b-tp)+'"/></clipPath></defs>';
  xt.forEach(v=>{s+='<line class="gl" x1="'+X(v)+'" y1="'+tp+'" x2="'+X(v)+'" y2="'+(H-b)+'"/><text class="ax" x="'+X(v)+'" y="'+(H-b+15)+'" text-anchor="middle">'+v+'</text>';});
  yt.forEach(v=>{s+='<line class="gl" x1="'+l+'" y1="'+Y(v)+'" x2="'+(W-r)+'" y2="'+Y(v)+'"/><text class="ax" x="'+(l-7)+'" y="'+(Y(v)+3)+'" text-anchor="end">'+v+'</text>';});
  s+='<text class="axt" x="'+((l+W-r)/2)+'" y="'+(H-8)+'" text-anchor="middle">'+t2('xAx')+'</text>';
  s+='<text class="axt" transform="translate(15 '+((tp+H-b)/2)+') rotate(-90)" text-anchor="middle">'+(P==='s'?t2('yS'):t2('yE'))+'</text>';
  /* reference index line: v = (C·ρ)^k with C = v_ref^(1/k)/ρ_ref; shade the better side */
  const C=Math.pow(ref.v,1/k)/ref.rho, ln=[0.5,10].map(rho=>[X(rho),Y(Math.pow(C*rho,k))]);
  s+='<g clip-path="url(#pc)"><path class="better" d="M'+ln[0][0]+' '+ln[0][1]+' L'+ln[1][0]+' '+ln[1][1]+' L'+(W-r)+' '+tp+' L'+l+' '+tp+' Z"/>'+
    '<line class="refl" x1="'+ln[0][0]+'" y1="'+ln[0][1]+'" x2="'+ln[1][0]+'" y2="'+ln[1][1]+'"/>';
  const order=items.slice().sort((a,b)=>({fil:0,eng:1,you:2}[a.kind]-{fil:0,eng:1,you:2}[b.kind]));
  order.forEach(it=>{
    const cx=X(it.rho), cy=Y(it.v), col=it.kind==='you'?'#FFFFFF':famOf(it.fam).c;
    const tip=esc(it.name)+'|'+(it.kind==='you'?t2('you'):famName(it.fam))+'|'+nf(it.v,it.v<10?2:0)+(P==='s'?' MPa':' GPa')+
      (it.lo!=null?' (min '+nf(it.lo)+')':'')+(it.sd!=null?' ± '+nf(it.sd,1)+' · n='+it.n:'')+'|ρ '+nf(it.rho,2)+' g/cm³'+(it.src?' ('+esc(it.src)+')':'')+
      '|'+t2('index')+' '+nf(idxOf(it.v,it.rho,k),2);
    const act=it.kind==='fil'?' data-act="open" data-v="'+it.id+'"':it.kind==='eng'?' data-act="eopen" data-v="'+it.id+'"':'';
    s+='<g class="pt pt-'+it.kind+'" data-tip="'+tip+'"'+act+'>';
    if(it.lo!=null) s+='<line class="wh" x1="'+cx+'" y1="'+Y(it.lo)+'" x2="'+cx+'" y2="'+cy+'" stroke="'+col+'"/><line class="wh" x1="'+(cx-3)+'" y1="'+Y(it.lo)+'" x2="'+(cx+3)+'" y2="'+Y(it.lo)+'" stroke="'+col+'"/>';
    if(it.kind==='you') s+='<path d="M'+cx+' '+(cy-8)+' L'+(cx+8)+' '+cy+' L'+cx+' '+(cy+8)+' L'+(cx-8)+' '+cy+' Z" fill="#fff" stroke="#FFD166" stroke-width="2"/>';
    else if(it.kind==='eng') s+='<rect x="'+(cx-4.5)+'" y="'+(cy-4.5)+'" width="9" height="9" rx="2" fill="'+col+'" stroke="#08111d"/>';
    else s+='<circle cx="'+cx+'" cy="'+cy+'" r="4.2" fill="'+col+'" fill-opacity=".85" stroke="#08111d" stroke-width=".8"/>';
    s+='<circle cx="'+cx+'" cy="'+cy+'" r="10" fill="transparent"/></g>';
  });
  /* direct labels: your series first, then benchmarks; skip any that would collide */
  const placed=[], lab=items.filter(i=>i.kind!=='fil').sort((a,b)=>(a.kind==='you'?-1:0)-(b.kind==='you'?-1:0));
  lab.forEach(it=>{
    const x=X(it.rho)+9, y=Y(it.v)+3, w=it.name.length*5.3+4;
    if(x+w>W-r||placed.some(p=>Math.abs(p.y-y)<10&&x<p.x+p.w&&p.x<x+w)) return;
    placed.push({x,y,w});
    s+='<text class="'+(it.kind==='you'?'lbl-you':'lbl')+'" x="'+x+'" y="'+y+'">'+esc(it.name)+'</text>';
  });
  return s+'</g></svg>';
}

function youBlock(){
  if(S.mprop!=='s') return '';
  let h='<div class="youbox"><div class="lab">'+t2('you')+'</div>';
  if(EMBED) h+='<p>'+t2('youEmbed')(USER.filter(u=>u.rho>0).length)+'</p>';
  else h+='<p>'+(USER.length?t2('loaded')(USER.length,esc(USER_FROM)):t2('youPublic'))+'</p>'+
    '<div class="yb"><button class="chip" data-act="youload">'+t2('load')+'</button>'+
    (USER.length?'<button class="chip" data-act="youclear">'+t2('clear')+'</button>':'')+
    '<input type="file" id="youFile" accept=".json,application/json" hidden></div>';
  if(USER_NOTE) h+='<p class="warnt">'+esc(USER_NOTE)+'</p>';
  return h+'</div>';
}

function rankTable(items,ref,k,refI){
  const rows=items.map(i=>({...i,ix:idxOf(i.v,i.rho,k)})).sort((a,b)=>b.ix-a.ix);
  const top=rows.slice(0,15), extra=rows.slice(15).filter(r=>r.kind==='you');
  const P=S.mprop;
  const tr=(r)=>{const i=rows.indexOf(r)+1, col=r.kind==='you'?'#FFFFFF':famOf(r.fam).c;
    const name=r.kind==='fil'?'<button class="lnk" data-act="open" data-v="'+r.id+'">'+esc(r.name)+'</button>':
      r.kind==='eng'?'<button class="lnk" data-act="eopen" data-v="'+r.id+'">'+esc(r.name)+'</button>':'<b>'+esc(r.name)+'</b>';
    return '<tr class="'+(r.kind==='you'?'me':'')+(r.id===ref.id?' ref':'')+'"><td class="num">'+i+'</td><td><span class="sw" style="background:'+col+'"></span>'+name+'</td>'+
      '<td class="grp">'+(r.kind==='you'?t2('you'):famName(r.fam))+'</td><td class="num">'+nf(r.v,r.v<10?2:0)+'</td><td class="num">'+nf(r.rho,2)+'</td>'+
      '<td class="num">'+nf(r.ix,2)+'</td><td class="num">'+nf(r.ix/refI*100)+'%</td></tr>';};
  let h='<section class="rank"><h4>'+t2('rankT')+' · <em>'+(P==='s'?{tie:'σ/ρ',beam:'σ^(2/3)/ρ',panel:'σ^(1/2)/ρ'}:{tie:'E/ρ',beam:'E^(1/2)/ρ',panel:'E^(1/3)/ρ'})[S.midx]+'</em></h4>'+
    '<div class="tscroll"><table><thead><tr><th class="num">'+t2('rank')+'</th><th>'+t2('mat')+'</th><th>'+t2('grp')+'</th><th class="num">'+(P==='s'?'σ MPa':'E GPa')+
    '</th><th class="num">ρ</th><th class="num">'+t2('index')+'</th><th class="num">'+t2('vsRef')+'</th></tr></thead><tbody>'+
    top.map(tr).join('')+(extra.length?'<tr class="gap"><td colspan="7">…</td></tr>'+extra.map(tr).join(''):'')+'</tbody></table></div>'+
    (rows.length>15?'<div class="count">'+t2('more')(rows.length-15-extra.length)+'</div>':'')+'</section>';
  return h;
}

/* ================= view: metals & composites ================= */
function vEng(){
  const k=K.s.tie;
  const srOf=e=>{const s=engS(e,'yield');return s.v?s.v/e.rho:0;};
  let list=ENG.filter(e=>S.efam==='all'||e.fam===S.efam);
  list=list.slice().sort({spec:(a,b)=>srOf(b)-srOf(a),str:(a,b)=>engS(b,'yield').v-engS(a,'yield').v,rho:(a,b)=>a.rho-b.rho,name:(a,b)=>a.name.localeCompare(b.name)}[S.esort]);
  let h='<div class="view"><p class="lede">'+t2('engLede')+'</p>'+
    chips([{id:'all',label:t2('famAll')}].concat(ENG_FAMS.filter(f=>f.id!=='fil').map(f=>({id:f.id,label:f[L==='ar'?'ar':'en']}))),S.efam,'efam')+
    '<div class="lab" style="margin-top:14px">'+t2('sort')+'</div>'+
    chips([['spec',t2('sSpec')],['str',t2('sStr')],['rho',t2('sRho')],['name',t2('sName')]].map(([id,label])=>({id,label})),S.esort,'esort')+
    '<div class="count">'+list.length+' / '+ENG.length+'</div>';
  list.forEach(e=>h+=engCard(e,srOf));
  return h+'</div>';
}
function engCard(e,srOf){
  const f=famOf(e.fam), open=S.eopen===e.id, al=srOf(ENG.find(x=>x.id==='al6061'));
  const R=(k,v,n)=>'<div class="sr"><span class="sk">'+k+'</span><span class="sv"><span class="ltr">'+v+'</span></span><span class="sn">'+n+'</span></div>';
  const pair=(a,b)=>(a==null&&b==null)?t2('dash'):nf(a)+' / '+(b==null?(e.fam==='cx'?t2('noYield'):t2('dash')):nf(b))+' MPa';
  let h='<div class="card" id="eng-'+e.id+'"><button class="card-t" data-act="eopen" data-v="'+e.id+'" aria-expanded="'+open+'"><div>'+
    '<div class="card-n" style="color:'+f.c+'"><span class="ltr">'+esc(e.name)+'</span></div>'+
    '<div class="card-f"><span class="ltr">'+esc(e.form)+'</span></div>'+
    '<div class="tgs"><span class="tg" style="color:'+f.c+';border-color:'+f.c+'">'+esc(famName(e.fam))+'</span>'+
    '<span class="tg"><span class="ltr">σ/ρ '+nf(srOf(e))+'</span></span></div></div><span class="crt">'+(open?'−':'+')+'</span></button>';
  if(!open) return h+'</div>';
  h+='<div class="card-b"><div class="spec">'+
    R(t2('specMin')+' · '+t2('uts')+' / '+t2('ys'),pair(e.utsMin,e.ysMin),'<span class="ltr">'+esc(e.std)+'</span>')+
    R(t2('typical')+' · '+t2('uts')+' / '+t2('ys'),pair(e.uts,e.ys),'')+
    R(t2('E'),nf(e.E,e.E<10?2:0)+' GPa','')+
    R(t2('dens'),nf(e.rho,2)+' g/cm³','')+
    R(t2('elong'),e.elong==null?t2('dash'):e.elong+'%','')+
    R(t2('sr'),nf(srOf(e)),t2('srN')+' · '+nf(srOf(e)/al*100)+'% '+t2('vs6061'))+'</div>';
  h+='<div class="pc"><div><div class="lab lab-p">'+t('strengths')+'</div><ul>'+engAr(e,'p').map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul></div>'+
    '<div><div class="lab lab-c">'+t('weaknesses')+'</div><ul>'+engAr(e,'c').map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul></div></div>';
  h+='<div class="tags"><div class="tl"><b>'+t2('goodFor')+'</b>'+engAr(e,'u').map(u=>'<em>'+esc(u)+'</em>').join('')+'</div></div>';
  h+='<p class="verdict">'+esc(engAr(e,'n'))+'</p>';
  h+='<div class="blk"><div class="lab">'+t2('sources')+'<span class="conf c-'+e.conf+'">'+arOpt(e.conf)+' '+t('conf')+'</span></div>'+
    e.src.map(s=>'<div class="br"><div class="br-v ltr">'+(SRC_URL[s]?'<a href="'+SRC_URL[s]+'" target="_blank" rel="noopener">'+esc(SRC[s])+'</a>':esc(SRC[s]))+'</div></div>').join('')+'</div>';
  return h+'</div></div>';
}

/* ================= your results: from the Bench (embed) or a backup file (public page) ================= */
const LIB_ALIAS={'TPU':'TPU 95A','TPU95A':'TPU 95A','PEI':'PEI (ULTEM)','ULTEM':'PEI (ULTEM)','PA':'Nylon (PA6/CoPA)','PA6':'Nylon (PA6/CoPA)','NYLON':'Nylon (PA6/CoPA)',
  'COPA':'Nylon (PA6/CoPA)','PAHTCF':'PAHT-CF','PAHTCF/PA12CF':'PAHT-CF','PLA+':'PLA','PLAPLUS':'PLA','SILKPLA':'PLA','PLASILK':'PLA','PLAMATTE':'PLA','MATTEPLA':'PLA',
  'PLABASIC':'PLA','PETGHF':'PETG','PETGBASIC':'PETG','TOUGHPLA':'Tough PLA','PLATOUGH':'Tough PLA','HTPLA':'HT-PLA','PLACF':'PLA-CF','PETCF':'PET-CF',
  'NYLON12':'PA12','PA12CF':'PA12-CF','PPGF':'PP-GF30','LWPLA':'LW-PLA','PEBAX':'PEBA','ULTEM9085':'PEI (ULTEM)','PCABS':'PC-ABS'};
const sq=s=>String(s||'').toUpperCase().replace(/[\s_-]+/g,'');
function libDensity(type){
  const k=sq(type); if(!k) return null;
  let m=M.find(x=>sq(x.name)===k);
  if(!m&&LIB_ALIAS[k]) m=M.find(x=>x.name===LIB_ALIAS[k]);
  return m?{rho:m.density,source:m.name}:null;
}
function seriesFromBackup(data){
  if(data?.format!=='TensileBench/1'||!Array.isArray(data.tests)) throw new Error(t2('badFile'));
  const groups=new Map();
  data.tests.forEach(r=>{
    if(r.excluded||r.status!=='Completed'||!(r.peakStress>0)) return;
    const key=[r.materialType,r.brand,r.color,r.orientation].map(x=>x||'').join('|');
    if(!groups.has(key)) groups.set(key,{r,v:[]}); groups.get(key).v.push(r.peakStress);
  });
  return [...groups.values()].map(({r,v})=>{
    const n=v.length, mean=v.reduce((a,b)=>a+b,0)/n, sd=n>1?Math.sqrt(v.reduce((a,b)=>a+(b-mean)**2,0)/(n-1)):null, d=libDensity(r.materialType);
    return {label:[r.brand,r.materialType,r.color].filter(Boolean).join(' ')+(r.orientation?' · '+r.orientation:''),material:r.materialType,
      orientation:r.orientation,mean,sd,n,rho:d?.rho??null,rhoSource:d?.source??null};
  });
}
function setUser(list,from){
  USER=list||[]; USER_FROM=from||'';
  const miss=[...new Set(USER.filter(u=>!(u.rho>0)).map(u=>u.material||'?'))];
  USER_NOTE=miss.length?t2('noRho')(miss.join(', ')):'';
}
window.addEventListener('message',e=>{
  if(e.source!==window.parent) return;
  const d=e.data;
  if(d&&d.type==='tb-series'&&Array.isArray(d.items)){
    setUser(d.items.map(u=>({...u,rho:u.rho>0?u.rho:(libDensity(u.material)?.rho??null),rhoSource:u.rhoSource||libDensity(u.material)?.source||null})),'Tensile Bench');
    if(S.tab==='map') render();
  }
  if(d&&d.type==='tb-lang'&&(d.lang==='en'||d.lang==='ar')) setLang(d.lang);
});
if(EMBED&&window.parent!==window) window.parent.postMessage({type:'tb-library-ready'},'*');

document.addEventListener('change',async e=>{
  if(e.target.id!=='youFile'||!e.target.files[0]) return;
  const f=e.target.files[0];
  try{ setUser(seriesFromBackup(JSON.parse(await f.text())),f.name); }
  catch(err){ USER=[]; USER_NOTE=err.message||t2('badFile'); }
  render();
});

/* hover tooltip for the map */
document.addEventListener('pointermove',e=>{
  const tip=document.getElementById('mtip'); if(!tip) return;
  const g=e.target.closest&&e.target.closest('[data-tip]');
  if(!g){tip.hidden=true;return;}
  const p=g.dataset.tip.split('|'), box=document.getElementById('mapbox').getBoundingClientRect();
  tip.innerHTML='<b>'+p[0]+'</b><span>'+p[1]+'</span>'+p.slice(2).map(x=>'<span class="ltr">'+x+'</span>').join('');
  tip.hidden=false;
  const x=e.clientX-box.left, y=e.clientY-box.top, w=tip.offsetWidth;
  tip.style.left=Math.min(Math.max(8,x+14),box.width-w-8)+'px'; tip.style.top=Math.max(8,y-tip.offsetHeight-12)+'px';
});
