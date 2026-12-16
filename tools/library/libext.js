/* ================= v2.2 library: property maps, universal compare, industrial materials ================= */
const QS=new URLSearchParams(location.search);
const EMBED=QS.get('embed')==='1';
if(EMBED) document.body.classList.add('embed');
const TAB_IDS=['browse','compare','data','eng','finder','select','map','calc'];
Object.assign(S,{tab:TAB_IDS.includes(QS.get('tab'))?QS.get('tab'):'browse',
  efam:'all',esort:'spec',eopen:null,eq:'',mprop:'s',mbasis:'yield',morient:'xy',midx:'tie',mhide:[],mq:'',rankAll:false,
  ck:[],cq:'',fq:'',fgroup:'struct'});
let USER=[],USER_NOTE='',USER_FROM='';
const toAr=s=>String(s).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[+d]);

const T2={
en:{tabs:{map:'Property map',compare:'Compare',finder:'Filament finder',data:'Filaments',eng:'Industrial materials'},
  eyebrow:'Tensile Bench · materials library',title:'Materials Library',
  sub:n=>n.f+' printed filaments · '+n.e+' industrial materials: metals, plastics, composites, ceramics and wood · datasheet and specification values',
  mapLede:'Every material on two log scales: density across, strength or stiffness up. The dashed line is the lightweight-design index you choose; anything above it is lighter than the reference for the same job. Your test series are white stars.',
  prop:'Property',strength:'Strength',stiff:'Stiffness (E)',idx:'Part type (lightest design)',tie:'Tie (tension)',beam:'Beam (bending)',panel:'Panel (bending)',
  orient:'Printed filaments',xy:'Along layers (XY)',z:'Across layers (Z, estimated)',basis:'Metal and plastic strength',yieldB:'Yield (design)',ultB:'Ultimate tensile',
  show:'Groups',presets:{all:'Everything',pvm:'Plastics vs metals',fil:'Filaments only'},you:'Your results',
  find:'Find a material',findPh:'Search: PET-CF, ABS, 6061, titanium…',
  idxHelp:{tie:'A rod or strap in tension: mass for a given load scales as ρ/σ, so rank by σ/ρ.',
    beam:'A beam in bending whose section size you can choose: rank by σ^(2/3)/ρ.',
    panel:'A panel of fixed width whose thickness you can choose: rank by σ^(1/2)/ρ. Low density wins here.'},
  idxHelpE:{tie:'A rod or strap that must not stretch: rank by E/ρ.',beam:'A beam that must not deflect much, any section size: rank by E^(1/2)/ρ.',panel:'A panel that must not deflect much, any thickness: rank by E^(1/3)/ρ.'},
  refLine:r=>'Dashed line through <bdi>'+r+'</bdi>: everything above it is lighter for the same job.',
  xAx:'Density ρ (g/cm³)',yS:'Strength σ (MPa)',yE:'Young’s modulus E (GPa)',
  rankT:'Ranking',mat:'Material',grp:'Group',index:'Index',vsRef:'vs reference',showAll:n=>'Show all '+n,showTop:'Show top 20',
  matches:n=>n+(n===1?' match':' matches'),
  youEmbed:n=>n?n+' of your test series are on the map (strength in the tested orientation; density assumed from the library).':'No saved test series with a known filament density yet. Run and save a test in the Bench and it appears here.',
  youPublic:'Load a Tensile Bench backup (.json) to put your own test series on the map. The file stays in your browser.',
  load:'Load backup…',clearMine:'Remove my results',
  loaded:(n,f)=>n+' series from <bdi>'+esc(f)+'</bdi>',noRho:l=>'No library density for: <bdi>'+esc(l)+'</bdi>. Use the library name as the material type to include it.',
  badFile:'That file is not a Tensile Bench backup.',
  famAll:'All',sort:'Sort by',sSpec:'Strength / weight',sStr:'Strength',sRho:'Density',sName:'Name',engPh:'Search: 7075, 4130, alumina, balsa…',
  engLede:'A specification minimum is what every certified product must meet; a typical value is what a coupon usually shows. Design to the minimum and compare your tests with the typical value. Plastics, composites, ceramics and wood are typical values only.',
  specMin:'Spec minimum',typical:'Typical',uts:'UTS',ys:'Yield',E:'Young’s modulus',dens:'Density',elong:'Elongation',sr:'Strength / weight',
  srN:'σ/ρ in kN·m/kg, from typical yield (or the minimum, or tensile strength when there is no yield)',vs6061:'of 6061-T6',sources:'Sources',
  noYield:'no yield (brittle)',goodFor:'Good for',flexB:'Flexural strength (MOR)',flexNote:'Strength is flexural (modulus of rupture), as is usual for ceramics, glass and wood.',
  cmpLede:'Pick up to 8 materials from any group, printed or industrial, plus your own results. The first one is the reference (100%).',
  cmpPh:'Add a material: PLA, PET-CF, 7075, 4130, CFRP…',quick:'Quick picks',addCmp:'Add to comparison',refMark:'reference',setRef:'Make this the reference',rm:'Remove',clearAll:'Clear all',
  cmpEmpty:'Add materials to compare.',cTable:'Side by side',cMass:'Mass for the same job, vs reference',
  massNote:'Strength-limited tie, beam and panel, plus a stiffness-limited panel. Below 100% means lighter than the reference.',
  colTensile:'Tensile',colZ:'MPa, across layers',colYield:'Yield',colElong:'Elong.',mTie:'Tie',mBeam:'Beam',mPanel:'Panel',mPanelE:'Panel (stiffness)',
  bDens:'Density',bStr:'Design strength',bStrN:'MPa · yield, or tensile where there is no yield; paired bars show XY and estimated Z. Product grades show XY only',bE:'Young’s modulus',bSR:'Specific strength σ/ρ',bER:'Specific stiffness E/ρ',mapT:'On the map',
  learnT:'How polymer structure decides printing, heat and strength',fsearch:'Search filaments: PET-CF, ABS, PA12…',group:'Show',gStruct:'Grouped by structure',gAZ:'A–Z',
  none:'Nothing matches.',
  footX:'<b>Metals</b> show the specification minimum (ASTM, EN, AMS) next to the typical handbook value: design to the minimum, compare tests with the typical. <b>Moulded plastics</b> are dry-as-moulded typicals, the solid benchmark for printed parts. <b>Composites</b> are laminate values along the fibres unless marked ±45°; printed fibre filaments behave much more like the off-axis case across layers. <b>Ceramics, glass and wood</b> show flexural strength. On the map, metal whiskers run from the minimum to the typical value.'},
ar:{tabs:{map:'خريطة الخواص',compare:'مقارنة المواد',finder:'مساعد اختيار الفتيلة',data:'الفتائل',eng:'المواد الصناعية'},
  eyebrow:'Tensile Bench · مكتبة المواد',title:'مكتبة المواد',
  sub:n=>toAr(n.f)+' فتيلة طباعة · '+toAr(n.e)+' مادة صناعية: معادن ولدائن ومواد مركبة وسيراميك وخشب · قيم من النشرات الفنية والمواصفات القياسية',
  mapLede:'تعرض الخريطة كل المواد على مقياسين لوغاريتميين: الكثافة أفقياً، والمقاومة أو الصلابة رأسياً. الخط المتقطع هو مؤشر التصميم الخفيف الذي تختاره، وكل مادة فوقه أخف وزناً من المادة المرجعية لأداء المهمة نفسها. سلاسل اختباراتك تظهر كنجوم بيضاء.',
  prop:'الخاصية',strength:'المقاومة',stiff:'الصلابة (معامل المرونة E)',idx:'نوع القطعة (لأخف تصميم)',tie:'قضيب شد',beam:'عارضة انحناء',panel:'لوح انحناء',
  orient:'الفتائل المطبوعة',xy:'باتجاه الطبقات (XY)',z:'عمودياً على الطبقات (Z، تقديري)',basis:'أساس مقاومة المعادن واللدائن',yieldB:'مقاومة الخضوع (للتصميم)',ultB:'مقاومة الشد القصوى',
  show:'المجموعات',presets:{all:'الكل',pvm:'اللدائن مقابل المعادن',fil:'الفتائل فقط'},you:'نتائجك',
  find:'ابحث عن مادة',findPh:'ابحث: PET-CF أو ABS أو 6061 أو تيتانيوم…',
  idxHelp:{tie:'قضيب أو حزام يحمل شداً: الكتلة اللازمة لحِمل معيّن تتناسب مع ρ/σ، لذلك يكون الترتيب حسب σ/ρ.',
    beam:'عارضة تحت الانحناء يمكن اختيار حجم مقطعها: الترتيب حسب σ^(2/3)/ρ.',
    panel:'لوح بعرض ثابت يمكن اختيار سماكته: الترتيب حسب σ^(1/2)/ρ، وهنا تتفوق المواد منخفضة الكثافة.'},
  idxHelpE:{tie:'قضيب أو حزام يجب ألا يتمدد: الترتيب حسب E/ρ.',beam:'عارضة يجب ألا تنحني كثيراً، بأي حجم مقطع: الترتيب حسب E^(1/2)/ρ.',panel:'لوح يجب ألا ينحني كثيراً، بأي سماكة: الترتيب حسب E^(1/3)/ρ.'},
  refLine:r=>'الخط المتقطع يمر بالمادة المرجعية <bdi>'+r+'</bdi>، وكل ما فوقه أخف منها لأداء المهمة نفسها.',
  xAx:'الكثافة ρ (غم/سم³)',yS:'المقاومة σ (ميجاباسكال)',yE:'معامل المرونة E (جيجاباسكال)',
  rankT:'الترتيب',mat:'المادة',grp:'المجموعة',index:'المؤشر',vsRef:'نسبةً إلى المرجع',showAll:n=>'عرض الكل ('+toAr(n)+')',showTop:'عرض أفضل ٢٠',
  matches:n=>toAr(n)+' نتيجة',
  youEmbed:n=>n?toAr(n)+' من سلاسل اختباراتك على الخريطة (المقاومة في اتجاه الاختبار، والكثافة مفترضة من المكتبة).':'لا توجد بعد سلاسل محفوظة بكثافة فتيلة معروفة. أجرِ اختباراً واحفظه في المنصة وسيظهر هنا.',
  youPublic:'حمّل ملف نسخة احتياطية من Tensile Bench بصيغة JSON لتظهر سلاسل اختباراتك على الخريطة. يبقى الملف في متصفحك ولا يُرفع إلى أي مكان.',
  load:'تحميل نسخة احتياطية…',clearMine:'إزالة نتائجي',
  loaded:(n,f)=>toAr(n)+' سلسلة من الملف <bdi>'+esc(f)+'</bdi>',noRho:l=>'لا توجد كثافة في المكتبة للمادة: <bdi>'+esc(l)+'</bdi>. اكتب نوع المادة كما يظهر في المكتبة لتُضاف.',
  badFile:'هذا الملف ليس نسخة احتياطية من Tensile Bench.',
  famAll:'الكل',sort:'الترتيب حسب',sSpec:'المقاومة لكل وزن',sStr:'المقاومة',sRho:'الكثافة',sName:'الاسم',engPh:'ابحث: 7075 أو 4130 أو ألومينا أو بلسا…',
  engLede:'الحد الأدنى للمواصفة هو ما يجب أن يحققه أي منتج معتمد، والقيمة النموذجية هي ما تعطيه العينة عادة. صمّم على الحد الأدنى، وقارن نتائج اختبارك بالقيمة النموذجية. اللدائن والمواد المركبة والسيراميك والخشب قيم نموذجية فقط.',
  specMin:'الحد الأدنى للمواصفة',typical:'القيمة النموذجية',uts:'الشد الأقصى',ys:'الخضوع',E:'معامل المرونة',dens:'الكثافة',elong:'الاستطالة',sr:'المقاومة لكل وزن',
  srN:'σ/ρ بوحدة كيلونيوتن·م/كغ، من الخضوع النموذجي (أو الحد الأدنى، أو مقاومة الشد إن لم يوجد خضوع)',vs6061:'من قيمة 6061-T6',sources:'المصادر',
  noYield:'لا خضوع (هش)',goodFor:'مناسب لـ',flexB:'مقاومة الانحناء (معامل الكسر)',flexNote:'المقاومة هنا مقاومة انحناء (معامل الكسر)، كما هو معتاد في السيراميك والزجاج والخشب.',
  cmpLede:'اختر حتى ٨ مواد من أي مجموعة، مطبوعة أو صناعية، ومعها نتائجك. المادة الأولى هي المرجع (١٠٠٪).',
  cmpPh:'أضف مادة: PLA أو PET-CF أو 7075 أو 4130 أو ألياف كربون…',quick:'اختيارات سريعة',addCmp:'أضف إلى المقارنة',refMark:'المرجع',setRef:'اجعلها المرجع',rm:'إزالة',clearAll:'مسح الكل',
  cmpEmpty:'أضف مواد للمقارنة.',cTable:'جنباً إلى جنب',cMass:'الكتلة اللازمة للمهمة نفسها نسبةً إلى المرجع',
  massNote:'قضيب شد وعارضة ولوح محدودة بالمقاومة، ولوح محدود بالصلابة. أقل من ١٠٠٪ يعني أخف من المرجع.',
  colTensile:'الشد',colZ:'ميجاباسكال، عبر الطبقات',colYield:'الخضوع',colElong:'الاستطالة',mTie:'شد',mBeam:'عارضة',mPanel:'لوح',mPanelE:'لوح (صلابة)',
  bDens:'الكثافة',bStr:'المقاومة التصميمية',bStrN:'ميجاباسكال · الخضوع، أو الشد إن لم يوجد خضوع؛ الشريطان يعرضان XY وZ التقديري. منتجات المصنّعين تعرض XY فقط',bE:'معامل المرونة',bSR:'المقاومة النوعية σ/ρ',bER:'الصلابة النوعية E/ρ',mapT:'على الخريطة',
  learnT:'كيف يحدد تركيب البوليمر سلوك الطباعة والحرارة والمقاومة',fsearch:'ابحث في الفتائل: PET-CF أو ABS أو PA12…',group:'العرض',gStruct:'مجمّعة حسب التركيب',gAZ:'أبجدياً',
  none:'لا توجد نتائج.',
  footX:'<b>المعادن</b> تعرض الحد الأدنى للمواصفة (ASTM وEN وAMS) بجانب القيمة النموذجية: صمّم على الحد الأدنى وقارن اختباراتك بالنموذجي. <b>اللدائن المقولبة</b> قيم نموذجية جافة كما خرجت من القالب، وهي المرجع المصمت للقطع المطبوعة. <b>المواد المركبة</b> قيم رقائق على امتداد الألياف ما لم يُذكر ±٤٥°، والفتائل المطبوعة بالألياف تتصرف عبر الطبقات أقرب بكثير إلى الحالة خارج المحور. <b>السيراميك والزجاج والخشب</b> تعرض مقاومة الانحناء. في الخريطة يمتد خط المعدن من الحد الأدنى إلى القيمة النموذجية.'}
};
const t2=k=>T2[L][k];
const famOf=id=>ENG_FAMS.find(f=>f.id===id)||{id:'you',en:'Your results',ar:'نتائجك',c:'#FFFFFF'};
const famName=id=>id==='you'?t2('you'):famOf(id)[L==='ar'?'ar':'en'];
const famCol=id=>id==='you'?'#FFFFFF':famOf(id).c;
const METALS=['al','st','ss','ti','ni','cu','mg'];
const nf=(v,d=0)=>v==null||!isFinite(v)?'—':(+v).toFixed(d);
const nv=v=>v==null||!isFinite(v)?'—':v<1?String(+v.toPrecision(2)):v<10?v.toFixed(2):v<100?v.toFixed(1):String(Math.round(v));
const engAr=(e,k)=>(L==='ar'&&e.ar&&e.ar[k]!=null&&e.ar[k]!=='')?e.ar[k]:e[{p:'pros',c:'cons',u:'use',n:'note'}[k]];
const sq=s=>String(s||'').toUpperCase().replace(/[\s_\-·().,/]+/g,'');
const chips2=(opts,cur,act,multi)=>'<div class="chips">'+opts.map(o=>{const on=multi?cur.includes(o.id):cur===o.id;
  return '<button class="chip" aria-pressed="'+on+'" data-act="'+act+'" data-v="'+esc(o.id)+'">'+(o.c?'<span class="sw" style="background:'+o.c+'"></span>':'')+esc(o.label)+'</button>';}).join('')+'</div>';

/* ---------- one model for every material: printed, industrial and yours ---------- */
function allItems(){
  const out=[];
  M.forEach(m=>out.push({key:'f:'+m.id,kind:'fil',id:m.id,name:m.name,full:mf(m,'f'),fam:'fil',rho:m.density,E:m.modulus/1000,
    uts:m.tensile,z:m.tensile*m.zRatio,ys:null,elong:m.elong,hdt:m.hdt}));
  GRADES.forEach(g=>out.push({...g,key:'g:'+g.id,kind:'fil',grade:true,fam:'fil',full:'Polymaker · '+g.name,
    E:null,z:null,ys:null,elong:null}));
  ENG.forEach(e=>out.push({key:'e:'+e.id,kind:'eng',id:e.id,name:e.name,full:e.form,fam:e.fam,rho:e.rho,E:e.E,
    uts:e.uts??e.utsMin,ys:e.ys??e.ysMin,utsMin:e.utsMin,ysMin:e.ysMin,utsTyp:e.uts,ysTyp:e.ys,elong:e.elong,sb:e.sb}));
  USER.forEach((u,i)=>{ if(u.rho>0&&u.mean>0) out.push({key:'u:'+i,kind:'you',id:'u'+i,name:u.label,full:u.material||'',fam:'you',rho:u.rho,E:null,
    uts:u.mean,ys:null,sd:u.sd,n:u.n,src:u.rhoSource,elong:null});});
  return out;
}
/* design strength: yield where a yield exists, else tensile (composites, ceramics, wood, brittle plastics, printed parts) */
const dStr=it=>it.kind==='eng'?(it.ys??it.uts):it.uts;
function sVal(it){
  if(it.kind==='fil') return S.morient==='z'?{v:it.z,lo:null,t:'est'}:{v:it.uts,lo:null,t:'typ'};
  if(it.kind==='you') return {v:it.uts,lo:null,t:'meas'};
  if(S.mbasis==='ult'||it.ys==null) return {v:it.uts,lo:it.utsTyp!=null&&it.utsMin!=null?it.utsMin:null,t:it.utsTyp==null?'min':'typ'};
  return {v:it.ys,lo:it.ysTyp!=null&&it.ysMin!=null?it.ysMin:null,t:it.ysTyp==null?'min':'typ'};
}
const K={s:{tie:1,beam:1.5,panel:2},e:{tie:1,beam:2,panel:3}};
const idxOf=(v,rho,k)=>Math.pow(v,1/k)/rho;
function matchQ(it,q){
  const s=sq(q); if(!s) return false;
  const f=famOf(it.fam);
  const generic=it.kind==='fil'&&!it.grade?M.find(m=>m.id===it.id):null;
  const words=[it.name,it.full,f.en,f.ar,generic?.full,...(generic?.brands||[]).flatMap(b=>[b.b,b.p])];
  const tokens=q.trim().split(/\s+/).map(sq);
  return words.some(x=>sq(x).includes(s))||tokens.every(k=>words.some(x=>sq(x).includes(k)));
}
const PRESETS={all:[],pvm:['ni','cu','el','cx','ce','wd'],fil:ENG_FAMS.map(f=>f.id).filter(id=>id!=='fil')};
/* reference for the index line: your best series, else 6061-T6 (points carry display-unit x and y) */
function refFor(items,all,k,c){
  const mine=items.filter(i=>i.kind==='you').sort((a,b)=>idxOf(b.y,b.x,k)-idxOf(a.y,a.x,k))[0];
  return mine||chartPts(all,c,true).find(i=>i.key==='e:al6061');
}

/* ---------- log-log chart ---------- */
function logRange(vals,pad){
  let lo=Math.log10(Math.min(...vals))-pad, hi=Math.log10(Math.max(...vals))+pad;
  if(hi-lo<1){const m=(hi+lo)/2; lo=m-.5; hi=m+.5;}
  return [lo,hi];
}
function logTicks(r){
  let out=[];
  for(let e=Math.floor(r[0]);e<=Math.ceil(r[1]);e++) for(const m of [1,2,5]){const v=m*Math.pow(10,e),l=Math.log10(v); if(l>=r[0]-1e-9&&l<=r[1]+1e-9) out.push(v);}
  if(out.length>9) out=out.filter(v=>Math.abs(Math.log10(v)-Math.round(Math.log10(v)))<1e-9);
  return out;
}
const tickTxt=v=>v>=1?String(Math.round(v)):String(+v.toPrecision(1));
function mark(it,cx,cy,col,big,hollow){
  const s=big?1.35:1, st=hollow?' fill="#08111d" stroke="'+col+'" stroke-width="1.7"':' fill="'+col+'" stroke="#08111d" stroke-width=".9"';
  if(it.kind==='you'){let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=(i%2?3.6:8.5)*s;p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(1)+' '+(cy+rr*Math.sin(a)).toFixed(1);}
    return '<path d="'+p+'Z" fill="#fff" stroke="#FFD166" stroke-width="1.8"/>';}
  if(it.kind==='fil') return '<circle cx="'+cx+'" cy="'+cy+'" r="'+(4.3*s)+'"'+st+'/>';
  if(METALS.includes(it.fam)){const d=4.4*s;return '<rect x="'+(cx-d)+'" y="'+(cy-d)+'" width="'+2*d+'" height="'+2*d+'" rx="1.5"'+st+'/>';}
  if(it.fam==='pl'||it.fam==='el'){const d=5.4*s;return '<path d="M'+cx+' '+(cy-d)+' L'+(cx+d)+' '+(cy+d*.8)+' L'+(cx-d)+' '+(cy+d*.8)+' Z"'+st+'/>';}
  const d=5.6*s; return '<path d="M'+cx+' '+(cy-d)+' L'+(cx+d)+' '+cy+' L'+cx+' '+(cy+d)+' L'+(cx-d)+' '+cy+' Z"'+st+'/>';
}
/* one chart for every pair of properties: points carry x and y in display units (see chartPts) */
function mapSvg(items,opt){
  if(!items.length) return '<p class="empty">'+t2('none')+'</p>';
  const c=opt.c||'sd', d=CHD[c], k=opt.k, hl=opt.hl, W=760, H=opt.small?400:480, l=64, r=16, tp=18, b=48, T=chartTitles(c);
  const xa=axisOf(items.map(i=>i.x).concat(...items.filter(i=>i.xr).map(i=>i.xr)),!d.xl,.07);
  const ya=axisOf(items.map(i=>i.y).concat(items.filter(i=>i.lo!=null).map(i=>i.lo)).concat(...items.filter(i=>i.yr).map(i=>i.yr)),!d.yl,.1);
  const X=v=>l+(xa.f(v)-xa.r[0])/(xa.r[1]-xa.r[0])*(W-l-r), Y=v=>H-b-(ya.f(v)-ya.r[0])/(ya.r[1]-ya.r[0])*(H-b-tp);
  const inX=v=>v>0||d.xl, inY=v=>v>0||d.yl;
  const rtl=L==='ar'?' style="direction:rtl;unicode-bidi:embed"':'';
  const cid='pc'+(opt.small?'s':'m');
  let s='<svg viewBox="0 0 '+W+' '+H+'" class="amap" role="img" aria-label="'+esc(T.yt+' · '+T.xt)+'">'+
    '<defs><clipPath id="'+cid+'"><rect x="'+l+'" y="'+tp+'" width="'+(W-l-r)+'" height="'+(H-b-tp)+'"/></clipPath></defs>';
  xa.t.forEach(v=>{s+='<line class="gl" x1="'+X(v)+'" y1="'+tp+'" x2="'+X(v)+'" y2="'+(H-b)+'"/><text class="ax" x="'+X(v)+'" y="'+(H-b+15)+'" text-anchor="middle">'+tickTxt(v)+'</text>';});
  ya.t.forEach(v=>{s+='<line class="gl" x1="'+l+'" y1="'+Y(v)+'" x2="'+(W-r)+'" y2="'+Y(v)+'"/><text class="ax" x="'+(l-7)+'" y="'+(Y(v)+3)+'" text-anchor="end">'+tickTxt(v)+'</text>';});
  /* axes with arrowheads: values grow to the right and upward in both languages */
  s+='<path class="axl" d="M'+l+' '+(H-b)+' H'+(W-r)+' M'+l+' '+(H-b)+' V'+tp+'"/>'+
    '<path class="axh" d="M'+(W-r)+' '+(H-b)+' l-7 -3.5 v7 Z M'+l+' '+tp+' l-3.5 7 h7 Z"/>';
  s+='<text class="axt" x="'+((l+W-r)/2)+'" y="'+(H-10)+'" text-anchor="middle"'+rtl+'>'+esc(T.xt)+'</text>';
  s+='<text class="axt" transform="translate(16 '+((tp+H-b)/2)+') rotate(-90)" text-anchor="middle"'+rtl+'>'+esc(T.yt)+'</text>';
  s+='<g clip-path="url(#'+cid+')">';
  if(opt.ref&&d.idx){
    const C=Math.pow(opt.ref.y,1/k)/opt.ref.x, xs=[Math.pow(10,xa.r[0]),Math.pow(10,xa.r[1])], ln=xs.map(x=>[X(x),Y(Math.pow(C*x,k))]);
    s+='<path class="better" d="M'+ln[0][0]+' '+ln[0][1]+' L'+ln[1][0]+' '+ln[1][1]+' L'+(W-r)+' '+tp+' L'+l+' '+tp+' Z"/>'+
      '<line class="refl" x1="'+ln[0][0]+'" y1="'+ln[0][1]+'" x2="'+ln[1][0]+'" y2="'+ln[1][1]+'"/>';
  }
  if(d.g==='strain'){ /* constant σ/E: E = σ / (ε·1000) holds in MPa/GPa and in ksi/Msi */
    [0.001,0.01,0.1].forEach(e=>{const x0=Math.pow(10,xa.r[0]), x1=Math.pow(10,xa.r[1]);
      s+='<line class="guide" x1="'+X(x0)+'" y1="'+Y(x0/(e*1000))+'" x2="'+X(x1)+'" y2="'+Y(x1/(e*1000))+'"/>';
      const xl=Math.min(x1,Math.pow(10,ya.r[1])*e*1000)/1.6; if(inX(xl)&&xl>x0) s+='<text class="gtx" x="'+X(xl)+'" y="'+(Y(xl/(e*1000))-5)+'" text-anchor="middle">σ/E = '+(e*100)+'%</text>';});
  }
  if(d.g==='hb'){
    const pts=HBC.map(([hb,ksi])=>[X(hb),Y(uc('MPa',ksi*6.894757))]);
    s+='<polyline class="guide hbg" points="'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')+'"/>';
    const lp=HBC.find(([hb])=>X(hb)>W*.62)||HBC[HBC.length-1];
    s+='<text class="gtx" x="'+(X(lp[0])+6)+'" y="'+(Y(uc('MPa',lp[1]*6.894757))+14)+'"'+rtl+'>'+esc(t3('hbLbl'))+'</text>';
  }
  const rank=it=>it.kind==='you'?4:hl.has(it.key)?3:it.kind==='eng'?2:1;
  const dim=it=>hl.size&&!hl.has(it.key)&&it.kind!=='you';
  const ytxt=(v,t)=>nv(v)+' '+uu(d.yq)+(t&&t!=='typ'?' ('+t3('vt')[t]+')':'');
  items.slice().sort((a,b)=>(dim(b)-dim(a))||(rank(a)-rank(b))).forEach(it=>{
    const cx=X(it.x), cy=Y(it.y), col=famCol(it.fam), big=hl.has(it.key);
    const tip=esc(it.name)+'|'+esc(famName(it.fam))+'|'+ytxt(it.y,it.ty)+(it.lo!=null?' · min '+nv(it.lo):'')+(it.yr?' · '+nv(it.yr[0])+'–'+nv(it.yr[1]):'')+
      (it.sd!=null?' ± '+nf(uc('MPa',it.sd),1)+' · n='+it.n:'')+(it.sb==='flex'&&d.y==='s'?' · MOR':'')+
      '|'+esc(t3('ax')[d.x])+' '+nv(it.x)+' '+uu(d.xq)+(it.tx&&it.tx!=='typ'?' ('+t3('vt')[it.tx]+')':'')+(it.xr?' · '+nv(it.xr[0])+'–'+nv(it.xr[1]):'')+(it.src?' ('+esc(it.src)+')':'')+
      (d.idx?'|'+esc(t2('index'))+' '+nv(idxOf(it.y,it.x,k)):'');
    const act=it.grade?' data-act="lab:grade" data-v="'+it.key+'"':it.kind==='fil'?' data-act="open" data-v="'+it.id+'"':it.kind==='eng'?' data-act="eopen" data-v="'+it.id+'"':'';
    s+='<g class="pt'+(dim(it)?' dim':'')+'" data-tip="'+tip+'"'+act+'>';
    if(it.lo!=null) s+='<line class="wh" x1="'+cx+'" y1="'+Y(it.lo)+'" x2="'+cx+'" y2="'+cy+'" stroke="'+col+'"/><line class="wh" x1="'+(cx-3)+'" y1="'+Y(it.lo)+'" x2="'+(cx+3)+'" y2="'+Y(it.lo)+'" stroke="'+col+'"/>';
    if(it.xr&&inX(it.xr[0])) s+='<line class="rgw" x1="'+X(it.xr[0])+'" y1="'+cy+'" x2="'+X(it.xr[1])+'" y2="'+cy+'" stroke="'+col+'"/>';
    if(it.yr&&inY(it.yr[0])) s+='<line class="rgw" x1="'+cx+'" y1="'+Y(it.yr[0])+'" x2="'+cx+'" y2="'+Y(it.yr[1])+'" stroke="'+col+'"/>';
    s+=mark(it,cx,cy,col,big,it.hollow)+'<circle cx="'+cx+'" cy="'+cy+'" r="10" fill="transparent"/></g>';
  });
  /* direct labels, most important first; a label that would collide is skipped (hover shows every point) */
  const placed=[], cands=items.filter(it=>opt.hlOnly?(hl.has(it.key)||it.kind==='you'):!dim(it)).sort((a,b)=>rank(b)-rank(a));
  cands.forEach(it=>{
    const cx=X(it.x), cy=Y(it.y), w=it.name.length*5.5+4, y=cy+3.5, big=hl.has(it.key)||it.kind==='you';
    for(const side of [1,-1]){
      const x0=side>0?cx+9:cx-9-w, x1=x0+w;
      if(x0<l+2||x1>W-r-2) continue;
      if(placed.some(p=>Math.abs(p.y-y)<11&&x0<p.x1&&p.x0<x1)) continue;
      if(!big&&items.some(o=>o!==it&&Math.abs(Y(o.y)-cy)<6&&X(o.x)>x0&&X(o.x)<x1)) continue;
      placed.push({x0,x1,y});
      s+='<text class="'+(it.kind==='you'?'lbl-you':big?'lbl-hl':'lbl')+'" x="'+(side>0?x0:x1)+'" y="'+y+'" text-anchor="'+(side>0?'start':'end')+'">'+esc(it.name)+'</text>';
      break;
    }
  });
  return s+'</g></svg>';
}

/* ================= view: property map ================= */
function mapState(){
  const c=S.mchart, d=CHD[c], all=allItems(), items=chartPts(all,c,false), P=d.idx||null, k=P?K[P][S.midx]:null, q=S.mq.trim();
  const hl=new Set(q?items.filter(i=>matchQ(i,q)).map(i=>i.key):[]);
  const shown=all.filter(it=>!S.mhide.includes(it.fam)).length;
  return {all,items,k,hl,ref:P?refFor(items,all,k,c):null,P,c,d,shown};
}
function mapNote(st){
  if(st.P) return (st.P==='s'?t2('idxHelp'):t2('idxHelpE'))[S.midx]+(st.ref?' '+t2('refLine')(esc(st.ref.name)):'');
  return t3('chNote')[st.c]+' '+t3('count')(st.items.length,st.shown)+(st.c==='hu'?' <a href="'+HBC_URL+'" target="_blank" rel="noopener">'+t3('hbSrc')+'</a>':'');
}
function vMap(){
  const st=mapState(), d=st.d, opt=arr=>arr.map(([id,label])=>({id,label})), usesS=d.x==='s'||d.y==='s';
  const presetOn=Object.keys(PRESETS).find(p=>PRESETS[p].slice().sort().join()===S.mhide.slice().sort().join());
  let h='<div class="view"><p class="lede">'+t2('mapLede')+'</p>'+
    '<div class="lab">'+t3('chart')+'</div>'+chips2(Object.keys(CHD).map(id=>({id,label:t3('ch')[id]})),st.c,'mchart')+'<div class="mctl">'+
    (st.P?'<div><div class="lab">'+t2('idx')+'</div>'+chips2(opt([['tie',t2('tie')],['beam',t2('beam')],['panel',t2('panel')]]),S.midx,'midx')+'</div>':'')+
    (usesS?'<div><div class="lab">'+t2('orient')+'</div>'+chips2(opt([['xy',t2('xy')],['z',t2('z')]]),S.morient,'morient')+'</div>'+
      '<div><div class="lab">'+t2('basis')+'</div>'+chips2(opt([['yield',t2('yieldB')],['ult',t2('ultB')]]),S.mbasis,'mbasis')+'</div>':'')+
    '</div><div class="lab" style="margin-top:14px">'+t2('show')+'</div>'+
    chips2(Object.keys(PRESETS).map(p=>({id:p,label:t2('presets')[p]})),presetOn||'','preset')+
    chips2(ENG_FAMS.map(f=>({id:f.id,label:f[L==='ar'?'ar':'en'],c:f.c})).concat(st.c==='sd'?[{id:'you',label:t2('you'),c:'#FFFFFF'}]:[]),
      ENG_FAMS.map(f=>f.id).concat(['you']).filter(id=>!S.mhide.includes(id)),'mhide',true)+
    '<div class="sbox"><label class="lab" for="mq">'+t2('find')+'</label><div class="sfield"><input id="mq" type="search" autocomplete="off" value="'+esc(S.mq)+
    '" placeholder="'+esc(t2('findPh'))+'"><span class="scount" id="mqn">'+(S.mq.trim()?t2('matches')(st.hl.size):'')+'</span></div></div>'+
    '<p class="idxhelp" id="idxhelp">'+mapNote(st)+'</p>';
  h+='<div class="mapbox"><div id="mapsvg">'+mapSvg(st.items,{hl:st.hl,k:st.k,ref:st.ref,c:st.c})+'</div><div class="mtip" hidden></div></div>'+
    '<p class="note">'+t3('hollow')+'</p>';
  if(st.c==='sd') h+=youBlock();
  if(st.P) h+='<div id="rankbox">'+rankTable(st)+'</div>';
  return h+'</div>';
}
function updMap(){
  const st=mapState();
  document.getElementById('mapsvg').innerHTML=mapSvg(st.items,{hl:st.hl,k:st.k,ref:st.ref,c:st.c});
  const rb=document.getElementById('rankbox'); if(rb) rb.innerHTML=rankTable(st);
  document.getElementById('mqn').textContent=S.mq.trim()?t2('matches')(st.hl.size):'';
}
function youBlock(){
  let h='<div class="youbox"><div class="lab">'+t2('you')+'</div>';
  if(EMBED) h+='<p>'+t2('youEmbed')(USER.filter(u=>u.rho>0).length)+'</p>';
  else h+='<p>'+(USER.length?t2('loaded')(USER.length,USER_FROM):t2('youPublic'))+'</p>'+
    '<div class="yb"><button class="chip" data-act="youload">'+t2('load')+'</button>'+
    (USER.length?'<button class="chip" data-act="youclear">'+t2('clearMine')+'</button>':'')+
    '<input type="file" id="youFile" accept=".json,application/json" hidden></div>';
  if(USER_NOTE) h+='<p class="warnt">'+USER_NOTE+'</p>';
  return h+'</div>'+youBox();
}
function nameBtn(it){
  const n='<bdi>'+esc(it.name)+'</bdi>';
  if(it.grade)return '<button class="lnk" data-act="lab:grade" data-v="'+it.key+'">'+n+'</button>';
  return it.kind==='fil'?'<button class="lnk" data-act="open" data-v="'+it.id+'">'+n+'</button>':
    it.kind==='eng'?'<button class="lnk" data-act="eopen" data-v="'+it.id+'">'+n+'</button>':'<b>'+n+'</b>';
}
function rankTable(st){
  if(!st.ref) return '';
  const k=st.k, refI=idxOf(st.ref.y,st.ref.x,k), P=st.P, d=st.d;
  const rows=st.items.map(i=>({...i,ix:idxOf(i.y,i.x,k)})).sort((a,b)=>b.ix-a.ix);
  const top=S.rankAll?rows:rows.slice(0,20), extra=S.rankAll?[]:rows.slice(20).filter(r=>r.kind==='you'||st.hl.has(r.key));
  const tr=r=>'<tr class="'+(r.kind==='you'?'me':'')+(r.key===st.ref.key?' ref':'')+(st.hl.has(r.key)?' hit':'')+'"><td class="num">'+(rows.indexOf(r)+1)+'</td>'+
    '<td><span class="sw" style="background:'+famCol(r.fam)+'"></span>'+nameBtn(r)+'</td><td class="grp">'+esc(famName(r.fam))+'</td>'+
    '<td class="num">'+nv(r.y)+vtb(r.ty)+'</td><td class="num">'+nv(r.x)+'</td><td class="num">'+nv(r.ix)+'</td><td class="num">'+nf(r.ix/refI*100)+'%</td></tr>';
  return '<section class="rank"><div class="rank-h"><h4>'+t2('rankT')+' · <em>'+(P==='s'?{tie:'σ/ρ',beam:'σ^(2/3)/ρ',panel:'σ^(1/2)/ρ'}:{tie:'E/ρ',beam:'E^(1/2)/ρ',panel:'E^(1/3)/ρ'})[S.midx]+'</em></h4>'+
    '<button class="chip" data-act="rankall">'+(S.rankAll?t2('showTop'):t2('showAll')(rows.length))+'</button></div>'+
    '<div class="tscroll"><table><thead><tr><th class="num">#</th><th>'+t2('mat')+'</th><th>'+t2('grp')+'</th><th class="num">'+(P==='s'?'σ ':'E ')+uu(d.yq)+
    '</th><th class="num">ρ '+uu('rho')+'</th><th class="num">'+t2('index')+'</th><th class="num">'+t2('vsRef')+'</th></tr></thead><tbody>'+
    top.map(tr).join('')+(extra.length?'<tr class="gap"><td colspan="7">…</td></tr>'+extra.map(tr).join(''):'')+'</tbody></table></div></section>';
}

/* ================= view: compare anything ================= */
const QUICK=['f:pla','f:petg','f:abs','f:abspro','f:asa','f:pc','f:petcf','f:pa6cf','f:pa12cf','f:peek','e:absm','e:pa66gf','e:al6063','e:al7075','e:s4130','e:ss316','e:ti64','e:cfud','e:spruce','e:balsa'];
function sugList(all){
  const q=S.cq.trim(), sel=new Set(S.ck);
  const list=q?all.filter(i=>!sel.has(i.key)&&matchQ(i,q)).sort((a,b)=>Number(sq(b.name)===sq(q))-Number(sq(a.name)===sq(q))).slice(0,20):QUICK.map(k=>all.find(i=>i.key===k)).filter(i=>i&&!sel.has(i.key)).slice(0,6);
  if(!list.length) return '<span class="dim">'+t2('none')+'</span>';
  return (q?'':'<span class="lab">'+t2('quick')+'</span>')+list.map(i=>'<button class="chip" data-act="cmpadd" data-v="'+i.key+'"><span class="sw" style="background:'+famCol(i.fam)+'"></span><bdi>'+
    esc(i.name)+'</bdi><small>'+esc(famName(i.fam))+'</small></button>').join('');
}
function vCmp(){
  const all=allItems(), by=new Map(all.map(i=>[i.key,i]));
  S.ck=S.ck.filter(k=>by.has(k));
  const sel=S.ck.map(k=>by.get(k));
  let h='<div class="view"><p class="lede">'+t2('cmpLede')+'</p>'+
    '<div class="sbox"><div class="sfield"><input id="cq" aria-label="'+esc(t2('cmpPh'))+'" type="search"  autocomplete="off" value="'+esc(S.cq)+'" placeholder="'+esc(t2('cmpPh'))+'"></div>'+
    '<div class="csug" id="csug">'+sugList(all)+'</div></div>';
  h+='<div class="csel">'+sel.map((it,i)=>'<span class="cpill'+(i?'':' isref')+'"><span class="sw" style="background:'+famCol(it.fam)+'"></span><bdi>'+esc(it.name)+'</bdi>'+
    (i?'<button class="pbtn" data-act="cmpref" data-v="'+it.key+'" title="'+esc(t2('setRef'))+'" aria-label="'+esc(t2('setRef'))+'">☆</button>':'<em>'+t2('refMark')+'</em>')+
    '<button class="pbtn" data-act="cmprm" data-v="'+it.key+'" title="'+esc(t2('rm'))+'" aria-label="'+esc(t2('rm'))+'">×</button></span>').join('')+
    (sel.length?'<button class="chip" data-act="cmpclear">'+t2('clearAll')+'</button>':'')+'</div>';
  h+=cmpTools(sel);
  if(!sel.length) return h+'<div class="empty">'+t2('cmpEmpty')+'</div></div>';
  h+=spotlight(sel)+cmpProps(sel)+cmpTable(sel)+(sel.length>=2?cmpRadar(sel):'')+cmpBars(sel);
  const pts=chartPts(all,'sd',true), ref=pts.find(p=>p.key===sel[0].key);
  h+='<section class="chart"><h4>'+t2('mapT')+' <em>σ/ρ</em></h4><div class="mapbox">'+mapSvg(pts,{hl:new Set(S.ck),k:1,ref,c:'sd',small:true,hlOnly:true})+'<div class="mtip" hidden></div></div></section>';
  return h+'</div>';
}
function cmpTable(sel){
  const ref=sel[0], rS=dStr(ref);
  const mass=(it,k)=>{const s=dStr(it); return s>0&&rS>0?idxOf(rS,ref.rho,k)/idxOf(s,it.rho,k)*100:null;};
  const massE=it=>it.E>0&&ref.E>0?(Math.cbrt(ref.E)/ref.rho)/(Math.cbrt(it.E)/it.rho)*100:null;
  const pc=v=>v==null?'<td class="num">—</td>':'<td class="num '+(v<97?'good':v>103?'bad':'')+'">'+nf(v)+'%</td>';
  let h='<section class="rank"><h4>'+t2('cTable')+'</h4><div class="tscroll"><table class="ctable"><thead><tr><th colspan="9"></th><th class="mh mg" colspan="4">'+t2('cMass')+'</th></tr><tr><th>'+t2('mat')+'</th><th class="num">ρ<small>'+uu('rho')+'</small></th>'+
    '<th class="num">'+t2('colTensile')+'<small class="ltr">'+uu('MPa')+'</small></th><th class="num">Z<small>'+(S.units==='imp'?uu('MPa'):t2('colZ'))+'</small></th><th class="num">'+t2('colYield')+'<small>'+uu('MPa')+'</small></th>'+
    '<th class="num">E<small>'+uu('GPa')+'</small></th><th class="num">'+t2('colElong')+'<small>%</small></th><th class="num">σ/ρ<small>'+uu('sr')+'</small></th><th class="num">E/ρ<small>'+uu('er')+'</small></th>'+
    '<th class="num mh">'+t2('mTie')+'</th><th class="num mh">'+t2('mBeam')+'</th><th class="num mh">'+t2('mPanel')+'</th><th class="num mh">'+t2('mPanelE')+'</th></tr></thead><tbody>';
  sel.forEach((it,i)=>{const s=dStr(it);
    h+='<tr'+(i?'':' class="ref"')+'><td><span class="sw" style="background:'+famCol(it.fam)+'"></span>'+nameBtn(it)+'<small class="grp">'+esc(famName(it.fam))+'</small></td>'+
      '<td class="num">'+fu('rho',it.rho)+(it.kind==='you'?vtb('est'):'')+'</td><td class="num">'+fu('MPa',it.uts)+(it.sb==='flex'?'<sup>MOR</sup>':'')+(it.kind==='you'?vtb('meas'):it.kind==='eng'&&it.utsTyp==null?vtb('min'):'')+'</td>'+
      '<td class="num">'+(it.z?'≈'+fu('MPa',it.z):'—')+'</td>'+
      '<td class="num">'+(it.kind==='eng'&&it.ys!=null?fu('MPa',it.ys)+(it.ysTyp==null?vtb('min'):''):'—')+'</td><td class="num">'+fu('GPa',it.E)+'</td><td class="num">'+(it.elong!=null?nf(it.elong,it.elong<10?1:0):'—')+'</td>'+
      '<td class="num">'+fu('sr',s/it.rho)+'</td><td class="num">'+(it.E?fu('er',it.E/it.rho):'—')+'</td>'+pc(mass(it,1))+pc(mass(it,1.5))+pc(mass(it,2))+pc(massE(it))+'</tr>';});
  return h+'</tbody></table></div><p class="note"><b>'+t2('cMass')+'.</b> '+t2('massNote')+'</p></section>';
}
function cmpBars(sel){
  const sec=(title,q,f,ghost,note)=>{
    const vals=sel.map(it=>({it,v:f(it),g:ghost?ghost(it):null})).filter(x=>x.v>0);
    if(!vals.length) return '';
    const max=Math.max(...vals.map(x=>Math.max(x.v,x.g||0)));
    return '<section class="chart"><h4>'+title+' <em>'+(note||uu(q))+'</em></h4>'+vals.map(({it,v,g})=>{const col=famCol(it.fam);
      return '<div class="cbar"><div class="cbar-h"><span class="cbar-l"><bdi>'+esc(it.name)+'</bdi></span><span class="cbar-v">'+fu(q,g||v)+(g?' <small>Z '+fu(q,v)+'</small>':'')+'</span></div>'+
        '<div class="trk">'+(g?'<div class="cf ghost" style="width:'+(g/max*100)+'%;background:'+col+'"></div>':'')+'<div class="cf" style="width:'+Math.max(1,v/max*100)+'%;background:'+col+'"></div></div></div>';}).join('')+'</section>';
  };
  return sec(t2('bDens'),'rho',it=>it.rho)+
    sec(t2('bStr'),'MPa',it=>it.z??dStr(it),it=>it.z?it.uts:null,uu('MPa')+' · '+t2('bStrN').replace(/^MPa · |^ميجاباسكال · /,''))+
    sec(t2('bE'),'GPa',it=>it.E)+
    sec(t2('bSR'),'sr',it=>dStr(it)/it.rho)+
    sec(t2('bER'),'er',it=>it.E?it.E/it.rho:0);
}

/* ================= view: filaments (data + structure classes, merged) ================= */
function learnBlock(){
  const c=vClasses(), a=c.indexOf('<div class="thesis">'), b=c.indexOf('<div class="grp">');
  return '<details class="learn"><summary>'+t2('learnT')+'</summary>'+(a>=0&&b>a?c.slice(a,b):'')+'</details>';
}
function vFil(){
  let h='<div class="view">'+learnBlock()+
    '<div class="sbox"><div class="sfield"><input id="fq" type="search" autocomplete="off" value="'+esc(S.fq)+'" placeholder="'+esc(t2('fsearch'))+'"></div></div>'+
    '<div class="lab">'+t('structure')+'</div>'+chips(['All','Amorphous','Semi-crystalline','Block'].map(x=>({id:x,label:x})),S.struct,'struct')+
    '<div class="lab" style="margin-top:14px">'+t('reinf')+'</div>'+chips([{id:'All',label:'All'},{id:'None',label:'Unfilled'},{id:'CF',label:'CF'},{id:'GF',label:'GF'}],S.fiber,'fiber')+
    '<div class="lab" style="margin-top:14px">'+t2('group')+'</div>'+chips2([{id:'struct',label:t2('gStruct')},{id:'az',label:t2('gAZ')}],S.fgroup,'fgroup')+
    '<div id="flist">'+filList()+'</div>';
  return h+'</div>';
}
function filList(){
  const q=sq(S.fq);
  const list=M.filter(m=>(S.struct==='All'||m.struct===S.struct)&&(S.fiber==='All'||m.fiber===S.fiber)&&(!q||sq(m.name).includes(q)||sq(m.full).includes(q)||sq(mf(m,'f')).includes(q)));
  let h='<div class="count">'+list.length+' '+t('of')+' '+M.length+' '+t('materials')+'</div>';
  if(!list.length) return h+'<div class="empty">'+t('noMatch')+'</div>';
  if(S.fgroup==='az'){list.slice().sort((a,b)=>a.name.localeCompare(b.name)).forEach(m=>h+=card(m)); return h;}
  [['Amorphous','None'],['Amorphous','CF'],['Amorphous','GF'],['Semi-crystalline','None'],['Semi-crystalline','CF'],['Semi-crystalline','GF'],['Block','None']].forEach(([st,fb])=>{
    const g=list.filter(m=>m.struct===st&&m.fiber===fb); if(!g.length) return;
    h+='<div class="grp-h fgh"><span class="dot" style="background:'+SC[st]+'"></span><span class="grp-t">'+(st==='Block'?t('blockc'):st==='Amorphous'?t('amor'):t('cryst'))+'</span>'+
      '<span class="grp-f" style="color:'+FC[fb]+'">'+(fb==='None'?t('unfilled'):fb==='CF'?t('cf'):t('gf'))+'</span><span class="grp-n">'+g.length+'</span></div>';
    g.forEach(m=>h+=card(m));
  });
  return h;
}

/* ================= view: industrial materials ================= */
function vEng(){
  let h='<div class="view"><p class="lede">'+t2('engLede')+'</p>'+
    '<div class="sbox"><div class="sfield"><input id="eq" type="search" autocomplete="off" value="'+esc(S.eq)+'" placeholder="'+esc(t2('engPh'))+'"></div></div>'+
    chips2([{id:'all',label:t2('famAll')}].concat(ENG_FAMS.filter(f=>f.id!=='fil').map(f=>({id:f.id,label:f[L==='ar'?'ar':'en'],c:f.c}))),S.efam,'efam')+
    '<div class="lab" style="margin-top:14px">'+t2('sort')+'</div>'+
    chips2([['spec',t2('sSpec')],['str',t2('sStr')],['rho',t2('sRho')],['name',t2('sName')]].map(([id,label])=>({id,label})),S.esort,'esort')+
    '<div id="elist">'+engList()+'</div>';
  return h+'</div>';
}
const eS=e=>e.ys??e.ysMin??e.uts??e.utsMin;
function engList(){
  const q=S.eq.trim();
  let list=ENG.filter(e=>(S.efam==='all'||e.fam===S.efam)&&(!q||[e.name,e.form,e.std,famOf(e.fam).en,famOf(e.fam).ar].some(x=>sq(x).includes(sq(q)))));
  list=list.slice().sort({spec:(a,b)=>eS(b)/b.rho-eS(a)/a.rho,str:(a,b)=>eS(b)-eS(a),rho:(a,b)=>a.rho-b.rho,name:(a,b)=>a.name.localeCompare(b.name)}[S.esort]);
  let h='<div class="count">'+list.length+' / '+ENG.length+'</div>';
  if(!list.length) return h+'<div class="empty">'+t2('none')+'</div>';
  list.forEach(e=>h+=engCard(e));
  return h;
}
function engCard(e){
  const f=famOf(e.fam), open=S.eopen===e.id, al=ENG.find(x=>x.id==='al6061'), sr=eS(e)/e.rho, alsr=eS(al)/al.rho;
  const R=(k,v,n)=>'<div class="sr"><span class="sk">'+k+'</span><span class="sv"><span class="ltr">'+v+'</span></span><span class="sn">'+n+'</span></div>';
  const pair=(a,b)=>(a==null&&b==null)?'—':fu('MPa',a)+' / '+(b==null?(e.sb==='flex'||!e.ys?t2('noYield'):'—'):fu('MPa',b))+' '+uu('MPa');
  let h='<div class="card" id="eng-'+e.id+'"><button class="card-t" data-act="eopen" data-v="'+e.id+'" aria-expanded="'+open+'"><div>'+
    '<div class="card-n" style="color:'+f.c+'"><span class="ltr">'+esc(e.name)+'</span></div>'+
    '<div class="card-f"><span class="ltr">'+esc(e.form)+'</span></div>'+
    '<div class="tgs"><span class="tg" style="color:'+f.c+';border-color:'+f.c+'">'+esc(famName(e.fam))+'</span>'+
    '<span class="tg"><span class="ltr">σ/ρ '+fu('sr',sr)+'</span></span><span class="tg"><span class="ltr">ρ '+fu('rho',e.rho)+'</span></span></div></div><span class="crt">'+(open?'−':'+')+'</span></button>';
  if(!open) return h+'</div>';
  h+='<div class="card-b"><div class="spec">'+
    (e.sb==='flex'?R(t2('flexB'),fuu('MPa',e.uts),t2('flexNote')):
     R(t2('specMin')+' · '+t2('uts')+' / '+t2('ys'),pair(e.utsMin,e.ysMin),'<span class="ltr">'+esc(e.std)+'</span>')+
     R(t2('typical')+' · '+t2('uts')+' / '+t2('ys'),pair(e.uts,e.ys),''))+
    R(t2('E'),fuu('GPa',e.E),'')+R(t2('dens'),fuu('rho',e.rho),'')+
    R(t2('elong'),e.elong==null?'—':e.elong+'%','')+
    R(t2('sr'),fuu('sr',sr),t2('srN')+' · '+nf(sr/alsr*100)+'% '+t2('vs6061'))+'</div>';
  h+=engXBlock(e);
  if(e.pros) h+='<div class="pc"><div><div class="lab lab-p">'+t('strengths')+'</div><ul>'+engAr(e,'p').map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul></div>'+
    '<div><div class="lab lab-c">'+t('weaknesses')+'</div><ul>'+engAr(e,'c').map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul></div></div>';
  if(e.use) h+='<div class="tags"><div class="tl"><b>'+t2('goodFor')+'</b>'+engAr(e,'u').map(u=>'<em>'+esc(u)+'</em>').join('')+'</div></div>';
  if(engAr(e,'n')) h+='<p class="verdict">'+esc(engAr(e,'n'))+'</p>';
  h+='<div class="cardact"><button class="chip" data-act="cmpadd" data-v="e:'+e.id+'">'+t2('addCmp')+'</button></div>';
  h+='<div class="blk"><div class="lab">'+t2('sources')+'<span class="conf c-'+e.conf+'">'+arOpt(e.conf)+' '+t('conf')+'</span></div>'+
    e.src.map(s=>'<div class="br"><div class="br-v ltr">'+(SRC_URL[s]?'<a href="'+SRC_URL[s]+'" target="_blank" rel="noopener">'+esc(SRC[s])+'</a>':esc(SRC[s]))+'</div></div>').join('')+'</div>';
  return h+'</div></div>';
}
/* extra properties on an industrial card: every value with its type and its own source link */
function engXBlock(e){
  const it={kind:'eng',id:e.id,E:e.E}, pn=t3('pn');
  const rows=XROWS.filter(([f])=>!['dens','uts','ys','z','E','elong','hdt'].includes(f)).concat([['hdt18','C']]).map(([f,q])=>{
    const x=xv(it,f); if(!x) return '';
    const val=x.v==null?'':(f==='nu'?String(+nf(x.v,3)):x.t==='est'?fuu(q,x.v):fz(q,x.v)+(uu(q)?' '+uu(q):''));
    const rg=x.r?(x.v==null?'<span class="ltr">'+esc(rngTxt(q,x.r))+' '+uu(q)+'</span>':' <small class="rg ltr">('+esc(rngTxt(q,x.r))+')</small>'):'';
    const src=x.s!=null&&XSRC[x.s]?(XSRC[x.s].u?'<a href="'+esc(XSRC[x.s].u)+'" target="_blank" rel="noopener">'+esc(XSRC[x.s].l)+'</a>':esc(XSRC[x.s].l)):esc(x.why||'');
    return '<div class="sr"><span class="sk">'+esc(pn[f])+'</span><span class="sv"><span class="ltr">'+(x.t==='est'?'≈':'')+val+'</span>'+rg+vtb(x.t)+'</span><span class="sn ltr">'+src+'</span></div>';
  }).join('');
  return rows?'<div class="blk"><div class="lab">'+t3('engX')+'</div><div class="spec">'+rows+'</div>'+(xv(it,'fat')?'<p class="note">'+t3('fatNote')+'</p>':'')+'</div>':'';
}

/* ================= your results: from the Bench (embed) or a backup file (public page) ================= */
const LIB_ALIAS={'TPU':'TPU 95A','TPU95A':'TPU 95A','PEI':'PEI (ULTEM)','ULTEM':'PEI (ULTEM)','PA':'Nylon (PA6/CoPA)','PA6':'Nylon (PA6/CoPA)','NYLON':'Nylon (PA6/CoPA)',
  'COPA':'Nylon (PA6/CoPA)','PAHTCFPA12CF':'PAHT-CF','PLA+':'PLA','PLAPLUS':'PLA','SILKPLA':'PLA','PLASILK':'PLA','PLAMATTE':'PLA','MATTEPLA':'PLA',
  'PLABASIC':'PLA','PETGHF':'PETG','PETGBASIC':'PETG','TOUGHPLA':'Tough PLA','PLATOUGH':'Tough PLA','HTPLA':'HT-PLA','PLACF':'PLA-CF','PETCF':'PET-CF',
  'NYLON12':'PA12','PPGF':'PP-GF30','PEBAX':'PEBA','ULTEM9085':'PEI (ULTEM)','ABS+':'ABS','ABSPLUS':'ABS','ABSPRO':'ABS Pro','PROABS':'ABS Pro'};
function libDensity(type){
  const k=sq(type); if(!k) return null;
  let m=M.find(x=>sq(x.name)===k);
  if(!m&&LIB_ALIAS[k]) m=M.find(x=>x.name===LIB_ALIAS[k]);
  return m?{rho:m.density,source:m.name}:null;
}
function seriesFromBackup(data){
  if(data?.format!=='TensileBench/1'||!Array.isArray(data.tests)) throw new Error(t2('badFile'));
  const groups=new Map();
  const keys=['nozzleC','bedC','nozzleMm','layerMm','fanMinPct','fanMaxPct','speedMms','infillPct','walls'];
  const norm=x=>String(x??'').trim().replace(/\s+/g,' ').toLowerCase();
  const num=v=>Number.isFinite(v)?+v.toFixed(4):null;
  data.tests.forEach(entry=>{
    const r=entry?.run??entry; // current archive or legacy flat export
    if(!r||r.source==='demo'||BenchQuality.reason(r))return;
    if(Array.isArray(entry.rows)&&(entry.rows.length!==r.count||BenchQuality.timing(entry.rows)?.missing))return;
    const fields=[r.materialType||r.material,r.brand,r.color,r.batch,r.orientation,r.printer];
    const key=JSON.stringify([r.source,...fields.map(norm),...keys.map(k=>num(r.print?.[k])),
      r.anneal?.done??null,num(r.anneal?.tempC),num(r.anneal?.hours)]);
    if(!groups.has(key)) groups.set(key,{r,v:[]}); groups.get(key).v.push(r.peakStress);
  });
  if(!groups.size)throw new Error(langText('No eligible pulls. Review pending tests in Tensile Bench and export a new backup.','لا توجد اختبارات مؤهلة. راجع الاختبارات المعلقة في المنصة وصدّر نسخة جديدة.'));
  return [...groups.values()].map(({r,v},index)=>{
    const n=v.length, mean=v.reduce((a,b)=>a+b,0)/n, sd=n>1?Math.sqrt(v.reduce((a,b)=>a+(b-mean)**2,0)/(n-1)):null, d=libDensity(r.materialType||r.material);
    return {label:[r.brand,r.materialType||r.material,r.color,r.batch,r.orientation,r.printer,
        r.print?.layerMm!=null?r.print.layerMm+' mm':'',r.anneal?.done?'HT':'','#'+(index+1)].filter(Boolean).join(' · '),material:r.materialType||r.material,
      orientation:r.orientation,mean,sd,n,values:v,rho:d?.rho??null,rhoSource:d?.source??null};
  });
}
function setUser(list,from){
  // Array indices may point to different specimens after replacing an archive.
  if(from!=='Tensile Bench'||JSON.stringify(USER)!==JSON.stringify(list)) S.ck=S.ck.filter(k=>!k.startsWith('u:'));
  USER=list||[]; USER_FROM=from||'';
  const miss=[...new Set(USER.filter(u=>!(u.rho>0)).map(u=>u.material||'?'))];
  USER_NOTE=miss.length?t2('noRho')(miss.join(', ')):'';
}
window.addEventListener('message',e=>{
  if(e.source!==window.parent) return;
  const d=e.data;
  if(d&&d.type==='tb-series'&&Array.isArray(d.items)){
    setUser(d.items.map(u=>({...u,rho:u.rho>0?u.rho:(libDensity(u.material)?.rho??null),rhoSource:u.rhoSource||libDensity(u.material)?.source||null})),'Tensile Bench');
    if(['map','browse','compare'].includes(S.tab)) render();
  }
});
if(EMBED&&window.parent!==window) window.parent.postMessage({type:'tb-library-ready'},'*');
document.addEventListener('change',async e=>{
  if(e.target.id!=='youFile'||!e.target.files[0]) return;
  const f=e.target.files[0];
  try{ setUser(seriesFromBackup(JSON.parse(await f.text())),f.name); if(S.tab==='browse') Object.assign(catalog,{page:0,q:'',group:'you',family:'all'}); }
  catch(err){notice(err instanceof SyntaxError?t2('badFile'):err.message||t2('badFile')); e.target.value='';return;}
  render();
});
/* live search boxes update only their own results, so typing keeps focus */
document.addEventListener('input',e=>{
  const id=e.target.id, v=e.target.value;
  if(id==='mq'){S.mq=v; updMap();}
  else if(id==='cq'){S.cq=v; document.getElementById('csug').innerHTML=sugList(allItems());}
  else if(id==='fq'){S.fq=v; document.getElementById('flist').innerHTML=filList();}
  else if(id==='eq'){S.eq=v; document.getElementById('elist').innerHTML=engList();}
});
document.addEventListener('keydown',e=>{
  if(e.target.id==='cq'&&e.key==='Enter'){const b=document.querySelector('#csug [data-act="cmpadd"]'); if(b){e.preventDefault(); b.click();}}
});
/* hover tooltip for any map */
document.addEventListener('pointermove',e=>{
  const box=e.target.closest&&e.target.closest('.mapbox'), tips=document.querySelectorAll('.mtip');
  const g=e.target.closest&&e.target.closest('[data-tip]');
  tips.forEach(t=>{if(!box||!box.contains(t)||!g) t.hidden=true;});
  if(!box||!g) return;
  const tip=box.querySelector('.mtip'), p=g.dataset.tip.split('|'), r=box.getBoundingClientRect();
  tip.innerHTML='<b><bdi>'+p[0]+'</bdi></b><span>'+p[1]+'</span>'+p.slice(2).map(x=>'<span class="ltr">'+x+'</span>').join('');
  tip.hidden=false;
  const x=e.clientX-r.left, y=e.clientY-r.top, w=tip.offsetWidth;
  tip.style.left=Math.min(Math.max(8,x+14),r.width-w-8)+'px'; tip.style.top=Math.max(8,y-tip.offsetHeight-12)+'px'; tip.style.right='auto';
});
