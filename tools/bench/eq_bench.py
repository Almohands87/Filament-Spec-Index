"""v1.9.2 bench: visual 'Calibration and equations' tab.
Diagrams come from ../lib/eqviz.js (the same file the library's calculators use), rendered once with Node and inlined.
Worked examples are the 2 Dec 2026 PETG-CF pulls in tests.json (computed in the analysis kernel; values below)."""
import json, pathlib, subprocess, sys
here = pathlib.Path(__file__).parent
LIB = next(d for d in (here.parent / 'lib', here.parent / 'library') if (d / 'eqviz.js').exists())
EQV = LIB / 'eqviz.js'
CSS = (LIB / 'eqviz.css').read_text(encoding='utf-8')

js = EQV.read_text(encoding='utf-8') + r'''
const out={};
for(const n of ['counts','force','calib','band','area','stress','rate','peak','autostop','align','mean','stats','retention','weight','sections','axial','buckling','torsion','thermal','hang','combined','wiring']) out[n]=EV[n]();
out.axialc=EV.axial(true);
for(const bc of ['cpt','cudl','spt','sudl']) out['beam_'+bc]=EV.beam(bc,true);
process.stdout.write(JSON.stringify(out));'''
F = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)


def card(fig, title, formula, text='', ex='', sym=None, cls='', anchor=''):
    s = f'<article class="eqc {cls}"{(" id=" + chr(34) + anchor + chr(34)) if anchor else ""}><div class="eqfig">{F[fig] if fig else ""}</div><h4>{title}</h4>'
    s += f'<p class="formula">{formula}</p>'
    if sym:
        s += '<dl class="sym">' + ''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a, b in sym) + '</dl>'
    if text:
        s += f'<p>{text}</p>'
    if ex:
        s += f'<p class="ex"><b>Your pull.</b> {ex}</p>' if not ex.startswith('!') else f'<p class="ex"><b>Example.</b> {ex[1:]}</p>'
    return s + '</article>'


R = lambda v: f'<span class="res">{v}</span>'
ch1 = [
    card('counts', 'Load cell, HX711 and tare', 'C₀ = trunc[(Σ C<sub>j</sub>) / 16]',
         'The HX711 turns the bridge voltage of the load cell into a 24-bit count. At tare, with the grips unloaded, the logger averages 16 counts and keeps the whole-number part as the offset C₀.',
         'flat test 1 was tared at C₀ = 7 822 counts.', [('C', 'raw count under load'), ('C₀', 'tare offset, counts')]),
    card('force', 'Counts to force', 'm = (C − C₀) / K<br>F = m × g₀',
         'K is the signed calibration factor in counts per kilogram (<code>COUNTS_PER_KG</code> in the sketch). g₀ = 9.80665 m/s² is standard gravity. Positive force is tension.',
         'at its peak sample, (1 291 661 − 7 822) / 44 250 = 29.013 kg, × 9.80665 = ' + R('284.52 N') + '.',
         [('m', 'mass equivalent, kg'), ('F', 'force, N')]),
    card('calib', 'Calibration factor', 'F<sub>ref</sub> = m<sub>ref</sub> × g₀<br>K<sub>new</sub> = K<sub>old</sub> × F<sub>displayed</sub> / F<sub>ref</sub>',
         'Tare unloaded, then hang a known mass in line with the force axis. If the display reads low, K is too large, and the ratio brings it down by the same proportion. Upload the new K, tare again and check at more loads.',
         '!a 1.000 kg reference (9.80665 N) that reads 9.62 N gives K<sub>new</sub> = 44 250 × 9.62 / 9.80665 = ' + R('43 408 counts/kg') + '.'),
    card('band', 'Live zero band', 'F<sub>display</sub> = 0 when |F| ≤ b',
         'Only the live readout is affected. Every signed sample is stored and plotted, and peaks and stresses use the stored values. b = 0 shows every reading.'),
    card('area', 'Specimen area', 'A₀ = w₀ × h₀',
         'Width and thickness of the gauge section, measured before the pull. Engineering stress keeps this original area for the whole test, even after the specimen narrows. New tests start at 5.2 mm².',
         'your PETG-CF coupons were entered as A₀ = ' + R('5.2 mm²') + '.'),
    card('stress', 'Engineering stress', 'σ = F / A₀ &nbsp;(1 N/mm² = 1 MPa)<br>Δσ = ΔF / A₀',
         'The same force passes through every cross-section of the gauge length, so stress is force per original area. A force tolerance ΔF becomes a stress tolerance ΔF / A₀.',
         '284.52 N / 5.2 mm² = ' + R('54.72 MPa') + '; a ±0.05 N reading tolerance is ±0.010 MPa.'),
]
ch2 = [
    card('rate', 'Time and sampling rate', 't<sub>i</sub> = (T<sub>i</sub> − T<sub>start</sub>) / 1000<br>f = (N − 1) / (t<sub>last</sub> − t<sub>first</sub>)',
         'T is the logger clock in milliseconds, t is in seconds and N is the number of recorded samples.',
         'flat test 1 recorded 167 samples from 0.048 s to 16.930 s: f = 166 / 16.882 s = ' + R('9.83 samples/s') + ', one every 0.10 s.'),
    card('peak', 'Peak force and peak stress', 'F<sub>p</sub> = max(F<sub>i</sub>) &nbsp; σ<sub>p</sub> = max(σ<sub>i</sub>)<br>t<sub>p</sub> = time of that sample on the pull clock',
         'The pull clock starts where the force first rises through “Start pull clock at” (2 N by default), found as in <a href="#eq-align">Aligned time</a>, so slack before the pull does not count.',
         'flat test 1 peaked at ' + R('284.52 N') + ' (' + R('54.72 MPa') + ') at 14.387 s on the recording; the 2 N crossing was at 1.553 s, so t<sub>p</sub> = ' + R('12.83 s') + '.'),
    card('autostop', 'Stop recording after the break', 'armed once F<sub>p</sub> ≥ 20 N<br>stop when F &lt; 0.10 F<sub>p</sub> for 1.0 s',
         'Auto-stop only ends the recording. It never edits samples, so peak, stress and time are what was measured. Untick “Stop recording after the break” for specimens that keep a high force after failure.',
         'with a 284.5 N peak the threshold is ' + R('28.5 N') + '.'),
    card('align', 'Aligned time', 't′ = t − t<sub>r</sub><br>t<sub>r</sub> = t<sub>a</sub> + (F<sub>ref</sub> − F<sub>a</sub>)(t<sub>b</sub> − t<sub>a</sub>) / (F<sub>b</sub> − F<sub>a</sub>)',
         'To overlay pulls, each curve is shifted so that its reference point sits at t′ = 0: the first rising crossing of the reference force (interpolated between the samples a and b either side of it), the peak, or the recording start. Earlier samples get negative times.',
         'flat test 1 crosses 2 N between 1.472 s (0.330 N) and 1.573 s (2.402 N): t<sub>r</sub> = 1.472 + 1.670 × 0.101 / 2.072 = ' + R('1.553 s') + '.', anchor='eq-align'),
    card('mean', 'Average filament curve', 'F̄(t′) = Σ F<sub>j</sub>(t′) / n<br>σ̄(t′) = Σ σ<sub>j</sub>(t′) / n',
         'Each aligned specimen is interpolated at common times, and a point is drawn only where every included specimen has data. The table averages the individual peaks separately; that is not the peak of the average curve.'),
]
ch3 = [
    card('stats', 'Series mean, SD and CV', 'x̄ = Σ x<sub>j</sub> / n<br>s = √[Σ (x<sub>j</sub> − x̄)² / (n − 1)] &nbsp; CV = s / x̄ × 100 %',
         'x is the peak force or peak stress of each included, completed specimen; each stress uses that specimen’s own A₀. s needs at least two specimens.',
         'flat PETG-CF 54.72, 53.58 and 54.25 MPa: x̄ = ' + R('54.18 MPa') + ', s = ' + R('0.57 MPa') + ', CV = ' + R('1.05 %') + '.'),
    card('retention', 'XY against Z', 'R = x̄<sub>Z</sub> / x̄<sub>XY</sub> &nbsp; reduction = 1 − R &nbsp; XY advantage = 1/R − 1<br>'
         't = (x̄<sub>XY</sub> − x̄<sub>Z</sub>) / √(v<sub>XY</sub> + v<sub>Z</sub>), &nbsp;v = s²/n<br>'
         'ν = (v<sub>XY</sub> + v<sub>Z</sub>)² / [v<sub>XY</sub>²/(n<sub>XY</sub> − 1) + v<sub>Z</sub>²/(n<sub>Z</sub> − 1)]<br>'
         '95 % CI of R: roots of (x̄<sub>XY</sub>² − t*² v<sub>XY</sub>) R² − 2 x̄<sub>XY</sub> x̄<sub>Z</sub> R + (x̄<sub>Z</sub>² − t*² v<sub>Z</sub>) = 0',
         'Welch’s t-test compares the two means without assuming equal spread; ν is the Welch–Satterthwaite degrees of freedom and t* = t<sub>0.975</sub>(ν). The ratio’s interval comes from Fieller’s method and is not symmetric.',
         'upright 42.48 MPa against flat 54.18 MPa: R = ' + R('78.4 %') + ' (95 % CI 76.2–80.7 %), reduction 21.6 %, flat 27.5 % stronger; t = 24.1, ν = 3.98, p = 1.8 × 10⁻⁵.'),
    card('weight', 'Strength per weight', 'tie: σ / ρ &nbsp; beam: σ<sup>2/3</sup> / ρ &nbsp; panel: σ<sup>1/2</sup> / ρ',
         'For the same load and span, the lightest tie, beam (free section size) or panel (free thickness) is made from the material with the highest index. ρ is the typical filament density from the library, assumed and not measured.',
         'flat PETG-CF, 54.18 MPa and ρ = 1.30 g/cm³: ' + R('41.7 kN·m/kg') + ', ' + R('11.0') + ' and ' + R('5.66') + '.'),
]
beam = ('<article class="eqc wide"><h4>Beam bending</h4><div class="beamcases">' + ''.join(
    f'<figure><div class="eqfig">{F["beam_" + k]}</div><figcaption>{cap}</figcaption><p class="formula">{fm}</p></figure>' for k, cap, fm in (
        ('cpt', 'Cantilever, load at the free end', 'M = F L &nbsp; δ = F L³ / (3 E I)'),
        ('cudl', 'Cantilever, uniform load F in total', 'M = F L / 2 &nbsp; δ = F L³ / (8 E I)'),
        ('spt', 'Simply supported, load at the centre', 'M = F L / 4 &nbsp; δ = F L³ / (48 E I)'),
        ('sudl', 'Simply supported, uniform load F in total', 'M = F L / 8 &nbsp; δ = 5 F L³ / (384 E I)'))) +
    '</div><p class="formula">σ = M c / I &nbsp; SF = σ<sub>y</sub> / σ</p><p>M is the largest bending moment, at the wall for a cantilever and at mid-span for a simply supported beam; δ is the largest deflection. Valid for slender beams (span at least about 10 × depth) with small deflections; transverse shear and local buckling are not included.</p>'
    '<p class="ex"><b>Example.</b> steel cantilever, 20 × 40 mm, 1 m, 1 kN at the end, E = 200 GPa: σ = ' + R('187.5 MPa') + ', δ = ' + R('15.6 mm') + '.</p></article>')
ch4 = [
    card('sections', 'Cross-sections', 'rectangle: A = b h, I = b h³ / 12, c = h / 2<br>round: A = π d² / 4, I = π d⁴ / 64, J = π d⁴ / 32<br>tube: d<sub>i</sub> = D − 2t, A = π (D² − d<sub>i</sub>²) / 4, I = π (D⁴ − d<sub>i</sub>⁴) / 64, J = 2 I',
         'I is the second moment of area about the dashed neutral axis, J the polar moment, c the distance from that axis to the outer fibre.'),
    card('axial', 'Axial member', 'σ = F / A &nbsp; ε = σ / E<br>ΔL = F L / (A E) &nbsp; m = ρ A L &nbsp; SF = σ<sub>y</sub> / |σ|',
         'Uniform stress away from holes, threads and fillets; apply a stress-concentration factor there.',
         '!Ø10 mm steel bar, 1 m long, 10 kN, E = 200 GPa: σ = ' + R('127.3 MPa') + ', ΔL = ' + R('0.64 mm') + '.'),
    card('buckling', 'Buckling in compression (Euler)', 'P<sub>cr</sub> = π² E I<sub>min</sub> / (K L)²<br>KL / r, &nbsp;r = √(I<sub>min</sub> / A) &nbsp; SF = P<sub>cr</sub> / |F|',
         'K sets the effective length from the end conditions. Valid for straight, slender, elastic columns; short columns yield, or follow Johnson’s formula, first.',
         '!Ø10 × 500 mm steel rod, pinned at both ends: P<sub>cr</sub> = ' + R('3 876 N') + '.'),
    card('torsion', 'Torsion', 'τ = T c / J &nbsp; θ = T L / (G J)<br>τ<sub>y</sub> = σ<sub>y</sub> / √3 &nbsp; G = E / [2 (1 + ν)] when not published',
         'Round bars and tubes only (other sections warp). Shear yield from von Mises; Tresca gives the more conservative σ<sub>y</sub> / 2.',
         '!Ø50 mm shaft, 1 m, 1 kN·m, G = 80 GPa: τ = ' + R('40.7 MPa') + ', θ = ' + R('1.17°') + '.'),
    card('thermal', 'Thermal expansion', 'ΔL = α L ΔT<br>σ = E α ΔT (bar between rigid supports)<br>σ = E α ΔT / (1 − ν) (plate held in its plane)',
         'Heating a restrained part puts it in compression, cooling in tension. Full restraint is the worst case; real supports give a little, and plastics also creep and relax.',
         '!steel, α = 12 µm/m·K, ΔT = 100 K: ' + R('1.2 mm per metre') + ' if free, ' + R('240 MPa') + ' if fully restrained.'),
    card('hang', 'Specific strength and breaking length', 'σ<sub>y</sub> / ρ &nbsp; E / ρ<br>L<sub>b</sub> = σ<sub>y</sub> / (ρ g)',
         'Breaking length is how long a hanging bar of constant section can be before it yields under its own weight. It compares materials; it is not a design value.',
         '!6061-T6, 276 MPa and 2.70 g/cm³: L<sub>b</sub> = ' + R('10.4 km') + '.'),
    card('combined', 'Tension plus torsion', 'σ = F / A &nbsp; τ = T c / J<br>σ<sub>vm</sub> = √(σ² + 3τ²) &nbsp; σ<sub>Tresca</sub> = √(σ² + 4τ²) &nbsp; SF = σ<sub>y</sub> / σ<sub>vm</sub>',
         'Checked at the outer surface of a round shaft, static load only: fatigue needs its own check.',
         '!σ = 100 MPa with τ = 50 MPa: σ<sub>vm</sub> = ' + R('132 MPa') + ', σ<sub>Tresca</sub> = ' + R('141 MPa') + '.'),
]

section = ('<section class="panel equations eqx" aria-labelledby="eqTitle"><h2 id="eqTitle">Equations used in Tensile Bench</h2>'
    '<p class="lede">Follow one pull from the load cell to the report, then the calculators in the materials library. Each card shows what the equation means, the formula and a worked example. Unless marked as an example, the numbers are your TINMORRY PETG-CF pulls of 2 Dec 2026 (flat test 1 and the two series of three).</p>'
    '<p class="keyrow"><span><i style="background:#4cd18b"></i>set or measured</span><span><i style="background:#ffd166"></i>calculated</span><span><i style="background:#5ab4ff"></i>recorded trace</span><span><i style="background:#ffb86b"></i>limit</span></p>'
    '<nav class="eqtoc" aria-label="Equation groups"><a href="#eqc1">1 · Load cell to stress</a><a href="#eqc2">2 · One pull</a><a href="#eqc3">3 · A series</a><a href="#eqc4">4 · Library calculators</a></nav>'
    '<h3 class="eqch" id="eqc1"><span>1</span>From load cell to stress</h3><div class="eqgrid">' + ''.join(ch1) + '</div>'
    '<h3 class="eqch" id="eqc2"><span>2</span>One pull</h3><div class="eqgrid">' + ''.join(ch2) + '</div>'
    '<h3 class="eqch" id="eqc3"><span>3</span>A series of pulls</h3><div class="eqgrid">' + ''.join(ch3) + '</div>'
    '<h3 class="eqch" id="eqc4"><span>4</span>Library calculators</h3><p class="lede">The same equations run in Library → Calculators, with the library’s values for E, ν, G, yield, α and ρ.</p><div class="eqgrid">' + ''.join(ch4[:3]) + beam + ''.join(ch4[3:]) + '</div>'
    '</section>')

setup = ('<details class="help calx" open=""><summary>Setup and calibration</summary><div class="calgrid"><div>'
    '<p>If your board already runs TensileLogger, connect it directly. For a fresh board, select its model in Arduino IDE and upload <code>TensileLogger.ino</code> with the <strong>HX711 Arduino Library</strong> by Bogdan Necula. Use D5 for DOUT and D4 for SCK. Close Serial Monitor before connecting here. Use desktop Chrome or Edge, at the same local address each time.</p>'
    '<ol class="calsteps"><li><b>Tare.</b> Unload the grips and press Tare unloaded.</li>'
    '<li><b>Hang a known mass</b> in tension, in line with the force axis: 1.000 kg is +9.807 N.</li>'
    '<li><b>Read the display.</b> If the sign or the value is wrong, correct the factor: <code>new factor = old factor × displayed force / reference force</code>. <code>COUNTS_PER_KG</code> starts at 44250.</li>'
    '<li><b>Upload, tare and verify</b> at more loads.</li></ol></div>'
    '<figure class="eqfig">' + F['wiring'] + '<figcaption>HX711 DT (DOUT) to D5 and SCK to D4; VCC to 5V, GND to GND.</figcaption></figure></div></details>')

css = '\n/* eqviz:start — visual equations tab: landing-page navy, green for inputs, yellow for results */\n' + CSS + r'''
#paneRef .eqx,#paneRef .calx{--eq-bg:#08111d;--eq-panel:#0b1a29;--eq-line:rgba(124,192,255,.16);--eq-ink:#e8f0fa;--eq-muted:#a3b4c8;--eq-g:#4cd18b;--eq-y:#ffd166;
  background:var(--eq-bg);color:var(--eq-ink);border:1px solid var(--eq-line)}
#paneRef .calx summary{color:var(--eq-ink)}
#paneRef .calx[open]>summary{border-bottom-color:var(--eq-line)}
#paneRef .calx>summary::before{border-color:var(--eq-muted)}
#paneRef .eqx>h2:first-child{background:#0b1a29;border-bottom:1px solid var(--eq-line);color:var(--eq-ink)}
#paneRef .calx p,#paneRef .calx li{color:var(--eq-muted)}
#paneRef .calx b,#paneRef .calx strong{color:var(--eq-ink)}
#paneRef .calx code,#paneRef .eqx code{background:#06101b;color:#ffd166;border:1px solid var(--eq-line);border-radius:4px;padding:0 4px}
.calgrid{display:grid;gap:18px;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:start;padding-bottom:1rem}
.calsteps{margin:.6rem 0 0;padding-inline-start:1.2rem;line-height:1.55}
.calsteps li{margin:.3rem 0}.calsteps li::marker{color:var(--eq-g);font-weight:600}
.calgrid figure{margin:.8rem 0 0;max-width:430px;justify-self:end;width:100%}.calgrid figcaption{font-size:.8rem;color:var(--eq-muted);margin-top:6px}
#paneRef .eqx{padding:0 1.25rem 1.4rem}
.eqx h2{color:var(--eq-ink)}
.eqx .lede{color:var(--eq-muted);max-width:86ch;margin:.2rem 0 .8rem;line-height:1.55}
.eqx .keyrow{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:.82rem;color:var(--eq-muted);margin:0 0 .7rem}
.eqx .keyrow i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-inline-end:6px;vertical-align:-1px}
.eqtoc{display:flex;flex-wrap:wrap;gap:6px;margin:.2rem 0 .4rem}
.eqtoc a{font-size:.8rem;color:var(--eq-ink);border:1px solid var(--eq-line);border-radius:999px;padding:4px 12px;text-decoration:none;background:var(--eq-panel)}
.eqtoc a:hover,.eqtoc a:focus-visible{border-color:var(--eq-g);color:var(--eq-g)}
.eqx .eqch{display:flex;align-items:center;gap:10px;font:600 1.05rem var(--din);color:var(--eq-ink);margin:1.5rem 0 .8rem;padding-top:1.1rem;border-top:1px solid var(--eq-line);scroll-margin-top:7rem}
.eqx .eqch span{font:600 .78rem var(--din);color:#06210f;background:var(--eq-g);border-radius:999px;min-width:1.5rem;text-align:center;padding:2px 7px}
.eqgrid{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr))}
.eqc{background:var(--eq-panel);border:1px solid var(--eq-line);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:.55rem;min-width:0;scroll-margin-top:7rem}
.eqc h4{font:600 .98rem var(--din);color:var(--eq-ink);margin:.1rem 0 0}
.eqc .formula,.eqx .formula{background:#06101b;border-left:3px solid var(--eq-y);color:var(--eq-ink);margin:0;overflow-x:auto}
.eqc p{margin:0;font-size:.84rem;line-height:1.52;color:var(--eq-muted)}
.eqc p a{color:var(--eq-g)}
.eqc .ex{color:var(--eq-ink);border-top:1px dashed var(--eq-line);padding-top:.5rem;margin-top:auto}
.eqc .ex b{color:var(--eq-g);font-weight:600}
.eqc .res{color:var(--eq-y);font-weight:600;white-space:nowrap}
.eqc dl.sym{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:0;font-size:.8rem}
.eqc dl.sym dt{font:italic 600 .9rem var(--math);color:var(--eq-g)}
.eqc dl.sym dd{margin:0;color:var(--eq-muted)}
.eqc.wide{grid-column:1/-1}
.beamcases{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 16px}
@media (max-width:700px){.beamcases{grid-template-columns:1fr}}
.beamcases figure{margin:0;display:flex;flex-direction:column;gap:6px}
.beamcases .eqfig{max-width:520px}
.beamcases figcaption{font-size:.8rem;color:var(--eq-muted)}
.beamcases .formula{font-size:.92rem}
@media (max-width:760px){.calgrid{grid-template-columns:1fr}#paneRef .eqx{padding:0 .9rem 1rem}}
/* eqviz:end */
'''


def patch(path):
    """Idempotent: replaces the setup panel, the equations section and the eqviz CSS block, old or new."""
    s = path.read_text(encoding='utf-8')
    k = s.index('<summary>Setup and calibration</summary>')
    a = s.rindex('<details class="help', 0, k)
    b = s.index('</details>', k) + len('</details>')
    s = s[:a] + setup + s[b:]
    a = s.index('<section class="panel equations')
    b = s.index('</section>', a) + len('</section>')
    s = s[:a] + section + s[b:]
    if '/* eqviz:start' in s:
        a = s.index('\n/* eqviz:start'); b = s.index('/* eqviz:end */\n', a) + len('/* eqviz:end */\n')
        s = s[:a] + s[b:]
    i = s.index('</style>')
    s = s[:i] + css + s[i:]
    path.write_text(s, encoding='utf-8')
    print('patched', path, len(s))


if __name__ == '__main__':
    patch(pathlib.Path(sys.argv[1]))
