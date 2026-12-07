/* ---------- v2.0 language layer ----------
   The app keeps working in English. This layer swaps visible text nodes and a few attributes to Arabic at the edge,
   keeps every English source in a WeakMap so the language can be switched live, and translates canvas text as it is drawn.
   Lookup order: exact phrase → number template ('#' for each number) → pattern rules → ' · ' and ': ' segments. */
const I18N=(()=>{
  const KEY='tensile-bench/lang';
  let lang='en';
  try{const v=new URLSearchParams(location.search).get('lang')||localStorage.getItem(KEY);if(v==='ar'||v==='en')lang=v;}catch(e){}
  const D=Object.create(null), T=Object.create(null), RX=[];
  const SRC=new WeakMap(), OUT=new WeakMap(), ASRC=new WeakMap();
  const ATTRS=['title','aria-label','placeholder','alt','label'];
  const NUM=/(?:(?<![\w)\]])[−+-])?(?:\d+(?:[.,]\d+)*|\.\d+)/g;
  const misses=new Set();
  const LRI='⁦', PDI='⁩';
  const iso=n=>/^[−+-]/.test(n)?LRI+n+PDI:n;
  function add(dict){for(const k in dict){const v=dict[k];if(k.includes('#'))T[k]=v;else D[k]=v;}LC=null;cache.clear();}
  function rule(re,fn){RX.push([re,fn]);}
  /* strings that are only a number and an SI unit stay as they are */
  const UNIT=/^[−+±-]?[\d.,\s±–×−+-]*\s*(?:N|kN|MPa|GPa|mm|mm²|mm\/s|µm|m|s|ms|h|°C|K|%|g\/cm³|kg|kN·m\/kg|kN·m|N·m|Hz)?$/;
  let LC=null;
  const cache=new Map();
  function lookup(k){
    if(cache.has(k))return cache.get(k);
    const r=lookup0(k);
    if(cache.size>4000)cache.clear();
    cache.set(k,r);return r;
  }
  const fill=(r,nums)=>{let i=0;return r.replace(/#(\d)?/g,(m,d)=>iso(nums[d!=null?+d-1:i++]??''));};
  function direct(k,exact){
    let r=D[k];if(r!=null)return r;
    const nums=[];const key=k.replace(NUM,m=>{nums.push(m);return '#';});
    if(nums.length&&key!==k){r=T[key];if(r!=null)return fill(r,nums);}
    if(exact)return null;
    for(const [re,fn] of RX){const m=k.match(re);if(m){const x=fn(m);if(x!=null)return x;}}
    return ci(k);
  }
  const SENT=/(?<=[.!?…])\s+(?=[A-Z0-9¹(“«])/;
  function lookup0(k){
    const r=direct(k);if(r!=null)return r;
    if(/[^.]\.$/.test(k)){const r2=direct(k.slice(0,-1));if(r2!=null)return r2+'.';}
    /* sentences: longest run of sentences that has a translation, else one sentence at a time */
    const sen=k.split(SENT);
    if(sen.length>1){
      const out=[];let i=0,any=false;
      while(i<sen.length){
        let j=sen.length,hit=null;
        for(;j>i+1;j--){hit=direct(sen.slice(i,j).join(' '),true);if(hit!=null)break;}
        if(hit==null){j=i+1;hit=tr1(sen[i]);if(hit!==sen[i])any=true;}else any=true;
        out.push(hit);i=j;
      }
      if(any)return out.join(' ');
    }
    /* ' · ' lists, then 'Label: value', then short comma lists */
    if(k.includes(' · ')){const p=k.split(' · '),o=p.map(x=>tr1(x));if(o.some((x,i)=>x!==p[i]))return o.join(' · ');if(p.every(x=>direct(x)===x||UNIT.test(x)||!/[A-Za-z]/.test(x)))return k;}
    const c=k.match(/^([^:]{2,60}):\s+([\s\S]+)$/);
    if(c){const h=direct(c[1]);if(h!=null)return h+': '+tr1(c[2]);}
    if(k.includes(', ')){const p=k.split(', ');if(p.every(x=>x.split(' ').length<=4)){const o=p.map(x=>tr1(x));if(o.some((x,i)=>x!==p[i]))return o.join('، ');}}
    return null;
  }
  function ci(k){
    if(!LC){LC=Object.create(null);for(const x in D)LC[x.toLowerCase()]=D[x];}
    return LC[k.toLowerCase()]??null;
  }
  /* keep a number with its SI unit, and a bracketed unit, in left-to-right order inside Arabic text */
  const UNITS='°C|mm²|mm\\/s|mm|µm|MPa|GPa|kN·m\\/kg|kN·m|N·m|kN|g\\/cm³|kg|ms|N|s|h|%|SD|CV|K|Hz';
  const NUMU=new RegExp('(?<![\\w.\\u2066–-])((?:[−+±-]|±\\s)?\\d[\\d.,]*(?:\\s?[–-]\\s?\\d[\\d.,]*)?\\s?(?:'+UNITS+'))(?![\\w²³/·])','g');
  const PARU=new RegExp('(?<!\\u2066)\\((?:'+UNITS+')\\)','g');
  const NEQ=/(?<!\u2066)\(n = \d+\)|(?<![\w(\u2066])n = \d+/g;
  const bidi=t=>/[\u0600-\u06FF]/.test(t)?t.replace(NUMU,LRI+'$1'+PDI).replace(PARU,m=>LRI+m+PDI).replace(NEQ,m=>LRI+m+PDI):t;
  const DATE=/(?<![\d\u2066])\d{4}-\d{2}-\d{2}(?:[ T]\d{1,2}:\d{2})?/g;
  function tr1(s){
    const m=String(s).match(/^(\s*)([\s\S]*?)(\s*)$/);const core=m[2];
    if(!core)return s;
    let r;
    if(!/[A-Za-z]/.test(core)||UNIT.test(core))r=core;
    else{r=lookup(core);if(r==null){misses.add(core);r=core;}}
    if(lang==='ar'&&!r.includes(LRI)){
      /* Arabic text: numbers with units and dates read left to right; Latin-only text with digits is isolated whole */
      if(/[\u0600-\u06FF]/.test(r))r=bidi(r).replace(DATE,x=>LRI+x+PDI);
      else if((/\d/.test(r)&&/[^\d.,]/.test(r))||/[°²³/·]/.test(r))r=LRI+r+PDI;
    }
    return r===core?s:m[1]+r+m[3];
  }
  const tr=s=>lang!=='ar'||s==null?s:tr1(String(s));
  /* ---- DOM ---- */
  const SKIP='script,style,[data-i18n],svg.ev,.i18n-skip';
  const skipped=el=>!el||!!el.closest(SKIP);
  function doText(n){
    const cur=n.data;
    if(OUT.get(n)===cur)return;
    SRC.set(n,cur);
    if(lang==='ar'){const t=tr1(cur);if(t!==cur){OUT.set(n,t);n.data=t;return;}}
    OUT.delete(n);
  }
  function doAttr(el,a){
    const cur=el.getAttribute(a);if(cur==null)return;
    let o=ASRC.get(el);if(!o){o={};ASRC.set(el,o);}
    if(o['>'+a]===cur)return;
    o[a]=cur;
    if(lang==='ar'){const t=tr1(cur);if(t!==cur){o['>'+a]=t;el.setAttribute(a,t);return;}}
    delete o['>'+a];
  }
  function walk(root){
    if(root.nodeType===3){if(!skipped(root.parentElement))doText(root);return;}
    if(root.nodeType!==1||skipped(root))return;
    const tw=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeType===1&&n.matches(SKIP)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    for(let n=root;n;n=tw.nextNode()){
      if(n.nodeType===3){if(n.data.trim())doText(n);}
      else for(const a of ATTRS)if(n.hasAttribute(a))doAttr(n,a);
    }
  }
  let mo=null,busy=false;
  function observe(){
    mo=new MutationObserver(list=>{
      if(busy)return;busy=true;
      try{for(const m of list){
        if(m.type==='characterData'){const n=m.target;if(n.data.trim()&&!skipped(n.parentElement))doText(n);}
        else if(m.type==='attributes'){if(!skipped(m.target))doAttr(m.target,m.attributeName);}
        else for(const n of m.addedNodes)walk(n);
      }}finally{busy=false;}
    });
    mo.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
  }
  /* English source of an element's text, whatever language is showing */
  function en(el){
    if(!el)return '';
    if(el.nodeType===3)return SRC.has(el)?SRC.get(el):el.data;
    let s='';const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    for(let n=tw.nextNode();n;n=tw.nextNode())s+=SRC.has(n)?SRC.get(n):n.data;
    return s;
  }
  function applyDoc(){
    const h=document.documentElement;h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';
    if(!document.__titleEn)document.__titleEn=document.title;
    document.title=lang==='ar'?tr1(document.__titleEn):document.__titleEn;
  }
  function relang(){
    busy=true;
    try{
      const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeType===1&&n.matches(SKIP)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
      for(let n=tw.nextNode();n;n=tw.nextNode()){
        if(n.nodeType===3){
          if(!n.data.trim())continue;
          const src=SRC.has(n)?SRC.get(n):n.data;SRC.set(n,src);
          const t=lang==='ar'?tr1(src):src;
          if(t!==src)OUT.set(n,t);else OUT.delete(n);
          if(n.data!==t)n.data=t;
        }else for(const a of ATTRS){
          if(!n.hasAttribute(a))continue;
          const o=ASRC.get(n)||{};ASRC.set(n,o);
          const cur=n.getAttribute(a);const src=(o['>'+a]===cur&&o[a]!=null)?o[a]:cur;o[a]=src;
          const t=lang==='ar'?tr1(src):src;
          if(t!==src)o['>'+a]=t;else delete o['>'+a];
          if(cur!==t)n.setAttribute(a,t);
        }
      }
    }finally{busy=false;}
  }
  function setLang(v){
    v=v==='ar'?'ar':'en';if(v===lang)return;
    lang=v;try{localStorage.setItem(KEY,v);}catch(e){}
    applyDoc();relang();
    document.dispatchEvent(new CustomEvent('tb-lang',{detail:{lang}}));
  }
  function start(){
    applyDoc();
    if(document.body){walk(document.body);observe();}
    else document.addEventListener('DOMContentLoaded',()=>{walk(document.body);observe();},{once:true});
  }
  /* ---- canvas: translate strings as they are drawn or measured ---- */
  const C2=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;
  if(C2){
    const fill=C2.fillText,stroke=C2.strokeText,meas=C2.measureText;
    const prep=(ctx,s)=>{
      if(lang!=='ar'||typeof s!=='string'||!/[A-Za-z]/.test(s))return null;
      const t=tr1(s);if(t===s||!/[؀-ۿ]/.test(t))return null;
      const st={d:ctx.direction,a:ctx.textAlign,f:ctx.font};
      if(st.a==='start')ctx.textAlign='left';else if(st.a==='end')ctx.textAlign='right';
      ctx.direction='rtl';
      if(!/TB Sans/.test(st.f))ctx.font=st.f.replace(/(\d+(?:\.\d+)?px)\s+/,'$1 "TB Sans", ');
      return [t,st];
    };
    const back=(ctx,st)=>{ctx.direction=st.d;ctx.textAlign=st.a;ctx.font=st.f;};
    C2.fillText=function(s,...r){const p=prep(this,s);if(!p)return fill.call(this,s,...r);try{return fill.call(this,p[0],...r);}finally{back(this,p[1]);}};
    C2.strokeText=function(s,...r){const p=prep(this,s);if(!p)return stroke.call(this,s,...r);try{return stroke.call(this,p[0],...r);}finally{back(this,p[1]);}};
    C2.measureText=function(s){const p=prep(this,s);if(!p)return meas.call(this,s);try{return meas.call(this,p[0]);}finally{back(this,p[1]);}};
  }
  return {add,rule,tr,en,setLang,start,misses,iso,get lang(){return lang;},_force(v){lang=v;cache.clear();},_t:s=>tr1(s)};
})();
