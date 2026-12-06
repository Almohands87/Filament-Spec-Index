"""Build library.html from the Filament Spec Index plus the v2 additions.
Every patch asserts that its anchor exists exactly once, so a changed source fails loudly."""
import re, sys, pathlib
here = pathlib.Path(__file__).parent
src = (here / 'spec.html').read_text(encoding='utf-8')
new = (here / 'newfil.js').read_text(encoding='utf-8')
eng = (here / 'eng.js').read_text(encoding='utf-8')
ext = (here / 'libext.js').read_text(encoding='utf-8')
css = (here / 'lib.css').read_text(encoding='utf-8')

parts = dict(re.findall(r'//@@(\w+)\n(.*?)(?=//@@|\Z)', new, re.S))
assert set(parts) == {'M', 'EXT', 'SAFETY', 'AR_M', 'AR_X'}, parts.keys()

def once(s, old, rep):
    n = s.count(old)
    assert n == 1, f'{n}× anchor: {old[:70]!r}'
    return s.replace(old, rep)

h = src
# --- head: offline fonts, new title ---
h = re.sub(r'<link rel="preconnect"[^>]*>\n|<link href="https://fonts.googleapis[^>]*>\n', '', h)
h = once(h, '<title>Filament Spec Index — material selection for FDM manufacturing</title>',
         '<title>Materials Library — Tensile Bench</title>')
h = re.sub(r'<meta name="description" content="[^"]*">',
           '<meta name="description" content="Printed filaments, metals, composites and machined plastics on one property map, with specification minimums, typical values and lightweight-design rankings. Compare your own tensile tests.">', h)
h = once(h, '</style>', css + '\n</style>')
# --- page chrome ---
h = once(h, '<div class="wrap">\n  <header class="hd">',
         '<div class="wrap">\n  <div class="topbar"><a class="brand" href="index.html"><span class="mark"><svg viewBox="0 0 24 24" aria-hidden="true">'
         '<path d="M4 18 L9 8 L13 14 L16 6 L20 18" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg></span>'
         '<span><b>Tensile Bench</b><small>Materials library</small></span></a>'
         '<nav aria-label="Site"><a href="index.html">Home</a><a href="library.html" aria-current="page">Library</a>'
         '<a href="https://github.com/Almohands87/TensileBench">GitHub</a></nav></div>\n  <header class="hd">')
# --- data: new filaments, ratings, safety, Arabic ---
h = once(h, '\n];\n\nconst EXT = {', '\n' + parts['M'] + '];\n\nconst EXT = {')
h = once(h, 'const EXT = {\n', 'const EXT = {\n' + parts['EXT'])
h = once(h, 'const SAFETY={\n', 'const SAFETY={\n' + parts['SAFETY'])
h = once(h, 'const AR_M={\n', 'const AR_M={\n' + parts['AR_M'])
h = once(h, 'const AR_X={\n', 'const AR_X={\n' + parts['AR_X'])
# PAHT-CF and PA12-CF are now separate entries
h = once(h, 'name: "PAHT-CF / PA12-CF"', 'name: "PAHT-CF"')
h = once(h, '      { b: "Polymaker", p: "Fiberon PA12-CF10", v: "77.4 MPa · HDT 131 °C", m: "ISO 527, annealed" },\n', '')
# --- behaviour fixes for the new materials ---
h = once(h, "if(m.id!=='tpu'&&m.hdt<T)", "if(m.fam!=='Flexible'&&m.hdt!=null&&m.hdt<T)")
h = once(h, "if(m.dry==='Required') warns.push(",
         "if(m.hdt==null&&m.fam!=='Flexible') warns.push(isAr()?'لا توجد قيمة HDT منشورة: تحقّق قبل الاستخدام في الحرارة':'No published HDT: verify before hot service');\n    if(m.dry==='Required') warns.push(")
h = once(h, "m.id==='tpu'?t('flexNote')", "m.fam==='Flexible'?t('flexNote')")
h = once(h, "R(SP[3],m.impact+' kJ/m²',SN[3])", "R(SP[3],m.impact==null?'n/a':m.impact+' kJ/m²',SN[3])")
h = once(h, "R(SP[0],m.tensile+' MPa',SN[0]+' '+m.tLo+'–'+m.tHi)", "R(SP[0],m.tensile+' MPa',m.tLo===m.tHi?'':SN[0]+' '+m.tLo+'–'+m.tHi)")
# --- engineering data + new views, before render ---
h = once(h, '/* ================= render + events ================= */',
         eng + '\n' + ext + '\n/* ================= render + events ================= */')
h = once(h, "const TABS=[['finder','Finder'],['classes','Classes'],['compare','Compare'],['data','Data']];",
         "const TABS=[['map'],['finder'],['data'],['eng'],['compare'],['classes']];\n"
         "['en','ar'].forEach(l=>{T[l].eyebrow=T2[l].eyebrow;T[l].title=T2[l].title;T[l].sub=T2[l].sub({f:M.length,e:ENG.length});T[l].foot=T[l].foot.concat([T2[l].footX]);});")
h = once(h, "'\">'+t('tabs')[i]+'</button>'", "'\">'+t2('tabs')[id]+'</button>'")
h = once(h, "S.tab==='finder'?vFinder():", "S.tab==='map'?vMap():S.tab==='eng'?vEng():S.tab==='finder'?vFinder():")
h = once(h, "  else if(a==='lang'){setLang(v); return;}",
         "  else if(a==='mhide') S.mhide=S.mhide.includes(v)?S.mhide.filter(x=>x!==v):S.mhide.concat(v);\n"
         "  else if(a==='eopen'){const was=S.eopen===v; S.eopen=was?null:v; if(S.tab!=='eng'){S.tab='eng'; S.eopen=v; S.efam='all';}}\n"
         "  else if(a==='youload'){const f=document.getElementById('youFile'); if(f) f.click(); return;}\n"
         "  else if(a==='youclear') setUser([],'');\n"
         "  else if(a==='lang'){setLang(v); return;}")
h = once(h, "  if(a==='open'&&S.open){",
         "  if(a==='eopen'&&S.eopen){requestAnimationFrame(()=>{const el=document.getElementById('eng-'+S.eopen); if(el) el.scrollIntoView({block:'center',behavior:'smooth'});});}\n"
         "  if(a==='open'&&S.open){")
out = here / 'library.html'
out.write_text(h, encoding='utf-8')
print(out, len(h), 'bytes')
