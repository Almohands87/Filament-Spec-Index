"""Build library.html from the Filament Spec Index plus the v2 additions.
Every patch asserts that its anchor exists exactly once, so a changed source fails loudly."""
import re, base64, pathlib, xdata, json
here = pathlib.Path(__file__).parent
src = (here / 'spec.html').read_text(encoding='utf-8')
new = (here / 'newfil.js').read_text(encoding='utf-8')
eng = (here / 'eng.js').read_text(encoding='utf-8') + '\n' + (here / 'eng2.js').read_text(encoding='utf-8')
ext = (here / 'eqviz.js').read_text(encoding='utf-8') + '\n' + (here / 'libext.js').read_text(encoding='utf-8') + '\n' + (here / 'libext2.js').read_text(encoding='utf-8') + '\n' + (here / 'lib_v2.js').read_text(encoding='utf-8')
css = (here / 'lib.css').read_text(encoding='utf-8') + '\n' + (here / 'eqviz.css').read_text(encoding='utf-8') + '\n' + (here / 'libtheme.css').read_text(encoding='utf-8')

grades = json.loads((here / 'grades.json').read_text(encoding='utf-8'))
assert len(set(g['id'] for g in grades)) == len(grades)
for g in grades:
    assert re.fullmatch('[a-z0-9]+', g['id']) and g['name'] and '<' not in g['name']
    assert 0.5 <= g['rho'] <= 2.5 and 0 < g['uts'] < 500 and 0 < g['impact'] < 500
    assert 0 < g['vicat'] <= 450 and (g['hdt'] is None or 0 < g['hdt'] <= 450)
ext += '\nconst GRADES=' + json.dumps(grades, separators=(',', ':')) + ';\n'
ext += (here.parent / 'bench' / 'v21' / 'quality.js').read_text(encoding='utf-8') + '\n'
ext += (here / 'catalog.js').read_text(encoding='utf-8')
css += '\n' + (here / 'catalog.css').read_text(encoding='utf-8')

parts = dict(re.findall(r'//@@(\w+)\n(.*?)(?=//@@|\Z)', new, re.S))
assert set(parts) == {'M', 'EXT', 'SAFETY', 'AR_M', 'AR_X'}, parts.keys()

# ---- embedded fonts (IBM Plex, SIL OFL 1.1; see fonts/OFL.txt) ----
LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
GREEK = 'U+0370-0377,U+037A-037F,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03FF'
ARABIC = 'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC'
FACES = [('TB Sans', 400, 'ibm-plex-sans-latin-400-normal.woff2', LATIN),
         ('TB Sans', 600, 'ibm-plex-sans-latin-600-normal.woff2', LATIN),
         ('TB Sans', 400, 'ibm-plex-sans-greek-400-normal.woff2', GREEK),
         ('TB Sans', 400, 'ibm-plex-sans-arabic-arabic-400-normal.woff2', ARABIC),
         ('TB Sans', 600, 'ibm-plex-sans-arabic-arabic-600-normal.woff2', ARABIC),
         ('TB Mono', 400, 'ibm-plex-mono-latin-400-normal.woff2', LATIN),
         ('TB Mono', 500, 'ibm-plex-mono-latin-500-normal.woff2', LATIN)]
fontcss = '/* IBM Plex Sans, Sans Arabic and Mono: Copyright IBM Corp., SIL Open Font License 1.1 */\n' + ''.join(
    "@font-face{font-family:'%s';font-style:normal;font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}\n"
    % (fam, w, base64.b64encode((here / 'fonts' / f).read_bytes()).decode(), rng) for fam, w, f, rng in FACES)

def once(s, old, rep):
    n = s.count(old)
    assert n == 1, f'{n}× anchor: {old[:70]!r}'
    return s.replace(old, rep)

h = src
# --- head: embedded fonts instead of web fonts, new title ---
h = re.sub(r'<link rel="preconnect"[^>]*>\n|<link href="https://fonts.googleapis[^>]*>\n', '', h)
h = once(h, '<title>Filament Spec Index — material selection for FDM manufacturing</title>',
         '<title>Materials Library — Tensile Bench</title>')
h = re.sub(r'<meta name="description" content="[^"]*">',
           '<meta name="description" content="Printed filaments and industrial materials (metals, plastics, composites, ceramics, wood) on one property map, with specification minimums, typical values, side-by-side comparison and lightweight-design rankings. Compare your own tensile tests.">', h)
h = once(h, '<style>', '<style>\n' + fontcss)
h = once(h, '</style>', css + '\n</style>')
# --- page chrome ---
h = once(h, '<div class="wrap">\n  <header class="hd">',
         '<div class="wrap">\n  <div class="topbar"><a class="brand" href="index.html"><span class="mark"><svg viewBox="0 0 24 24" aria-hidden="true">'
         '<path d="M4 18 L9 8 L13 14 L16 6 L20 18" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg></span>'
         '<span><b>Tensile Bench</b><small>Materials library</small></span></a>'
         '<nav aria-label="Site"><a href="index.html">Home</a><a href="library.html" aria-current="page">Library</a>'
         '<a href="https://github.com/Almohands87/Filament-Spec-Index">GitHub</a></nav>'
         '<div class="tbi"><a class="ico" href="https://www.youtube.com/@AhmedAlsarraf" target="_blank" rel="noopener" aria-label="YouTube: Ahmed Alsarraf" title="YouTube: Ahmed Alsarraf">'
         '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><path class="fc" d="M10 8.4v7.2l6-3.6z"/></svg></a>'
         '<a class="ico" href="https://www.instagram.com/a_alsarraf80s/" target="_blank" rel="noopener" aria-label="Instagram: @a_alsarraf80s" title="Instagram: @a_alsarraf80s">'
         '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.2 8.3h3l1.7-2.4h6.2l1.7 2.4h3a1.2 1.2 0 0 1 1.2 1.2v8.3a1.2 1.2 0 0 1-1.2 1.2H4.2A1.2 1.2 0 0 1 3 17.8V9.5a1.2 1.2 0 0 1 1.2-1.2z"/><circle cx="12" cy="13.5" r="3.3"/><circle class="fc" cx="17.6" cy="10.9" r=".9"/></svg></a>'
         '<button class="ico themeico" type="button" data-act="theme" aria-label="Switch to light mode" title="Switch to light mode">'
         '<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.1"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4 7 7M17 17l1.6 1.6M5.4 18.6 7 17M17 7l1.6-1.6"/></svg>'
         '<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 14.7A8 8 0 0 1 9.3 4.4 8 8 0 1 0 19.6 14.7z"/></svg></button>'
         '<button class="ico langico" type="button" data-act="lang" data-v="ar" lang="ar" aria-label="العربية" title="العربية">ع</button></div></div>\n  <header class="hd">')
# --- data: new filaments, ratings, safety, Arabic ---
h = once(h, '\n];\n\nconst EXT = {', '\n' + parts['M'] + '];\n\nconst EXT = {')
h = once(h, 'const EXT = {\n', 'const EXT = {\n' + parts['EXT'])
h = once(h, 'const SAFETY={\n', 'const SAFETY={\n' + parts['SAFETY'])
h = once(h, 'const AR_M={\n', 'const AR_M={\n' + parts['AR_M'])
h = once(h, 'const AR_X={\n', 'const AR_X={\n' + parts['AR_X'])
# sourced extra properties, with build-time validation of all library data (stops the build on failure)
xjs, xstats = xdata.build(h)
print('data check passed:', xstats)
# PAHT-CF and PA12-CF are now separate entries
h = once(h, 'name: "PAHT-CF / PA12-CF"', 'name: "PAHT-CF"')
h = once(h, '      { b: "Polymaker", p: "Fiberon PA12-CF10", v: "77.4 MPa · HDT 131 °C", m: "ISO 527, annealed" },\n', '')
# --- Arabic wording that misled readers ---
# "حاضنة" means incubator; a printer enclosure is a closed print chamber
h = once(h, 'حاضنة مغلقة', 'حجرة طباعة مغلقة')
h = h.replace('الحاضنة', 'الحجرة المغلقة').replace('حاضنة', 'حجرة مغلقة')
h = once(h, "'معياري ٠–١٠'", "'تقييم من ٠ إلى ١٠'")
h = once(h, "'الكتلة لكل قطعة'", "'الكتلة لكل وحدة حجم'")
h = once(h, "'mass per part'", "'mass per unit volume'")
h = once(h, "'الانحراف الحراري',", "'الانحراف الحراري تحت الحِمل',")
assert 'حاضنة' not in h
# --- behaviour fixes for the new materials ---
h = once(h, "if(m.id!=='tpu'&&m.hdt<T)", "if(m.fam!=='Flexible'&&m.hdt!=null&&m.hdt<T)")
h = once(h, "if(m.dry==='Required') warns.push(",
         "if(m.hdt==null&&m.fam!=='Flexible') warns.push(isAr()?'لا توجد قيمة HDT منشورة: تحقّق قبل الاستخدام في الحرارة':'No published HDT: verify before hot service');\n    if(m.dry==='Required') warns.push(")
h = once(h, "m.id==='tpu'?t('flexNote')", "m.fam==='Flexible'?t('flexNote')")
h = once(h, "R(SP[3],m.impact+' kJ/m²',SN[3])", "R(SP[3],m.impact==null?'n/a':m.impact+' kJ/m²',SN[3])")
h = once(h, "R(SP[0],m.tensile+' MPa',SN[0]+' '+m.tLo+'–'+m.tHi)", "R(SP[0],m.tensile+' MPa',m.tLo===m.tHi?'':SN[0]+' '+m.tLo+'–'+m.tHi)")
# filament cards follow the unit switch (values stay SI in the data); Z is an estimate
h = once(h, "R(SP[0],m.tensile+' MPa',m.tLo===m.tHi?'':SN[0]+' '+m.tLo+'–'+m.tHi)",
         "R(SP[0],fuu('MPa',m.tensile),m.tLo===m.tHi?'':SN[0]+' '+fu('MPa',m.tLo)+'–'+fu('MPa',m.tHi))")
h = once(h, "R(SP[1],'≈'+Math.round(m.tensile*m.zRatio)+' MPa',", "R(SP[1],'≈'+fuu('MPa',m.tensile*m.zRatio)+vtb('est'),")
h = once(h, "R(SP[2],m.modulus+' MPa',", "R(SP[2],fuu('MPa',m.modulus),")
h = once(h, "R(SP[5],m.tg+' °C',SN[5])", "R(SP[5],fuu('C',m.tg),SN[5])")
h = once(h, "R(SP[6],m.tm?m.tm+' °C':t('noTm')", "R(SP[6],m.tm?fuu('C',m.tm):t('noTm')")
h = once(h, "R(SP[7],m.hdt?m.hdt+' °C':'n/a',SN[7])", "R(SP[7],m.hdt?fuu('C',m.hdt):'n/a',SN[7])")
h = once(h, "R(SP[8],m.density+' g/cm³',SN[8])", "R(SP[8],fuu('rho',m.density),SN[8])")
h = once(h, "'<span><b>'+PR[0]+'</b>'+m.nozzle[0]+'–'+m.nozzle[1]+' °C</span>'", "'<span><b>'+PR[0]+'</b>'+fu('C',m.nozzle[0])+'–'+fu('C',m.nozzle[1])+' '+uu('C')+'</span>'")
h = once(h, "'<span><b>'+PR[1]+'</b>'+m.bed[0]+'–'+m.bed[1]+' °C</span>'", "'<span><b>'+PR[1]+'</b>'+fu('C',m.bed[0])+'–'+fu('C',m.bed[1])+' '+uu('C')+'</span>'")
# every filament card can be sent to the universal comparison
h = once(h, "  h+='<p class=\"verdict\">'+esc(mf(m,'n'))+'</p>';",
         "  h+='<p class=\"verdict\">'+esc(mf(m,'n'))+'</p>';\n  h+='<div class=\"cardact\"><button class=\"chip\" data-act=\"cmpadd\" data-v=\"f:'+m.id+'\">'+t2('addCmp')+'</button></div>';")
# --- engineering data + new views, before render ---
h = once(h, '/* ================= render + events ================= */',
         eng + '\n' + xjs + ext + '\n/* ================= render + events ================= */')
h = once(h, "const TABS=[['finder','Finder'],['classes','Classes'],['compare','Compare'],['data','Data']];",
         "const TABS=TAB_IDS.map(id=>[id]);\n"
         "['en','ar'].forEach(l=>{T[l].eyebrow=T2[l].eyebrow;T[l].title=T2[l].title;T[l].sub=T2[l].sub({f:M.length,e:ENG.length});T[l].foot=T[l].foot.concat([T2[l].footX,T3[l].footY]);});")
h = once(h, "'\">'+t('tabs')[i]+'</button>'", "'\">'+tabLabel(id)+'</button>'")
h = once(h, "function render(){\n", "function render(){\n  document.body.dataset.tab=S.tab; syncCatalog();\n")
h = once(h, "S.tab==='finder'?vFinder():S.tab==='classes'?vClasses():S.tab==='compare'?vCompare():vData()",
         "(S.tab==='finder'?'':ubar())+(S.tab==='browse'?vBrowse():S.tab==='map'?vMap():S.tab==='compare'?vCmp():S.tab==='select'?vSel():S.tab==='calc'?vCalc():S.tab==='eng'?vEng():S.tab==='finder'?vFinder():vFil()),afterRender()")
h = once(h, "if(S.tab!=='data'){S.tab='data'; S.open=v; S.struct='All'; S.fiber='All';}",
         "if(S.tab!=='data'){S.tab='data'; S.open=v; S.struct='All'; S.fiber='All'; S.fq='';}")
h = once(h, "  else if(a==='lang'){setLang(v); return;}",
         "  else if(a.startsWith('lab:')){labAction(a.slice(4),v,b); return;}\n"
         "  else if(a==='mhide') S.mhide=S.mhide.includes(v)?S.mhide.filter(x=>x!==v):S.mhide.concat(v);\n"
         "  else if(a==='preset') S.mhide=PRESETS[v].slice();\n"
         "  else if(a==='rankall') S.rankAll=!S.rankAll;\n"
         "  else if(a==='cmpadd'){const from=S.tab; b.closest('dialog')?.close(); if(!addKey(v)) return; S.cq=''; S.tab='compare'; if(from!=='compare') window.scrollTo({top:0,behavior:'smooth'});}\n"
         "  else if(a==='cmprm') S.ck=S.ck.filter(k=>k!==v);\n"
         "  else if(a==='cmpref') S.ck=[v].concat(S.ck.filter(k=>k!==v));\n"
         "  else if(a==='cmpclear') S.ck=[];\n"
         "  else if(a==='eopen'){const was=S.eopen===v; S.eopen=was?null:v; if(S.tab!=='eng'){S.tab='eng'; S.eopen=v; S.efam='all'; S.eq='';}}\n"
         "  else if(a==='youload'){const f=document.getElementById('youFile'); if(f) f.click(); return;}\n"
         "  else if(a==='youclear') setUser([],'');\n"
         "  else if(a==='units'||a.startsWith('sel:')||a.startsWith('calc:')) libAct(a,v);\n"
         "  else if(a==='lang'){setLang(v); return;}")
h = once(h, "  if(a==='open'&&S.open){",
         "  if(a==='eopen'&&S.eopen){requestAnimationFrame(()=>{const el=document.getElementById('eng-'+S.eopen); if(el) el.scrollIntoView({block:'center',behavior:'smooth'});});}\n"
         "  if(a==='open'&&S.open){")

# ================= v2.0: template palette, light theme, shared theme and language with the bench =================
h = once(h, '<head>\n', '<head>\n<script>(()=>{let t=null;try{t=new URLSearchParams(location.search).get("theme")||localStorage.getItem("tensile-bench/theme");}catch(e){}document.documentElement.dataset.theme=t==="light"?"light":"dark";})();</script>\n')
h = once(h, "let L=(navigator.language||'en').toLowerCase().startsWith('ar')?'ar':'en';\ntry{const sv=localStorage.getItem('fsi-lang'); if(sv==='ar'||sv==='en') L=sv;}catch(e){}",
         "let L='en';\ntry{const sv=new URLSearchParams(location.search).get('lang')||localStorage.getItem('tensile-bench/lang')||localStorage.getItem('fsi-lang'); if(sv==='ar'||sv==='en') L=sv;}catch(e){}")
h = once(h, "function setLang(v){L=v; try{localStorage.setItem('fsi-lang',v);}catch(e){}",
         "function setLang(v){L=v; try{localStorage.setItem('fsi-lang',v);localStorage.setItem('tensile-bench/lang',v);}catch(e){}")
h = once(h, "  lb.textContent=T[L].lang;\n",
         "  lb.textContent=T[L].lang;\n"
         "  translateBar();\n"
         "  const tl=document.querySelector('.topbar .langico');\n"
         "  if(tl){tl.dataset.v=L==='ar'?'en':'ar';tl.textContent=L==='ar'?'EN':'ع';tl.lang=L==='ar'?'en':'ar';tl.setAttribute('aria-label',L==='ar'?'English':'العربية');tl.title=tl.getAttribute('aria-label');}\n"
         "  setTheme(document.documentElement.dataset.theme,false);\n")
h = once(h, "  else if(a==='units'||a.startsWith('sel:')||a.startsWith('calc:')) libAct(a,v);\n",
         "  else if(a==='units'||a.startsWith('sel:')||a.startsWith('calc:')) libAct(a,v);\n"
         "  else if(a==='theme'){setTheme(isLight()?'dark':'light',true);}\n")
# colours that follow the theme
h = once(h, 'Your test series are white stars.', 'Your test series are the outlined stars.')
h = once(h, 'سلاسل اختباراتك تظهر كنجوم بيضاء.', 'سلاسل اختباراتك تظهر كنجوم محاطة بإطار.')
h = once(h, "const famCol=id=>id==='you'?'#FFFFFF':famOf(id).c;", "const famCol=id=>id==='you'?YOU_C():famOf(id).c;")
h = once(h, "concat(st.c==='sd'?[{id:'you',label:t2('you'),c:'#FFFFFF'}]:[])", "concat(st.c==='sd'?[{id:'you',label:t2('you'),c:YOU_C()}]:[])")
h = once(h, "' fill=\"#08111d\" stroke=\"'+col+'\" stroke-width=\"1.7\"':' fill=\"'+col+'\" stroke=\"#08111d\" stroke-width=\".9\"'",
         "' style=\"fill:var(--void)\" stroke=\"'+col+'\" stroke-width=\"1.7\"':' fill=\"'+col+'\" style=\"stroke:var(--void)\" stroke-width=\".9\"'")
h = once(h, "fill=\"#fff\" stroke=\"#FFD166\" stroke-width=\"1.8\"", "style=\"fill:var(--you);stroke:var(--you-edge)\" stroke-width=\"1.8\"")
h = once(h, "!sel.some(it=>it.kind==='you')?fc:SERIES;", "!sel.some(it=>it.kind==='you')?fc:SERIES_C();")
assert h.count('stroke="rgba(255,255,255,.06)"') == 2
h = h.replace('stroke="rgba(255,255,255,.06)"', 'style="stroke:var(--gl)"')
# calculator figure in its own slot, drawn in the page language and only when the drawing changes
h = once(h, "  const lb=L==='ar'?{total:'F (الإجمالي)',free:'حر',restrained:'مقيد',comp:'ضغط',here:'σ = σ_y أعلى القضيب'}:null;\n", "")
h = once(h, "k==='beam'?EV.beam(i.bc,false,lb)", "k==='beam'?EV.beam(i.bc,false)")
h = once(h, "k==='thermal'?EV.thermal(lb):k==='specific'?EV.hang(lb):EV.combined();", "k==='thermal'?EV.thermal():k==='specific'?EV.hang():EV.combined();")
h = once(h, '<div class="cpanel" id="cinputs"></div></div><div id="cout"></div></div>\';', '<div class="cpanel" id="cinputs"></div></div><div id="cfig"></div><div id="cout"></div></div>\';')
h = once(h, "  h=h.replace('<div class=\"tscroll\">',calcFig(r)+'<div class=\"tscroll\">');\n", "")
h = once(h, "  set('cout',calcOut(r));\n}", "  set('cout',calcOut(r));\n  updFig(r);\n}")
h = once(h, "    document.getElementById('cout').innerHTML=calcOut(calcRun());}", "    {const r=calcRun(); document.getElementById('cout').innerHTML=calcOut(r); updFig(r);}}")
h = once(h, "    const r=calcRun(); document.getElementById('cout').innerHTML=calcOut(r);}", "    const r=calcRun(); document.getElementById('cout').innerHTML=calcOut(r); updFig(r);}")
h = once(h, '<meta name="theme-color" content="#08111d">', '<meta name="theme-color" content="#151515">') if '<meta name="theme-color" content="#08111d">' in h else h

out = here / 'library.html'
out.write_text(h, encoding='utf-8')
print(out, len(h.encode()), 'bytes')
