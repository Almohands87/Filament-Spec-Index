#!/usr/bin/env python3
"""Build docs/index.html for the Tensile Bench site from template.html and the bench's tests.json.
Usage: python3 build.py tests.json template.html out_dir
"""
import json, re, sys, statistics as st, html
from datetime import datetime, timedelta, timezone

TESTS, TEMPLATE, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
REPO = 'https://github.com/Almohands87/Filament-Spec-Index'
VERSION = 'v2.1.0'

h = open(TEMPLATE, encoding='utf-8').read()

def rep(a, b, count=1):
    global h
    n = h.count(a)
    assert n == count, f'expected {count}x, found {n}: {a[:70]!r}'
    h = h.replace(a, b)

# ---------------------------------------------------------------- restyle (navy, dark by default)
DARK = '''--chassis:#060d17;--chassis-2:#0e1a2a;--chassis-line:#1c2a3c;
  --run:#2fae67;--signal:#4ea3f0;--signal-hover:#71b6f5;--on-signal:#04213b;
  --tile:#0b1a29;
  --bg:#08111d;--surface:#0c1727;--surface-alt:#0f1d30;--surface-top:#16263d;
  --line:#1d2d42;--line-strong:#30445e;--ink:#e8f0fa;--muted:#9cafc4;
  --accent-ink:#7cc0ff;--warn:#ffb86b;--live:#4cd18b;
  --plot-bg:#07101b;--plot-major:#1e2c3e;--plot-minor:#101b29;--plot-ink:#eef4fb;--plot-muted:#8ea2b8;
  --trace-1:#5ab4ff;--trace-2:#ffc21a;
  --glow:rgba(78,163,240,.24);--card-edge:rgba(124,192,255,.16);
  --focus:#ffc21a;color-scheme:dark;'''
blocks = re.findall(r'(@media \(prefers-color-scheme:dark\)\{:root:not\(\[data-theme="light"\]\)\{\n)(.*?)(\n\}\})', h, re.S)
assert len(blocks) == 1
h = h.replace(blocks[0][1], '  ' + DARK)
blk = re.findall(r'(:root\[data-theme="dark"\]\{\n)(.*?)(\n\})', h, re.S)
assert len(blk) == 1
h = h.replace(blk[0][1], '  ' + DARK)
# light theme: navy chassis, blue labels
rep('--chassis:#1f2429;--chassis-2:#2a3036;--chassis-line:#3b434b;', '--chassis:#071222;--chassis-2:#0f1c2e;--chassis-line:#22324a;')
rep('--chassis-ink:#f1f3f5;--chassis-muted:#aab4bd;', '--chassis-ink:#eef4fb;--chassis-muted:#a3b5c9;')
rep('--scope:#111417;--scope-ink:#f1f3f5;--scope-muted:#8f9aa4;--scope-major:#2b3238;--scope-minor:#1a1f23;',
    '--scope:#050c16;--scope-ink:#eef4fb;--scope-muted:#8ea2b8;--scope-major:#1b2a3d;--scope-minor:#0e1826;')
rep('--accent-ink:#8a6100;--warn:#985a00;', '--accent-ink:#0a5aa3;--warn:#985a00;--glow:rgba(78,163,240,.26);--card-edge:#d3dbe4;')
rep('--bg:#e3e6e9;--surface:#fff;--surface-alt:#f4f5f7;--surface-top:#eaedf0;', '--bg:#eef2f6;--surface:#fff;--surface-alt:#f5f8fb;--surface-top:#e8eef5;')
rep('<meta name="theme-color" content="#1f2429">', '<meta name="theme-color" content="#071222">')
# dark unless the visitor chose light
rep("try{var s=localStorage.getItem('tb-theme');if(s==='light'||s==='dark')document.documentElement.setAttribute('data-theme',s);}catch(e){}",
    "var s=null;try{s=localStorage.getItem('tb-theme');}catch(e){}document.documentElement.setAttribute('data-theme',s==='light'?'light':'dark');")

SKIN = '''
/* ---------- v1.8.4 site skin: navy ground, blue glow, pill keys, cards ---------- */
:root{--r-key:999px;--r-panel:14px;--r-card:16px}
.readout{border-radius:10px}
.hero{position:relative;overflow:hidden;background:radial-gradient(55% 65% at 78% 40%,var(--glow),transparent 70%),radial-gradient(40% 45% at 8% 95%,rgba(255,193,26,.08),transparent 70%),var(--chassis)}
.hero::before{content:"";position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(var(--chassis-line) 1px,transparent 1px),linear-gradient(90deg,var(--chassis-line) 1px,transparent 1px);background-size:44px 44px;opacity:.45;-webkit-mask-image:radial-gradient(70% 65% at 62% 42%,#000,transparent 78%);mask-image:radial-gradient(70% 65% at 62% 42%,#000,transparent 78%)}
.hero>.wrap{position:relative}
.eyebrow,.kicker{display:inline-flex;align-items:center;gap:9px;padding:7px 14px;border-radius:999px;font:500 .875rem/1.2 var(--din);letter-spacing:.01em}
.eyebrow{color:#a9d4ff;background:rgba(78,163,240,.12);border:1px solid rgba(78,163,240,.38);margin-bottom:22px}
.eyebrow .dot{width:8px;height:8px;border-radius:50%;background:var(--chassis-live);box-shadow:0 0 10px rgba(76,209,139,.7)}
.kicker{color:var(--accent-ink);background:color-mix(in srgb,var(--signal) 11%,transparent);border:1px solid color-mix(in srgb,var(--signal) 34%,transparent);margin-bottom:18px}
.chassis .kicker{color:#a9d4ff;background:rgba(78,163,240,.12);border-color:rgba(78,163,240,.38)}
.trace{border-radius:var(--r-panel);box-shadow:0 40px 90px -40px rgba(78,163,240,.55),0 2px 8px rgba(0,0,0,.3)}
.key-primary{box-shadow:0 10px 30px -12px rgba(78,163,240,.8)}
/* stats band */
.stats{background:var(--chassis);color:var(--chassis-ink);border-top:1px solid var(--chassis-line);border-bottom:1px solid var(--chassis-line)}
.stats-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-block:0}
@media (min-width:900px){.stats-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
.stat{padding:26px 16px 26px 22px;border-left:1px solid var(--chassis-line);min-width:0}
.stat:nth-child(odd){border-left:0;padding-left:0}
@media (min-width:900px){.stat:nth-child(odd){border-left:1px solid var(--chassis-line);padding-left:22px}.stat:first-child{border-left:0;padding-left:0}}
@media (max-width:899px){.stat:nth-child(n+3){border-top:1px solid var(--chassis-line)}}
.stat dd{margin:0;font:600 clamp(1.9rem,1.3rem + 2vw,3rem)/1 var(--din);font-stretch:87.5%;font-variant-numeric:tabular-nums;white-space:nowrap}
.stat dd small{font-size:.5em;font-stretch:100%;color:var(--chassis-muted);margin-left:5px}
.stat dt{color:var(--chassis-muted);font:500 .9375rem/1.35 var(--din);margin-top:10px}
.stat.held dd{color:var(--held)}
/* step cards */
.step{background:var(--surface-alt);border:1px solid var(--card-edge);border-radius:var(--r-card);padding:12px 12px 24px}
.step>:not(.step-vis){padding-inline:10px}
.step-vis{border-radius:10px}
.step-no{font:600 2.4rem/1 var(--din);color:var(--accent-ink);margin:22px 0 10px;letter-spacing:-.02em}
/* feature cards */
.feats{gap:16px}
.feat{padding:22px;border:1px solid var(--card-edge);border-radius:var(--r-card);background:var(--surface-alt)}
.feat .ico{width:46px;height:46px;border-radius:12px;display:grid;place-items:center;margin-bottom:16px;color:var(--accent-ink);background:color-mix(in srgb,var(--signal) 15%,transparent)}
.feat .ico svg{width:24px;height:24px}
.feat h3{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.tag-new{font:600 .75rem/1 var(--din);padding:5px 9px;border-radius:999px;background:var(--held);color:#3a2a00;letter-spacing:.02em}
.surface{border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.part{border-color:var(--line)}
.caution{border-radius:0 12px 12px 0}
.cta{position:relative;overflow:hidden;background:radial-gradient(50% 80% at 85% 100%,var(--glow),transparent 70%),var(--chassis)}
.cta>.wrap{position:relative}
.faq details p code{white-space:nowrap}
.stats-grid{margin-inline:auto}
.nav a{padding:15px 12px}
.cert-fig{container-type:inline-size;max-width:520px;margin-inline:auto;width:100%}
.cert{max-width:none;container-type:normal}
.tile dd{font-size:clamp(1.55rem,1.1rem + 1.2vw,2.15rem)}
.tile dd small{font-size:.42em}
'''
rep('</style>', SKIN + '</style>')

# nav in page order
rep('<a href="#how">How it works</a><a href="#results">Results</a>', '<a href="#results">Results</a><a href="#how">How it works</a><a href="#features">Features</a>', 2)
# version
rep('<small>v1.8.2</small>', f'<small>{VERSION}</small>')
rep('Tensile Bench v1.8.2 by Ahmed Alsarraf', f'Tensile Bench {VERSION} by Ahmed Alsarraf')

# hero label
rep('<p class="eyebrow">Tensile test logger · Arduino Nano · HX711 load cell · Chrome</p>',
    '<p class="eyebrow"><span class="dot" aria-hidden="true"></span>166 materials and test profiles</p>')

# kickers above each section heading
rep('<h2 id="how-title">How it works</h2>', '<p class="kicker">Four steps</p>\n      <h2 id="how-title">How it works</h2>')
rep('<h2 id="features-title">What you get</h2>', '<p class="kicker">Built for the bench</p>\n        <h2 id="features-title">What you get</h2>')
rep('<h2 id="hardware-title">What you need</h2>', '<p class="kicker">Parts list</p>\n      <h2 id="hardware-title">What you need</h2>')
rep('<h2 id="faq-title">Questions</h2>', '<p class="kicker">Before you build</p>\n      <h2 id="faq-title">Questions</h2>')
rep('<h2 id="cta-title">', '<p class="kicker">Free and open source, MIT licence</p>\n        <h2 id="cta-title">')

# numbered steps
for i in range(1, 5):
    rep(f'<p class="step-no" aria-hidden="true">Step {i}</p>', f'<p class="step-no" aria-hidden="true">0{i}</p>')
rep('<p>Choose Record test, then start the motor on its own controller. Stop the motor and choose End recording. Peak force and stress stay on screen.</p>',
    '<p>Choose Record test, then start the motor on its own controller. A sustained force drop ends recording with auto stop. Stop the motor. Inspect the specimen and select Save review.</p>')
rep('<span class="mini-key mk-end">End recording</span>', '<span class="mini-key mk-end">Auto stop</span>')

# stats band after the hero
rep('''  </section>

  <section class="section surface" id="results"''', '''  </section>

  <section class="stats" aria-label="Measured on this bench">
    <dl class="wrap stats-grid">
      <div class="stat held"><dd>%%ST_PEAKF%%<small>N</small></dd><dt>Highest peak force, flat test 1</dt></div>
      <div class="stat"><dd>%%ST_STRESS%%<small>MPa</small></dd><dt>Mean peak stress, flat series (n = 3)</dt></div>
      <div class="stat"><dd>%%RATIO%%</dd><dt>Upright ÷ flat strength, same filament</dt></div>
      <div class="stat"><dd>%%ST_RATE%%<small>/s</small></dd><dt>Force readings a second over USB</dt></div>
    </dl>
  </section>

  <section class="section surface" id="results"''')

# feature cards with icons
ICO = {
 'stop': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h3l3-10 3 6 2-3h1"/><path d="M16 11l1 0"/><rect x="17" y="13" width="5" height="5" rx="1" fill="currentColor" stroke="none"/></svg>',
 'pin': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M3 13h18M3 17h12"/></svg>',
 'stats': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/></svg>',
 'compare': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19c4-1 6-12 10-12 3 0 4 6 8 6"/><path d="M3 19c3 0 5-7 8-7 3 0 5 4 10 4" opacity=".55"/></svg>',
 'map': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16h16"/><circle cx="9" cy="14" r="1.6"/><circle cx="13" cy="10" r="1.6"/><circle cx="18" cy="7" r="1.6"/><path d="M13 7v6M18 5v4"/></svg>',
 'file': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h4"/></svg>',
 'cert': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M8 7h8M8 10h8M8 14c2-3 3 1 5-2 1-1 2 1 3 0"/><path d="M8 18h4"/></svg>',
 'lock': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3M12 14v3"/></svg>',
}
NEW = '<span class="tag-new">New</span>'
feats = [
 ('stop', 'Auto stop after the break' + NEW, 'Once force passes 20 N, recording ends when it stays below 10 % of the peak for 1 s. It only reads the samples, so peak force, stress and time are exactly as measured.'),
 ('compare', 'XY against Z strength' + NEW, 'Pair a flat series with an upright one printed the same way and read the strength retention, here 78.4 % (95 % CI 76.2–80.7 %), with a Welch t-test. It prints on the report too.'),
 ('stats', 'Statistics in every table', 'Each series ends in Mean, SD and CV rows. Series split by material, brand, colour, printer, orientation, print profile, nozzle and spool, so different settings never average together.'),
 ('compare', 'Compare pulls', 'Overlay any tests, aligned at rising force, at peak or at recording start. Hover or tap a curve to read its time, force and stress.'),
 ('map', 'Property map', 'One point per series, on the axes you choose: strength, strength per weight (σ/ρ, beam and panel indices for lightweight parts), nozzle temperature, layer height, infill and more, with ±1 SD bars.'),
 ('file', 'Settings from your slicer', 'Load a 3MF project from Bambu Studio, OrcaSlicer or PrusaSlicer to fill in the material, printer and print settings. The file is read in the browser.'),
 ('cert', 'A certificate for every pull', 'An A4 report with a report number, specimen preparation, results with statistics, the curve on graph paper, test conditions and sign-off boxes.'),
 ('lock', 'Your data stays on your PC', 'Results live in the browser and in a folder beside the launcher, with the newest 30 snapshots kept as backups. Export any test as CSV.'),
]
old_feats = re.search(r'<div class="feats">.*?</div>\n      </div>\n      <figure class="cert-fig">', h, re.S)
assert old_feats
new_feats = '<div class="feats">\n' + '\n'.join(
    f'          <div class="feat"><span class="ico" aria-hidden="true">{ICO[i]}</span><h3>{t}</h3><p>{p}</p></div>' for i, t, p in feats) + '\n        </div>\n      </div>\n      <figure class="cert-fig">'
h = h.replace(old_feats.group(0), new_feats)

# FAQ: the motor question
rep('<details><summary>Can I use my own pulling frame?</summary>',
    '<details><summary>Does auto stop stop the motor?</summary><p>No. It ends the recording and saves the test; the motor keeps running on its own controller until you stop it. Untick “Stop recording after the break” for materials that neck and sag slowly, such as TPU.</p></details>\n        <details><summary>Can I use my own pulling frame?</summary>')
rep('Start recording before the grips move, and end it after the motor stops.</p>',
    'Start recording before the grips move. Auto stop ends it after the break, or choose End recording yourself.</p>')

# ---------------------------------------------------------------- data
d = json.load(open(TESTS, encoding='utf-8'))
pulls = []
for t in sorted(d['tests'], key=lambda t: (t['run']['orientation'] != 'Flat', t['run']['testNo'])):
    r = t['run']
    if (r['status'] != 'Completed' or r.get('excluded') or r.get('sampleGap')
            or r.get('source') == 'demo' or not (r.get('peakN') or 0) > 0
            or (r.get('fracture') is not None and (r['fracture'] not in ('gauge', 'layer')
                or not 0 < (r.get('minPeak') or 0) <= r['peakN'] or len(t['rows']) < 2))):
        continue
    rows = t['rows']
    T = [x[1] / 1000 for x in rows]; F = [x[3] for x in rows]
    tc = None
    for i in range(1, len(F)):
        if F[i-1] < 2 <= F[i]:
            tc = T[i-1] + (2 - F[i-1]) / (F[i] - F[i-1]) * (T[i] - T[i-1]); break
    if tc is None:
        continue
    pulls.append(dict(o=r['orientation'], n=r['testNo'], area=r['area'], id=r['id'], date=r['date'], run=r,
                      t=[round(x, 3) for x in T], f=[round(x, 2) for x in F],
                      peakN=r['peakN'], stress=r['peakN'] / r['area'], tpk=r['peakMs'] / 1000 - tc, tc=tc,
                      rate=(len(T) - 1) / (T[-1] - T[0])))
assert len(pulls) == 6, len(pulls)
data_js = json.dumps([{k: p[k] for k in ('o', 'n', 'area', 't', 'f')} for p in pulls], separators=(',', ':'))

def grp(o): return [p for p in pulls if p['o'] == o]
def mean(v): return st.mean(v)
def sd(v): return st.stdev(v)
flat, up = grp('Flat'), grp('Upright')
fm, um = mean([p['stress'] for p in flat]), mean([p['stress'] for p in up])
ratio = um / fm
flat1 = next(p for p in flat if p['n'] == 1)
rate = mean([p['rate'] for p in pulls])

def fx(v, dgt): return f'{v:.{dgt}f}'.replace('-', '−')

fill = {
 '%%DOWNLOAD%%': REPO + '/archive/refs/heads/main.zip',
 '%%REPO%%': REPO,
 '%%README%%': REPO + '#readme',
 '%%LICENSE%%': REPO + '/blob/main/LICENSE',
 '%%DATA%%': data_js,
 '%%PCT_LOWER%%': str(round((1 - ratio) * 100)),
 '%%PCT_HELD%%': str(round(ratio * 100)),
 '%%RATIO%%': f'{ratio:.2f}',
 '%%UP_MEAN%%': fx(um, 2), '%%FLAT_MEAN%%': fx(fm, 2),
 '%%HERO_LAST%%': fx(flat1['f'][-1], 1), '%%HERO_PEAK%%': fx(flat1['peakN'], 1),
 '%%HERO_STRESS%%': fx(flat1['stress'], 2), '%%HERO_TIME%%': fx(flat1['t'][-1], 1),
 '%%HERO_SR%%': f'Final reading: peak {flat1["peakN"]:.1f} N, {flat1["stress"]:.2f} MPa.',
 '%%ST_PEAKF%%': fx(flat1['peakN'], 1), '%%ST_STRESS%%': fx(fm, 2), '%%ST_RATE%%': fx(rate, 1),
}

# ---------------------------------------------------------------- static SVGs (no-JS fallback; JS redraws)
def poly(pts): return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in pts)
def hero_svg():
    w, hh, l, r, t, b = 800, 450, 52, 14, 14, 30
    X = lambda v: l + v / 18 * (w - l - r); Y = lambda v: hh - b - v / 300 * (hh - t - b)
    g = ''.join(f'<line x1="{X(v):.1f}" x2="{X(v):.1f}" y1="{t}" y2="{hh-b}" stroke="#1b2a3d"/>' for v in range(0, 19, 3))
    g += ''.join(f'<line x1="{l}" x2="{w-r}" y1="{Y(v):.1f}" y2="{Y(v):.1f}" stroke="#1b2a3d"/>' for v in range(0, 301, 50))
    p = poly([(X(a), Y(c)) for a, c in zip(flat1['t'], flat1['f'])])
    return (f'<svg viewBox="0 0 {w} {hh}" role="img" aria-label="Force against time for flat test 1, peaking at {flat1["peakN"]:.1f} N">'
            f'<rect width="{w}" height="{hh}" fill="#050c16"/>{g}<path d="{p}" fill="none" stroke="#5ab4ff" stroke-width="2.25"/></svg>')
def proof_svg():
    w, hh, l, r, t, b = 800, 480, 58, 16, 16, 30
    xmax = 16
    X = lambda v: l + v / xmax * (w - l - r); Y = lambda v: hh - b - v / 60 * (hh - t - b)
    out = ''
    for p in pulls:
        pts = [(X(a - p['tc']), Y(c / p['area'])) for a, c in zip(p['t'], p['f']) if a > p['tc'] and a - p['tc'] <= xmax]
        out += f'<path d="{poly(pts)}" fill="none" stroke="{"#0b62b0" if p["o"]=="Flat" else "#b45d00"}" stroke-width="2"/>'
    return f'<svg viewBox="0 0 {w} {hh}" role="img" aria-label="Stress against time for six pulls: three flat, three upright. The table beside it lists every value."><rect width="{w}" height="{hh}" fill="#fff"/>{out}</svg>'
fill['%%HERO_SVG%%'] = hero_svg()
fill['%%PROOF_SVG%%'] = proof_svg()

# ---------------------------------------------------------------- series table
def series_rows(o, ps, swatch, label):
    s = [p['stress'] for p in ps]; f = [p['peakN'] for p in ps]; tp = [p['tpk'] for p in ps]
    out = f'<tbody><tr class="grp"><th colspan="4" scope="rowgroup"><span class="swatch" style="background:var({swatch})"></span>{o} <span class="dir">· {label}</span></th></tr>'
    for p in ps:
        out += f'<tr><th scope="row">Test {p["n"]}</th><td>{p["peakN"]:.1f}</td><td>{p["stress"]:.2f}</td><td>{p["tpk"]:.2f}</td></tr>'
    out += f'<tr class="stat first"><th scope="row">Mean</th><td>{mean(f):.1f}</td><td>{mean(s):.2f}</td><td>{mean(tp):.2f}</td></tr>'
    out += f'<tr class="stat"><th scope="row">SD</th><td>{sd(f):.1f}</td><td>{sd(s):.2f}</td><td>{sd(tp):.2f}</td></tr>'
    out += f'<tr class="stat"><th scope="row">CV</th><td>{sd(f)/mean(f)*100:.1f} %</td><td>{sd(s)/mean(s)*100:.1f} %</td><td>{sd(tp)/mean(tp)*100:.1f} %</td></tr></tbody>'
    return out
fill['%%SERIES_TABLE%%'] = ('<div style="overflow-x:auto"><table class="series"><caption>Peak values per pull</caption>'
    '<thead><tr><th scope="col">Pull</th><th scope="col">Force, N</th><th scope="col">Stress, MPa</th><th scope="col">To peak, s</th></tr></thead>'
    + series_rows('Flat', flat, '--trace-1', 'along the layers') + series_rows('Upright', up, '--trace-2', 'across the layers') + '</table></div>')

# ---------------------------------------------------------------- certificate (report number as the bench makes it)
def fnv1a(s):
    x = 0x811c9dc5
    for b in s.encode('utf-8'):
        x ^= b; x = (x * 0x01000193) & 0xffffffff
    return x
local = datetime.fromisoformat(flat1['date'].replace('Z', '+00:00')).astimezone(timezone(timedelta(hours=3)))
report_no = f'TB-{local:%Y%m%d}-' + format(fnv1a('|'.join(sorted([flat1['id']]))), '08X')[-4:]
pr = flat1['run']['print']
def cert_curve():
    w, hh = 600, 260
    X = lambda v: 30 + v / 18 * (w - 40); Y = lambda v: hh - 22 - v / 300 * (hh - 34)
    g = ''.join(f'<line x1="{X(v):.1f}" x2="{X(v):.1f}" y1="12" y2="{hh-22}" stroke="{"#c9d3dc" if v % 3 == 0 else "#eef1f4"}"/>' for v in range(0, 19))
    g += ''.join(f'<line x1="30" x2="{w-10}" y1="{Y(v):.1f}" y2="{Y(v):.1f}" stroke="{"#c9d3dc" if v % 50 == 0 else "#eef1f4"}"/>' for v in range(0, 301, 10))
    lab = ''.join(f'<text x="{X(v):.1f}" y="{hh-6}" font-size="11" text-anchor="middle" fill="#505a64" font-family="Bahnschrift,Segoe UI,sans-serif">{v}</text>' for v in range(0, 19, 3))
    lab += ''.join(f'<text x="24" y="{Y(v)+4:.1f}" font-size="11" text-anchor="end" fill="#505a64" font-family="Bahnschrift,Segoe UI,sans-serif">{v}</text>' for v in range(0, 301, 100))
    p = poly([(X(a), Y(c)) for a, c in zip(flat1['t'], flat1['f'])])
    return f'<svg viewBox="0 0 {w} {hh}" aria-hidden="true"><rect width="{w}" height="{hh}" fill="#fff"/>{g}{lab}<path d="{p}" fill="none" stroke="#15181b" stroke-width="1.6"/></svg>'
cells = [('Material', 'PETG-CF'), ('Brand', 'TINMORRY'), ('Colour', 'Black'), ('Printer', 'Bambu Lab H2S'),
         ('Orientation', 'Flat'), ('Section', f'{flat1["area"]:g} mm²'), ('Start load', '2 N'), ('Date', f'{local.day} {local:%b %Y}')]
prep = [('Nozzle', f'{pr["nozzleC"]} °C'), ('Bed', f'{pr["bedC"]} °C'), ('Layer', f'{pr["layerMm"]:.2f} mm'), ('Nozzle Ø', f'{pr["nozzleMm"]} mm'),
        ('Walls', str(pr['walls'])), ('Infill', f'{pr["infillPct"]} %'), ('Fan', f'{pr["fanMinPct"]}–{pr["fanMaxPct"]} %'), ('Annealed', 'No')]
fill['%%CERT%%'] = (
 '<div class="cert" role="img" aria-label="A4 test report for flat test 1: peak force %.1f N, peak stress %.2f MPa.">' % (flat1['peakN'], flat1['stress']) +
 f'<div class="c-head"><img src="assets/logo-72.png" width="36" height="36" alt=""><div><div class="c-title">Tensile test report</div><div class="c-sub">Uniaxial tension · force against time</div></div>'
 f'<div class="c-no">{report_no}<span>Flat · Test 1</span></div></div>'
 '<div class="c-grid">' + ''.join(f'<div><span>{a}</span><b>{b}</b></div>' for a, b in cells) + '</div>'
 '<div class="c-keys">' + f'<div><span>Peak force</span><b>{flat1["peakN"]:.1f} N</b></div><div><span>Peak stress</span><b>{flat1["stress"]:.2f} MPa</b></div><div><span>Time to peak</span><b>{flat1["tpk"]:.2f} s</b></div>' + '</div>'
 '<h4>Specimen preparation</h4><div class="c-prep">' + ''.join(f'<div><span>{a}</span> {b}</div>' for a, b in prep) + '</div>'
 f'<h4>Force (N) against time (s)</h4><div class="c-curve">{cert_curve()}</div>'
 '<div class="c-sign"><div>Tested by</div><div>Checked by</div></div></div>')

# ---------------------------------------------------------------- wiring (step 1)
fill['%%WIRING_SVG%%'] = '''<svg viewBox="0 0 320 210" aria-hidden="true">
<rect class="wire-box" x="10" y="60" width="70" height="90" rx="6"/><text class="wire-t" x="45" y="100" text-anchor="middle">Load</text><text class="wire-t" x="45" y="116" text-anchor="middle">cell</text><text class="wire-m" x="45" y="136" text-anchor="middle">100 kg</text>
<rect class="wire-box" x="122" y="50" width="76" height="110" rx="6"/><text class="wire-t" x="160" y="44" text-anchor="middle">HX711</text>
<text class="wire-m" x="128" y="72">E+</text><text class="wire-m" x="128" y="94">E−</text><text class="wire-m" x="128" y="116">A−</text><text class="wire-m" x="128" y="138">A+</text>
<text class="wire-m" x="192" y="72" text-anchor="end">VCC</text><text class="wire-m" x="192" y="94" text-anchor="end">GND</text><text class="wire-k" x="192" y="116" text-anchor="end">DT</text><text class="wire-k" x="192" y="138" text-anchor="end">SCK</text>
<path class="wire-p" d="M80 68H122M80 90H122M80 112H122M80 134H122"/>
<rect class="wire-box" x="240" y="40" width="70" height="130" rx="6"/><text class="wire-t" x="275" y="34" text-anchor="middle">Nano</text>
<text class="wire-m" x="248" y="72">5V</text><text class="wire-m" x="248" y="94">GND</text><text class="wire-k" x="248" y="116">D5</text><text class="wire-k" x="248" y="138">D4</text>
<path class="wire-p" d="M198 68H240M198 90H240"/><path class="wire-s" d="M198 112H240M198 134H240"/>
<text class="wire-m" x="275" y="190" text-anchor="middle">USB to PC</text><path class="wire-p" d="M275 170V178"/>
</svg>'''

# ---------------------------------------------------------------- icons
fill['%%ICON_THEME%%'] = ('<svg class="sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
                          '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/></svg>')
fill['%%ICON_DL%%'] = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M4 19h16"/></svg>'

for k, v in fill.items():
    assert k in h, k
    h = h.replace(k, v)
left = re.findall(r'%%[A-Z_]+%%', h)
assert not left, left

# ================================================================ v2.0: template palette, icons, Arabic
import pathlib as _pl
HERE_SITE = _pl.Path(__file__).resolve().parent
SITE_V2 = """
/* ===== v2.0: the CriptoKit template palette (#151515, #202020, lime #CBFC01, greys #828282 / #D9D9D9); dark by default ===== */
:root[data-theme="dark"]{
  --chassis:#0f0f0f;--chassis-2:#1a1a1a;--chassis-line:#2c2c2c;--chassis-ink:#ffffff;--chassis-muted:#a3a3a3;
  --chassis-live:#CBFC01;--chassis-signal:#CBFC01;--chassis-signal-hover:#d8ff3a;--on-chassis-signal:#151515;
  --signal:#CBFC01;--signal-hover:#d8ff3a;--on-signal:#151515;--run:#CBFC01;--held:#CBFC01;
  --scope:#101010;--scope-ink:#f2f2f2;--scope-muted:#8c8c8c;--scope-major:#262626;--scope-minor:#1b1b1b;--scope-trace:#CBFC01;
  --tile:#1b1b1b;--tile-ink:#ffffff;--tile-label:#a3a3a3;
  --bg:#151515;--surface:#202020;--surface-alt:#1b1b1b;--surface-top:#262626;
  --line:#2e2e2e;--line-strong:#474747;--ink:#ffffff;--muted:#a3a3a3;
  --accent-ink:#CBFC01;--warn:#FFB020;--live:#CBFC01;
  --plot-bg:#101010;--plot-major:#262626;--plot-minor:#1b1b1b;--plot-ink:#f2f2f2;--plot-muted:#8c8c8c;
  --trace-1:#CBFC01;--trace-2:#4FD1E8;
  --glow:rgba(203,252,1,.16);--card-edge:rgba(255,255,255,.07);--focus:#CBFC01;color-scheme:dark}
:root[data-theme="light"]{
  --chassis:#0f0f0f;--chassis-2:#1a1a1a;--chassis-line:#2c2c2c;--chassis-ink:#ffffff;--chassis-muted:#a3a3a3;
  --chassis-live:#CBFC01;--chassis-signal:#CBFC01;--chassis-signal-hover:#d8ff3a;--on-chassis-signal:#151515;
  --signal:#151515;--signal-hover:#2a2a2a;--on-signal:#CBFC01;--run:#3a7d00;--held:#CBFC01;
  --scope:#101010;--scope-ink:#f2f2f2;--scope-muted:#8c8c8c;--scope-major:#262626;--scope-minor:#1b1b1b;--scope-trace:#CBFC01;
  --tile:#151515;--tile-ink:#ffffff;--tile-label:#a3a3a3;
  --bg:#f4f4f1;--surface:#ffffff;--surface-alt:#f8f8f5;--surface-top:#ededE8;
  --line:#e2e2dc;--line-strong:#b8b8b0;--ink:#151515;--muted:#5c5c5c;
  --accent-ink:#4F6500;--warn:#9a5b00;--live:#3a7d00;
  --plot-bg:#ffffff;--plot-major:#dcdcd5;--plot-minor:#efefea;--plot-ink:#151515;--plot-muted:#5c5c5c;
  --trace-1:#151515;--trace-2:#0E7490;
  --glow:rgba(203,252,1,.22);--card-edge:#e2e2dc;--focus:#151515;color-scheme:light}
.hero{background:radial-gradient(55% 65% at 78% 40%,var(--glow),transparent 70%),var(--chassis)}
.eyebrow{color:#CBFC01;background:rgba(203,252,1,.08);border-color:rgba(203,252,1,.35)}
.eyebrow .dot{background:#CBFC01;box-shadow:0 0 10px rgba(203,252,1,.7)}
.chassis .kicker{color:#CBFC01;background:rgba(203,252,1,.08);border-color:rgba(203,252,1,.35)}
.trace{box-shadow:0 40px 90px -40px rgba(203,252,1,.35),0 2px 8px rgba(0,0,0,.3)}
.key-primary,.chassis .key-primary{background:#CBFC01;border-color:#CBFC01;color:#151515;box-shadow:0 10px 30px -12px rgba(203,252,1,.7)}
.key-primary:hover{background:#d8ff3a;border-color:#d8ff3a}
.tag-new{background:#CBFC01;color:#151515}
.stat.held dd{color:#CBFC01}
::selection{background:#CBFC01;color:#151515}
/* header icons: channel, Instagram, theme, language */
.head-row .icons{display:flex;align-items:center;gap:6px}
.icon-link{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:999px;border:1px solid var(--chassis-line);color:var(--chassis-ink);text-decoration:none;background:transparent;cursor:pointer;font:600 1rem/1 var(--din);padding:0}
.icon-link:hover,.icon-link:focus-visible{background:#CBFC01;border-color:#CBFC01;color:#151515}
.icon-link svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.icon-link svg .fc{fill:currentColor;stroke:none}
@media (max-width:959px){.head-row .icons .ch{display:none}}
.menu .menu-icons{display:flex;gap:8px;padding:12px 0}
/* Arabic: right to left, Arabic face, charts and numbers left to right */
html[lang=ar] body{font-family:"TB Sans","IBM Plex Sans Arabic","Segoe UI",Tahoma,sans-serif}
html[dir=rtl] *{letter-spacing:0!important}
html[dir=rtl] svg,html[dir=rtl] .readout dd,html[dir=rtl] table.series td,html[dir=rtl] .stat dd,html[dir=rtl] .c-curve,html[dir=rtl] code{direction:ltr}
html[dir=rtl] .brand small{margin-left:0;margin-right:6px}
html[dir=rtl] .stat{border-left:0;border-right:1px solid var(--chassis-line);padding:26px 22px 26px 16px}
html[dir=rtl] .stat:nth-child(odd){border-right:0;padding-right:0}
@media (min-width:900px){html[dir=rtl] .stat:nth-child(odd){border-right:1px solid var(--chassis-line);padding-right:22px}html[dir=rtl] .stat:first-child{border-right:0;padding-right:0}}
html[dir=rtl] .stat dd small{margin-left:0;margin-right:5px}
html[dir=rtl] .foot .who{margin-right:0;margin-left:auto}
html[dir=rtl] .caution{border-radius:12px 0 0 12px}
"""
h = h.replace('</style>\n</head>', SITE_V2 + "@font-face{font-family:'TB Sans';font-style:normal;font-weight:400;font-display:swap;src:url(assets/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2) format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200E,U+2010-2011,U+FB50-FDFF,U+FE70-FEFF}\n"
              "@font-face{font-family:'TB Sans';font-style:normal;font-weight:600;font-display:swap;src:url(assets/fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2) format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200E,U+2010-2011,U+FB50-FDFF,U+FE70-FEFF}\n</style>\n</head>", 1)
assert SITE_V2[:40] in h
# one theme and language preference for the bench, the library and this page
assert h.count("'tb-theme'") == 2, h.count("'tb-theme'")
h = h.replace("'tb-theme'", "'tensile-bench/theme'")
h = h.replace('<meta name="theme-color" content="#071222">', '<meta name="theme-color" content="#0f0f0f">')
YT = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><path class="fc" d="M10 8.4v7.2l6-3.6z"/></svg>'
IG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.2 8.3h3l1.7-2.4h6.2l1.7 2.4h3a1.2 1.2 0 0 1 1.2 1.2v8.3a1.2 1.2 0 0 1-1.2 1.2H4.2A1.2 1.2 0 0 1 3 17.8V9.5a1.2 1.2 0 0 1 1.2-1.2z"/><circle cx="12" cy="13.5" r="3.3"/><circle class="fc" cx="17.6" cy="10.9" r=".9"/></svg>'
ICONS = ('<div class="icons"><a class="icon-link ch" href="https://www.youtube.com/@AhmedAlsarraf" target="_blank" rel="noopener" aria-label="YouTube channel: Ahmed Alsarraf" title="YouTube channel: Ahmed Alsarraf">' + YT + '</a>'
         '<a class="icon-link ch" href="https://www.instagram.com/a_alsarraf80s/" target="_blank" rel="noopener" aria-label="Instagram: @a_alsarraf80s" title="Instagram: @a_alsarraf80s">' + IG + '</a>'
         '<button class="icon-link i18n-skip lang-btn" type="button" lang="ar" aria-label="العربية" title="العربية">ع</button></div>\n    ')
old = '<button class="key key-quiet icon-key theme-btn" type="button" aria-label="Switch to dark theme">'
assert h.count(old) == 1
h = h.replace(old, ICONS + old)
oldm = '<button class="key key-quiet theme-btn" type="button" aria-label="Switch to dark theme">'
assert h.count(oldm) == 1
h = h.replace(oldm, '<div class="menu-icons"><a class="icon-link" href="https://www.youtube.com/@AhmedAlsarraf" target="_blank" rel="noopener" aria-label="YouTube channel: Ahmed Alsarraf">' + YT + '</a>'
              '<a class="icon-link" href="https://www.instagram.com/a_alsarraf80s/" target="_blank" rel="noopener" aria-label="Instagram: @a_alsarraf80s">' + IG + '</a>'
              '<button class="icon-link i18n-skip lang-btn" type="button" lang="ar" aria-label="العربية" title="العربية">ع</button></div>\n    ' + oldm)
# language layer (shared with the bench) and the Arabic text of this page
i18n = (HERE_SITE.parent / 'i18n' / 'i18n.js').read_text(encoding='utf-8'); ar = (HERE_SITE / 'ar_site.js').read_text(encoding='utf-8')
h = h.replace('</style>\n</head>', '</style>\n<script>\n' + i18n + '\n' + ar + "\nif(I18N.lang==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl';}\nI18N.start();\n</script>\n</head>", 1)
assert h.count('heroDraw(); drawProof();') == 1
h = h.replace('heroDraw(); drawProof();', """heroDraw(); drawProof();
const langBtns = [...document.querySelectorAll('.lang-btn')];
const syncLang = () => langBtns.forEach(b => { const ar = I18N.lang === 'ar'; b.textContent = ar ? 'EN' : 'ع'; b.lang = ar ? 'en' : 'ar'; const t = ar ? 'English' : 'العربية'; b.setAttribute('aria-label', t); b.title = t; });
langBtns.forEach(b => b.addEventListener('click', () => I18N.setLang(I18N.lang === 'ar' ? 'en' : 'ar')));
document.addEventListener('tb-lang', () => { syncLang(); syncTheme(); heroDraw(); drawProof(); });
syncLang();""")

open(OUT + '/index.html', 'w', encoding='utf-8').write(h)
print('built', len(h), 'bytes; ratio', round(ratio, 3), 'flat mean', round(fm, 2), 'upright mean', round(um, 2), 'report', report_no, 'rate', round(rate, 2))
