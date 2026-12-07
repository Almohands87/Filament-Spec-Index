/* ================= equation diagrams: one source for the bench's equations tab and the library's calculators =================
   Navy figure, landing-page palette: green = what you set or measure, yellow = what is calculated, blue = recorded trace,
   orange = a limit. Every function returns an SVG string; labels are symbols, so the same figure serves English and Arabic. */
const EV=(()=>{
  const f=v=>+(+v).toFixed(1);
  const svg=(w,h,body,label)=>'<svg class="ev" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+'">'+body+'</svg>';
  const fmt=s=>{let n=0; s=String(s).replace(/\^\(([^)]+)\)/g,(m,a)=>{n++; return '<tspan dy="-4" class="sp">'+a+'</tspan><tspan dy="4">';})
      .replace(/_([A-Za-z0-9]+)/g,(m,a)=>{n++; return '<tspan dy="3" class="sb">'+a+'</tspan><tspan dy="-3">';}); return s+'</tspan>'.repeat(n);};
  const t=(x,y,s,c,a)=>'<text x="'+f(x)+'" y="'+f(y)+'"'+(c?' class="'+c+'"':'')+(a?' text-anchor="'+a+'"':'')+'>'+fmt(s)+'</text>';
  const ln=(x1,y1,x2,y2,c)=>'<line x1="'+f(x1)+'" y1="'+f(y1)+'" x2="'+f(x2)+'" y2="'+f(y2)+'" class="'+(c||'l')+'"/>';
  const p=(d,c)=>'<path d="'+d+'" class="'+(c||'l')+'"/>';
  const r=(x,y,w,h,c,rx)=>'<rect x="'+f(x)+'" y="'+f(y)+'" width="'+f(w)+'" height="'+f(h)+'"'+(rx?' rx="'+rx+'"':'')+' class="'+(c||'body')+'"/>';
  const c=(x,y,rr,cl)=>'<circle cx="'+f(x)+'" cy="'+f(y)+'" r="'+rr+'" class="'+(cl||'fb')+'"/>';
  /* arrowhead at (x,y) pointing along angle a (radians) */
  const ah=(x,y,a,cl,s)=>{s=s||7; const b=a+Math.PI, l=b-0.42, rr=b+0.42;
    return '<path d="M'+f(x)+' '+f(y)+' L'+f(x+s*Math.cos(l))+' '+f(y+s*Math.sin(l))+' L'+f(x+s*Math.cos(rr))+' '+f(y+s*Math.sin(rr))+' Z" class="'+cl+'"/>';};
  const ar=(x1,y1,x2,y2,col,s)=>ln(x1,y1,x2,y2,col)+ah(x2,y2,Math.atan2(y2-y1,x2-x1),'f'+col,s);
  /* dimension line with end ticks and a centred label */
  const dim=(x1,y1,x2,y2,lab,col,off)=>{const mx=(x1+x2)/2,my=(y1+y2)/2, v=x1===x2;
    return ln(x1,y1,x2,y2,col)+(v?ln(x1-4,y1,x1+4,y1,col)+ln(x2-4,y2,x2+4,y2,col):ln(x1,y1-4,x1,y1+4,col)+ln(x2,y2-4,x2,y2+4,col))+
      (v?t(mx+(off||7),my+4,lab,'t-'+col+' t-i'):t(mx,my+(off||-6),lab,'t-'+col+' t-i','middle'));};
  const hatch=(x,y,w,h)=>{let s=r(x,y,w,h,'wall'); for(let i=-h;i<w;i+=7){const x1=Math.max(x,x+i),y1=y+Math.max(0,-i),x2=Math.min(x+w,x+i+h),y2=y+Math.min(h,w-i); s+=ln(x1,y1+0,x2,y2,'hatch');} return s;};
  const curve=(pts)=>'M'+pts.map(q=>f(q[0])+' '+f(q[1])).join(' L');
  const axes=(x0,y0,x1,y1,xl,yl)=>ar(x0,y0,x1,y0,'l',6)+ar(x0,y0,x0,y1,'l',6)+(xl?t(x1,y0+15,xl,'t-d t-i','end'):'')+(yl?t(x0-6,y1+4,yl,'t-d t-i','end'):'');
  /* a typical pull: rise, yield-like rounding, peak, break */
  const pull=(x0,y0,w,h,brk)=>{const pts=[]; for(let i=0;i<=40;i++){const s=i/40, F=s<0.08?0.02*s/0.08:Math.min(1,1.02*(1-Math.exp(-(s-0.08)*3.2)))*(1-0.02*Math.max(0,s-0.82));
      pts.push([x0+s*w*(brk||0.86),y0-F*h]);}
    return pts;};

  const lib={};
  /* ---- 1. load cell to counts, tare ---- */
  lib.counts=()=>svg(360,170,
    r(14,30,86,34)+p('M30 47 l5 -8 l5 16 l5 -16 l5 16 l5 -16 l5 16 l5 -8','g')+t(57,78,'load cell','t-d','middle')+
    ar(102,47,126,47,'l',6)+r(130,30,72,34)+t(166,45,'HX711','','middle')+t(166,58,'24-bit ADC','t-d t-s','middle')+
    ar(204,47,226,47,'l',6)+r(230,30,56,34)+t(258,51,'Nano','','middle')+ar(288,47,310,47,'l',6)+t(315,51,'C','t-y t-i')+
    ar(20,124,346,124,'l',6)+t(346,141,'counts','t-d','end')+
    [62,66,69,71,72,74,76,77,79,80,82,84,86,88,91,95].map((x,i)=>c(x,114-(i%4)*5,1.8,'fg')).join('')+
    ln(78,96,78,128,'g')+t(78,90,'C₀ = tare, the mean of 16 unloaded counts','t-g','start')+
    c(300,124,5,'fy')+t(300,112,'C','t-y t-i','middle')+
    ln(78,150,78,158,'y')+ln(300,150,300,158,'y')+ln(78,154,300,154,'y')+t(189,149,'C − C₀','t-y t-i','middle'),
    'Load cell to HX711 to counts; the tare C0 is the mean of 16 unloaded counts');
  /* ---- 2. counts to kilograms to newtons ---- */
  lib.force=(o)=>{o=o||{};const a=o.dC||'1 283 839', b=o.m||'29.013', cN=o.F||'284.52';
    return svg(360,150,
      t(60,38,'C − C₀','t-d t-i','middle')+r(10,46,100,46,'pg',9)+t(60,70,a,'t-m','middle')+t(60,84,'counts','t-d t-s','middle')+
      ar(112,69,134,69,'g',6)+t(123,58,'÷ K','t-g t-i','middle')+
      t(181,38,'m','t-d t-i','middle')+r(136,46,90,46,'pg',9)+t(181,70,b,'t-m','middle')+t(181,84,'kg','t-d t-s','middle')+
      ar(228,69,250,69,'g',6)+t(239,58,'× g₀','t-g t-i','middle')+
      t(301,38,'F','t-y t-i','middle')+r(252,46,98,46,'py',9)+t(301,70,cN,'t-m t-y','middle')+t(301,84,'N','t-d t-s','middle')+
      t(123,112,'K = 44 250 counts/kg','t-g t-s','middle')+t(239,126,'g₀ = 9.80665 m/s²','t-g t-s','middle'),
      'Counts above tare divided by K give kilograms; times standard gravity give newtons');};
  /* ---- 3. calibration with a known mass ---- */
  lib.calib=()=>svg(360,170,
    hatch(20,8,80,8)+ln(60,16,60,28,'l')+r(36,28,48,20)+p('M44 38 l4 -5 l4 10 l4 -10 l4 10 l4 -10 l4 5','g')+ln(60,48,60,64,'l')+
    p('M38 64 H82 L90 100 H30 Z','pgm')+t(60,87,'1.000 kg','t-g','middle')+t(60,124,'F_ref = 9.807 N','t-g t-i','middle')+
    r(118,36,104,48,'scr',6)+t(170,66,'9.62 N','t-y t-big','middle')+t(170,100,'display','t-d','middle')+
    t(236,34,'F_ref','t-g t-s t-i')+r(236,40,100,12,'fg2')+t(236,70,'F_disp','t-y t-s t-i')+r(236,76,98.1,12,'fy2')+
    t(286,106,'reads 1.9 % low','t-d t-s','middle')+
    t(180,150,'K_new = 44 250 × 9.62 / 9.80665 = 43 408','t-y t-i','middle'),
    'Hang a known mass, compare the display with the reference force, scale K');
  /* ---- 4. live zero band ---- */
  lib.band=()=>svg(360,160,
    r(140,26,80,96,'fgl')+ln(140,26,140,122,'g d')+ln(220,26,220,122,'g d')+
    t(20,40,'stored','t-d')+[150,166,197,212].map(x=>c(x,44,3.2,'fb')).join('')+c(300,44,3.2,'fb')+
    t(20,104,'display','t-d')+[150,166,197,212].map(x=>ln(x,48,180,96,'l2')).join('')+ln(300,48,300,96,'l2')+
    c(180,100,4.5,'fg')+t(180,90,'0','t-g','middle')+c(300,100,4.5,'fy')+t(300,90,'shown','t-y t-s','middle')+
    ar(20,138,346,138,'l',6)+t(140,154,'−b','t-g t-i','middle')+t(180,154,'0','t-d','middle')+t(220,154,'+b','t-g t-i','middle')+t(346,154,'F','t-d t-i','end'),
    'Readings inside plus or minus b display as zero; every signed sample is stored');
  /* ---- 5. specimen area ---- */
  lib.area=()=>svg(360,170,
    p('M20 40 H92 Q108 40 112 62 L114 64 H246 L248 62 Q252 40 268 40 H340 V100 H268 Q252 100 248 78 L246 76 H114 L112 78 Q108 100 92 100 H20 Z','body')+
    ln(180,56,180,84,'y d')+dim(114,30,246,30,'gauge length','l',-6)+
    r(150,124,60,18,'fyl')+'<rect x="150" y="124" width="60" height="18" class="y"/>'+dim(150,154,210,154,'w₀','g',12)+dim(218,124,218,142,'h₀','g',8)+
    t(250,138,'A₀ = w₀ × h₀','t-y t-i')+ln(180,84,180,122,'l2'),
    'Dog-bone specimen; the cross-section of the gauge section is w0 by h0');
  /* ---- 6. engineering stress ---- */
  lib.stress=(o)=>{o=o||{};
    return svg(360,170,
      r(60,60,110,30)+r(210,60,90,30)+ar(56,75,16,75,'g')+t(24,64,'F','t-g t-i')+ar(304,75,344,75,'g')+t(334,64,'F','t-g t-i')+
      [64,70,75,80,86].map(y=>ar(170,y,186,y,'y',5)+ar(210,y,194,y,'y',5)).join('')+t(190,52,'σ','t-y t-i','middle')+
      t(190,112,'σ = F / A₀','t-y t-i','middle')+t(180,148,o.ex||'284.52 N / 5.2 mm² = 54.72 MPa','t-d','middle'),
      'Force over the original area gives a uniform engineering stress on any cross-section');};
  /* ---- 7. time stamps and sampling rate ---- */
  lib.rate=()=>{let s=ar(20,100,346,100,'l',6)+t(346,116,'t','t-d t-i','end');
    for(let i=0;i<18;i++){const x=40+i*16.5; s+=c(x,100,3,'fb');}
    s+=ln(40,92,40,108,'g')+ln(320.5,92,320.5,108,'g')+t(40,124,'t_first','t-g t-i','middle')+t(320,124,'t_last','t-g t-i','middle')+
      dim(73,80,89.5,80,'Δt','y',-6)+t(180,42,'logger clock T in ms → t = (T − T_start) / 1000 in s','t-d','middle')+
      t(180,150,'f = (N − 1) / (t_last − t_first) = 166 / 16.882 s = 9.83 /s','t-y t-i','middle');
    return svg(360,160,s,'Samples on a time axis; rate is samples minus one over the time span');};
  /* ---- 8. peak ---- */
  lib.peak=()=>{const P=pull(30,140,300,100); const pk=P.reduce((a,b)=>b[1]<a[1]?b:a);
    const tail=[[P[P.length-1][0]+6,134],[330,136]];
    return svg(360,170,axes(30,140,346,16,'t','F')+p(curve(P.concat(tail)),'b')+
      ln(30,pk[1],pk[0],pk[1],'y d')+c(pk[0],pk[1],5,'fy')+t(38,pk[1]-8,'F_p = 284.5 N','t-y t-i')+
      ln(30,133,120,133,'g d')+t(122,136,'F_start = 2 N','t-g t-s t-i')+c(P[4][0]+1,133,3.4,'fg')+
      ln(pk[0],pk[1],pk[0],140,'y d')+dim(P[4][0]+1,156,pk[0],156,'t_p on the pull clock','y',-5),
      'The peak is the largest recorded force; its time is the peak time');};
  /* ---- 9. auto-stop at break ---- */
  lib.autostop=()=>{const P=pull(30,140,200,100,1); const pk=P.reduce((a,b)=>b[1]<a[1]?b:a); const xb=P[P.length-1][0];
    const after=[[xb+6,133],[xb+64,134]];
    return svg(360,170,axes(30,140,346,16,'t','F')+p(curve(P.concat(after)),'b')+c(pk[0],pk[1],4.5,'fy')+t(pk[0]-6,pk[1]-8,'F_p','t-y t-i','end')+
      ln(30,130,346,130,'o d')+t(346,124,'0.10 F_p','t-o t-i','end')+
      dim(xb+6,112,xb+64,112,'1.0 s','o',-6)+ln(xb+64,104,xb+64,140,'o')+r(xb+60,92,8,8,'fo')+t(xb+72,99,'stop','t-o')+
      t(40,40,'armed once F_p ≥ 20 N','t-g t-s'),
      'After the force stays below 10 percent of the peak for one second, recording stops');};
  /* ---- 10. aligned time ---- */
  lib.align=()=>{const mk=(x0,shift,col)=>{const pts=[]; for(let i=0;i<=30;i++){const s=i/30; pts.push([x0+shift+s*110,128-90*(1-Math.exp(-s*3))*(s<0.05?s/0.05:1)]);} return p(curve(pts),col);};
    const yr=96, cross=(x0,shift)=>x0+shift+110*(-Math.log(1-(128-yr)/90)/3);
    let s=axes(16,128,170,14,'t','F')+ln(16,yr,168,yr,'l2 d')+t(168,yr-4,'F_ref','t-d t-i','end')+mk(16,6,'b')+mk(16,40,'g');
    const a=cross(16,6), b=cross(16,40); s+=c(a,yr,3.8,'fy')+c(b,yr,3.8,'fy')+ln(a,yr,a,128,'y d')+ln(b,yr,b,128,'y d')+t(a,144,'t_r','t-y t-i','middle')+t(b,144,'t_r','t-y t-i','middle');
    let s2=axes(200,128,350,14,'t′','F')+ln(200,yr,348,yr,'l2 d')+mk(200,30-(a-16-6)+0,'b')+mk(200,30-(a-16-6)+0.8,'g');
    const z=cross(200,30-(a-22)); s2+=c(z,yr,3.8,'fy')+ln(z,yr,z,128,'y d')+t(z,144,'t′ = 0','t-y t-i','middle');
    return svg(360,160,s+s2+t(93,14,'recorded','t-d','middle')+t(275,14,'aligned','t-d','middle'),
      'Each curve is shifted so its rising crossing of the reference force is at zero');};
  /* ---- 11. average curve ---- */
  lib.mean=()=>{const mk=(k,end)=>{const pts=[]; for(let i=0;i<=40;i++){const s=i/40*end; pts.push([30+s*300,140-95*(1-Math.exp(-s*k))]);} return pts;};
    const A=mk(3.1,0.92),B=mk(2.8,0.84),C=mk(3.4,0.97),n=Math.min(A.length,B.length);
    const M=A.map((q,i)=>{const s=i/40*0.84; return [30+s*300,140-95*((1-Math.exp(-s*3.1))+(1-Math.exp(-s*2.8))+(1-Math.exp(-s*3.4)))/3];});
    return svg(360,170,r(30,20,252,120,'fbl')+t(156,34,'shared range','t-d','middle')+axes(30,140,346,16,"t′",'F')+
      p(curve(A),'b thin')+p(curve(B),'b thin')+p(curve(C),'b thin')+p(curve(M),'y')+t(290,M[M.length-1][1]-6,'F̄(t′)','t-y t-i'),
      'Thin curves are specimens; the thick curve is their mean over the time range every specimen covers');};
  /* ---- 12. mean, SD, CV of a series ---- */
  lib.stats=(o)=>{o=o||{};const v=o.v||[54.716,53.579,54.247], mu=o.mean||54.1807, sd=o.sd||0.57157, lo=53.0, hi=55.4, X=x=>30+(x-lo)/(hi-lo)*300;
    let s=r(X(mu-sd),62,X(mu+sd)-X(mu-sd),44,'fyl')+ar(20,112,346,112,'l',6)+t(346,128,'MPa','t-d','end');
    [53.5,54,54.5,55].forEach(x=>{s+=ln(X(x),108,X(x),116,'l')+t(X(x),128,String(x),'t-d t-s','middle');});
    v.forEach(x=>{s+=c(X(x),88,5,'fg');});
    s+=ln(X(mu),54,X(mu),112,'y')+t(X(mu),46,'x̄ = '+mu.toFixed(2),'t-y t-i','middle')+dim(X(mu),70,X(mu+sd),70,'s','y',-6)+
      t(180,154,'s = '+sd.toFixed(2)+' MPa · CV = s / x̄ = '+(sd/mu*100).toFixed(2)+' %','t-y t-i','middle');
    return svg(360,165,s,'Specimen results, their mean and one standard deviation either side');};
  /* ---- 13. XY against Z retention ---- */
  lib.retention=()=>{const lo=40,hi=57,X=x=>30+(x-lo)/(hi-lo)*300, B=x=>30+x*300;
    let s=r(30,30,300,14,'trk',7)+r(30,30,300*0.7841,14,'fy2',7)+ln(B(0.7618),26,B(0.7618),48,'w')+ln(B(0.8069),26,B(0.8069),48,'w')+ln(B(0.7618),37,B(0.8069),37,'w')+
      t(30,22,'Z / XY = 78.4 % · 95 % CI 76.2–80.7 %','t-y')+t(330,62,'100 %','t-d t-s','end')+t(30,62,'0','t-d t-s');
    s+=ar(20,128,346,128,'l',6)+t(346,144,'MPa','t-d','end');
    [42,46,50,54].forEach(x=>{s+=ln(X(x),124,X(x),132,'l')+t(X(x),144,String(x),'t-d t-s','middle');});
    [42.995,42.651,41.801].forEach(x=>{s+=c(X(x),106,4.5,'fz');}); [54.716,53.579,54.247].forEach(x=>{s+=c(X(x),106,4.5,'fb');});
    s+=ln(X(42.482),92,X(42.482),118,'z')+ln(X(54.181),92,X(54.181),118,'b')+t(X(42.482),86,'Z  42.48','t-z','middle')+t(X(54.181),86,'XY  54.18','t-b','middle')+
      ar(X(54.181)-6,100,X(42.482)+8,100,'l2',5);
    return svg(360,155,s,'Upright (Z) and flat (XY) specimens; the ratio of their means with a Fieller confidence interval');};
  /* ---- 14. strength per weight: tie, beam, panel ---- */
  lib.weight=(o)=>{o=o||{};const v=o.v||['41.7','11.0','5.66'];
    let s=r(52,30,14,74)+ar(59,30,59,10,'g',6)+ar(59,104,59,124,'g',6);
    s+=r(132,62,96,12)+p('M140 74 L134 86 H146 Z','l')+p('M220 74 L214 86 H226 Z','l')+ar(180,30,180,60,'g',6);
    s+=p('M262 72 L332 72 L346 88 L276 88 Z','body')+[284,300,316].map(x=>ar(x+6,40,x+6,74,'g',5)).join('');
    s+=t(59,140,'tie','t-d','middle')+t(180,140,'beam','t-d','middle')+t(304,140,'panel','t-d','middle')+
      t(59,156,'σ/ρ = '+v[0],'t-y t-i','middle')+t(180,156,'σ^(2/3)/ρ = '+v[1],'t-y t-i','middle')+t(304,156,'σ^(1/2)/ρ = '+v[2],'t-y t-i','middle');
    return svg(360,165,s,'Tie in tension, beam and panel in bending, with their minimum-mass indices');};
  /* ---- 15. sections ---- */
  lib.sections=(act)=>{const hl=k=>act?(act===k?' act':' off'):'';
    let s='<g class="sec'+hl('rect')+'">'+r(30,30,56,84,'body')+ln(22,72,94,72,'na d')+dim(30,128,86,128,'b','g',14)+dim(98,30,98,114,'h','g',8)+'</g>';
    s+='<g class="sec'+hl('round')+'">'+c(180,72,40,'body')+ln(132,72,228,72,'na d')+dim(140,128,220,128,'d','g',14)+'</g>';
    s+='<g class="sec'+hl('tube')+'">'+c(300,72,40,'body')+c(300,72,31,'hole')+ln(252,72,348,72,'na d')+dim(260,128,340,128,'D','g',14)+dim(340,72,340,62,'','g')+t(346,60,'t','t-g t-i')+'</g>';
    return svg(360,150,s,'Rectangle b by h, round bar d, round tube D with wall t; dashed line is the bending neutral axis');};
  /* ---- 16. axial member ---- */
  lib.axial=(comp)=>{let s=r(70,62,200,26)+(comp?'':'<rect x="270" y="62" width="20" height="26" class="ext"/>');
    s+=comp?ar(20,75,66,75,'g')+ar(340,75,274,75,'g'):ar(66,75,20,75,'g')+ar(294,75,340,75,'g');
    s+=t(28,64,'F','t-g t-i')+t(334,64,'F','t-g t-i')+t(170,80,'A','t-d t-i','middle')+dim(70,110,270,110,'L','g',-6)+(comp?'':dim(270,48,290,48,'ΔL','y',-6));
    return svg(360,130,s,comp?'Bar in compression':'Bar in tension stretches by delta L');};
  /* ---- 17. Euler buckling, four end conditions ---- */
  lib.buckling=(act)=>{const cols=[[1,'pp'],[2,'ff'],[0.7,'fp'],[0.5,'xx']], x0s=[50,140,230,320], top=26, bot=126, H=bot-top;
    const shape={pp:s=>Math.sin(Math.PI*s),ff:s=>1-Math.cos(Math.PI*s/2),fp:s=>s*s*(1-s)*6.75,xx:s=>(1-Math.cos(2*Math.PI*s))/2};
    let out='';
    cols.forEach(([K,k],i)=>{const x=x0s[i], on=act==null||act===K, A=16;
      const pts=[]; for(let j=0;j<=24;j++){const s=j/24; pts.push([x+A*shape[k](s),bot-s*H]);}
      out+='<g class="'+(on?'':'off')+'">'+ln(x,top,x,bot,'l2')+p(curve(pts),'y d');
      const pin=(y,up)=>p('M'+x+' '+y+' l-7 '+(up?-10:10)+' h14 Z','l')+c(x,y,2.4,'fl');
      const fix=(y,up)=>hatch(x-13,up?y-8:y,26,8);
      if(k==='pp') out+=pin(bot,false)+pin(top,true); if(k==='ff') out+=fix(bot,false); if(k==='fp') out+=fix(bot,false)+pin(top,true); if(k==='xx') out+=fix(bot,false)+fix(top,true);
      out+=t(x,152,'K = '+K,on?'t-y':'t-d','middle')+'</g>';});
    return svg(360,162,out,'Buckled shapes for pinned-pinned, fixed-free, fixed-pinned and fixed-fixed columns');};
  /* ---- 18. beam load cases ---- */
  lib.beam=(bc,mini,lb)=>{lb=lb||{};const L0=40,L1=320,yb=62, s01=x=>(x-L0)/(L1-L0);
    const shape={cpt:s=>s*s*(3-s)/2,cudl:s=>(s**4-4*s**3+6*s*s)/3,spt:s=>(s<=.5?3*s-4*s**3:3*(1-s)-4*(1-s)**3),sudl:s=>(s-2*s**3+s**4)*3.2};
    let g=r(L0,yb-4,L1-L0,8);
    if(bc[0]==='c') g+=hatch(L0-14,yb-30,14,60); else g+=p('M'+L0+' '+(yb+4)+' l-8 14 h16 Z','l')+c(L1,yb+10,5,'fl')+ln(L1-10,yb+16,L1+10,yb+16,'l');
    if(bc==='cpt') g+=ar(L1,yb-40,L1,yb-6,'g')+t(L1-8,yb-30,'F','t-g t-i','end');
    if(bc==='spt') g+=ar(180,yb-40,180,yb-6,'g')+t(188,yb-30,'F','t-g t-i');
    if(bc==='cudl'||bc==='sudl'){g+=ln(L0,yb-28,L1,yb-28,'g'); for(let x=L0+10;x<=L1;x+=22) g+=ar(x,yb-28,x,yb-6,'g',5); g+=t(180,yb-34,lb.total||'F (total)','t-g t-i','middle');}
    const pts=[]; for(let i=0;i<=40;i++){const x=L0+i*(L1-L0)/40; pts.push([x,yb+24*shape[bc](s01(x))]);}
    g+=p(curve(pts),'y d');
    const xm=bc[0]==='c'?L1:180, dm=yb+24*shape[bc](s01(xm));
    g+=ar(xm+(bc[0]==='c'?-14:14),yb,xm+(bc[0]==='c'?-14:14),dm,'y',5)+t(xm+(bc[0]==='c'?-20:20),dm-4,'δ','t-y t-i',bc[0]==='c'?'end':'start');
    if(!mini) g+=dim(L0,112,L1,112,'L','g',-6);
    return svg(360,mini?100:126,g,'Beam load case');};
  /* ---- 19. torsion ---- */
  lib.torsion=()=>svg(360,150,
    hatch(18,34,14,92)+r(32,62,240,36)+'<ellipse cx="272" cy="80" rx="8" ry="18" class="body"/>'+ln(32,64,272,64,'l2')+p('M32 64 L272 78','y d')+
    p('M286 60 A 16 24 0 1 1 286 100','g')+ah(286,100,Math.PI*0.85,'fg',7)+t(306,56,'T','t-g t-i')+
    ln(272,80,272,62,'g')+t(262,58,'c','t-g t-i','end')+p('M272 62 A 18 18 0 0 1 279 66','y')+t(292,74,'θ','t-y t-i')+
    dim(32,126,272,126,'L','g',-6)+t(150,52,'γ','t-y t-i','middle'),
    'Shaft fixed at one end, twisted by torque T through angle theta');
  /* ---- 20. thermal expansion: free and restrained ---- */
  lib.thermal=(lb)=>{lb=lb||{}; return svg(360,170,
    r(60,26,200,20)+'<rect x="260" y="26" width="22" height="20" class="ext"/>'+dim(260,16,282,16,'ΔL','y',-4)+t(40,40,'ΔT','t-o t-i','end')+
    p('M74 56 q5 -6 10 0 t10 0 t10 0 M226 56 q5 -6 10 0 t10 0 t10 0','o')+t(300,42,lb.free||'free','t-d')+
    hatch(46,88,14,52)+hatch(260,88,14,52)+r(60,102,200,20)+ar(64,112,104,112,'y',6)+ar(256,112,216,112,'y',6)+
    t(160,116,lb.comp||'compression','t-d t-s','middle')+t(300,116,lb.restrained||'restrained','t-d')+t(160,140,'σ = E α ΔT','t-y t-i','middle')+t(160,72,'ΔL = α L ΔT','t-y t-i','middle'),
    'A free bar grows by alpha L delta T; between rigid walls it is stressed by E alpha delta T instead');};
  /* ---- 21. breaking length ---- */
  lib.hang=(lb)=>{lb=lb||{}; return svg(360,170,
    hatch(120,10,120,10)+r(172,20,18,124)+r(172,20,18,8,'fy2')+[50,80,110,136].map(y=>ar(200,y-10,200,y+4,'g',5)).join('')+t(210,96,'ρ g','t-g t-i')+
    dim(150,20,150,144,'L_b','g',-34)+t(250,28,lb.here||'σ = σ_y here','t-y t-i')+t(180,164,'L_b = σ_y / (ρ g)','t-y t-i','middle'),
    'A bar hanging under its own weight yields at the top when its length reaches sigma_y over rho g');};
  /* ---- 22. tension plus torsion ---- */
  lib.combined=()=>svg(360,150,
    r(40,56,170,36)+'<ellipse cx="210" cy="74" rx="8" ry="18" class="body"/>'+ar(36,74,10,74,'g')+ar(218,74,244,74,'g')+t(16,62,'F','t-g t-i')+t(236,62,'F','t-g t-i')+
    p('M222 52 A 14 22 0 1 1 222 96','g')+ah(222,96,Math.PI*0.85,'fg',6)+t(236,104,'T','t-g t-i')+
    r(280,46,52,52,'el')+ar(332,72,352,72,'y',5)+ar(280,72,262,72,'y',5)+t(352,62,'σ','t-y t-i','end')+
    ar(286,46,326,46,'y',5)+ar(326,98,286,98,'y',5)+ar(332,90,332,54,'y',5)+ar(280,54,280,90,'y',5)+t(306,40,'τ','t-y t-i','middle')+
    t(180,136,'σ_vm = √(σ² + 3τ²) · σ_Tresca = √(σ² + 4τ²)','t-y t-i','middle'),
    'Shaft under axial force and torque; a surface element carries normal stress sigma and shear stress tau');
  /* ---- wiring for the setup section ---- */
  lib.wiring=()=>svg(360,190,
    r(14,58,76,90)+t(52,96,'load cell','','middle')+t(52,112,'(4 wires)','t-d t-s','middle')+
    r(132,46,80,114)+t(172,38,'HX711','','middle')+
    ['E+','E−','A−','A+'].map((k,i)=>t(138,68+i*24,k,'t-d t-s')).join('')+['VCC','GND','DT','SCK'].map((k,i)=>t(206,68+i*24,k,i>1?'t-g t-s':'t-d t-s','end')).join('')+
    [0,1,2,3].map(i=>ln(90,64+i*24,132,64+i*24,'l')).join('')+
    r(256,36,86,134)+t(299,28,'Arduino Nano','','middle')+['5V','GND','D5','D4'].map((k,i)=>t(264,68+i*24,k,i>1?'t-g t-s':'t-d t-s')).join('')+
    ln(212,64,256,64,'l')+ln(212,88,256,88,'l')+ln(212,112,256,112,'g')+ln(212,136,256,136,'g')+t(299,186,'USB to PC','t-d t-s','middle')+ln(299,170,299,176,'l'),
    'Load cell to HX711 E+, E-, A-, A+; HX711 DT to Nano D5 and SCK to D4; VCC to 5V and GND to GND');
  return lib;
})();
