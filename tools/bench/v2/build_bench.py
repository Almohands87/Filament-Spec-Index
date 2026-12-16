#!/usr/bin/env python3
"""Tensile Bench v2.0 build: palette, header icons, theme-aware bilingual equations tab, Arabic layer, library sync.
Usage: python3 tools/bench/v2/build_bench.py BASE_V193_HTML OUT_HTML
BASE is the v1.9.3 page:  git show 78942e1:TensileBench.html > /tmp/base.html
Every edit asserts that its anchor exists, so a changed base stops the build instead of producing a half-patched page."""
import base64, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
TOOLS = HERE.parent.parent
LIB = TOOLS / 'library'
src = pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')
s = src

def sub1(old, new, count=1):
    global s
    n = s.count(old)
    assert n >= 1, 'anchor not found: ' + old[:90]
    if count == 1:
        assert n == 1, f'anchor not unique ({n}): ' + old[:90]
    s = s.replace(old, new)

# ---------- 1. CSS ----------
a = s.index('/* eqviz:start'); b = s.index('/* eqviz:end */') + len('/* eqviz:end */')
eqcss = (LIB / 'eqviz.css').read_text(encoding='utf-8')
s = s[:a] + '/* eqviz:start — diagrams for the equations tab and the library calculators (shared module) */\n' + eqcss + '\n/* eqviz:end */' + s[b:]

def face(fam, w, path, rng):
    data = base64.b64encode((LIB / 'fonts' / path).read_bytes()).decode()
    return ("@font-face{font-family:'%s';font-style:normal;font-weight:%d;font-display:swap;"
            "src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}\n") % (fam, w, data, rng)
AR_RANGE = 'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0898-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC'
fonts = face('TB Sans', 400, 'ibm-plex-sans-arabic-arabic-400-normal.woff2', AR_RANGE) + face('TB Sans', 600, 'ibm-plex-sans-arabic-arabic-600-normal.woff2', AR_RANGE)
palette = (HERE / 'palette.css').read_text(encoding='utf-8')
rtl = (HERE / 'rtl.css').read_text(encoding='utf-8') if (HERE / 'rtl.css').exists() else ''
sub1('</style>\n</head>', '/* ===== v2.0 ===== */\n' + fonts + palette + '\n' + rtl + '\n</style>\n</head>')

# ---------- 2. head: theme colour, language layer before any paint ----------
sub1('<meta name="theme-color" content="#071222">', '<meta name="theme-color" content="#0f0f0f">')
i18n = (TOOLS / 'i18n' / 'i18n.js').read_text(encoding='utf-8')
ardict = (HERE / 'ar_bench.js').read_text(encoding='utf-8')
head_js = ('<script>\n' + i18n + '\n' + ardict +
           "\nif(I18N.lang==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl';}\nI18N.start();\n</script>\n")
sub1('</style>\n</head>', '</style>\n' + head_js + '</head>')

# ---------- 3. header: icon links, theme icon, language button, version ----------
ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><path class="fc" d="M10 8.4v7.2l6-3.6z"/></svg>'
ICON_CAM = ('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.2 8.3h3l1.7-2.4h6.2l1.7 2.4h3a1.2 1.2 0 0 1 1.2 1.2v8.3a1.2 1.2 0 0 1-1.2 1.2H4.2A1.2 1.2 0 0 1 3 17.8V9.5a1.2 1.2 0 0 1 1.2-1.2z"/>'
            '<circle cx="12" cy="13.5" r="3.3"/><circle class="fc" cx="17.6" cy="10.9" r=".9"/></svg>')
ICON_SUN = ('<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.1"/>'
            '<path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4 7 7M17 17l1.6 1.6M5.4 18.6 7 17M17 7l1.6-1.6"/></svg>')
ICON_MOON = '<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 14.7A8 8 0 0 1 9.3 4.4 8 8 0 1 0 19.6 14.7z"/></svg>'
old_social = s[s.index('<nav aria-label="Ahmed Alsarraf channels" class="social">'):]
old_social = old_social[:old_social.index('</nav>') + 6]
sub1(old_social,
     '<nav aria-label="Ahmed Alsarraf channels" class="social">'
     '<a class="ico" href="https://www.youtube.com/@AhmedAlsarraf" rel="noopener" target="_blank" aria-label="YouTube channel: Ahmed Alsarraf" title="YouTube channel: Ahmed Alsarraf">' + ICON_PLAY + '</a>'
     '<a class="ico" href="https://www.instagram.com/a_alsarraf80s/" rel="noopener" target="_blank" aria-label="Instagram: @a_alsarraf80s" title="Instagram: @a_alsarraf80s">' + ICON_CAM + '</a></nav>')
sub1('<button id="theme" type="button">Light mode</button>',
     '<button class="ico" id="theme" type="button" aria-label="Switch to light mode" title="Switch to light mode">' + ICON_SUN + ICON_MOON + '</button>'
     '<button class="ico i18n-skip" id="langBtn" type="button" lang="ar" aria-label="العربية" title="العربية">ع</button>')
sub1('<span class="version">v1.9.3</span>', '<span class="version">v2.0.0</span>')
sub1('Tensile Bench v1.9.3 · Force measured against time', 'Tensile Bench v2.0.0 · Force measured against time')

# ---------- 4. Calibration and equations: rendered at run time from bilingual data ----------
p0 = s.index('<details class="help calx" open="">'); p1 = s.index('</details>', p0) + len('</details>')
s = s[:p0] + '<details class="help calx" open="" id="setupHelp" data-i18n=""><summary>Setup and calibration</summary></details>' + s[p1:]
q0 = s.index('<section class="panel equations eqx" aria-labelledby="eqTitle">'); q1 = s.index('</section></div></main>', q0)
s = s[:q0] + '<section class="panel equations eqx" aria-labelledby="eqTitle" id="eqSection" data-i18n=""><h2 id="eqTitle">Equations used in Tensile Bench</h2></section>' + s[q1 + len('</section>'):]

# ---------- 5. palette in the drawing code ----------
REPL = [
 ("const traceColors=['#5ab4ff','#ffc21a','#ff74b0','#74d68b','#ff9f4a','#b49cff','#5fdccd','#e2e6ea'];",
  "const traceColors=['#CBFC01','#4FD1E8','#FF6B9A','#FFB020','#A78BFA','#7CFFB2','#FF8A4C','#E6E6E6'];"),
 ("const lightScreenColors=['#0b62b0','#b45d00','#b4232c','#1e7a46','#7a46b8','#0f7c8a','#6b5a00','#1d2125'];",
  "const lightScreenColors=['#151515','#0E7490','#C2185B','#B45D00','#6D28D9','#2F7D32','#C2410C','#5C5C5C'];"),
 ("{minor:'#e6e9ec',major:'#bcc4cb',frame:'#5f6973',text:'#2b3137',zero:'#5f6973'}:{minor:'#1a1f23',major:'#2c3339',frame:'#3b434b',text:'#a7b1ba',zero:'#8f9aa4'}",
  "{minor:'#ecece7',major:'#cfcfc8',frame:'#6b6b6b',text:'#2b2b2b',zero:'#6b6b6b'}:{minor:'#1d1d1d',major:'#2b2b2b',frame:'#3a3a3a',text:'#a3a3a3',zero:'#8c8c8c'}"),
 ("const posterPalette=['#c6f135','#ffffff','#8f84ff','#5ab4ff','#ff9f4a','#ff74b0','#5fdccd','#ffc21a'];",
  "const posterPalette=['#CBFC01','#ffffff','#A78BFA','#4FD1E8','#FF8A4C','#FF6B9A','#7CFFB2','#FFB020'];"),
 ("ref:'#c6f135',bar:'rgba(255,255,255,.55)'}", "ref:'#CBFC01',bar:'rgba(255,255,255,.55)'}"),
 ("{bg:css.getPropertyValue('--scope').trim()||'#0b1722',grid:'#1d2d3c',axis:'#3d556c',text:'#b7c6d4',strong:'#eef3f8',ref:'#ffd166',bar:'rgba(238,243,248,.55)'}",
  "{bg:css.getPropertyValue('--scope').trim()||'#101010',grid:'#262626',axis:'#404040',text:'#bdbdbd',strong:'#f5f5f5',ref:'#CBFC01',bar:'rgba(245,245,245,.55)'}"),
 ("{bg:'#ffffff',grid:'#e4e8ec',axis:'#97a5b4',text:'#3b4856',strong:'#14202d',ref:'#b45d00',bar:'rgba(20,32,45,.45)'}",
  "{bg:'#ffffff',grid:'#ecece7',axis:'#a3a39a',text:'#3b3b3b',strong:'#151515',ref:'#4F6500',bar:'rgba(21,21,21,.45)'}"),
 ("g.addColorStop(0,'#0a0d12');g.addColorStop(1,'#111a22');", "g.addColorStop(0,'#0f0f0f');g.addColorStop(1,'#1a1a1a');"),
 ("glow.addColorStop(0,'rgba(198,241,53,.55)');glow.addColorStop(1,'rgba(198,241,53,0)');", "glow.addColorStop(0,'rgba(203,252,1,.55)');glow.addColorStop(1,'rgba(203,252,1,0)');"),
 ("ctx.fillStyle='#c6f135';ctx.font=font(700,30);", "ctx.fillStyle='#CBFC01';ctx.font=font(700,30);"),
 ("{bed:'#2c3238',bedEdge:'#4b545d',top:'#9aa4ae',side:'#6b757f',edge:'#e9ecef',layer:'#d3d8dd',arrow:'#ffc21a',text:'#a3adb6'}",
  "{bed:'#2b2b2b',bedEdge:'#474747',top:'#a3a3a3',side:'#6b6b6b',edge:'#ededed',layer:'#d4d4d4',arrow:'#CBFC01',text:'#a3a3a3'}"),
 ("{bed:'#dfe3e7',bedEdge:'#aab3bb',top:'#4a525a',side:'#30363c',edge:'#15181b',layer:'#8f9aa4',arrow:'#8a6100',text:'#505a64'}",
  "{bed:'#e4e4de',bedEdge:'#b8b8b0',top:'#4a4a4a',side:'#303030',edge:'#151515',layer:'#8c8c8c',arrow:'#4F6500',text:'#5c5c5c'}"),
]
for o, n in REPL: sub1(o, n)
# an invalid alignment force left 'Time from undefined N rising' on the comparison axis
sub1("const axisLabel=setting.mode==='crossing'?'Time from '+setting.force+' N rising (s)':",
     "const axisLabel=setting.mode==='crossing'&&Number.isFinite(setting.force)?'Time from '+setting.force+' N rising (s)':setting.mode==='crossing'?'Elapsed time (s)':")

# ---------- 6. theme switch: icon button, notify the library ----------
sub1("""function setTheme(theme){
  document.documentElement.dataset.theme=theme;
  $('theme').textContent=theme==='dark'?'Light mode':'Dark mode';
  $('theme').setAttribute('aria-label','Switch to '+(theme==='dark'?'light':'dark')+' mode');
  showOrientation();showOrientation('edit');dirty=true;
}""", """function setTheme(theme){
  document.documentElement.dataset.theme=theme;
  const label='Switch to '+(theme==='dark'?'light':'dark')+' mode';
  $('theme').setAttribute('aria-label',label);$('theme').title=label;
  showOrientation();showOrientation('edit');dirty=true;
  document.dispatchEvent(new CustomEvent('tb-theme',{detail:{theme}}));
}""")

# ---------- 7. places that read text back from the page: read the English source ----------
sub1("const text=captions[f]+': '+(select.selectedOptions[0]?.textContent||'');", "const text=captions[f]+': '+(I18N.en(select.selectedOptions[0])||'');")
sub1("return el.value&&o?o.textContent.trim():'';", "return el.value&&o?I18N.en(o).trim():'';")
sub1("addText(curves,'p','Time zero: '+setting.label+'. '+$('meanCurveNote').textContent,'doc-note');", "addText(curves,'p','Time zero: '+setting.label+'. '+I18N.en($('meanCurveNote')),'doc-note');")
sub1("if(b&&b.textContent.trim()==='Open')show('tabTest');", "if(b&&I18N.en(b).trim()==='Open')show('tabTest');")
sub1("if(label.textContent!==text){label.textContent=text;tile.dataset.state=state;}", "if(I18N.en(label)!==text){label.textContent=text;tile.dataset.state=state;}")
sub1("if(!confirm('Delete '+count+' from “'+label+'”? The selected tests and their samples will be removed from this browser and its linked folder archive.'))return;",
     "if(!confirm(I18N.tr('Delete '+count+' from “'+label+'”? The selected tests and their samples will be removed from this browser and its linked folder archive.')))return;")

# ---------- 8. library tab: same theme and language, kept in step ----------
sub1("loaded=true;frame.src='library.html?embed=1&tab=map';",
     "loaded=true;frame.src='library.html?embed=1&tab=map&theme='+(document.documentElement.dataset.theme==='light'?'light':'dark')+'&lang='+I18N.lang;")
sub1("  function send(){try{frame.contentWindow?.postMessage({type:'tb-series',items:librarySeries()},'*');}catch(e){}}",
     "  function prefs(){try{frame.contentWindow?.postMessage({type:'tb-prefs',theme:document.documentElement.dataset.theme==='light'?'light':'dark',lang:I18N.lang},'*');}catch(e){}}\n"
     "  function send(){prefs();try{frame.contentWindow?.postMessage({type:'tb-series',items:librarySeries()},'*');}catch(e){}}\n"
     "  document.addEventListener('tb-theme',()=>{if(loaded)prefs();});document.addEventListener('tb-lang',()=>{if(loaded)send();});")

# ---------- 8b. the library's public address
sub1('almohands87.github.io/TensileBench/library.html', 'almohands87.github.io/Filament-Spec-Index/docs/library.html')

# ---------- 9. scripts at the end: diagrams, equation cards, language button ----------
eqjs = (LIB / 'eqviz.js').read_text(encoding='utf-8')
cards = (HERE / 'eqcards.js').read_text(encoding='utf-8')
langbtn = r"""
/* ---------- v2.0 language button: Arabic and English, English by default ---------- */
(()=>{
  const b=document.getElementById('langBtn');
  const sync=()=>{const ar=I18N.lang==='ar';b.textContent=ar?'EN':'ع';b.lang=ar?'en':'ar';const t=ar?'English':'العربية';b.setAttribute('aria-label',t);b.title=t;};
  sync();
  b.onclick=()=>I18N.setLang(I18N.lang==='ar'?'en':'ar');
  document.addEventListener('tb-lang',()=>{sync();try{showOrientation();showOrientation('edit');}catch(e){}dirty=true;window.dispatchEvent(new Event('resize'));});
})();
"""
sub1('</script></body></html>', '</script>\n<script>\n' + eqjs + '\n</script>\n<script>\n' + cards + '\n' + langbtn + '</script></body></html>')

# leftovers from the navy skin that would fight the new palette
assert '#c6f135' not in s[s.index('</style>'):], 'old poster lime left in scripts'
# The final layer also supports a standalone upgrade from the v2.0 artifact.
sys.path.insert(0, str(HERE.parent / 'v21'))
from upgrade import upgrade
s = upgrade(s)
out = pathlib.Path(sys.argv[2])
out.write_text(s, encoding='utf-8')
print('wrote', out, len(s), 'bytes')
