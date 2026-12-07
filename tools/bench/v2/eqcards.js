/* ---------- v2.0 Calibration and equations: bilingual cards drawn with eqviz (EV); numbers are the 2 Dec 2026 PETG-CF pulls ---------- */
(()=>{
  const R=v=>'<span class="res">'+v+'</span>';
  const C=[
  {ch:1,fig:'counts',t:{en:'Load cell, HX711 and tare',ar:'خلية الحِمل والمحوّل HX711 والتصفير'},f:'C₀ = trunc[(Σ C<sub>j</sub>) / 16]',
   sym:[['C',{en:'raw count under load',ar:'القراءة الخام تحت الحِمل'}],['C₀',{en:'tare offset, counts',ar:'إزاحة التصفير بالعدّات'}]],
   x:{en:'The HX711 turns the bridge voltage of the load cell into a 24-bit count. At tare, with the grips unloaded, the logger averages 16 counts and keeps the whole-number part as the offset C₀.',
      ar:'يحوّل المحوّل HX711 جهد قنطرة خلية الحِمل إلى قراءة رقمية بدقة 24 بت. عند التصفير والفكّان دون حِمل، يأخذ المسجّل متوسط 16 قراءة ويحتفظ بجزئه الصحيح إزاحةً C₀.'},
   ex:{k:'pull',en:'flat test 1 was tared at C₀ = 7 822 counts.',ar:'صُفّر الاختبار المسطّح 1 عند C₀ = 7 822 عدّة.'}},
  {ch:1,fig:'force',t:{en:'Counts to force',ar:'من العدّات إلى القوة'},f:'m = (C − C₀) / K<br>F = m × g₀',
   sym:[['m',{en:'mass equivalent, kg',ar:'الكتلة المكافئة، kg'}],['F',{en:'force, N',ar:'القوة، N'}]],
   x:{en:'K is the signed calibration factor in counts per kilogram (<code>COUNTS_PER_KG</code> in the sketch). g₀ = 9.80665 m/s² is standard gravity. Positive force is tension.',
      ar:'K هو معامل المعايرة بإشارته، بوحدة عدّة لكل كيلوغرام (<code>COUNTS_PER_KG</code> في البرنامج)، و g₀ = 9.80665 m/s² تسارع الجاذبية القياسي. القوة الموجبة شدّ.'},
   ex:{k:'pull',en:'at its peak sample, (1 291 661 − 7 822) / 44 250 = 29.013 kg, × 9.80665 = '+R('284.52 N')+'.',
       ar:'عند عيّنة الذروة: (1 291 661 − 7 822) / 44 250 = 29.013 kg، ثم × 9.80665 = '+R('284.52 N')+'.'}},
  {ch:1,fig:'calib',t:{en:'Calibration factor',ar:'معامل المعايرة'},f:'F<sub>ref</sub> = m<sub>ref</sub> × g₀<br>K<sub>new</sub> = K<sub>old</sub> × F<sub>displayed</sub> / F<sub>ref</sub>',
   x:{en:'Tare unloaded, then hang a known mass in line with the force axis. If the display reads low, K is too large, and the ratio brings it down by the same proportion. Upload the new K, tare again and check at more loads.',
      ar:'صفّر دون حِمل، ثم علّق كتلة معلومة على محور القوة نفسه. إذا قرأت الشاشة أقل من المرجع فالمعامل K أكبر مما يجب، والنسبة تخفّضه بالقدر نفسه. ارفع K الجديد إلى اللوحة، وصفّر مرة أخرى، وتحقّق عند أحمال إضافية.'},
   ex:{k:'example',en:'a 1.000 kg reference (9.80665 N) that reads 9.62 N gives K<sub>new</sub> = 44 250 × 9.62 / 9.80665 = '+R('43 408 counts/kg')+'.',
       ar:'كتلة مرجعية 1.000 kg (أي 9.80665 N) تقرأ 9.62 N تعطي K<sub>new</sub> = 44 250 × 9.62 / 9.80665 = '+R('43 408 عدّة/kg')+'.'}},
  {ch:1,fig:'band',t:{en:'Live zero band',ar:'نطاق الصفر في القراءة الحيّة'},f:{en:'F<sub>display</sub> = 0 when |F| ≤ b',ar:'F<sub>display</sub> = 0 عندما |F| ≤ b'},
   x:{en:'Only the live readout is affected. Every signed sample is stored and plotted, and peaks and stresses use the stored values. b = 0 shows every reading.',
      ar:'يؤثر هذا في القراءة الحيّة فقط. تُحفظ كل عيّنة بإشارتها وتُرسم، وتُحسب الذروة والإجهاد من القيم المحفوظة. القيمة b = 0 تعرض كل قراءة.'}},
  {ch:1,fig:'area',t:{en:'Specimen area',ar:'مساحة مقطع العيّنة'},f:'A₀ = w₀ × h₀',
   x:{en:'Width and thickness of the gauge section, measured before the pull. Engineering stress keeps this original area for the whole test, even after the specimen narrows. New tests start at 5.2 mm².',
      ar:'عرض جزء القياس وسُمكه، مقيسان قبل السحب. يحتفظ الإجهاد الهندسي بهذه المساحة الأصلية طوال الاختبار حتى بعد أن تضيق العيّنة. تبدأ الاختبارات الجديدة بالقيمة 5.2 mm².'},
   ex:{k:'pull',en:'your PETG-CF coupons were entered as A₀ = '+R('5.2 mm²')+'.',ar:'أُدخلت عيّنات PETG-CF لديك بمساحة A₀ = '+R('5.2 mm²')+'.'}},
  {ch:1,fig:'stress',t:{en:'Engineering stress',ar:'الإجهاد الهندسي'},f:'σ = F / A₀ &nbsp;(1 N/mm² = 1 MPa)<br>Δσ = ΔF / A₀',
   x:{en:'The same force passes through every cross-section of the gauge length, so stress is force per original area. A force tolerance ΔF becomes a stress tolerance ΔF / A₀.',
      ar:'تمرّ القوة نفسها عبر كل مقطع في طول القياس، لذلك الإجهاد هو القوة مقسومة على المساحة الأصلية. وتصبح دقة القوة ΔF دقةً في الإجهاد مقدارها ΔF / A₀.'},
   ex:{k:'pull',en:'284.52 N / 5.2 mm² = '+R('54.72 MPa')+'; a ±0.05 N reading tolerance is ±0.010 MPa.',ar:'284.52 N / 5.2 mm² = '+R('54.72 MPa')+'، ودقة قراءة ±0.05 N تعادل ±0.010 MPa.'}},
  {ch:2,fig:'rate',t:{en:'Time and sampling rate',ar:'الزمن ومعدّل أخذ العيّنات'},f:'t<sub>i</sub> = (T<sub>i</sub> − T<sub>start</sub>) / 1000<br>f = (N − 1) / (t<sub>last</sub> − t<sub>first</sub>)',
   x:{en:'T is the logger clock in milliseconds, t is in seconds and N is the number of recorded samples.',ar:'T ساعة المسجّل بالملّي ثانية، و t بالثانية، و N عدد العيّنات المسجّلة.'},
   ex:{k:'pull',en:'flat test 1 recorded 167 samples from 0.048 s to 16.930 s: f = 166 / 16.882 s = '+R('9.83 samples/s')+', one every 0.10 s.',
       ar:'سجّل الاختبار المسطّح 1 عدد 167 عيّنة من 0.048 s إلى 16.930 s، أي f = 166 / 16.882 s = '+R('9.83 عيّنة/s')+'، عيّنة كل 0.10 s.'}},
  {ch:2,fig:'peak',t:{en:'Peak force and peak stress',ar:'ذروة القوة وذروة الإجهاد'},
   f:{en:'F<sub>p</sub> = max(F<sub>i</sub>) &nbsp; σ<sub>p</sub> = max(σ<sub>i</sub>)<br>t<sub>p</sub> = time of that sample on the pull clock',ar:'F<sub>p</sub> = max(F<sub>i</sub>) &nbsp; σ<sub>p</sub> = max(σ<sub>i</sub>)<br>t<sub>p</sub> = زمن تلك العيّنة على ساعة السحب'},
   x:{en:'The pull clock starts where the force first rises through “Start pull clock at” (2 N by default), found as in <a href="#eq-align">Aligned time</a>, so slack before the pull does not count.',
      ar:'تبدأ ساعة السحب عندما ترتفع القوة لأول مرة عبر قيمة «بدء ساعة السحب عند» (2 N افتراضياً)، وتُحدَّد كما في <a href="#eq-align">الزمن المُحاذى</a>، فلا يُحسب الارتخاء الذي يسبق السحب.'},
   ex:{k:'pull',en:'flat test 1 peaked at '+R('284.52 N')+' ('+R('54.72 MPa')+') at 14.387 s on the recording; the 2 N crossing was at 1.553 s, so t<sub>p</sub> = '+R('12.83 s')+'.',
       ar:'بلغ الاختبار المسطّح 1 ذروته '+R('284.52 N')+' ('+R('54.72 MPa')+') عند 14.387 s من التسجيل؛ وكان عبور 2 N عند 1.553 s، إذن t<sub>p</sub> = '+R('12.83 s')+'.'}},
  {ch:2,fig:'autostop',t:{en:'Stop recording after the break',ar:'إيقاف التسجيل بعد الكسر'},
   f:{en:'armed once F<sub>p</sub> ≥ 20 N<br>stop when F &lt; 0.10 F<sub>p</sub> for 1.0 s',ar:'يتفعّل عندما F<sub>p</sub> ≥ 20 N<br>يتوقف عندما F &lt; 0.10 F<sub>p</sub> لمدة 1.0 s'},
   x:{en:'Auto-stop only ends the recording. It never edits samples, so peak, stress and time are what was measured. Untick “Stop recording after the break” for specimens that keep a high force after failure.',
      ar:'الإيقاف التلقائي يُنهي التسجيل فقط ولا يعدّل أي عيّنة، فالذروة والإجهاد والزمن هي ما قيس فعلاً. ألغِ خيار «إيقاف التسجيل بعد الكسر» للعيّنات التي تحتفظ بقوة عالية بعد الانهيار.'},
   ex:{k:'pull',en:'with a 284.5 N peak the threshold is '+R('28.5 N')+'.',ar:'مع ذروة 284.5 N تكون العتبة '+R('28.5 N')+'.'}},
  {ch:2,fig:'align',id:'eq-align',t:{en:'Aligned time',ar:'الزمن المُحاذى'},f:'t′ = t − t<sub>r</sub><br>t<sub>r</sub> = t<sub>a</sub> + (F<sub>ref</sub> − F<sub>a</sub>)(t<sub>b</sub> − t<sub>a</sub>) / (F<sub>b</sub> − F<sub>a</sub>)',
   x:{en:'To overlay pulls, each curve is shifted so that its reference point sits at t′ = 0: the first rising crossing of the reference force (interpolated between the samples a and b either side of it), the peak, or the recording start. Earlier samples get negative times.',
      ar:'لمطابقة السحبات فوق بعضها يُزاح كل منحنى بحيث تقع نقطته المرجعية عند t′ = 0: أول عبور صاعد لقوة المرجع (بالاستيفاء الخطي بين العيّنتين a و b على جانبيه)، أو الذروة، أو بداية التسجيل. وتأخذ العيّنات السابقة أزمنة سالبة.'},
   ex:{k:'pull',en:'flat test 1 crosses 2 N between 1.472 s (0.330 N) and 1.573 s (2.402 N): t<sub>r</sub> = 1.472 + 1.670 × 0.101 / 2.072 = '+R('1.553 s')+'.',
       ar:'يعبر الاختبار المسطّح 1 قيمة 2 N بين 1.472 s (0.330 N) و 1.573 s (2.402 N): t<sub>r</sub> = 1.472 + 1.670 × 0.101 / 2.072 = '+R('1.553 s')+'.'}},
  {ch:2,fig:'mean',t:{en:'Average filament curve',ar:'منحنى الفتيلة المتوسط'},f:'F̄(t′) = Σ F<sub>j</sub>(t′) / n<br>σ̄(t′) = Σ σ<sub>j</sub>(t′) / n',
   x:{en:'Each aligned specimen is interpolated at common times, and a point is drawn only where every included specimen has data. The table averages the individual peaks separately; that is not the peak of the average curve.',
      ar:'تُستوفى كل عيّنة مُحاذاة عند أزمنة مشتركة، ولا تُرسم نقطة إلا حيث تتوفر بيانات لكل العيّنات المشمولة. يحسب الجدول متوسط الذروات الفردية بشكل منفصل، وهو ليس ذروة المنحنى المتوسط.'}},
  {ch:3,fig:'stats',t:{en:'Series mean, SD and CV',ar:'المتوسط والانحراف المعياري ومعامل الاختلاف'},f:'x̄ = Σ x<sub>j</sub> / n<br>s = √[Σ (x<sub>j</sub> − x̄)² / (n − 1)] &nbsp; CV = s / x̄ × 100 %',
   x:{en:'x is the peak force or peak stress of each included, completed specimen; each stress uses that specimen’s own A₀. s needs at least two specimens.',
      ar:'x هي ذروة القوة أو ذروة الإجهاد لكل عيّنة مكتملة ومشمولة، ويُحسب إجهاد كل عيّنة بمساحتها A₀ الخاصة. يحتاج s إلى عيّنتين على الأقل.'},
   ex:{k:'pull',en:'flat PETG-CF 54.72, 53.58 and 54.25 MPa: x̄ = '+R('54.18 MPa')+', s = '+R('0.57 MPa')+', CV = '+R('1.05 %')+'.',
       ar:'عيّنات PETG-CF المسطّحة 54.72 و 53.58 و 54.25 MPa: x̄ = '+R('54.18 MPa')+'، s = '+R('0.57 MPa')+'، CV = '+R('1.05 %')+'.'}},
  {ch:3,fig:'retention',t:{en:'XY against Z',ar:'XY مقابل Z'},
   f:{en:'R = x̄<sub>Z</sub> / x̄<sub>XY</sub> &nbsp; reduction = 1 − R &nbsp; XY advantage = 1/R − 1<br>t = (x̄<sub>XY</sub> − x̄<sub>Z</sub>) / √(v<sub>XY</sub> + v<sub>Z</sub>), &nbsp;v = s²/n<br>ν = (v<sub>XY</sub> + v<sub>Z</sub>)² / [v<sub>XY</sub>²/(n<sub>XY</sub> − 1) + v<sub>Z</sub>²/(n<sub>Z</sub> − 1)]<br>95 % CI of R: roots of (x̄<sub>XY</sub>² − t*² v<sub>XY</sub>) R² − 2 x̄<sub>XY</sub> x̄<sub>Z</sub> R + (x̄<sub>Z</sub>² − t*² v<sub>Z</sub>) = 0',
      ar:'R = x̄<sub>Z</sub> / x̄<sub>XY</sub> &nbsp; نسبة الانخفاض = 1 − R &nbsp; أفضلية XY = 1/R − 1<br>t = (x̄<sub>XY</sub> − x̄<sub>Z</sub>) / √(v<sub>XY</sub> + v<sub>Z</sub>), &nbsp;v = s²/n<br>ν = (v<sub>XY</sub> + v<sub>Z</sub>)² / [v<sub>XY</sub>²/(n<sub>XY</sub> − 1) + v<sub>Z</sub>²/(n<sub>Z</sub> − 1)]<br>فترة الثقة 95 % للنسبة R: جذرا (x̄<sub>XY</sub>² − t*² v<sub>XY</sub>) R² − 2 x̄<sub>XY</sub> x̄<sub>Z</sub> R + (x̄<sub>Z</sub>² − t*² v<sub>Z</sub>) = 0'},
   x:{en:'Welch’s t-test compares the two means without assuming equal spread; ν is the Welch–Satterthwaite degrees of freedom and t* = t<sub>0.975</sub>(ν). The ratio’s interval comes from Fieller’s method and is not symmetric.',
      ar:'يقارن اختبار ويلش (Welch’s t-test) المتوسطين دون افتراض تساوي التشتت؛ و ν درجات الحرية بطريقة ويلش–ساترثويت، و t* = t<sub>0.975</sub>(ν). فترة الثقة للنسبة محسوبة بطريقة فيلر (Fieller) وليست متماثلة.'},
   ex:{k:'pull',en:'upright 42.48 MPa against flat 54.18 MPa: R = '+R('78.4 %')+' (95 % CI 76.2–80.7 %), reduction 21.6 %, flat 27.5 % stronger; t = 24.1, ν = 3.98, p = 1.8 × 10⁻⁵.',
       ar:'العمودي 42.48 MPa مقابل المسطّح 54.18 MPa: R = '+R('78.4 %')+' (فترة ثقة 95 %: 76.2–80.7 %)، انخفاض 21.6 %، والمسطّح أقوى بنسبة 27.5 %؛ t = 24.1، ν = 3.98، p = 1.8 × 10⁻⁵.'}},
  {ch:3,fig:'weight',t:{en:'Strength per weight',ar:'المقاومة لكل وزن'},f:{en:'tie: σ / ρ &nbsp; beam: σ<sup>2/3</sup> / ρ &nbsp; panel: σ<sup>1/2</sup> / ρ',ar:'قضيب شد: σ / ρ &nbsp; عارضة: σ<sup>2/3</sup> / ρ &nbsp; لوح: σ<sup>1/2</sup> / ρ'},
   x:{en:'For the same load and span, the lightest tie, beam (free section size) or panel (free thickness) is made from the material with the highest index. ρ is the typical filament density from the library, assumed and not measured.',
      ar:'للحِمل والبحر نفسيهما، أخف قضيب شد أو عارضة (حجم المقطع حر) أو لوح (السُمك حر) يُصنع من المادة ذات المؤشر الأعلى. ρ هي الكثافة النموذجية للفتيلة من المكتبة، مفترضة وغير مقيسة.'},
   ex:{k:'pull',en:'flat PETG-CF, 54.18 MPa and ρ = 1.30 g/cm³: '+R('41.7 kN·m/kg')+', '+R('11.0')+' and '+R('5.66')+'.',
       ar:'PETG-CF المسطّح، 54.18 MPa و ρ = 1.30 g/cm³: '+R('41.7 kN·m/kg')+' و '+R('11.0')+' و '+R('5.66')+'.'}},
  {ch:4,fig:'sections',t:{en:'Cross-sections',ar:'المقاطع العرضية'},
   f:{en:'rectangle: A = b h, I = b h³ / 12, c = h / 2<br>round: A = π d² / 4, I = π d⁴ / 64, J = π d⁴ / 32<br>tube: d<sub>i</sub> = D − 2t, A = π (D² − d<sub>i</sub>²) / 4, I = π (D⁴ − d<sub>i</sub>⁴) / 64, J = 2 I',
      ar:'مستطيل: A = b h، I = b h³ / 12، c = h / 2<br>قضيب دائري: A = π d² / 4، I = π d⁴ / 64، J = π d⁴ / 32<br>أنبوب: d<sub>i</sub> = D − 2t، A = π (D² − d<sub>i</sub>²) / 4، I = π (D⁴ − d<sub>i</sub>⁴) / 64، J = 2 I'},
   x:{en:'I is the second moment of area about the dashed neutral axis, J the polar moment, c the distance from that axis to the outer fibre.',
      ar:'I عزم القصور الذاتي للمساحة حول المحور المحايد المتقطع، و J عزم القصور القطبي، و c المسافة من ذلك المحور إلى الليف الخارجي.'}},
  {ch:4,fig:'axial',t:{en:'Axial member',ar:'العضو المحوري'},f:'σ = F / A &nbsp; ε = σ / E<br>ΔL = F L / (A E) &nbsp; m = ρ A L &nbsp; SF = σ<sub>y</sub> / |σ|',
   x:{en:'Uniform stress away from holes, threads and fillets; apply a stress-concentration factor there.',ar:'إجهاد منتظم بعيداً عن الثقوب والأسنان والزوايا الداخلية؛ طبّق معامل تركيز الإجهاد عندها.'},
   ex:{k:'example',en:'Ø10 mm steel bar, 1 m long, 10 kN, E = 200 GPa: σ = '+R('127.3 MPa')+', ΔL = '+R('0.64 mm')+'.',ar:'قضيب فولاذي Ø10 mm بطول 1 m وحِمل 10 kN و E = 200 GPa: σ = '+R('127.3 MPa')+'، ΔL = '+R('0.64 mm')+'.'}},
  {ch:4,fig:'buckling',t:{en:'Buckling in compression (Euler)',ar:'الانبعاج تحت الضغط (أويلر)'},f:'P<sub>cr</sub> = π² E I<sub>min</sub> / (K L)²<br>KL / r, &nbsp;r = √(I<sub>min</sub> / A) &nbsp; SF = P<sub>cr</sub> / |F|',
   x:{en:'K sets the effective length from the end conditions. Valid for straight, slender, elastic columns; short columns yield, or follow Johnson’s formula, first.',
      ar:'يحدّد K الطول الفعّال حسب شروط الأطراف. صالحة للأعمدة المستقيمة النحيفة المرنة؛ الأعمدة القصيرة تخضع، أو تتبع معادلة جونسون، قبل ذلك.'},
   ex:{k:'example',en:'Ø10 × 500 mm steel rod, pinned at both ends: P<sub>cr</sub> = '+R('3 876 N')+'.',ar:'قضيب فولاذي Ø10 × 500 mm مفصلي الطرفين: P<sub>cr</sub> = '+R('3 876 N')+'.'}},
  {ch:4,beam:true},
  {ch:4,fig:'torsion',t:{en:'Torsion',ar:'اللَّيّ'},f:{en:'τ = T c / J &nbsp; θ = T L / (G J)<br>τ<sub>y</sub> = σ<sub>y</sub> / √3 &nbsp; G = E / [2 (1 + ν)] when not published',ar:'τ = T c / J &nbsp; θ = T L / (G J)<br>τ<sub>y</sub> = σ<sub>y</sub> / √3 &nbsp; G = E / [2 (1 + ν)] عند عدم نشر قيمته'},
   x:{en:'Round bars and tubes only (other sections warp). Shear yield from von Mises; Tresca gives the more conservative σ<sub>y</sub> / 2.',ar:'للقضبان والأنابيب الدائرية فقط (المقاطع الأخرى تتشوه بالالتواء). خضوع القص من معيار فون ميزس، ومعيار تريسكا أكثر تحفظاً σ<sub>y</sub> / 2.'},
   ex:{k:'example',en:'Ø50 mm shaft, 1 m, 1 kN·m, G = 80 GPa: τ = '+R('40.7 MPa')+', θ = '+R('1.17°')+'.',ar:'عمود Ø50 mm بطول 1 m وعزم 1 kN·m و G = 80 GPa: τ = '+R('40.7 MPa')+'، θ = '+R('1.17°')+'.'}},
  {ch:4,fig:'thermal',t:{en:'Thermal expansion',ar:'التمدد الحراري'},
   f:{en:'ΔL = α L ΔT<br>σ = E α ΔT (bar between rigid supports)<br>σ = E α ΔT / (1 − ν) (plate held in its plane)',ar:'ΔL = α L ΔT<br>σ = E α ΔT (قضيب بين دعامتين صلبتين)<br>σ = E α ΔT / (1 − ν) (لوح مقيّد في مستواه)'},
   x:{en:'Heating a restrained part puts it in compression, cooling in tension. Full restraint is the worst case; real supports give a little, and plastics also creep and relax.',
      ar:'تسخين الجزء المقيّد يضعه تحت ضغط، والتبريد تحت شد. التقييد الكامل أسوأ حالة؛ الدعامات الحقيقية تتنازل قليلاً، واللدائن أيضاً تزحف وترتخي.'},
   ex:{k:'example',en:'steel, α = 12 µm/m·K, ΔT = 100 K: '+R('1.2 mm per metre')+' if free, '+R('240 MPa')+' if fully restrained.',ar:'فولاذ، α = 12 µm/m·K و ΔT = 100 K: '+R('1.2 mm لكل متر')+' إذا كان حراً، و '+R('240 MPa')+' إذا قُيّد تماماً.'}},
  {ch:4,fig:'hang',t:{en:'Specific strength and breaking length',ar:'المقاومة النوعية وطول الانقطاع'},f:'σ<sub>y</sub> / ρ &nbsp; E / ρ<br>L<sub>b</sub> = σ<sub>y</sub> / (ρ g)',
   x:{en:'Breaking length is how long a hanging bar of constant section can be before it yields under its own weight. It compares materials; it is not a design value.',ar:'طول الانقطاع هو أقصى طول لقضيب معلّق بمقطع ثابت قبل أن يخضع تحت وزنه. يقارن بين المواد وليس قيمة تصميم.'},
   ex:{k:'example',en:'6061-T6, 276 MPa and 2.70 g/cm³: L<sub>b</sub> = '+R('10.4 km')+'.',ar:'سبيكة 6061-T6 بمقاومة 276 MPa وكثافة 2.70 g/cm³: L<sub>b</sub> = '+R('10.4 km')+'.'}},
  {ch:4,fig:'combined',t:{en:'Tension plus torsion',ar:'شد مع لَيّ'},f:'σ = F / A &nbsp; τ = T c / J<br>σ<sub>vm</sub> = √(σ² + 3τ²) &nbsp; σ<sub>Tresca</sub> = √(σ² + 4τ²) &nbsp; SF = σ<sub>y</sub> / σ<sub>vm</sub>',
   x:{en:'Checked at the outer surface of a round shaft, static load only: fatigue needs its own check.',ar:'يُفحص عند السطح الخارجي لعمود دائري وتحت تحميل ساكن فقط: الكلل يحتاج فحصاً مستقلاً.'},
   ex:{k:'example',en:'σ = 100 MPa with τ = 50 MPa: σ<sub>vm</sub> = '+R('132 MPa')+', σ<sub>Tresca</sub> = '+R('141 MPa')+'.',ar:'σ = 100 MPa مع τ = 50 MPa: σ<sub>vm</sub> = '+R('132 MPa')+'، σ<sub>Tresca</sub> = '+R('141 MPa')+'.'}}
  ];
  const BEAM={t:{en:'Beam bending',ar:'انحناء العارضة'},cases:[
    ['cpt',{en:'Cantilever, load at the free end',ar:'كابولي، حِمل عند الطرف الحر'},'M = F L &nbsp; δ = F L³ / (3 E I)'],
    ['cudl',{en:'Cantilever, uniform load F in total',ar:'كابولي، حِمل موزع إجماليه F'},'M = F L / 2 &nbsp; δ = F L³ / (8 E I)'],
    ['spt',{en:'Simply supported, load at the centre',ar:'بسيط الارتكاز، حِمل في المنتصف'},'M = F L / 4 &nbsp; δ = F L³ / (48 E I)'],
    ['sudl',{en:'Simply supported, uniform load F in total',ar:'بسيط الارتكاز، حِمل موزع إجماليه F'},'M = F L / 8 &nbsp; δ = 5 F L³ / (384 E I)']],
    x:{en:'M is the largest bending moment, at the wall for a cantilever and at mid-span for a simply supported beam; δ is the largest deflection. Valid for slender beams (span at least about 10 × depth) with small deflections; transverse shear and local buckling are not included.',
       ar:'M أكبر عزم انحناء، عند الجدار في الكابولي وفي منتصف البحر في العارضة بسيطة الارتكاز؛ و δ أكبر انحراف. صالحة للعوارض النحيفة (البحر نحو 10 أضعاف العمق على الأقل) بانحرافات صغيرة؛ لا يشمل ذلك القص العرضي ولا الانبعاج الموضعي.'},
    ex:{en:'steel cantilever, 20 × 40 mm, 1 m, 1 kN at the end, E = 200 GPa: σ = '+R('187.5 MPa')+', δ = '+R('15.6 mm')+'.',ar:'كابولي فولاذي 20 × 40 mm بطول 1 m وحِمل 1 kN عند الطرف و E = 200 GPa: σ = '+R('187.5 MPa')+'، δ = '+R('15.6 mm')+'.'}};
  const UI={
    title:{en:'Equations used in Tensile Bench',ar:'المعادلات المستخدمة في Tensile Bench'},
    lede:{en:'Follow one pull from the load cell to the report, then the calculators in the materials library. Each card shows what the equation means, the formula and a worked example. Unless marked as an example, the numbers are your TINMORRY PETG-CF pulls of 2 Dec 2026 (flat test 1 and the two series of three).',
          ar:'تابع سحبة واحدة من خلية الحِمل حتى التقرير، ثم حاسبات مكتبة المواد. تعرض كل بطاقة معنى المعادلة وصيغتها ومثالاً محلولاً. ما لم يُذكر أنه مثال، فالأرقام من سحبات TINMORRY PETG-CF التي أجريتها في 2 ديسمبر 2026 (الاختبار المسطّح 1 والسلسلتان من ثلاث عيّنات).'},
    keys:{en:['set or measured','calculated','recorded data','limit'],ar:['مُدخل أو مقيس','محسوب','بيانات مسجّلة','حدّ']},
    ch:{en:['From load cell to stress','One pull','A series of pulls','Library calculators'],ar:['من خلية الحِمل إلى الإجهاد','سحبة واحدة','سلسلة من السحبات','حاسبات المكتبة']},
    toc:{en:['Load cell to stress','One pull','A series','Library calculators'],ar:['من الخلية إلى الإجهاد','سحبة واحدة','سلسلة','حاسبات المكتبة']},
    calcLede:{en:'The same equations run in Library → Calculators, with the library’s values for E, ν, G, yield, α and ρ.',ar:'المعادلات نفسها تعمل في «المكتبة» ثم «الحاسبات الهندسية»، بقيم المكتبة لـ E و ν و G والخضوع و α و ρ.'},
    pull:{en:'Your pull.',ar:'سحبتك.'},example:{en:'Example.',ar:'مثال.'},
    setup:{en:'Setup and calibration',ar:'الإعداد والمعايرة'},
    setupP:{en:'If your board already runs TensileLogger, connect it directly. For a fresh board, select its model in Arduino IDE and upload <code>TensileLogger.ino</code> with the <strong>HX711 Arduino Library</strong> by Bogdan Necula. Use D5 for DOUT and D4 for SCK. Close Serial Monitor before connecting here. Use desktop Chrome or Edge, at the same local address each time.',
            ar:'إذا كانت لوحتك تعمل ببرنامج TensileLogger فاتصل بها مباشرة. للوحة جديدة، اختر طرازها في Arduino IDE وارفع <code>TensileLogger.ino</code> مع مكتبة <strong>HX711 Arduino Library</strong> من Bogdan Necula. استخدم D5 للطرف DOUT و D4 للطرف SCK. أغلق Serial Monitor قبل الاتصال هنا. استخدم Chrome أو Edge على الحاسوب، وعلى العنوان المحلي نفسه في كل مرة.'},
    steps:{en:['<b>Tare.</b> Unload the grips and press Tare unloaded.','<b>Hang a known mass</b> in tension, in line with the force axis: 1.000 kg is +9.807 N.',
               '<b>Read the display.</b> If the sign or the value is wrong, correct the factor: <code>new factor = old factor × displayed force / reference force</code>. <code>COUNTS_PER_KG</code> starts at 44250.','<b>Upload, tare and verify</b> at more loads.'],
           ar:['<b>التصفير.</b> أزل الحِمل عن الفكّين واضغط «تصفير دون حِمل».','<b>علّق كتلة معلومة</b> في اتجاه الشد وعلى محور القوة نفسه: 1.000 kg تعادل ‎+9.807 N.',
               '<b>اقرأ الشاشة.</b> إذا كانت الإشارة أو القيمة خاطئة فصحّح المعامل: <code>new factor = old factor × displayed force / reference force</code>. تبدأ قيمة <code>COUNTS_PER_KG</code> من 44250.','<b>ارفع البرنامج، وصفّر، ثم تحقّق</b> عند أحمال إضافية.']},
    wiring:{en:'HX711 DT (DOUT) to D5 and SCK to D4; VCC to 5V, GND to GND.',ar:'يوصل DT (أي DOUT) في HX711 بالطرف D5، و SCK بالطرف D4، و VCC بـ 5V، و GND بـ GND.'}
  };
  const lg=()=>typeof I18N!=='undefined'&&I18N.lang==='ar'?'ar':'en';
  const L=o=>o==null?'':typeof o==='string'?o:(o[lg()]??o.en);
  const card=c=>{
    if(c.beam) return '<article class="eqc wide"><h4>'+L(BEAM.t)+'</h4><div class="beamcases">'+BEAM.cases.map(([k,cap,fm])=>
      '<figure><div class="eqfig">'+EV.beam(k,true)+'</div><figcaption>'+L(cap)+'</figcaption><p class="formula">'+fm+'</p></figure>').join('')+
      '</div><p class="formula">σ = M c / I &nbsp; SF = σ<sub>y</sub> / σ</p><p>'+L(BEAM.x)+'</p><p class="ex"><b>'+L(UI.example)+'</b> '+L(BEAM.ex)+'</p></article>';
    return '<article class="eqc"'+(c.id?' id="'+c.id+'"':'')+'><div class="eqfig">'+EV[c.fig]()+'</div><h4>'+L(c.t)+'</h4><p class="formula">'+L(c.f)+'</p>'+
      (c.sym?'<dl class="sym">'+c.sym.map(([a,b])=>'<dt>'+a+'</dt><dd>'+L(b)+'</dd>').join('')+'</dl>':'')+
      (c.x?'<p>'+L(c.x)+'</p>':'')+(c.ex?'<p class="ex"><b>'+L(c.ex.k==='pull'?UI.pull:UI.example)+'</b> '+L(c.ex)+'</p>':'')+'</article>';
  };
  function render(){
    if(typeof EV==='undefined') return;
    EV.setLang(lg());
    const sec=document.getElementById('eqSection'), setup=document.getElementById('setupHelp');
    if(setup) setup.innerHTML='<summary>'+L(UI.setup)+'</summary><div class="calgrid"><div><p>'+L(UI.setupP)+'</p><ol class="calsteps">'+
      UI.steps[lg()].map(s=>'<li>'+s+'</li>').join('')+'</ol></div><figure class="eqfig">'+EV.wiring()+'<figcaption>'+L(UI.wiring)+'</figcaption></figure></div>';
    if(sec){
      const K=UI.keys[lg()], CH=UI.ch[lg()], TOC=UI.toc[lg()];
      let h='<h2 id="eqTitle">'+L(UI.title)+'</h2><p class="lede">'+L(UI.lede)+'</p>'+
        '<p class="keyrow"><span><i class="k-in"></i>'+K[0]+'</span><span><i class="k-out"></i>'+K[1]+'</span><span><i class="k-data"></i>'+K[2]+'</span><span><i class="k-lim"></i>'+K[3]+'</span></p>'+
        '<nav class="eqtoc" aria-label="'+(lg()==='ar'?'مجموعات المعادلات':'Equation groups')+'">'+TOC.map((x,i)=>'<a href="#eqc'+(i+1)+'">'+(i+1)+' · '+x+'</a>').join('')+'</nav>';
      for(let ch=1;ch<=4;ch++){
        h+='<h3 class="eqch" id="eqc'+ch+'"><span>'+ch+'</span>'+CH[ch-1]+'</h3>'+(ch===4?'<p class="lede">'+L(UI.calcLede)+'</p>':'')+
          '<div class="eqgrid">'+C.filter(c=>c.ch===ch).map(card).join('')+'</div>';
      }
      sec.innerHTML=h;
    }
    EV.watch(document.getElementById('paneRef'));
  }
  window.renderEquations=render;
  render();
  document.addEventListener('tb-lang',render);
})();
