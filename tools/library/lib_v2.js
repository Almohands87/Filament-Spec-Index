/* ================= v2.0: theme (dark default, light), shared language, calculator figures that keep their animation ================= */
const FAM_DARK={}, FAM_LIGHT={fil:'#059669',al:'#0369A1',st:'#475569',ss:'#6D28D9',ti:'#B45309',ni:'#A21CAF',cu:'#C2410C',mg:'#DB2777',pl:'#A16207',el:'#4D7C0F',cx:'#E11D48',ce:'#0891B2',wd:'#8B5E34'};
ENG_FAMS.forEach(f=>{FAM_DARK[f.id]=f.c;});
const isLight=()=>document.documentElement.dataset.theme==='light';
const YOU_C=()=>isLight()?'#151515':'#FFFFFF';
const SERIES_C=()=>isLight()?['#0369A1','#B45309','#059669','#DB2777','#6D28D9','#E11D48','#0891B2','#475569']:SERIES;
function themeColors(){
  const l=isLight();
  ENG_FAMS.forEach(f=>{f.c=l?(FAM_LIGHT[f.id]||FAM_DARK[f.id]):FAM_DARK[f.id];});
  if(typeof FC==='object')FC['CF']=l?'#151515':'#E7EBF1';
}
function setTheme(t,save){
  document.documentElement.dataset.theme=t==='light'?'light':'dark';
  if(save){try{localStorage.setItem('tensile-bench/theme',document.documentElement.dataset.theme);}catch(e){}}
  themeColors();
  const b=document.querySelector('.topbar .themeico');
  if(b){const lbl=L==='ar'?(isLight()?'التبديل إلى الوضع الداكن':'التبديل إلى الوضع الفاتح'):(isLight()?'Switch to dark mode':'Switch to light mode');b.setAttribute('aria-label',lbl);b.title=lbl;}
}
themeColors();
/* the bench sends its theme and language whenever they change */
window.addEventListener('message',e=>{
  if(e.source!==window.parent) return;
  const d=e.data;
  if(d&&d.type==='tb-prefs'){
    const th=d.theme==='light'?'light':'dark', changedT=th!==document.documentElement.dataset.theme;
    if(changedT) setTheme(th,false);
    if((d.lang==='ar'||d.lang==='en')&&d.lang!==L) setLang(d.lang);
    else if(changedT) render();
  }
});
/* calculator figure: redrawn only when the drawing changes, so typing a number does not restart its animation */
function updFig(r){
  const el=document.getElementById('cfig'); if(!el) return;
  const c=S.calc, i=c.in;
  const sh=r.k.sec.length?(r.k.sec.includes(i.shape)?i.shape:r.k.sec[0]):null;
  const key=[c.kind,i.bc,i.K,i.F<0,sh,L].join('|');
  if(el.dataset.k===key) return;
  el.dataset.k=key; EV.setLang(L); el.innerHTML=calcFig(r); EV.watch(el);
}
