"""Sourced extra properties (props_src.json) -> compact JS for the library, plus build-time validation.
Every published value carries a source index into XSRC. A value given as a range on its source is
published as the midpoint, with the range kept as text. The build stops on any failed check."""
import json, re, subprocess, pathlib, tempfile

here = pathlib.Path(__file__).parent
FIELDS = ['cte', 'k', 'cp', 'nu', 'G', 'hb', 'hrc', 'kic', 'fat', 'tmax', 'sol', 'hdt18', 'tg', 'comp']
SPECIAL = {
    'ec3': ('EN 1993-1-1 §3.2.6 (E, G, ν, α) and EN 1993-1-2 (k at 20 °C): Eurocode 3 design values', None),
    'aisc': ('AISC 360 design values (E = 29,000 ksi, G = 11,200 ksi)', None),
}
ETB = {'etb_cte': 'Engineering ToolBox: linear thermal expansion coefficients',
       'etb_k': 'Engineering ToolBox: thermal conductivity of common materials',
       'etb_kpl': 'Engineering ToolBox: thermal conductivity of plastics',
       'etb_pipe': 'Engineering ToolBox: piping materials, expansion coefficients',
       'etb_tp': 'Engineering ToolBox: thermoplastics, physical properties'}
NAMED = {'victrex': 'Victrex PEEK 450G datasheet', 'netzsch': 'NETZSCH polymer database: silicone rubber (Q)',
         'diab': 'Diab Divinycell H datasheet'}
# fields that came from a second page of the same material
URL2_FIELDS = {'cu110': {'tmax', 'sol', 'cp', 'k', 'cte'}, 'tigr2': {'tmax', 'cp', 'k', 'cte'}, 'h80': {'tmax'}}
OVR = {('in718', f): 'https://www.makeitfrom.com/compare/Nickel-Alloy-625-N06625-NA21/Nickel-Alloy-718-N07718-NA51' for f in ('cp', 'k', 'cte')}
OVR[('az91', 'cte')] = 'https://www.makeitfrom.com/compare/AZ91D-M11916-Magnesium/512.0-512.0-F-formerly-B514.0-SG42A-A05120-Cast-Aluminum'
RANGE_ONLY = {'r_fat': 'fat'}          # a range too wide to reduce to one number (all tempers)
RANGE_MID = {'r_hb': 'hb'}
LIMITS = {'cte': (-2, 400), 'k': (0.01, 500), 'cp': (100, 3000), 'nu': (0.0, 0.5), 'G': (0.001, 300), 'hb': (1, 1000),
          'hrc': (1, 70), 'kic': (0.05, 250), 'fat': (1, 2000), 'tmax': (-50, 2000), 'sol': (50, 3500),
          'hdt18': (20, 450), 'tg': (-150, 450), 'comp': (0.1, 5000)}


def label(url):
    if 'makeitfrom.com/compare/' in url:
        a, b = url.rstrip('/').split('/compare/')[1].split('/')[:2]
        return 'MakeItFrom: ' + short(a) + ' vs ' + short(b)
    if 'makeitfrom.com' in url:
        return 'MakeItFrom: ' + short(url.rstrip('/').split('/')[-1])
    if 'lbl.gov' in url:
        return 'Diab Divinycell H datasheet (older edition, via LBNL)'
    if 'revchem.com' in url:
        return 'Diab Divinycell H datasheet'
    return url


def short(slug):
    s = slug.replace('-', ' ')
    s = re.sub(r'\b(UNS|SAE AISI|ASTM)\b ?', '', s)
    return s.strip()


def eng_json():
    js = (here / 'eng.js').read_text(encoding='utf-8') + '\n' + (here / 'eng2.js').read_text(encoding='utf-8')
    js += '\nprocess.stdout.write(JSON.stringify({ENG,ENG_FAMS,SRC,SRC_URL}));'
    with tempfile.TemporaryDirectory() as td:
        p = pathlib.Path(td) / 'e.js'
        p.write_text(js, encoding='utf-8')
        return json.loads(subprocess.run(['node', str(p)], capture_output=True, text=True, check=True).stdout)


def fil_json(html):
    m = re.search(r'\nconst M = \[(.*?)\n\];\n\nconst EXT', html, re.S)
    assert m, 'filament array not found'
    with tempfile.TemporaryDirectory() as td:
        p = pathlib.Path(td) / 'm.js'
        p.write_text('const M=[' + m.group(1) + '];process.stdout.write(JSON.stringify(M));', encoding='utf-8')
        return json.loads(subprocess.run(['node', str(p)], capture_output=True, text=True, check=True).stdout)


def build(html):
    props = json.loads((here / 'props_src.json').read_text(encoding='utf-8'))
    E = eng_json()
    eng = {e['id']: e for e in E['ENG']}
    errs = []
    # ---- main data: strength order, ranges ----
    for e in E['ENG']:
        i = e['id']
        for a, b in (('ys', 'uts'), ('ysMin', 'utsMin')):
            if e.get(a) is not None and e.get(b) is not None and e[a] > e[b] * 1.0001:
                errs.append(f'{i}: {a} {e[a]} > {b} {e[b]}')
        for a, b in (('uts', 'utsMin'), ('ys', 'ysMin')):
            if e.get(a) is not None and e.get(b) is not None and e[a] < e[b]:
                errs.append(f'{i}: typical {a} {e[a]} below specification minimum {e[b]}')
        if not (0.01 <= e['rho'] <= 25): errs.append(f'{i}: density {e["rho"]}')
        if not (1e-4 <= e['E'] <= 1000): errs.append(f'{i}: E {e["E"]}')
        if e.get('elong') is not None and not (0 <= e['elong'] <= 1000): errs.append(f'{i}: elongation {e["elong"]}')
        if not (e.get('uts') or e.get('utsMin')): errs.append(f'{i}: no strength')
        for s in e['src']:
            if s not in E['SRC']: errs.append(f'{i}: unknown source key {s}')
    # ---- printed filaments ----
    for m in fil_json(html):
        i = m['id']
        if not (m['tLo'] <= m['tensile'] <= m['tHi']): errs.append(f'filament {i}: tensile {m["tensile"]} outside {m["tLo"]}-{m["tHi"]}')
        if not (0 < m['zRatio'] <= 1): errs.append(f'filament {i}: zRatio {m["zRatio"]}')
        if not (0.5 <= m['density'] <= 2.5): errs.append(f'filament {i}: density {m["density"]}')
        if not (1 <= m['modulus'] <= 60000): errs.append(f'filament {i}: modulus {m["modulus"]} MPa')
        if m.get('hdt') and not (20 <= m['hdt'] <= 450): errs.append(f'filament {i}: HDT {m["hdt"]}')
    # ---- sourced extras ----
    srcs, sidx = [], {}

    def S(lab, url):
        k = (lab, url)
        if k not in sidx:
            sidx[k] = len(srcs)
            srcs.append({'l': lab, 'u': url})
        return sidx[k]

    out = {}
    for i, p in props.items():
        if i.startswith('_'):
            continue
        if i not in eng:
            errs.append(f'props_src: {i} is not a library material'); continue
        rec = {}

        def src_for(f):
            if p.get('s_' + f):
                k = p['s_' + f]; return S(ETB[k], props['_etb'][k])
            if (i, f) in OVR:
                return S(label(OVR[(i, f)]), OVR[(i, f)])
            if p.get('src2') == 'aisc' and f in ('G', 'nu'):
                return S(*SPECIAL['aisc'])
            if f in URL2_FIELDS.get(i, ()) and p.get('url2'):
                return S(label(p['url2']), p['url2'])
            if p.get('src') in SPECIAL:
                return S(*SPECIAL[p['src']])
            if p.get('src') in NAMED:
                return S(NAMED[p['src']], p.get('url'))
            if p.get('url'):
                return S(label(p['url']), p['url'])
            errs.append(f'{i}.{f}: no source'); return None

        vals = dict(p)
        if 'tm' in vals and 'sol' not in vals:
            vals['sol'] = vals['tm']
        for lo in ('kic', 'nu'):
            if vals.get(lo + '_lo') is not None:
                a, b = vals[lo + '_lo'], vals[lo + '_hi']
                vals[lo] = round((a + b) / 2, 3); vals['r_' + lo] = f'{a}–{b}'
        for rk, f in RANGE_MID.items():
            if vals.get(rk):
                a, b = [float(x) for x in vals[rk].split('-')]
                vals[f] = round((a + b) / 2); vals['r_' + f] = f'{a:g}–{b:g}'
        for f in FIELDS:
            v = vals.get(f)
            rng = vals.get('r_' + f)
            if v is None:
                rk = [k for k, ff in RANGE_ONLY.items() if ff == f and vals.get(k)]
                if rk:
                    rec[f] = [None, src_for(f), vals[rk[0]].replace('-', '–')]
                continue
            lo_, hi_ = LIMITS[f]
            if not (lo_ <= v <= hi_):
                errs.append(f'{i}.{f} = {v} outside {lo_}..{hi_}')
            s = src_for(f)
            item = [v, s]
            if rng:
                item.append(str(rng).replace('-', '–').split(' (')[0])
            rec[f] = item
        # consistency: shear modulus against E and Poisson's ratio from the library's own E
        if rec.get('G') and rec.get('nu') and rec['G'][0] and rec['nu'][0]:
            Gc = eng[i]['E'] / (2 * (1 + rec['nu'][0]))
            if abs(rec['G'][0] / Gc - 1) > 0.20:
                errs.append(f'{i}: G {rec["G"][0]} vs E/(2(1+ν)) = {Gc:.1f} (>20% apart)')
        if rec.get('sol') and rec.get('tmax') and rec['sol'][0] and rec['tmax'][0] and rec['sol'][0] <= rec['tmax'][0]:
            errs.append(f'{i}: melting onset {rec["sol"][0]} not above max service temperature {rec["tmax"][0]}')
        if rec:
            out[i] = rec
    if errs:
        raise SystemExit('DATA CHECK FAILED\n  ' + '\n  '.join(errs))
    js = 'const XSRC=' + json.dumps(srcs, ensure_ascii=False, separators=(',', ':')) + ';\n' + \
         'const ENGX=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
    stats = {'materials': len(out), 'values': sum(len(r) for r in out.values()), 'sources': len(srcs),
             'eng': len(E['ENG'])}
    return js, stats


if __name__ == '__main__':
    html = (here / 'library.html').read_text(encoding='utf-8')
    js, st = build(html)
    print(st)
