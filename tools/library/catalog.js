// The catalog is also used offline inside the bench. Only public keys are saved or shared.
const langText=(en,ar)=>isAr()?ar:en;
const gradeSource={l:'Polymaker · Technical Data at a Glance',u:'https://wiki.polymaker.com/polymaker-products/polymaker-filaments/technical-data-at-a-glance'};
const savedKey='tensile-bench/compare-v1';
const catalog={q:'',group:'all',family:'all',sort:'name',asc:true,page:0,size:20,metric:'uts'};
if(['fil','grade','eng','you'].includes(QS.get('group')))catalog.group=QS.get('group');
const publicKeys=()=>S.ck.filter(k=>!k.startsWith('u:'));
const selectedItems=()=>{
  const items=new Map(allItems().map(i=>[i.key,i]));
  return S.ck.map(k=>items.get(k)).filter(Boolean);
};
function readKeys(raw){
  const valid=new Set(allItems().filter(i=>i.kind!=='you').map(i=>i.key));
  return [...new Set(raw.split(',').filter(k=>valid.has(k)))].slice(0,8);
}
try{S.ck=readKeys(QS.get('pick')??localStorage.getItem(savedKey)??'');}catch{}
if(QS.has('pick')) S.ck=readKeys(QS.get('pick'));
if(['si','imp'].includes(QS.get('units'))) S.units=QS.get('units');
const gradeLabel=()=>langText('Filament grades','منتجات الطباعة');
const tabLabel=id=>esc(t2('tabs')[id])+(id==='compare'&&S.ck.length?` <span class="badge">${S.ck.length}</span>`:'');
T2.en.tabs.browse='Catalog'; T2.ar.tabs.browse='الفهرس';
T2.en.tabs.data='Filament guide'; T2.ar.tabs.data='دليل الفتائل';
T2.en.tabs.eng='Industrial'; T2.ar.tabs.eng='مواد صناعية';
T2.en.sub=({f,e})=>`${f} filament profiles  ·  ${GRADES.length} product grades  ·  ${e} industrial materials`;
T2.ar.sub=({f,e})=>`${toAr(f)} ملفًا للفتائل  ·  ${toAr(GRADES.length)} منتجًا للطباعة  ·  ${toAr(e)} مادة صناعية`;
function translateBar(){
  const nav=document.querySelector('.topbar nav');
  nav.setAttribute('aria-label',langText('Site','الموقع'));
  nav.children[0].textContent=langText('Home','الرئيسية');
  nav.children[1].textContent=langText('Library','المكتبة');
  document.querySelector('.brand small').textContent=langText('Materials library','مكتبة المواد');
  document.querySelector('.hd .sub').textContent=t2('sub')({f:M.length,e:ENG.length});
}
let currentTab=S.tab;
function syncCatalog(){
  const keys=publicKeys().join(',');
  try{localStorage.setItem(savedKey,keys);}catch{}
  document.title=t2('tabs')[S.tab]+' · '+t2('title')+' — Tensile Bench';
  if(!EMBED){
    const url=new URL(location.href);
    url.searchParams.set('tab',S.tab);
    if(S.tab==='compare'&&keys&&!S.ck.some(k=>k.startsWith('u:')))url.searchParams.set('pick',keys);
    else url.searchParams.delete('pick');
    if(S.tab==='browse'&&catalog.group!=='all')url.searchParams.set('group',catalog.group);
    else url.searchParams.delete('group');
    if(url.searchParams.has('units')) url.searchParams.set('units',S.units);
    if(url.searchParams.has('lang')) url.searchParams.set('lang',L);
    if(url.searchParams.has('theme')) url.searchParams.set('theme',document.documentElement.dataset.theme);
    try{history[S.tab===currentTab?'replaceState':'pushState'](null,'',url);}catch{}
  }
  currentTab=S.tab;
}
window.addEventListener('popstate',()=>{
  const params=new URLSearchParams(location.search);
  currentTab=params.get('tab');
  if(currentTab==='browse')catalog.group=['fil','grade','eng','you'].includes(params.get('group'))?params.get('group'):'all';
  S.tab=currentTab=TAB_IDS.includes(currentTab)?currentTab:'browse';
  render();
});
function notice(msg){
  let el=document.getElementById('lab-status');
  if(!el){el=document.createElement('div');el.id='lab-status';el.role='status';document.body.append(el);}
  el.textContent=msg; el.hidden=false;
  clearTimeout(notice.timer); notice.timer=setTimeout(()=>el.hidden=true,3500);
}
function addKey(key){
  if(S.ck.includes(key))return true;
  if(S.ck.length>=8){notice(langText('Eight selected. Remove a material to add another.','اخترت ثماني مواد. احذف مادة لإضافة أخرى.'));return false;}
  S.ck.push(key);return true;
}
function pickBtn(it){
  const on=S.ck.includes(it.key);
  const label=langText(on?'Remove':'Select',on?'إزالة':'اختيار');
  return `<button class="pick" data-act="lab:pick" data-v="${it.key}" aria-pressed="${on}" aria-label="${label} ${esc(it.name)}" title="${label}">${on?'✓':'+'}</button>`;
}
function tray(){
  const list=selectedItems();
  if(!list.length)return '';
  return `<div class="tray"><div class="traylist">${list.map(i=>`<button data-act="lab:pick" data-v="${i.key}" aria-label="${esc(t2('rm')+' '+i.name)}"><bdi>${esc(i.name)}</bdi> ×</button>`).join('')}</div>
    <button class="chip" data-act="cmpclear">${t2('clearAll')}</button><button class="go" data-act="tab" data-v="compare">${t2('tabs').compare} <bdi>${list.length}/8</bdi></button></div>`;
}
const catGroup=i=>i.grade?'grade':i.kind;
function options(entries,value){
  return entries.map(([id,label])=>`<option value="${id}" ${id===value?'selected':''}>${esc(label)}</option>`).join('');
}
function groupChoices(){
  return [['all',t2('famAll')],['fil',langText('Generic filaments','أنواع الفتائل')],['grade',gradeLabel()],['eng',t2('tabs').eng],['you',t2('you')]];
}
function vBrowse(){
  const all=allItems(),c=catalog;
  const families=[['all',langText('All families','جميع الفئات')],...ENG_FAMS.map(f=>[f.id,famName(f.id)])];
  const sort=metrics().map(m=>[m.id,m.name]);
  const ph=langText('Search by material, product or alloy…','ابحث باسم المادة أو المنتج أو السبيكة…');
  return `<div class="view catalog">
    <div class="labfilters"><label class="labsearch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.6"/><path d="m15 15 6 6"/></svg>
    <input type="search" id="labq" aria-label="${ph}" placeholder="${ph}" value="${esc(c.q)}"></label>
    <select id="labfam" aria-label="${families[0][1]}">${options(families,c.family)}</select>
    <select id="labsort" aria-label="${t2('sort')}">${options([['name',t2('mat')],...sort],c.sort)}</select>
    <button class="order" data-act="lab:reverse" title="${t2('sort')}" aria-label="${langText('Reverse sort order','عكس الترتيب')}">${c.asc?'↑':'↓'}</button></div>
    <div class="labgroups">${groupChoices().map(([k,v])=>`<button class="chip" aria-pressed="${k===c.group}" data-act="lab:group" data-v="${k}">${v} <bdi>${all.filter(i=>k==='all'||catGroup(i)===k).length}</bdi></button>`).join('')}</div>
    ${c.group==='you'?youBlock():''}
    <div id="labrows">${catalogRows()}</div></div>`;
}
function metrics(){
  return [
    {id:'uts',name:langText('Tensile strength','مقاومة الشد'),unit:'MPa',val:i=>i.sb==='flex'?null:i.uts},
    {id:'ys',name:t2('colYield'),unit:'MPa',val:i=>i.ys},
    {id:'z',name:langText('Z strength (est.)','شد Z التقديري'),unit:'MPa',val:i=>i.z},
    {id:'E',name:langText('Modulus','معامل المرونة'),unit:'GPa',val:i=>i.E},
    {id:'rho',name:t2('dens'),unit:'rho',val:i=>i.rho},
    {id:'sr',name:langText('Tensile / density','الشد / الكثافة'),unit:'sr',val:i=>i.sb==='flex'?null:i.uts/i.rho},
    {id:'hdt',name:'HDT · 0.45 MPa',unit:'C',val:i=>i.grade?i.hdt:null},
    {id:'impact',name:langText('Notched Charpy XY','صدم شاربي المحزّز XY'),unit:'impact',val:i=>i.grade?i.impact:null}
  ];
}
function catalogRows(){
  const c=catalog, ms=metrics(),sort=ms.find(m=>m.id===c.sort);
  const rows=allItems().filter(i=>(c.group==='all'||catGroup(i)===c.group)&&(c.family==='all'||i.fam===c.family)&&(!c.q.trim()||matchQ(i,c.q)));
  const byName=(a,b)=>a.name.localeCompare(b.name,'en',{numeric:true});
  rows.sort((a,b)=>{
    const dir=c.asc?1:-1;
    if(!sort)return dir*byName(a,b);
    const x=sort.val(a),y=sort.val(b);
    if(x==null||y==null)return (x==null)-(y==null)||byName(a,b);
    return dir*(x-y)||byName(a,b);
  });
  const pages=Math.max(1,Math.ceil(rows.length/c.size));
  c.page=Math.min(pages-1,Math.max(0,c.page));
  const start=c.page*c.size;
  const reset=`<button class="lnk" data-act="lab:reset">${langText('Reset filters','مسح المرشحات')}</button>`;
  if(!rows.length)return `<div class="empty">${t('noMatch')} ${reset}</div>${tray()}`;
  const cols=['uts','ys','E','rho'];
  if(sort&&!cols.includes(c.sort))cols[1]=c.sort;
  const visible=cols.map(k=>ms.find(m=>m.id===k));
  const heading=(id,name,unit)=>`<th scope="col" ${id===c.sort?'aria-sort="'+(c.asc?'ascending':'descending')+'"':''}><button data-act="lab:sort" data-v="${id}">${esc(name)} ${id===c.sort?(c.asc?'↑':'↓'):''}${unit?`<small class="ltr">${uu(unit)}</small>`:''}</button></th>`;
  const pager=`<div class="labpages"><button data-act="lab:page" data-v="-1" ${c.page?'':'disabled'}>${langText('Previous','السابق')}</button><bdi>${c.page+1} / ${pages}</bdi><button data-act="lab:page" data-v="1" ${c.page+1<pages?'':'disabled'}>${langText('Next','التالي')}</button></div>`;
  const top=Math.max(1,...rows.map(i=>ms[0].val(i)||0));
  return `<div class="labmeta"><span role="status"><bdi>${start+1}–${Math.min(start+c.size,rows.length)}</bdi> ${t('of')} ${rows.length}</span>${reset}${pager}</div>
    <div class="labtable"><table><thead><tr>${heading('name',t2('mat'))}${visible.map(m=>heading(m.id,m.name,m.unit)).join('')}</tr></thead><tbody>
    ${rows.slice(start,start+c.size).map(i=>{
      const sub=i.grade?gradeLabel():famName(i.fam);
      const cells=visible.map(m=>{
        const v=m.val(i),tens=m.id==='uts',tag=m.id==='sr'?null:provOf(i,m.id==='rho'?'dens':m.id)?.t;
        const mor=tens&&i.sb==='flex';
        return `<td><span class="mobilelabel">${esc(m.name)} · <bdi>${uu(m.unit)}</bdi></span><bdi>${mor?fz('MPa',i.uts)+' MOR':v==null?'—':fmtLab(m.unit,v)+vtb(tag)}</bdi>
          ${tens&&v!=null?`<div class="micro"><i style="width:${100*v/top}%;background:${famCol(i.fam)}"></i></div>`:''}</td>`;
      }).join('');
      return `<tr class="${S.ck.includes(i.key)?'chosen':''}"><td><div class="labname">${pickBtn(i)}<div>${nameBtn(i)}<small><i style="background:${famCol(i.fam)}"></i>${esc(sub)}${i.kind==='you'?' · n='+Number(i.n):''}</small></div></div></td>${cells}</tr>`;
    }).join('')}</tbody></table></div><div class="labmeta"><span>${langText('MOR = bending strength · — = unavailable','MOR مقاومة الانحناء · — قيمة غير متاحة')}</span>${pager}</div>${tray()}`;
}
function fmtLab(q,v){
  if(v==null)return '—';
  const x=uc(q,v);
  return String(+x.toPrecision(4));
}

function spotlight(sel){
  const list=metrics().filter(m=>sel.some(i=>m.val(i)!=null));
  const m=list.find(x=>x.id===catalog.metric)||list[0];
  const ref=m.val(sel[0]),max=Math.max(...sel.map(i=>m.val(i)||0));
  const hint=langText('Differences use the starred reference. Check orientation, heat treatment and test method before comparing.','تُحسب الفروق بالنسبة إلى المادة المميزة بنجمة. راجع اتجاه الطباعة والمعالجة الحرارية وطريقة الاختبار.');
  return `<section class="spot"><div class="labmeta"><h3>${langText('Compare a property','مقارنة خاصية')}</h3>
    <select id="labmetric" aria-label="${t2('prop')}">${options(list.map(x=>[x.id,x.name+' · '+uu(x.unit)]),m.id)}</select></div>
    ${sel.map((i,j)=>{
      const v=m.val(i),d=ref>0&&v!=null?(m.unit==='C'?uc('C',v)-uc('C',ref):100*(v/ref-1)):null;
      const delta=d==null?'—':(d>0?'+':'')+Number(d.toFixed(1))+(m.unit==='C'?' '+uu('C'):'%');
      const tag=provOf(i,m.id==='rho'?'dens':m.id==='sr'?'uts':m.id)?.t;
      return `<div class="spotrow"><bdi>${esc(i.name)}</bdi><div class="micro"><i style="width:${v?100*v/max:0}%;background:${j?SERIES_C()[j]:'var(--accent)'}"></i></div><bdi>${fmtLab(m.unit,v)}${v!=null?vtb(tag):''}</bdi><bdi>${j?delta:'★ '+t2('refMark')}</bdi></div>`;
    }).join('')}<p class="note">${hint}</p></section>`;
}
function cmpTools(sel){
  const canShare=sel.length&&sel.every(i=>i.kind!=='you')&&!EMBED&&location.protocol.startsWith('http');
  return `<div class="labtools"><button class="chip" data-act="tab" data-v="browse">+ ${langText('Browse catalog','تصفح الفهرس')}</button>
    ${sel.length?`<button class="chip" data-act="lab:csv">${langText('Export CSV','تصدير CSV')}</button>`:''}
    ${canShare?`<button class="chip" data-act="lab:share">${langText('Copy link','نسخ الرابط')}</button>`:''}
    <button class="chip" data-act="lab:mine">${t2('you')}</button></div>`;
}
function exportComparison(){
  const quote=x=>{
    const s=String(x??'');
    return '"'+(typeof x==='string'&&/^\s*[=+\-@]/.test(s)?"'":'')+s.replace(/"/g,'""')+'"';
  };
  const rows=[['Material','Property','Value','Unit','Basis','Range','Source','n','SD (stress)']];
  for(const it of selectedItems()){
    for(const [f,q] of XROWS){
      const c=provOf(it,f);if(!c)continue;
      const src=(c.src||[]).map(k=>{const s=srcLabel(k);return s.u||s.l;}).join(' | ');
      const test=it.kind==='you'&&f==='uts';
      rows.push([it.name,c.mor?'Flexural strength (MOR)':T3.en.pn[f],c.v==null?'':+uc(q,c.v).toPrecision(8),uu(q),c.t,
        c.r?rngTxt(q,c.r):'',src,test?it.n:'',test&&it.sd!=null?+uc(q,it.sd).toPrecision(8):'']);
    }
  }
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(row=>row.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
  a.download='TensileBench-compare-'+S.units+'.csv';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function labAction(a,v,b){
  const c=catalog;
  if(a==='csv')return exportComparison();
  if(a==='share'){
    const u=new URL(location.href);
    u.search=new URLSearchParams({tab:'compare',pick:publicKeys().join(','),units:S.units});u.hash='';
    const manual=()=>window.prompt(langText('Copy this link','انسخ هذا الرابط'),u.href);
    if(!navigator.clipboard)return manual();
    navigator.clipboard.writeText(u.href).then(()=>notice(langText('Comparison link copied','تم نسخ رابط المقارنة')),manual);
    return;
  }
  if(a==='grade'){
    const item=allItems().find(i=>i.key===v);if(!item)return;
    const dialog=document.createElement('dialog');dialog.className='gradecard';
    dialog.innerHTML=`<form method="dialog"><button class="chip" aria-label="${langText('Close','إغلاق')}">×</button></form>
      <h2><bdi>${esc(item.name)}</bdi></h2><p>${langText('Manufacturer data · printed XY','بيانات المصنّع · طباعة XY')}</p>
      ${cmpProps([item])}<button class="go" data-act="cmpadd" data-v="${v}">${t2('addCmp')}</button>`;
    dialog.addEventListener('close',()=>dialog.remove());document.body.append(dialog);dialog.showModal();return;
  }
  if(a==='pick'){
    if(S.ck.includes(v))S.ck=S.ck.filter(k=>k!==v);
    else if(!addKey(v))return;
    const y=window.scrollY;
    syncCatalog();
    document.querySelector('#tabs [data-v="compare"]').innerHTML=tabLabel('compare');
    document.getElementById('labrows').innerHTML=catalogRows();
    document.querySelector('.labtable [data-v="'+v+'"]')?.focus({preventScroll:true});window.scrollTo(0,y);
    return;
  }
  if(a==='page')c.page+=Number(v);
  else{
    c.page=0;
    if(a==='group'){c.group=v;c.family='all';}
    if(a==='mine'||a==='reset'){Object.assign(c,{q:'',group:a==='mine'?'you':'all',family:'all',sort:'name',asc:true});S.tab='browse';}
    if(a==='sort'){c.asc=c.sort===v?!c.asc:v==='name'||v==='rho'; c.sort=v;}
    if(a==='reverse')c.asc=!c.asc;
  }
  render();
  if(a==='page'||a==='mine')window.scrollTo(0,0);
}
document.addEventListener('input',e=>{
  if(e.target.id!=='labq')return;
  catalog.q=e.target.value;catalog.page=0;
  document.getElementById('labrows').innerHTML=catalogRows();
});
document.addEventListener('change',e=>{
  const {id,value}=e.target;
  if(id==='labsort'){catalog.sort=value;catalog.asc=value==='name'||value==='rho';}
  else if(id==='labfam'){catalog.family=value;catalog.group='all';}
  else if(id==='labmetric')catalog.metric=value;
  else return;
  if(id!=='labmetric')catalog.page=0;
  render();document.getElementById(id)?.focus({preventScroll:true});
});
document.addEventListener('keydown',e=>{
  if(!e.target.matches('#tabs .tab'))return;
  const dir=isAr()?-1:1;
  const index=TAB_IDS.indexOf(S.tab),n=TAB_IDS.length;
  const to={ArrowRight:index+dir,ArrowLeft:index-dir,Home:0,End:n-1}[e.key];
  if(to==null)return;
  e.preventDefault();document.querySelectorAll('#tabs .tab')[(to+n)%n].click();
  document.querySelector('#tabs [aria-selected=true]')?.focus({preventScroll:true});
});
Object.assign(T3.en.pn,{impact:'Notched Charpy XY',vicat:'Vicat softening',hdt045:'HDT at 0.45 MPa'});
Object.assign(T3.ar.pn,{impact:'صدم شاربي المحزّز XY',vicat:'درجة التليّن فيكات',hdt045:'HDT عند 0.45 ميجاباسكال'});
