/* ================= v2.2: units, value provenance, more charts, selection, calculators ================= */
/* values are stored in SI; the unit switch converts only what is shown */
S.units=(()=>{try{return localStorage.getItem('tb-units')==='imp'?'imp':'si';}catch(e){return 'si';}})();
Object.assign(S,{mchart:['sd','ed','es','kd','ck','hu','ts'].includes(QS.get('chart'))?QS.get('chart'):'sd',
  sel:{req:{ds:null,uts:null,E:null,el:null,T:null,rho:null},fams:[],proc:'any',idx:'s:beam',basis:'typ',orient:'xy',fail:false},
  calc:{mat:'e:al6061',kind:'beam',ov:{},in:{F:1000,L:500,shape:'rect',b:20,h:40,d:20,D:30,t:3,T:50,dT:50,K:1,bc:'cpt'}}});
const UQ={impact:[['kJ/m²',1],['ft·lbf/in²',0.475769]],MPa:[['MPa',1],['ksi',0.1450377]],GPa:[['GPa',1],['Msi',0.1450377]],rho:[['g/cm³',1],['lb/in³',0.0361273]],
  C:[['°C',0],['°F',0]],dT:[['K',1],['°F',1.8]],cte:[['µm/m·K',1],['µin/in·°F',0.5555556]],k:[['W/m·K',1],['BTU/h·ft·°F',0.5777893]],
  kic:[['MPa·√m',1],['ksi·√in',0.9100477]],cp:[['J/kg·K',1],['BTU/lb·°F',0.000238846]],sr:[['kN·m/kg',1],['10³ in',4.014630]],
  er:[['MN·m/kg',1],['10⁶ in',4.014630]],mm:[['mm',1],['in',1/25.4]],mm2:[['mm²',1],['in²',1/645.16]],mm4:[['mm⁴',1],['in⁴',1/416231.4]],
  N:[['N',1],['lbf',0.2248089]],Nm:[['N·m',1],['lbf·ft',0.7375621]],Nmm:[['N·mm',1],['lbf·in',0.008850746]],kg:[['kg',1],['lb',2.2046226]],
  km:[['km',1],['mi',0.6213712]],deg:[['°',1],['°',1]],pct:[['%',1],['%',1]],HB:[['HB',1],['HB',1]],HRC:[['HRC',1],['HRC',1]],'-':[['',1],['',1]],x:[['',1],['',1]]};
const uI=()=>S.units==='imp'?1:0;
function uc(q,v){ if(v==null||!isFinite(v)) return null; if(q==='C') return uI()?v*9/5+32:v; return v*UQ[q][uI()][1]; }
function ui(q,v){ if(v==null||!isFinite(v)) return null; if(q==='C') return uI()?(v-32)*5/9:v; return v/UQ[q][uI()][1]; }
const uu=q=>UQ[q][uI()][0];
/* three significant figures, no exponent between 0.001 and 10⁷ */
function g3(v){ if(v==null||!isFinite(v)) return '—'; const a=Math.abs(v); if(a===0) return '0';
  if(a<1e-3||a>=1e7) return v.toExponential(2); const d=Math.max(0,2-Math.floor(Math.log10(a))); return (+v.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d}); }
const fu=(q,v)=>v==null||!isFinite(v)?'—':nv(uc(q,v));
const fz=(q,v)=>{const x=fu(q,v); return x==='—'?x:String(+x);};
const fuu=(q,v)=>v==null||!isFinite(v)?'—':nv(uc(q,v))+(uu(q)?' '+uu(q):'');
const axU=(lab,q)=>lab+(uu(q)?(L==='ar'?' \u2066('+uu(q)+')\u2069':' ('+uu(q)+')'):'');

const T3={
en:{units:'Units',si:'SI',imp:'Imperial (US)',
  vt:{min:'min',typ:'typ',meas:'test',est:'est',user:'yours'},
  vtHelp:{min:'Specification minimum: every certified product meets it',typ:'Typical value from a handbook or datasheet',meas:'Your measured result',est:'Estimate: derived or assumed, not published for this material',user:'Value you entered'},
  chart:'Chart',ch:{sd:'Strength vs density',ed:'Stiffness vs density',es:'Stiffness vs strength',kd:'Toughness vs density',ck:'Expansion vs conductivity',hu:'Hardness vs strength',ts:'Strength vs temperature'},
  ax:{rho:'Density ρ',s:'Strength σ',E:'Young’s modulus E',kic:'Fracture toughness K_IC',cte:'Thermal expansion α',k:'Thermal conductivity k',hb:'Brinell hardness',uts:'Tensile strength (UTS)',T:'Temperature limit'},
  chNote:{es:'Stiffness against strength. The dashed guides are constant σ/E, the elastic strain at yield: toward the upper left, stiff but little strain before yield; toward the lower right, more stored elastic energy (springs, snap-fits).',
    kd:'Fracture toughness K_IC against density: how well a material tolerates a crack before it breaks suddenly. Only materials with a published K_IC appear; plastics and printed filaments rarely publish it.',
    ck:'Thermal expansion against thermal conductivity. High conductivity with low expansion resists thermal distortion; low conductivity insulates. Bars show a published range; the marker is its midpoint.',
    hu:'Brinell hardness against tensile strength. The curve is the approximate steel conversion table (stainless steels excluded): hardness is a useful check on steel strength, but the curve does not hold for aluminium, cast iron or plastics.',
    ts:'Design strength (room temperature) against the temperature limit: maximum mechanical service temperature for metals, ceramics and moulded plastics (filled); HDT for printed filaments and some plastics (hollow), a short-term deflection limit under load, not a continuous rating.'},
  count:(n,N)=>n+' of '+N+' materials in the shown groups have both values.',
  hollow:'Hollow markers are estimates (printed Z strength) or HDT used as a temperature limit. Bars show a published range.',
  hbSrc:'Steel curve: approximate hardness conversion numbers for steel, Chicago Tube & Iron (stainless steels excluded).',hbLbl:'steel conversion (approx.)',
  pn:{dens:'Density',uts:'Tensile strength (UTS)',ys:'Yield strength',E:'Young’s modulus',G:'Shear modulus G',nu:'Poisson’s ratio ν',elong:'Elongation at break',hb:'Brinell hardness',hrc:'Rockwell C hardness',
    kic:'Fracture toughness K_IC',fat:'Fatigue strength',cte:'Thermal expansion α',k:'Thermal conductivity k',cp:'Specific heat cp',tmax:'Max mechanical service temperature',hdt:'HDT (datasheet)',hdt18:'HDT at 1.8 MPa',
    tg:'Glass transition Tg',sol:'Melting onset (solidus or Tm)',comp:'Compressive strength',z:'Across layers (Z)'},
  xT:'More properties',xLegend:'Plain values are typical (handbook or datasheet). Tags mark specification minimums (min), your tests (test) and estimates (est). Small figures are the published range; superscripts point to the sources below.',
  fatNote:'Fatigue strength as published (usually about 10⁷ cycles, fully reversed): a comparison value, not a design allowable.',
  srcTds:'Filament datasheets (TDS): see each filament card for brands and test standards.',derived:'derived: G = E / 2(1+ν)',
  engX:'More properties',
  radarT:'Profile',radarN:'Each axis is scaled to the best material in this comparison (outer ring). Heat is the temperature limit above 20 °C. A hollow dot at the centre means no published value.',
  radarAx:['Strength','Stiffness','Strength / weight','Stiffness / weight','Elongation','Heat limit'],
  boxT:'Your repeat tests',boxN:'Each dot is one specimen. With 5 or more specimens a box spans the middle half with the median line, and whiskers reach the lowest and highest results. The solid tick marked TDS is the datasheet XY value of the matching filament; the dotted tick is its Z estimate (a derate, not a measurement).',
  meanSd:'mean ± SD',spec:'specimens',
  tabs:{select:'Selection',calc:'Calculators'},
  selLede:'Set the requirements, then rank what passes by the lightest design for your part type. Leave a field empty to skip it. Every value shows its margin and whether it is a specification minimum, a typical value or an estimate.',
  req:'Requirements',rq:{ds:'Min design strength',uts:'Min tensile strength',E:'Min Young’s modulus',el:'Min elongation',T:'Min temperature limit',rho:'Max density'},
  rqHelp:{ds:'yield, or tensile where there is no yield',T:'service temperature, or HDT'},
  proc:'Process',procO:{any:'Any',print:'Printable (FDM)',noprint:'Machined, cast or moulded'},
  basis:'Metal strength',basisO:{typ:'Typical',min:'Spec minimum where published'},orient:'Printed parts loaded',
  rankBy:'Rank by (part type)',idxO:{'s:tie':'Tie · strength','s:beam':'Beam · strength','s:panel':'Panel · strength','e:tie':'Tie · stiffness','e:beam':'Beam · stiffness','e:panel':'Panel · stiffness'},
  groups:'Groups',all:'All',
  sum:(p,u,f)=>p+' pass · '+u+' need data · '+f+' fail',noReq:'No requirements set: every material passes and is ranked by the index.',
  pass:'Pass',unk:'Need data',fail:'Fail',massBest:'Mass vs best',missing:'missing',short:'short by',showFail:'Show failures',hideFail:'Hide failures',
  cmpTop:'Compare the top 4',tempNote:'Temperature check: maximum mechanical service temperature where published, otherwise HDT (printed filaments, some plastics), which is a short-term limit under load.',
  calcLede:'Quick hand calculations with the library’s values: linear elastic, small deflections, no stress concentrations. Pick a material, check the properties used (you can overwrite any of them), then enter the load case.',
  kinds:{axial:'Axial member',beam:'Beam',torsion:'Torsion',thermal:'Thermal expansion',specific:'Specific strength',combined:'Tension + torsion'},
  material:'Material',propsUsed:'Properties used',reset:'Reset to library values',section:'Section',shapes:{rect:'Rectangle',round:'Round bar',tube:'Round tube'},
  inp:{F:'Force F',Fa:'Axial force F (negative = compression)',L:'Length L',b:'Width b',h:'Height h (bending direction)',d:'Diameter d',D:'Outer diameter D',t:'Wall thickness t',T:'Torque T',dT:'Temperature change ΔT',K:'End conditions (buckling, compression only)',bc:'Load case'},
  Ko:{1:'Pinned–pinned (K = 1)',2:'Fixed–free (K = 2)',0.7:'Fixed–pinned (K = 0.7)',0.5:'Fixed–fixed (K = 0.5)'},
  bcO:{cpt:'Cantilever, end load',cudl:'Cantilever, uniform load (total F)',spt:'Simply supported, centre load',sudl:'Simply supported, uniform load (total F)'},
  out:{A:'Area A',sig:'Stress σ',eps:'Strain ε',dl:'Length change ΔL',m:'Mass',sf:'Safety factor vs yield',Pcr:'Euler buckling load',sfb:'Safety factor vs buckling',slender:'Slenderness KL/r',
    I:'Second moment I',M:'Max bending moment',dmax:'Max deflection',J:'Polar moment J',tau:'Shear stress τ',theta:'Twist angle θ',ty:'Shear yield τy',
    s1:'Stress, fully restrained bar',s2:'Stress, plate restrained in-plane',sf1:'Safety factor (bar)',sf2:'Safety factor (plate)',sr:'Specific strength σy/ρ',su:'Specific tensile strength σu/ρ',er:'Specific stiffness E/ρ',bl:'Breaking length (yield)',
    vm:'von Mises stress',tr:'Tresca stress',sft:'Safety factor (Tresca)'},
  pv:{E:'Young’s modulus E',nu:'Poisson’s ratio ν',G:'Shear modulus G',ys:'Yield strength σy',uts:'Tensile strength σu',cte:'Thermal expansion α',rho:'Density ρ'},
  err:{pos:'Must be greater than zero.',tube:'Wall must be thinner than half the outer diameter.',nu:'Poisson’s ratio must be between 0 and 0.5.',round:'Torsion formulas here are for round bars and tubes only.',need:'Missing property: '},
  lim:{axial:'Uniform stress away from holes, threads and fillets (apply a stress-concentration factor there). In compression the Euler load assumes a straight, slender, elastic column; short columns yield, or follow Johnson’s formula, first.',
    beam:'Euler–Bernoulli beam: slender (span at least about 10 × depth), small deflection, bending stress only. Transverse shear, local buckling of thin walls and lateral–torsional buckling are not checked.',
    torsion:'Circular sections only (other sections warp). Shear yield from von Mises, σy/√3; Tresca gives the more conservative σy/2. G is derived from E and ν when no published value exists.',
    thermal:'α is a mean value near room temperature and changes with temperature. Full restraint is the worst case: real joints and supports give way, so the actual stress is lower. Plastics also creep and relax.',
    specific:'Breaking length is how long a hanging bar of constant section can be before it yields under its own weight (σy / ρg). It compares materials; it is not a design value.',
    combined:'Solid or hollow round shaft under axial force and torque, checked at the outer surface. No bending, no stress concentrations, static load only: fatigue needs its own check.'},
  fml:'Formula',res:'Result',lims:'Limits of this calculation',printWarn:r=>'Printed part: E and strength are XY datasheet values. Across layers (Z) strength is about ×'+r+' (estimate). Test your own coupons before relying on these results.',
  noYield:'no yield published: tensile strength used',nuAss:'assumed typical value',
  footY:'<b>More properties</b> (thermal expansion, conductivity, specific heat, Poisson’s ratio, shear modulus, hardness, fracture toughness, fatigue strength, temperature limits) come from MakeItFrom, Engineering ToolBox, Eurocode 3, AISC and supplier datasheets; each value links to its source, and a value published as a range is shown as its midpoint with the range. The build checks every value: yield ≤ tensile, typical ≥ minimum, G against E and ν (±20%), and physical limits.'},
ar:{units:'الوحدات',si:'النظام الدولي SI',imp:'الإمبراطوري (الأمريكي)',
  vt:{min:'حد أدنى',typ:'نموذجي',meas:'مقيس',est:'تقديري',user:'مُدخَل'},
  vtHelp:{min:'الحد الأدنى للمواصفة: يحققه كل منتج معتمد',typ:'قيمة نموذجية من مرجع هندسي أو نشرة فنية',meas:'نتيجة قستها بنفسك',est:'قيمة تقديرية: مشتقة أو مفترضة وغير منشورة لهذه المادة',user:'قيمة أدخلتها أنت'},
  chart:'المخطط',ch:{sd:'المقاومة والكثافة',ed:'الصلابة والكثافة',es:'الصلابة والمقاومة',kd:'متانة الكسر والكثافة',ck:'التمدد والتوصيل الحراري',hu:'الصلادة والمقاومة',ts:'المقاومة وحد الحرارة'},
  ax:{rho:'الكثافة ρ',s:'المقاومة σ',E:'معامل المرونة E',kic:'متانة الكسر K_IC',cte:'معامل التمدد الحراري α',k:'الموصلية الحرارية k',hb:'صلادة برينل',uts:'مقاومة الشد القصوى',T:'حد درجة الحرارة'},
  chNote:{es:'الصلابة مقابل المقاومة. الخطوط المتقطعة قيم ثابتة لـ σ/E، أي الانفعال المرن عند الخضوع: في الأعلى يساراً مواد صلبة لا تتحمل إلا انفعالاً صغيراً قبل الخضوع، وفي الأسفل يميناً مواد تخزن طاقة مرنة أكبر (النوابض والأقفال الانضغاطية).',
    kd:'متانة الكسر K_IC مقابل الكثافة: قدرة المادة على تحمّل شق قبل أن تنكسر فجأة. تظهر فقط المواد التي لها قيمة K_IC منشورة، ونادراً ما تنشرها اللدائن والفتائل المطبوعة.',
    ck:'التمدد الحراري مقابل الموصلية الحرارية. التوصيل العالي مع التمدد المنخفض يقاوم التشوه الحراري، والتوصيل المنخفض يعزل. الخطوط تبيّن المدى المنشور، والعلامة في منتصفه.',
    hu:'صلادة برينل مقابل مقاومة الشد. المنحنى هو جدول التحويل التقريبي للفولاذ (لا يشمل الفولاذ المقاوم للصدأ): الصلادة فحص مفيد لمقاومة الفولاذ، لكن المنحنى لا ينطبق على الألومنيوم أو حديد الزهر أو اللدائن.',
    ts:'المقاومة التصميمية (عند درجة حرارة الغرفة) مقابل حد درجة الحرارة: أقصى حرارة تشغيل ميكانيكية للمعادن والسيراميك واللدائن المقولبة (علامة مصمتة)، ودرجة HDT للفتائل المطبوعة وبعض اللدائن (علامة مفرغة)، وهي حد انحراف قصير المدى تحت الحِمل وليست حداً للتشغيل المستمر.'},
  count:(n,N)=>toAr(n)+' من '+toAr(N)+' مادة في المجموعات المعروضة لها القيمتان.',
  hollow:'العلامات المفرغة قيم تقديرية (مقاومة Z للقطع المطبوعة) أو درجة HDT مستخدمة كحد للحرارة. الخطوط تبيّن المدى المنشور.',
  hbSrc:'منحنى الفولاذ: أرقام تحويل الصلادة التقريبية للفولاذ من Chicago Tube & Iron (لا يشمل الفولاذ المقاوم للصدأ).',hbLbl:'تحويل الفولاذ (تقريبي)',
  pn:{dens:'الكثافة',uts:'مقاومة الشد القصوى',ys:'مقاومة الخضوع',E:'معامل المرونة',G:'معامل القص G',nu:'نسبة بواسون ν',elong:'الاستطالة عند الكسر',hb:'صلادة برينل',hrc:'صلادة روكويل C',
    kic:'متانة الكسر K_IC',fat:'مقاومة الكلل',cte:'معامل التمدد الحراري α',k:'الموصلية الحرارية k',cp:'السعة الحرارية النوعية cp',tmax:'أقصى حرارة تشغيل ميكانيكية',hdt:'HDT (من النشرة الفنية)',hdt18:'HDT عند 1.8 ميجاباسكال',
    tg:'درجة التحول الزجاجي Tg',sol:'بداية الانصهار (Solidus أو Tm)',comp:'مقاومة الضغط',z:'عبر الطبقات (Z)'},
  xT:'خواص إضافية',xLegend:'القيم دون وسم نموذجية (من مرجع هندسي أو نشرة فنية). الوسوم تميّز الحد الأدنى للمواصفة، ونتائج اختبارك، والقيم التقديرية. الأرقام الصغيرة هي المدى المنشور، والأرقام العلوية تشير إلى المصادر أدناه.',
  fatNote:'مقاومة الكلل كما نُشرت (عادةً نحو ١٠⁷ دورة بإجهاد متناوب كامل): قيمة للمقارنة وليست إجهاداً تصميمياً مسموحاً.',
  srcTds:'النشرات الفنية للفتائل (TDS): انظر بطاقة كل فتيلة لمعرفة العلامات التجارية ومعايير الاختبار.',derived:'مشتقة: G = E / 2(1+ν)',
  engX:'خواص إضافية',
  radarT:'الملف المقارن',radarN:'كل محور منسوب إلى أفضل مادة في هذه المقارنة (الحلقة الخارجية). محور الحرارة هو حد الحرارة فوق <span class="ltr">20 °C</span>. النقطة المفرغة في المركز تعني عدم وجود قيمة منشورة.',
  radarAx:['المقاومة','الصلابة','المقاومة لكل وزن','الصلابة لكل وزن','الاستطالة','حد الحرارة'],
  boxT:'اختباراتك المتكررة',boxN:'كل نقطة عينة واحدة. عند خمس عينات أو أكثر يغطي الصندوق النصف الأوسط مع خط الوسيط، وتمتد الشعيرات إلى أدنى وأعلى نتيجة. العلامة المصمتة TDS هي قيمة XY من النشرة الفنية للفتيلة المطابقة، والعلامة المنقطة تقديرها في الاتجاه Z (تخفيض تقديري وليس قياساً).',
  meanSd:'المتوسط ± الانحراف المعياري',spec:'عينة',
  tabs:{select:'اختيار المادة',calc:'الحاسبات الهندسية'},
  selLede:'حدّد المتطلبات، ثم رتّب المواد التي تحققها حسب أخف تصميم لنوع قطعتك. اترك الحقل فارغاً لتجاوزه. تظهر لكل قيمة هامشها، وما إذا كانت حداً أدنى للمواصفة أو قيمة نموذجية أو تقديرية.',
  req:'المتطلبات',rq:{ds:'أدنى مقاومة تصميمية',uts:'أدنى مقاومة شد',E:'أدنى معامل مرونة',el:'أدنى استطالة',T:'أدنى حد لدرجة الحرارة',rho:'أقصى كثافة'},
  rqHelp:{ds:'الخضوع، أو مقاومة الشد إن لم يوجد خضوع',T:'حرارة التشغيل، أو HDT'},
  proc:'طريقة التصنيع',procO:{any:'الكل',print:'قابلة للطباعة (FDM)',noprint:'مشغّلة أو مصبوبة أو مقولبة'},
  basis:'أساس مقاومة المعادن',basisO:{typ:'القيمة النموذجية',min:'الحد الأدنى للمواصفة حيث يُنشر'},orient:'اتجاه تحميل القطع المطبوعة',
  rankBy:'الترتيب حسب (نوع القطعة)',idxO:{'s:tie':'قضيب شد · مقاومة','s:beam':'عارضة · مقاومة','s:panel':'لوح · مقاومة','e:tie':'قضيب شد · صلابة','e:beam':'عارضة · صلابة','e:panel':'لوح · صلابة'},
  groups:'المجموعات',all:'الكل',
  sum:(p,u,f)=>toAr(p)+' تحقق المتطلبات · '+toAr(u)+' تنقصها بيانات · '+toAr(f)+' لا تحقق',noReq:'لم تُحدَّد متطلبات: كل المواد ناجحة ومرتبة حسب المؤشر.',
  pass:'تحقق المتطلبات',unk:'تنقصها بيانات',fail:'لا تحقق',massBest:'الكتلة نسبةً إلى الأفضل',missing:'ينقص',short:'ينقص بمقدار',showFail:'عرض المواد غير المحققة',hideFail:'إخفاء المواد غير المحققة',
  cmpTop:'قارن أفضل ٤',tempNote:'فحص الحرارة: أقصى حرارة تشغيل ميكانيكية حيث تُنشر، وإلا فدرجة HDT (للفتائل المطبوعة وبعض اللدائن)، وهي حد قصير المدى تحت الحِمل.',
  calcLede:'حسابات يدوية سريعة بقيم المكتبة: سلوك مرن خطي، وانحرافات صغيرة، ودون تركيز إجهاد. اختر مادة، وراجع الخواص المستخدمة (يمكنك تعديل أي منها)، ثم أدخل حالة التحميل.',
  kinds:{axial:'عضو محوري',beam:'عارضة',torsion:'اللَّيّ',thermal:'التمدد الحراري',specific:'المقاومة النوعية',combined:'شد مع لَيّ'},
  material:'المادة',propsUsed:'الخواص المستخدمة',reset:'إعادة قيم المكتبة',section:'المقطع',shapes:{rect:'مستطيل',round:'قضيب دائري',tube:'أنبوب دائري'},
  inp:{F:'القوة F',Fa:'القوة المحورية F (السالب = ضغط)',L:'الطول L',b:'العرض b',h:'الارتفاع h (اتجاه الانحناء)',d:'القطر d',D:'القطر الخارجي D',t:'سماكة الجدار t',T:'عزم اللي T',dT:'تغير درجة الحرارة ΔT',K:'شروط الأطراف (الانبعاج، للضغط فقط)',bc:'حالة التحميل'},
  Ko:{1:'مفصلي–مفصلي (K = 1)',2:'مثبت–حر (K = 2)',0.7:'مثبت–مفصلي (K = 0.7)',0.5:'مثبت–مثبت (K = 0.5)'},
  bcO:{cpt:'كابولي، حِمل عند الطرف',cudl:'كابولي، حِمل موزع (إجمالي F)',spt:'بسيط الارتكاز، حِمل في المنتصف',sudl:'بسيط الارتكاز، حِمل موزع (إجمالي F)'},
  out:{A:'المساحة A',sig:'الإجهاد σ',eps:'الانفعال ε',dl:'التغير في الطول ΔL',m:'الكتلة',sf:'معامل الأمان نسبةً إلى الخضوع',Pcr:'حِمل الانبعاج (أويلر)',sfb:'معامل الأمان ضد الانبعاج',slender:'نسبة النحافة KL/r',
    I:'عزم القصور الذاتي I',M:'أقصى عزم انحناء',dmax:'أقصى انحراف',J:'عزم القصور القطبي J',tau:'إجهاد القص τ',theta:'زاوية اللي θ',ty:'خضوع القص τy',
    s1:'الإجهاد عند التقييد الكامل (قضيب)',s2:'الإجهاد عند التقييد في المستوى (لوح)',sf1:'معامل الأمان (قضيب)',sf2:'معامل الأمان (لوح)',sr:'المقاومة النوعية σy/ρ',su:'مقاومة الشد النوعية σu/ρ',er:'الصلابة النوعية E/ρ',bl:'طول الانقطاع (عند الخضوع)',
    vm:'إجهاد فون ميزس',tr:'إجهاد تريسكا',sft:'معامل الأمان (تريسكا)'},
  pv:{E:'معامل المرونة E',nu:'نسبة بواسون ν',G:'معامل القص G',ys:'مقاومة الخضوع σy',uts:'مقاومة الشد σu',cte:'معامل التمدد الحراري α',rho:'الكثافة ρ'},
  err:{pos:'يجب أن تكون القيمة أكبر من الصفر.',tube:'يجب أن تكون سماكة الجدار أقل من نصف القطر الخارجي.',nu:'يجب أن تكون نسبة بواسون بين 0 و0.5.',round:'معادلات اللي هنا للقضبان والأنابيب الدائرية فقط.',need:'خاصية ناقصة: '},
  lim:{axial:'إجهاد منتظم بعيداً عن الثقوب والأسنان والزوايا الداخلية (طبّق معامل تركيز الإجهاد هناك). في الضغط يفترض حِمل أويلر عموداً مستقيماً ونحيفاً ومرناً؛ الأعمدة القصيرة تخضع، أو تتبع معادلة جونسون، قبل ذلك.',
    beam:'عارضة أويلر–برنولي: نحيفة (البحر نحو ١٠ أضعاف العمق على الأقل)، وانحراف صغير، وإجهاد انحناء فقط. لا يُفحص القص العرضي ولا الانبعاج الموضعي للجدران الرقيقة ولا الانبعاج الجانبي الالتوائي.',
    torsion:'للمقاطع الدائرية فقط (المقاطع الأخرى تتشوه بالالتواء). خضوع القص من معيار فون ميزس σy/√3، ومعيار تريسكا أكثر تحفظاً σy/2. يُشتق G من E وν عند عدم وجود قيمة منشورة.',
    thermal:'α قيمة متوسطة قرب درجة حرارة الغرفة وتتغير مع الحرارة. التقييد الكامل أسوأ حالة؛ الوصلات والدعامات الحقيقية تتنازل جزئياً فيكون الإجهاد الفعلي أقل. واللدائن أيضاً تزحف وترتخي.',
    specific:'طول الانقطاع هو أقصى طول لقضيب معلّق بمقطع ثابت قبل أن يخضع تحت وزنه (σy / ρg). يقارن بين المواد وليس قيمة تصميم.',
    combined:'عمود دائري مصمت أو مجوف تحت قوة محورية وعزم لي، والفحص عند السطح الخارجي. دون انحناء ودون تركيز إجهاد، وتحميل ساكن فقط: الكلل يحتاج فحصاً مستقلاً.'},
  fml:'المعادلة',res:'النتيجة',lims:'حدود هذا الحساب',printWarn:r=>'قطعة مطبوعة: معامل المرونة والمقاومة قيم XY من النشرة الفنية. عبر الطبقات (Z) تكون المقاومة نحو ×'+r+' (تقدير). اختبر عيناتك قبل الاعتماد على هذه النتائج.',
  noYield:'لا يوجد خضوع منشور: استُخدمت مقاومة الشد',nuAss:'قيمة نموذجية مفترضة',
  footY:'<b>الخواص الإضافية</b> (التمدد الحراري، والموصلية، والسعة الحرارية النوعية، ونسبة بواسون، ومعامل القص، والصلادة، ومتانة الكسر، ومقاومة الكلل، وحدود الحرارة) مأخوذة من MakeItFrom وEngineering ToolBox والكود الأوروبي 3 وAISC والنشرات الفنية للموردين؛ لكل قيمة رابط إلى مصدرها، والقيمة المنشورة كمدى تُعرض بمنتصفه مع المدى. يفحص البناء كل قيمة: الخضوع ≤ الشد، والنموذجي ≥ الحد الأدنى، وG مقابل E وν (±٢٠٪)، والحدود الفيزيائية.'}
};
const t3=k=>T3[L][k];
['en','ar'].forEach(l=>Object.assign(T2[l].tabs,T3[l].tabs));
const vtb=t=>t&&t!=='typ'?'<span class="vt vt-'+t+'" title="'+esc(t3('vtHelp')[t])+'">'+t3('vt')[t]+'</span>':'';
function ubar(){
  return '<div class="ubar"><span class="lab">'+t3('units')+'</span><div class="chips">'+
    [['si',t3('si')],['imp',t3('imp')]].map(([id,l])=>'<button class="chip" aria-pressed="'+(S.units===id)+'" data-act="units" data-v="'+id+'">'+l+'</button>').join('')+'</div></div>';
}

/* ---------- provenance: one accessor for every extra property ---------- */
const XQ={cte:'cte',k:'k',cp:'cp',nu:'-',G:'GPa',hb:'HB',hrc:'HRC',kic:'kic',fat:'MPa',tmax:'C',sol:'C',hdt:'C',hdt18:'C',tg:'C',comp:'MPa'};
const FIL_BY_ID=id=>M.find(m=>m.id===id);
function xv(it,f){
  if(it.kind==='eng'){
    const r=(ENGX[it.id]||{})[f];
    if(r) return {v:r[0],t:'typ',s:r[1],r:r[2]||null};
    if(f==='G'){const n=xv(it,'nu'); if(n&&n.v&&it.E>0) return {v:it.E/(2*(1+n.v)),t:'est',why:t3('derived')};}
    return null;
  }
  if(it.kind==='fil'){
    if(it.grade)return f==='hdt'&&it.hdt!=null?{v:it.hdt,t:'typ',s:'grade'}:null;
    const m=FIL_BY_ID(it.id); if(!m) return null;
    if(f==='hdt'&&m.hdt) return {v:m.hdt,t:'typ',s:'tds'};
    if(f==='tg'&&m.tg!=null) return {v:m.tg,t:'typ',s:'tds'};
    if(f==='sol'&&m.tm) return {v:m.tm,t:'typ',s:'tds'};
  }
  return null;
}
function svc(it){
  if(it.kind==='eng'){const a=xv(it,'tmax'); if(a&&a.v!=null) return {...a,b:'tmax'}; const h=xv(it,'hdt18'); if(h&&h.v!=null) return {...h,b:'hdt',hollow:true};}
  if(it.kind==='fil'){const h=xv(it,'hdt'); if(h) return {...h,b:'hdt',hollow:true};}
  return null;
}
/* a published range keeps its own digits in SI and is converted in imperial */
const rngTxt=(q,r)=>uI()&&UQ[q]&&q!=='-'?r.split('–').map(v=>fu(q,+v)).join('–'):r;
const rng=s=>{if(!s) return null; const p=String(s).split('–').map(Number); return p.length===2&&p.every(isFinite)?p:null;};

/* ---------- charts ---------- */
const CHD={sd:{x:'rho',y:'s',xq:'rho',yq:'MPa',idx:'s'},ed:{x:'rho',y:'E',xq:'rho',yq:'GPa',idx:'e'},es:{x:'s',y:'E',xq:'MPa',yq:'GPa',g:'strain'},
  kd:{x:'rho',y:'kic',xq:'rho',yq:'kic'},ck:{x:'k',y:'cte',xq:'k',yq:'cte'},hu:{x:'hb',y:'uts',xq:'HB',yq:'MPa',xl:1,yl:1,g:'hb'},ts:{x:'T',y:'s',xq:'C',yq:'MPa',xl:1}};
/* approximate hardness conversion numbers for steel (Brinell, standard ball : tensile, ksi), Chicago Tube & Iron */
const HBC=[[111,56],[121,60],[131,65],[143,71],[156,80],[170,84],[183,89],[197,94],[212,100],[229,111],[248,120],[269,130],[293,141],[311,149],[331,159],[352,171],[375,184],[401,202],[429,219],[461,242],[495,264],[534,288],[578,313],[627,347]];
const HBC_URL='https://www.chicagotube.com/information/technical-data/hardness-conversion-chart/';
function axv(it,a){
  switch(a){
    case 'rho': return it.rho>0?{v:it.rho,t:it.kind==='you'?'est':'typ'}:null;
    case 's': {const s=sVal(it); return s.v>0?{v:s.v,lo:s.lo,t:s.t}:null;}
    case 'E': return it.E>0?{v:it.E,t:'typ'}:null;
    case 'uts': return it.uts>0&&it.sb!=='flex'?{v:it.uts,t:it.kind==='you'?'meas':(it.kind==='eng'&&it.utsTyp==null?'min':'typ')}:null;
    case 'T': return svc(it);
    default: {const x=xv(it,a); return x&&x.v!=null?x:null;}
  }
}
function chartPts(all,c,ignoreHidden){
  const d=CHD[c];
  return all.filter(it=>ignoreHidden||!S.mhide.includes(it.fam)).map(it=>{
    const X=axv(it,d.x), Y=axv(it,d.y);
    if(!X||!Y||!isFinite(X.v)||!isFinite(Y.v)) return null;
    if((!d.xl&&!(X.v>0))||(!d.yl&&!(Y.v>0))) return null;
    const xr=rng(X.r), yr=rng(Y.r);
    return {...it,x:uc(d.xq,X.v),y:uc(d.yq,Y.v),lo:Y.lo!=null?uc(d.yq,Y.lo):null,xr:xr?xr.map(v=>uc(d.xq,v)):null,yr:yr?yr.map(v=>uc(d.yq,v)):null,
      tx:X.t,ty:Y.t,hollow:X.t==='est'||Y.t==='est'||!!X.hollow||!!Y.hollow};
  }).filter(Boolean);
}
const niceStep=x=>{const p=Math.pow(10,Math.floor(Math.log10(x))),m=x/p; return (m<1.5?1:m<3?2:m<7?5:10)*p;};
function axisOf(vals,log,pad){
  if(log){const r=logRange(vals,pad); return {r,f:Math.log10,t:logTicks(r)};}
  let lo=Math.min(...vals), hi=Math.max(...vals); const span=(hi-lo)||Math.abs(hi)||1; lo-=span*pad; hi+=span*pad;
  if(lo>0&&lo<span*.6) lo=0;
  const st=niceStep((hi-lo)/6), t=[]; for(let v=Math.ceil(lo/st)*st;v<=hi+1e-9;v+=st) t.push(+v.toPrecision(10));
  return {r:[lo,hi],f:v=>v,t};
}
function chartTitles(c){const d=CHD[c], A=t3('ax'); return {xt:axU(A[d.x],d.xq),yt:axU(A[d.y],d.yq)};}

/* ---------- compare: more properties with provenance, and a radar profile ---------- */
function provOf(it,f){
  const main=(v,t,src)=>v!=null&&isFinite(v)?{v,t,src}:null;
  if(it.grade&&['impact','vicat','hdt045'].includes(f))return main(it[f==='hdt045'?'hdt':f],'typ',['grade']);
  if(f==='hdt'&&(it.grade||it.kind!=='fil'))return null;
  const esrc=it.grade?['grade']:it.kind==='eng'?ENG.find(e=>e.id===it.id).src.map(s=>'e:'+s):it.kind==='fil'?['tds']:[];
  switch(f){
    case 'dens': return main(it.rho,it.kind==='you'?'est':'typ',it.kind==='you'?['tds']:esrc);
    case 'uts': return it.uts>0?{...main(it.uts,it.kind==='you'?'meas':it.kind==='eng'&&it.utsTyp==null?'min':'typ',esrc),mor:it.sb==='flex'}:null;
    case 'ys': return it.kind==='eng'&&it.ys!=null?main(it.ys,it.ysTyp==null?'min':'typ',esrc):null;
    case 'z': return it.kind==='fil'?main(it.z,'est',['tds']):null;
    case 'E': return it.E>0?main(it.E,'typ',esrc):null;
    case 'elong': return it.elong!=null?main(it.elong,'typ',esrc):null;
    case 'hdt': {const h=it.kind==='fil'?xv(it,'hdt'):xv(it,'hdt18'); return h?{...h,src:[h.s==='tds'?'tds':'x'+h.s]}:null;}
    default: {const x=xv(it,f); if(!x) return null; return {...x,src:x.s==null?[]:[x.s==='tds'?'tds':'x'+x.s]};}
  }
}
const XROWS=[['dens','rho'],['uts','MPa'],['ys','MPa'],['z','MPa'],['E','GPa'],['G','GPa'],['nu','-'],['elong','pct'],['hb','HB'],['hrc','HRC'],['kic','kic'],['fat','MPa'],['comp','MPa'],
  ['cte','cte'],['k','k'],['cp','cp'],['tmax','C'],['hdt','C'],['hdt045','C'],['hdt18','C'],['vicat','C'],['impact','impact'],['tg','C'],['sol','C']];
function srcLabel(k){
  if(k==='grade')return gradeSource;
  if(k==='tds') return {l:t3('srcTds'),u:null};
  if(k.startsWith('x')){const s=XSRC[+k.slice(1)]; return {l:s.l,u:s.u};}
  const s=k.slice(2); return {l:SRC[s]||s,u:SRC_URL[s]||null};
}
function cmpProps(sel){
  const notes=[], ni=k=>{let i=notes.indexOf(k); if(i<0){notes.push(k); i=notes.length-1;} return i+1;};
  const pn=t3('pn');
  let rows='';
  XROWS.forEach(([f,q])=>{
    const cells=sel.map(it=>provOf(it,f));
    if(cells.every(c=>!c)) return;
    rows+='<tr><th scope="row">'+esc(pn[f])+(uu(q)?' <small><span class="ltr">'+uu(q)+'</span></small>':'')+'</th>'+cells.map(c=>{
      if(!c) return '<td class="num">—</td>';
      const val=c.v==null?'':(f==='nu'?String(+nf(c.v,3)):fmtLab(q,c.v));
      const r=c.r?(c.v==null?'<span class="ltr">'+esc(rngTxt(q,c.r))+'</span>':'<small class="rg ltr">'+esc(rngTxt(q,c.r))+'</small>'):'';
      const sup=(c.src||[]).map(k=>ni(k)).filter((v,i,a)=>a.indexOf(v)===i).map(n=>'<sup>'+n+'</sup>').join('');
      return '<td class="num'+(c.t==='est'?' est':'')+'"'+(c.why?' title="'+esc(c.why)+'"':'')+'><span class="ltr">'+(c.t==='est'?'≈':'')+val+'</span>'+(c.mor?'<span class="vt vt-mor" title="'+esc(t2('flexB'))+'">MOR</span>':'')+vtb(c.t)+sup+r+'</td>';}).join('')+'</tr>';
  });
  const head='<tr><th>'+t2('prop')+'</th>'+sel.map(it=>'<th class="num"><span class="sw" style="background:'+famCol(it.fam)+'"></span><bdi>'+esc(it.name)+'</bdi></th>').join('')+'</tr>';
  const src='<ol class="srcl">'+notes.map(k=>{const s=srcLabel(k); return '<li class="ltr">'+(s.u?'<a href="'+esc(s.u)+'" target="_blank" rel="noopener">'+esc(s.l)+'</a>':esc(s.l))+'</li>';}).join('')+'</ol>';
  return '<section class="rank"><h4>'+t3('xT')+'</h4><div class="tscroll"><table class="xtable"><thead>'+head+'</thead><tbody>'+rows+'</tbody></table></div>'+
    '<p class="note">'+t3('xLegend')+' '+t3('fatNote')+'</p>'+src+'</section>';
}
const SERIES=['#7CC0FF','#FBBF24','#34D399','#F472B6','#A78BFA','#FB7185','#67E8F9','#E5E7EB'];
function cmpRadar(sel){
  const f=[it=>dStr(it),it=>it.E,it=>dStr(it)/it.rho,it=>it.E?it.E/it.rho:null,it=>it.elong,it=>{const s=svc(it); return s&&s.v!=null?s.v-20:null;}];
  const V=sel.map(it=>f.map(g=>{const v=g(it); return v!=null&&isFinite(v)&&v>0?v:null;}));
  const mx=f.map((_,j)=>Math.max(0,...V.map(r=>r[j]||0)));
  const fc=sel.map(it=>famCol(it.fam)), COL=new Set(fc).size===fc.length&&!sel.some(it=>it.kind==='you')?fc:SERIES;
  const W=560,H=440,cx=W/2,cy=H/2+4,R=150,n=f.length,ang=j=>-Math.PI/2+j*2*Math.PI/n, P=(j,r)=>[cx+r*Math.cos(ang(j)),cy+r*Math.sin(ang(j))];
  let s='<svg viewBox="0 0 '+W+' '+H+'" class="radar" role="img" aria-label="'+esc(t3('radarT'))+'">';
  [.25,.5,.75,1].forEach(q=>{s+='<polygon class="rg" points="'+f.map((_,j)=>P(j,R*q).map(v=>v.toFixed(1)).join(',')).join(' ')+'"/>';});
  const AX=t3('radarAx'), rtl=L==='ar'?' style="direction:rtl;unicode-bidi:embed"':'';
  f.forEach((_,j)=>{const [x,y]=P(j,R), [lx,ly]=P(j,R+22), an=Math.abs(Math.cos(ang(j)))<.2?'middle':Math.cos(ang(j))>0?'start':'end';
    s+='<line class="rax" x1="'+cx+'" y1="'+cy+'" x2="'+x.toFixed(1)+'" y2="'+y.toFixed(1)+'"/><text class="axt" x="'+lx.toFixed(1)+'" y="'+(ly+4).toFixed(1)+'" text-anchor="'+an+'"'+rtl+'>'+esc(AX[j])+'</text>';});
  V.forEach((row,i)=>{const col=COL[i%COL.length], pts=row.map((v,j)=>P(j,v&&mx[j]?R*v/mx[j]:0));
    s+='<polygon class="rp" points="'+pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')+'" style="stroke:'+col+';fill:'+col+'"/>';
    pts.forEach((p,j)=>{s+=row[j]?'<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="3.2" fill="'+col+'"/>':'<circle cx="'+cx+'" cy="'+cy+'" r="5" fill="none" stroke="'+col+'" stroke-width="1.4"/>';});});
  s+='</svg>';
  const leg='<div class="rleg">'+sel.map((it,i)=>'<span><i style="background:'+COL[i%COL.length]+'"></i><bdi>'+esc(it.name)+'</bdi></span>').join('')+'</div>';
  return '<section class="chart"><h4>'+t3('radarT')+'</h4><div class="radarbox">'+s+'</div>'+leg+'<p class="note">'+t3('radarN')+'</p></section>';
}

/* ---------- your repeat tests: every specimen, against the datasheet ---------- */
const qtl=(a,p)=>{const s=a.slice().sort((x,y)=>x-y), i=(s.length-1)*p, lo=Math.floor(i), hi=Math.ceil(i); return s[lo]+(s[hi]-s[lo])*(i-lo);};
function youBox(){
  const list=USER.filter(u=>Array.isArray(u.values)&&u.values.length);
  if(!list.length) return '';
  const tds=u=>{const m=u.rhoSource?M.find(x=>x.name===u.rhoSource):null; return m?{xy:m.tensile,z:m.tensile*m.zRatio}:null;};
  const all=[].concat(...list.map(u=>u.values.concat((()=>{const d=tds(u); return d?[d.xy,d.z]:[];})())));
  const hi=uc('MPa',Math.max(...all))*1.08, st=niceStep(hi/5), top=Math.ceil(hi/st)*st, W=600, l=10, r=12, X=v=>l+uc('MPa',v)/top*(W-l-r);
  let h='<section class="chart boxp"><h4>'+t3('boxT')+' <em>'+uu('MPa')+'</em></h4>';
  list.forEach(u=>{
    const v=u.values, n=v.length, med=qtl(v,.5), d=tds(u);
    let s='<svg viewBox="0 0 '+W+' 34" class="bx" role="img" aria-label="'+esc(u.label)+'"><line class="bxa" x1="'+l+'" y1="17" x2="'+(W-r)+'" y2="17"/>';
    if(d){s+='<line class="tds" x1="'+X(d.xy)+'" y1="3" x2="'+X(d.xy)+'" y2="31"/><text class="tdsl" x="'+(X(d.xy)+3)+'" y="9">TDS</text>'+
      '<line class="tdsz" x1="'+X(d.z)+'" y1="6" x2="'+X(d.z)+'" y2="28"/>';}
    if(n>=5){const q1=qtl(v,.25),q3=qtl(v,.75);
      s+='<line class="bw" x1="'+X(Math.min(...v))+'" y1="17" x2="'+X(Math.max(...v))+'" y2="17"/>'+
        '<rect class="bb" x="'+X(q1)+'" y="8" width="'+Math.max(1,X(q3)-X(q1))+'" height="18"/>';}
    s+='<line class="bm" x1="'+X(med)+'" y1="6" x2="'+X(med)+'" y2="28"/>';
    v.forEach((x,i)=>{s+='<circle class="bd" cx="'+X(x).toFixed(1)+'" cy="'+(17+((i%5)-2)*2.6).toFixed(1)+'" r="2.6"/>';});
    s+='</svg>';
    h+='<div class="bxr"><div class="bxh"><bdi>'+esc(u.label)+'</bdi><span>'+t3('meanSd')+': <span class="ltr">'+fu('MPa',u.mean)+(u.sd!=null?' ± '+fu('MPa',u.sd):'')+' · n='+n+'</span></span></div>'+s+'</div>';
  });
  let ax='<svg viewBox="0 0 '+W+' 20" class="bx"><line class="bxa" x1="'+l+'" y1="2" x2="'+(W-r)+'" y2="2"/>';
  for(let v=0;v<=top+1e-9;v+=st) ax+='<text class="ax" x="'+(l+v/top*(W-l-r))+'" y="16" text-anchor="middle">'+tickTxt(v)+'</text>';
  return h+ax+'</svg><p class="note">'+t3('boxN')+'</p></section>';
}

/* ================= view: selection ================= */
const SREQ=[{id:'ds',q:'MPa'},{id:'uts',q:'MPa'},{id:'E',q:'GPa'},{id:'el',q:'pct'},{id:'T',q:'C',diff:1},{id:'rho',q:'rho',max:1}];
function selStr(it){
  if(it.kind==='fil') return S.sel.orient==='z'?{v:it.z,t:'est'}:{v:it.uts,t:'typ'};
  const useMin=S.sel.basis==='min';
  if(it.ys!=null){const v=useMin?(it.ysMin??it.ysTyp):(it.ysTyp??it.ysMin); return {v,t:it.ysMin!=null&&v===it.ysMin&&(useMin||it.ysTyp==null)?'min':'typ'};}
  const v=useMin?(it.utsMin??it.utsTyp):(it.utsTyp??it.utsMin); return {v,t:it.utsMin!=null&&v===it.utsMin&&(useMin||it.utsTyp==null)?'min':'typ'};
}
function selGet(it,id){
  switch(id){
    case 'ds': return selStr(it);
    case 'uts': {if(it.sb==='flex')return null; if(it.kind==='fil') return {v:it.uts,t:'typ'}; const useMin=S.sel.basis==='min', v=useMin?(it.utsMin??it.utsTyp):(it.utsTyp??it.utsMin);
      return v!=null?{v,t:it.utsMin!=null&&v===it.utsMin&&(useMin||it.utsTyp==null)?'min':'typ'}:null;}
    case 'E': return it.E>0?{v:it.E,t:'typ'}:null;
    case 'el': return it.elong!=null?{v:it.elong,t:'typ'}:null;
    case 'T': return svc(it);
    case 'rho': return {v:it.rho,t:'typ'};
  }
}
function selEval(){
  const all=allItems().filter(it=>it.kind!=='you'&&(!S.sel.fams.length||S.sel.fams.includes(it.fam))&&
    (S.sel.proc==='any'||(S.sel.proc==='print')===(it.kind==='fil')));
  const [P,part]=S.sel.idx.split(':'), k=K[P][part], req=S.sel.req;
  const rows=all.map(it=>{
    const checks=SREQ.filter(r=>req[r.id]!=null).map(r=>{const g=selGet(it,r.id), q=req[r.id];
      if(!g||g.v==null||!isFinite(g.v)) return {r,st:'unk'};
      const m=r.diff?g.v-q:r.max?(q-g.v)/q:(g.v-q)/q; return {r,g,m,st:m>=0?'ok':'fail'};});
    const pv=P==='s'?selStr(it).v:it.E, ix=pv>0?idxOf(pv,it.rho,k):null;
    const st=checks.some(c=>c.st==='fail')?'fail':(checks.some(c=>c.st==='unk')||ix==null)?'unk':'pass';
    return {it,checks,ix,st};
  });
  const by=s=>rows.filter(r=>r.st===s).sort((a,b)=>(b.ix??-1)-(a.ix??-1));
  return {pass:by('pass'),unk:by('unk'),fail:by('fail'),P,part,k};
}
function vSel(){
  const opt=o=>Object.entries(o).map(([id,label])=>({id,label}));
  let h='<div class="view"><p class="lede">'+t3('selLede')+'</p><div class="selform"><div class="lab">'+t3('req')+'</div><div class="rqgrid">'+
    SREQ.map(r=>'<label class="rq"><span>'+esc(t3('rq')[r.id])+(t3('rqHelp')[r.id]?'<small>'+esc(t3('rqHelp')[r.id])+'</small>':'')+'</span>'+
      '<span class="rqi"><input type="number" inputmode="decimal" step="any" data-sel="'+r.id+'" value="'+(S.sel.req[r.id]==null?'':+uc(r.q,S.sel.req[r.id]).toPrecision(4))+'"><em class="ltr">'+uu(r.q)+'</em></span></label>').join('')+'</div>'+
    '<div class="mctl"><div><div class="lab">'+t3('rankBy')+'</div>'+chips2(opt(t3('idxO')),S.sel.idx,'sel:idx')+'</div></div>'+
    '<div class="mctl"><div><div class="lab">'+t3('proc')+'</div>'+chips2(opt(t3('procO')),S.sel.proc,'sel:proc')+'</div>'+
    '<div><div class="lab">'+t3('basis')+'</div>'+chips2(opt(t3('basisO')),S.sel.basis,'sel:basis')+'</div>'+
    '<div><div class="lab">'+t3('orient')+'</div>'+chips2([{id:'xy',label:t2('xy')},{id:'z',label:t2('z')}],S.sel.orient,'sel:orient')+'</div></div>'+
    '<div class="lab" style="margin-top:12px">'+t3('groups')+'</div>'+
    chips2([{id:'',label:t3('all')}].concat(ENG_FAMS.map(f=>({id:f.id,label:f[L==='ar'?'ar':'en'],c:f.c}))),S.sel.fams.length?S.sel.fams:[''],'sel:fams',true)+'</div>';
  return h+'<div id="selres">'+selRes()+'</div></div>';
}
function selRes(){
  const E=selEval(), act=SREQ.filter(r=>S.sel.req[r.id]!=null);
  const hP=E.P==='s'?t2('idxHelp'):t2('idxHelpE');
  let h='<p class="selsum"><b>'+t3('sum')(E.pass.length,E.unk.length,E.fail.length)+'</b> · '+esc(hP[E.part])+'</p>';
  if(!act.length) h+='<p class="note">'+t3('noReq')+'</p>';
  if(act.some(r=>r.id==='T')) h+='<p class="note">'+t3('tempNote')+'</p>';
  const best=E.pass[0]?.ix;
  const cell=(c,it)=>{ if(!c) return '<td class="num">—</td>'; if(c.st==='unk') return '<td class="num unk">?</td>';
    const tag=c.r.id==='T'&&c.g.b==='hdt'?'<span class="vt vt-mor" title="'+esc(t3('tempNote'))+'">HDT</span>':(c.r.id==='ds'||c.r.id==='uts')&&it.sb==='flex'?'<span class="vt vt-mor" title="'+esc(t2('flexB'))+'">MOR</span>':'';
    const q=c.r.q, mv=c.r.diff?(c.m>=0?'+':'−')+Math.round(Math.abs(uc('dT',c.m)))+' '+uu('dT'):(c.m>=0?'+':'')+nf(c.m*100)+'%';
    return '<td class="num '+(c.st==='ok'?'ok':'bad')+'"><span class="ltr">'+(c.g.t==='est'?'≈'+fu(q,c.g.v):fz(q,c.g.v))+'</span>'+tag+vtb(c.g.t)+'<small class="mg ltr">'+mv+'</small></td>';};
  const table=(rows,showMass)=>'<div class="tscroll"><table class="seltab"><thead><tr><th class="num">#</th><th>'+t2('mat')+'</th><th>'+t2('grp')+'</th>'+
    (showMass?'<th class="num">'+t3('massBest')+'</th>':'')+act.map(r=>'<th class="num">'+esc(t3('rq')[r.id])+' <small><span class="ltr">'+uu(r.q)+'</span></small></th>').join('')+'</tr></thead><tbody>'+
    rows.map((r,i)=>'<tr><td class="num">'+(i+1)+'</td><td><span class="sw" style="background:'+famCol(r.it.fam)+'"></span>'+nameBtn(r.it)+'</td><td class="grp">'+esc(famName(r.it.fam))+'</td>'+
      (showMass?'<td class="num">'+(r.ix&&best?nf(best/r.ix*100)+'%':'—')+'</td>':'')+act.map(a=>cell(r.checks.find(c=>c.r.id===a.id),r.it)).join('')+'</tr>').join('')+'</tbody></table></div>';
  h+='<section class="rank"><div class="rank-h"><h4>'+t3('pass')+' <em>'+toArIf(E.pass.length)+'</em></h4>'+
    (E.pass.length?'<button class="chip" data-act="sel:cmp">'+t3('cmpTop')+'</button>':'')+'</div>'+(E.pass.length?table(E.pass.slice(0,40),true):'<p class="empty">'+t2('none')+'</p>')+'</section>';
  if(E.unk.length) h+='<section class="rank"><h4>'+t3('unk')+' <em>'+toArIf(E.unk.length)+'</em></h4>'+table(E.unk,false)+'</section>';
  if(E.fail.length) h+='<section class="rank"><div class="rank-h"><h4>'+t3('fail')+' <em>'+toArIf(E.fail.length)+'</em></h4><button class="chip" data-act="sel:fail">'+(S.sel.fail?t3('hideFail'):t3('showFail'))+'</button></div>'+
    (S.sel.fail?table(E.fail,false):'')+'</section>';
  return h;
}
const toArIf=n=>L==='ar'?toAr(n):String(n);

/* ================= view: calculators ================= */
const CALC={
  sec(s){
    if(s.shape==='rect'){const A=s.b*s.h; return {A,I:s.b*s.h**3/12,Imin:Math.min(s.b*s.h**3,s.h*s.b**3)/12,c:s.h/2,J:null};}
    if(s.shape==='round'){const A=Math.PI*s.d**2/4, I=Math.PI*s.d**4/64; return {A,I,Imin:I,c:s.d/2,J:2*I};}
    const di=s.D-2*s.t, A=Math.PI*(s.D**2-di**2)/4, I=Math.PI*(s.D**4-di**4)/64; return {A,I,Imin:I,c:s.D/2,J:2*I};
  },
  axial(p,i){const x=CALC.sec(i), E=p.E*1000, sig=i.F/x.A, o={A:x.A,sig,eps:sig/E,dl:i.F*i.L/(x.A*E),m:p.rho*1e-6*x.A*i.L,sf:p.ys/Math.abs(sig)};
    if(i.F<0){const Pcr=Math.PI**2*E*x.Imin/((i.K*i.L)**2); Object.assign(o,{Pcr,sfb:Pcr/Math.abs(i.F),slender:i.K*i.L/Math.sqrt(x.Imin/x.A)});}
    return o;},
  beam(p,i){const x=CALC.sec(i), E=p.E*1000, F=i.F, L=i.L, EI=E*x.I;
    const c={cpt:[F*L,F*L**3/(3*EI)],cudl:[F*L/2,F*L**3/(8*EI)],spt:[F*L/4,F*L**3/(48*EI)],sudl:[F*L/8,5*F*L**3/(384*EI)]}[i.bc];
    const sig=c[0]*x.c/x.I; return {I:x.I,M:c[0],sig,dmax:c[1],sf:p.ys/Math.abs(sig),m:p.rho*1e-6*x.A*L};},
  torsion(p,i){const x=CALC.sec(i), T=i.T*1000, tau=T*x.c/x.J, ty=p.ys/Math.sqrt(3);
    return {J:x.J,tau,theta:T*i.L/(p.G*1000*x.J)*180/Math.PI,ty,sf:ty/Math.abs(tau)};},
  thermal(p,i){const a=p.cte*1e-6, E=p.E*1000, eps=a*i.dT, s1=E*eps, s2=E*eps/(1-p.nu);
    return {eps,dl:eps*i.L,s1,s2,sf1:p.ys/Math.abs(s1),sf2:p.ys/Math.abs(s2)};},
  specific(p){return {sr:p.ys/p.rho,su:p.uts/p.rho,er:p.E/p.rho,bl:p.ys*1e6/(p.rho*1000*9.80665)/1000};},
  combined(p,i){const x=CALC.sec(i), sig=i.F/x.A, tau=i.T*1000*x.c/x.J, vm=Math.sqrt(sig**2+3*tau**2), tr=Math.sqrt(sig**2+4*tau**2);
    return {sig,tau,vm,tr,sf:p.ys/vm,sft:p.ys/tr};}
};
const CK={axial:{inp:['Fa','L'],sec:['rect','round','tube'],need:['E','ys','rho'],
    out:[['A','mm2'],['sig','MPa'],['eps','x'],['dl','mm'],['m','kg'],['sf','x'],['Pcr','N'],['sfb','x'],['slender','x']],
    fml:'σ = F / A · ε = σ / E · ΔL = F L / (A E) · m = ρ A L · P_cr = π² E I_min / (K L)²'},
  beam:{inp:['bc','F','L'],sec:['rect','round','tube'],need:['E','ys','rho'],out:[['I','mm4'],['M','Nmm'],['sig','MPa'],['dmax','mm'],['sf','x'],['m','kg']],
    fml:{cpt:'M = F L · δ = F L³ / (3 E I)',cudl:'M = F L / 2 · δ = F L³ / (8 E I)',spt:'M = F L / 4 · δ = F L³ / (48 E I)',sudl:'M = F L / 8 · δ = 5 F L³ / (384 E I)'},fml2:'σ = M c / I'},
  torsion:{inp:['T','L'],sec:['round','tube'],need:['G','ys'],out:[['J','mm4'],['tau','MPa'],['theta','deg'],['ty','MPa'],['sf','x']],fml:'τ = T c / J · θ = T L / (G J) · τy = σy / √3'},
  thermal:{inp:['dT','L'],sec:[],need:['E','cte','ys','nu'],out:[['eps','x'],['dl','mm'],['s1','MPa'],['sf1','x'],['s2','MPa'],['sf2','x']],fml:'ε = α ΔT · ΔL = α L ΔT · σ = E α ΔT · σ_plate = E α ΔT / (1 − ν)'},
  specific:{inp:[],sec:[],need:['ys','uts','E','rho'],out:[['sr','sr'],['su','sr'],['er','er'],['bl','km']],fml:'σy / ρ · σu / ρ · E / ρ · L_break = σy / (ρ g)'},
  combined:{inp:['F','T'],sec:['round','tube'],need:['ys'],out:[['sig','MPa'],['tau','MPa'],['vm','MPa'],['sf','x'],['tr','MPa'],['sft','x']],fml:'σ = F / A · τ = T c / J · σ_vm = √(σ² + 3τ²) · σ_Tresca = √(σ² + 4τ²)'}};
const CIQ={F:'N',Fa:'N',L:'mm',b:'mm',h:'mm',d:'mm',D:'mm',t:'mm',T:'Nm',dT:'dT'};
const CPQ={E:'GPa',nu:'-',G:'GPa',ys:'MPa',uts:'MPa',cte:'cte',rho:'rho'};
function calcMat(){
  const all=allItems().filter(i=>i.kind!=='you'), it=all.find(i=>i.key===S.calc.mat)||all.find(i=>i.key==='e:al6061');
  const P={}, set=(k,v,t,why)=>{P[k]=v!=null&&isFinite(v)?{v,t,why:why||null}:null;};
  set('E',it.E,'typ'); set('rho',it.rho,'typ');
  if(it.kind==='fil'){set('ys',it.uts,'typ',t3('noYield')); set('uts',it.uts,'typ');}
  else {const s=it.ysTyp??it.ysMin, u=it.utsTyp??it.utsMin;
    if(s!=null) set('ys',s,it.ysTyp==null?'min':'typ'); else set('ys',u,it.utsTyp==null?'min':'typ',t3('noYield'));
    set('uts',u,it.utsTyp==null?'min':'typ');}
  const n=xv(it,'nu'); if(n&&n.v) set('nu',n.v,'typ'); else set('nu',it.kind==='fil'||it.fam==='pl'?0.35:it.fam==='el'?0.49:0.3,'est',t3('nuAss'));
  const a=xv(it,'cte'); set('cte',a?a.v:null,'typ');
  const ov=S.calc.ov; Object.keys(ov).forEach(k=>{if(ov[k]!=null&&isFinite(ov[k])) P[k]={v:ov[k],t:'user',why:null};});
  const g=xv(it,'G');
  if(ov.G!=null) {}
  else if(g&&g.t==='typ'&&ov.E==null&&ov.nu==null) set('G',g.v,'typ');
  else if(P.E&&P.nu) set('G',P.E.v/(2*(1+P.nu.v)),'est',t3('derived'));
  return {it,P};
}
function calcRun(){
  const c=S.calc, k=CK[c.kind], {it,P}=calcMat(), i=c.in, errs={};
  const dims=k.sec.length?(i.shape==='rect'?['b','h']:i.shape==='round'?['d']:['D','t']):[];
  k.inp.concat(dims).forEach(f=>{ if(['bc','K'].includes(f)) return; const v=f==='Fa'?i.F:i[f];
    if(v==null||!isFinite(v)) errs[f]=t3('err').pos; else if(['L','b','h','d','D','t'].includes(f)&&!(v>0)) errs[f]=t3('err').pos;});
  if(dims.includes('t')&&i.t>0&&i.D>0&&!(i.t<i.D/2)) errs.t=t3('err').tube;
  if(P.nu&&!(P.nu.v>0&&P.nu.v<0.5)) errs.nu=t3('err').nu;
  const miss=k.need.filter(n=>!P[n]||!(P[n].v>0));
  if(k.sec.length&&!k.sec.includes(i.shape)) errs.shape=t3('err').round;
  let out=null;
  if(!Object.keys(errs).length&&!miss.length){
    const p={}; Object.keys(P).forEach(n=>{if(P[n]) p[n]=P[n].v;});
    out=CALC[c.kind](p,{...i,shape:k.sec.length&&!k.sec.includes(i.shape)?k.sec[0]:i.shape});
  }
  return {it,P,errs,miss,out,k};
}
function numIn(attr,key,q,val,err){
  const shown=val==null?'':+(+uc(q,val)).toPrecision(5);
  return '<span class="rqi"><input type="number" inputmode="decimal" step="any" '+attr+'="'+key+'" value="'+shown+'"'+(err?' aria-invalid="true"':'')+'><em class="ltr">'+uu(q)+'</em></span>'+(err?'<small class="err">'+esc(err)+'</small>':'');
}
function vCalc(){
  const c=S.calc, opt=o=>Object.entries(o).map(([id,label])=>({id,label}));
  const all=allItems().filter(i=>i.kind!=='you');
  const groups=ENG_FAMS.map(f=>({f,items:all.filter(i=>i.fam===f.id).sort((a,b)=>a.name.localeCompare(b.name))})).filter(g=>g.items.length);
  let h='<div class="view"><p class="lede">'+t3('calcLede')+'</p>'+chips2(opt(t3('kinds')),c.kind,'calc:kind')+
    '<div class="calcg"><div class="cpanel"><label class="lab" for="cmat">'+t3('material')+'</label><select id="cmat" class="csel2">'+
    groups.map(g=>'<optgroup label="'+esc(g.f[L==='ar'?'ar':'en'])+'">'+g.items.map(i=>'<option value="'+i.key+'"'+(i.key===c.mat?' selected':'')+'>'+esc(i.name)+'</option>').join('')+'</optgroup>').join('')+'</select>'+
    '<div id="cprops"></div></div><div class="cpanel" id="cinputs"></div></div><div id="cout"></div></div>';
  return h;
}
function calcProps(r){
  const k=r.k, keys=['E','nu','G','ys','uts','cte','rho'].filter(n=>k.need.includes(n)||((n==='E'||n==='nu')&&k.need.includes('G')));
  let h='<div class="lab" style="margin-top:12px">'+t3('propsUsed')+'</div><div class="cprops">';
  keys.forEach(n=>{const p=r.P[n];
    h+='<label class="rq"><span>'+esc(t3('pv')[n])+(p&&p.t!=='typ'?' '+vtb(p.t):'')+(p&&p.why?'<small>'+esc(p.why)+'</small>':'')+'</span>'+numIn('data-cov',n,CPQ[n],p?p.v:null,r.errs[n])+'</label>';});
  h+='</div>';
  if(Object.keys(S.calc.ov).length) h+='<button class="chip" data-act="calc:reset">'+t3('reset')+'</button>';
  if(r.it.kind==='fil'){const m=FIL_BY_ID(r.it.id); if(m) h+='<p class="warnt">'+esc(t3('printWarn')(m.zRatio))+'</p>';}
  return h;
}
function calcInputs(r){
  const c=S.calc, k=r.k, i=c.in, opt=o=>Object.entries(o).map(([id,label])=>({id,label}));
  let h='';
  if(k.sec.length){h+='<div class="lab">'+t3('section')+'</div>'+chips2(k.sec.map(s=>({id:s,label:t3('shapes')[s]})),k.sec.includes(i.shape)?i.shape:k.sec[0],'calc:shape');}
  if(k.inp.includes('bc')) h+='<div class="lab" style="margin-top:10px">'+t3('inp').bc+'</div>'+chips2(opt(t3('bcO')),i.bc,'calc:bc');
  h+='<div class="rqgrid">';
  const sh=k.sec.includes(i.shape)?i.shape:k.sec[0];
  const dims=k.sec.length?(sh==='rect'?['b','h']:sh==='round'?['d']:['D','t']):[];
  k.inp.filter(f=>f!=='bc').concat(dims).forEach(f=>{const key=f==='Fa'?'F':f;
    h+='<label class="rq"><span>'+esc(t3('inp')[f])+'</span>'+numIn('data-calc',key,CIQ[f],i[key],r.errs[f]||r.errs[key])+'</label>';});
  h+='</div>';
  if(c.kind==='axial') h+='<div class="lab" style="margin-top:10px">'+t3('inp').K+'</div>'+chips2([1,2,0.7,0.5].map(v=>({id:String(v),label:t3('Ko')[v]})),String(i.K),'calc:K');
  if(r.errs.shape) h+='<p class="err">'+esc(r.errs.shape)+'</p>';
  return h;
}
function calcOut(r){
  const c=S.calc, k=r.k;
  let h='<section class="rank"><h4>'+t3('res')+' · <em>'+esc(r.it.name)+'</em></h4>';
  if(r.miss.length) return h+'<p class="err">'+esc(t3('err').need+r.miss.map(n=>t3('pv')[n]).join(', '))+'</p></section>';
  if(!r.out) return h+'<p class="err">'+esc(Object.values(r.errs)[0]||'')+'</p></section>';
  const o=r.out, fmt=(q,v)=>q==='x'?g3(v):g3(uc(q,v))+(uu(q)?' '+uu(q):'');
  h+='<div class="tscroll"><table class="ctab"><tbody>'+k.out.filter(([n])=>o[n]!=null&&isFinite(o[n])).map(([n,q])=>{
    const sfc=/^sf/.test(n)?(o[n]<1?' bad':o[n]<1.5?' warnc':' ok'):'';
    return '<tr><th scope="row">'+esc(t3('out')[n])+'</th><td class="num'+sfc+'"><span class="ltr">'+(n==='eps'?g3(o[n]*100)+' %':fmt(q,o[n]))+'</span></td></tr>';}).join('')+'</tbody></table></div>';
  const f=typeof k.fml==='string'?k.fml:k.fml[c.in.bc]+' · '+k.fml2;
  h=h.replace('<div class="tscroll">',calcFig(r)+'<div class="tscroll">');
  h+='<div class="fml"><span class="lab">'+t3('fml')+'</span><p class="fx ltr">'+fmlHtml(f)+'</p></div>';
  h+='<p class="note"><b>'+t3('lims')+'.</b> '+t3('lim')[c.kind]+'</p>';
  return h+'</section>';
}
/* the load case drawn as in the bench's equations tab (eqviz.js): green inputs, yellow results */
function calcFig(r){
  const c=S.calc, i=c.in, k=c.kind;
  const lb=L==='ar'?{total:'F (الإجمالي)',free:'حر',restrained:'مقيد',comp:'ضغط',here:'σ = σ_y أعلى القضيب'}:null;
  const f=k==='axial'?EV.axial(i.F<0)+(i.F<0?EV.buckling(+i.K):''):k==='beam'?EV.beam(i.bc,false,lb):k==='torsion'?EV.torsion():
    k==='thermal'?EV.thermal(lb):k==='specific'?EV.hang(lb):EV.combined();
  const sh=r.k.sec.length?(r.k.sec.includes(i.shape)?i.shape:r.k.sec[0]):null;
  return '<div class="cfigs"><div class="cfig">'+f+'</div>'+(sh?'<div class="cfig">'+EV.sections(sh)+'</div>':'')+'</div>';
}
/* formulas as math: X_ab → subscript, one relation per line */
const fmlHtml=f=>f.split(' · ').map(x=>esc(x).replace(/_([A-Za-z0-9]+)/g,'<sub>$1</sub>')).join('<br>');
function updCalc(part){
  const r=calcRun();
  const set=(id,html)=>{const el=document.getElementById(id); if(el) el.innerHTML=html;};
  if(part!=='inputs') set('cprops',calcProps(r));
  if(part!=='props') set('cinputs',calcInputs(r));
  set('cout',calcOut(r));
}
/* the calculator panels are filled after the view is drawn; inputs keep focus while typing */
function tabIntoView(){
  const t=document.querySelector('.tab[aria-selected="true"]'), c=t&&t.closest('.tabs-in'); if(!c||c.scrollWidth<=c.clientWidth) return;
  const a=c.getBoundingClientRect(), r=t.getBoundingClientRect();
  if(r.left<a.left) c.scrollLeft-=a.left-r.left+12; else if(r.right>a.right) c.scrollLeft+=r.right-a.right+12;
}
const afterRender=()=>{ if(S.tab==='calc') updCalc(); tabIntoView(); };
document.addEventListener('input',e=>{
  const el=e.target;
  if(el.dataset.sel){const r=SREQ.find(x=>x.id===el.dataset.sel), v=parseFloat(el.value);
    S.sel.req[r.id]=el.value===''||!isFinite(v)?null:ui(r.q,v); document.getElementById('selres').innerHTML=selRes();}
  else if(el.dataset.calc){const f=el.dataset.calc, v=parseFloat(el.value), q=CIQ[f]||'mm';
    S.calc.in[f]=el.value===''||!isFinite(v)?null:ui(q,v);
    document.getElementById('cout').innerHTML=calcOut(calcRun());}
  else if(el.dataset.cov){const n=el.dataset.cov, v=parseFloat(el.value);
    if(el.value===''||!isFinite(v)) delete S.calc.ov[n]; else S.calc.ov[n]=ui(CPQ[n],v);
    const r=calcRun(); document.getElementById('cout').innerHTML=calcOut(r);}
});
document.addEventListener('change',e=>{
  if(e.target.id==='cmat'){S.calc.mat=e.target.value; S.calc.ov={}; updCalc();}
  if(e.target.dataset&&(e.target.dataset.cov||e.target.dataset.calc)) updCalc(e.target.dataset.cov?'props':'inputs');
});
function libAct(a,v){
  if(a==='units'){S.units=v; try{localStorage.setItem('tb-units',v);}catch(e){} return;}
  const [ns,key]=a.split(':');
  if(ns==='sel'){
    if(key==='fams'){S.sel.fams=v===''?[]:S.sel.fams.includes(v)?S.sel.fams.filter(x=>x!==v):S.sel.fams.concat(v);}
    else if(key==='cmp'){S.ck=selEval().pass.slice(0,4).map(r=>r.it.key); S.tab='compare'; window.scrollTo({top:0,behavior:'smooth'});}
    else if(key==='fail') S.sel.fail=!S.sel.fail;
    else S.sel[key]=v;
  } else if(ns==='calc'){
    if(key==='reset') S.calc.ov={};
    else if(key==='kind') S.calc.kind=v;
    else if(key==='K') S.calc.in.K=+v;
    else S.calc.in[key]=v;
  }
}
