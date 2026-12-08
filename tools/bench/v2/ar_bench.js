/* ---------- Arabic for Tensile Bench (Modern Standard Arabic; SI unit symbols and material, brand and printer names stay in Latin script) ---------- */
(()=>{
const AR=I18N, add=AR.add, rule=AR.rule, tr=s=>AR.tr(s);
/* Arabic counting: 1, 2, 3–10, 0 and 11+ */
const P=(n,f)=>{const v=Math.abs(Number(String(n).replace(/[,٬]/g,'').replace('−','-')));const k=v===1?0:v===2?1:(v>=3&&v<=10)?2:3;return f[k].replace('#',n);};
const SAMPLES=['عيّنة واحدة','عيّنتان','# عيّنات','# عيّنة'];
const TESTS=['اختبار واحد','اختباران','# اختبارات','# اختبارًا'];
const SERIES=['سلسلة واحدة','سلسلتان','# سلاسل','# سلسلة'];
const PULLS=['سحبة واحدة','سحبتان','# سحبات','# سحبة'];
const INC=['سحبة واحدة مشمولة','سحبتان مشمولتان','# سحبات مشمولة','# سحبة مشمولة'];
const READ=['قراءة واحدة','قراءتان','# قراءات','# قراءة'];
const COUP=['عيّنة واحدة','عيّنتان','# عيّنات','# عيّنة'];
const list=s=>s.split(/,? or |, and | and /).map(x=>tr(x.trim())).join(' أو ');
const lc=s=>s;

/* ===== header, tabs, status ===== */
add({
 'Tensile Bench':'Tensile Bench','Eng.Ahmed Alsarraf':'م. أحمد الصراف','Eng. Ahmed Alsarraf':'م. أحمد الصراف',
 'Ahmed Alsarraf channels':'قنوات أحمد الصراف','YouTube channel: Ahmed Alsarraf':'قناة يوتيوب: أحمد الصراف','Instagram: @a_alsarraf80s':'إنستغرام: @a_alsarraf80s',
 'Settings':'الإعدادات','Switch to light mode':'التبديل إلى الوضع الفاتح','Switch to dark mode':'التبديل إلى الوضع الداكن',
 'Light mode':'الوضع الفاتح','Dark mode':'الوضع الداكن',
 'Disconnected':'غير متصل','Connect device':'توصيل الجهاز','Disconnect':'قطع الاتصال','Device connected':'الجهاز متصل','Workspace':'مساحة العمل',
 'Test':'الاختبار','Results':'النتائج','Library':'المكتبة','Calibration and equations':'المعايرة والمعادلات',
 'Opening saved tests…':'جارٍ فتح الاختبارات المحفوظة…','Live readouts':'القراءات الحيّة','Status':'الحالة','Offline':'غير متصل',
 'Load cell':'خلية الحِمل','Force':'القوة','Peak force':'ذروة القوة','Peak stress':'ذروة الإجهاد','Test time':'زمن الاختبار',
 'Test trace':'منحنى الاختبار','Plot quantity':'الكمية المرسومة','Stress':'الإجهاد','Measured force versus elapsed time':'القوة المقيسة مقابل الزمن المنقضي',
 'Print report':'طباعة التقرير','Edit details':'تعديل التفاصيل','Export CSV':'تصدير CSV','Next pull':'السحبة التالية','Next specimen':'العيّنة التالية',
 'No material chosen':'لم تُختر مادة','Choose Edit specimen to describe the coupon.':'اختر «تعديل العيّنة» لوصف العيّنة.','Edit specimen':'تعديل العيّنة',
 'Load from 3MF':'تحميل من ملف 3MF','Run control':'التحكم في التشغيل','Original area (mm²)':'المساحة الأصلية (mm²)','Start pull clock at (N)':'بدء ساعة السحب عند (N)',
 'Recording start':'بداية التسجيل','Stop recording after the break':'إيقاف التسجيل بعد الكسر','Tare unloaded':'تصفير دون حِمل','Record test':'تسجيل اختبار',
 'End recording':'إنهاء التسجيل','How a pull runs':'كيف تجري السحبة',
 'Measure width × thickness in the narrow section before each pull. Leave the start load blank to time from Record.':'قِس العرض × السُمك في الجزء الضيّق قبل كل سحبة. اترك قوة البدء فارغة ليُحسب الزمن من لحظة الضغط على «تسجيل».',
 'Settings for the next tests in this series. They are kept for your next visit.':'إعدادات الاختبارات التالية في هذه السلسلة، وتُحفظ لزيارتك القادمة.',
 'Done':'تم','Bambu Studio, OrcaSlicer or PrusaSlicer project':'مشروع Bambu Studio أو OrcaSlicer أو PrusaSlicer',
 'Filament':'الفتيلة','Material':'المادة','Choose material':'اختر المادة','Add material':'إضافة مادة','Brand':'العلامة التجارية','Choose brand':'اختر العلامة التجارية','Add brand':'إضافة علامة تجارية',
 'Color':'اللون','Choose color':'اختر اللون','Add color':'إضافة لون','Spool / batch':'البكرة / الدفعة','Choose spool / batch':'اختر البكرة / الدفعة','Add spool / batch':'إضافة بكرة / دفعة',
 'Specimen orientation relative to the build plate':'اتجاه العيّنة بالنسبة إلى سطح الطباعة','Readings':'القراءات','Reading tolerance':'تفاوت القراءة',
 'Live zero band ± N':'نطاق الصفر الحيّ ± N','Calibrated force tolerance ± N':'تفاوت القوة المعايَر ± N','Unspecified':'غير محدد',
 'Enter a value from your calibration for new tests. Stress tolerance uses the specimen area.':'أدخل قيمة من معايرتك للاختبارات الجديدة. يُحسب تفاوت الإجهاد بمساحة العيّنة.',
 'Print settings':'إعدادات الطباعة','Printer':'الطابعة','Choose printer':'اختر الطابعة','Add printer':'إضافة طابعة',
 'Print orientation':'اتجاه الطباعة','Choose print orientation':'اختر اتجاه الطباعة','Add print orientation':'إضافة اتجاه طباعة',
 'Flat':'مسطّح','On edge':'على الحافة','Upright':'عمودي','Inclined 45°':'مائل 45°',
 'Nozzle':'الفوهة','Nozzle temperature (°C)':'حرارة الفوهة (°C)','Bed':'السرير','Bed temperature (°C)':'حرارة السرير (°C)','Nozzle size':'قطر الفوهة','Nozzle diameter (mm)':'قطر الفوهة (mm)',
 'Layer height':'ارتفاع الطبقة','Layer height (mm)':'ارتفاع الطبقة (mm)','Fan min':'أدنى سرعة للمروحة','Part cooling fan minimum (%)':'أدنى سرعة لمروحة تبريد القطعة (%)',
 'Fan max':'أقصى سرعة للمروحة','Part cooling fan maximum (%)':'أقصى سرعة لمروحة تبريد القطعة (%)','Print speed':'سرعة الطباعة','Print speed (mm/s)':'سرعة الطباعة (mm/s)',
 'Infill':'الحشو','Infill (%)':'الحشو (%)','Walls':'الجدران','Annealing':'التلدين','Not annealed':'غير ملدّن','Annealed':'ملدّن','Temperature':'درجة الحرارة',
 'Annealing temperature (°C)':'حرارة التلدين (°C)','Time':'الزمن','Annealing time (h)':'زمن التلدين (h)',
 'Saved results':'النتائج المحفوظة','Compare filament averages':'مقارنة متوسطات الفتائل','Compare orientations':'مقارنة الاتجاهات','Back up all':'نسخ احتياطي للكل','Restore backup':'استعادة نسخة احتياطية',
 'Search saved results':'البحث في النتائج المحفوظة','Search material, brand, colour, printer…':'ابحث عن مادة أو علامة أو لون أو طابعة…','Filters':'عوامل التصفية','Filter saved results':'تصفية النتائج المحفوظة','Clear filters':'مسح عوامل التصفية',
 'Filament averages':'متوسطات الفتائل','Close':'إغلاق','Mean comparison quantity':'كمية مقارنة المتوسطات',
 'Choose material, brand and orientation. Each series uses its own completed, included pulls.':'اختر المادة والعلامة التجارية والاتجاه. تستخدم كل سلسلة سحباتها المكتملة والمشمولة فقط.',
 'Compare average curves':'مقارنة المنحنيات المتوسطة','Align specimens at':'محاذاة العيّنات عند','Rising force':'القوة الصاعدة','Reference force (N)':'قوة المرجع (N)',
 'Average filament curves':'منحنيات الفتائل المتوسطة','Print averages report':'طباعة تقرير المتوسطات','No saved tests yet.':'لا توجد اختبارات محفوظة بعد.',
 'Compare averages':'مقارنة المتوسطات','Overlay curves':'تراكب المنحنيات','Clear':'مسح','Opening the results folder…':'جارٍ فتح مجلد النتائج…','Retry folder save':'إعادة محاولة الحفظ في المجلد',
 'Series':'السلسلة','Orientation comparison':'مقارنة الاتجاهات','Compared property':'الخاصية المقارنة','Sort':'الترتيب',
 'Retention, high to low':'الاحتفاظ، من الأعلى إلى الأدنى','Retention, low to high':'الاحتفاظ، من الأدنى إلى الأعلى','Z strength, high to low':'مقاومة Z، من الأعلى إلى الأدنى','Filament name':'اسم الفتيلة',
 'Property map':'خريطة الخصائص','Save image':'حفظ الصورة','Y axis':'المحور Y','X axis':'المحور X','Color by':'التلوين حسب','Y reference':'مرجع Y','X reference':'مرجع X','None':'بلا',
 'Mean peak stress (MPa)':'متوسط ذروة الإجهاد (MPa)','Mean peak force (N)':'متوسط ذروة القوة (N)','Peak stress CV (%)':'معامل اختلاف ذروة الإجهاد CV (%)','Fan max (%)':'أقصى سرعة للمروحة (%)',
 'Included pulls':'السحبات المشمولة','Strength retention vs XY (%)':'الاحتفاظ بالمقاومة مقابل XY (%)','Specific strength σ/ρ (kN·m/kg)':'المقاومة النوعية σ/ρ (kN·m/kg)',
 'Beam index σ²ᐟ³/ρ':'مؤشر العارضة σ²ᐟ³/ρ','Panel index σ¹ᐟ²/ρ':'مؤشر اللوح σ¹ᐟ²/ρ','Density, assumed (g/cm³)':'الكثافة، مفترضة (g/cm³)','Filament color':'لون الفتيلة',
 'Property map of saved series':'خريطة خصائص السلاسل المحفوظة','Compare tests':'مقارنة الاختبارات','Comparison quantity':'كمية المقارنة','Align curves at':'محاذاة المنحنيات عند',
 'Select two or more saved tests.':'اختر اختبارين محفوظين أو أكثر.','Overlaid tests versus elapsed time':'اختبارات متراكبة مقابل الزمن المنقضي',
 'Hover or tap to inspect a sample. Arrow keys move along the trace.':'مرّر المؤشر أو المس لفحص عيّنة قياس. تتحرك مفاتيح الأسهم على امتداد المنحنى.',
 'Print comparison report':'طباعة تقرير المقارنة','Clear comparison':'مسح المقارنة',
 'Materials library: property map, filaments, metals and composites':'مكتبة المواد: خريطة الخصائص والفتائل والمعادن والمواد المركّبة',
 'Report preview':'معاينة التقرير','Back to bench':'العودة إلى المنصة','Print / Save PDF':'طباعة / حفظ PDF',
 'Tensile test report':'تقرير اختبار الشد','Force measured against time':'القوة مقيسة مقابل الزمن',
 'Edit test details':'تعديل تفاصيل الاختبار','Original series name':'الاسم الأصلي للسلسلة','Replaces filament, printer and print settings below':'يستبدل الفتيلة والطابعة وإعدادات الطباعة أدناه',
 'Result':'النتيجة','Exclude from averages (e.g. specimen slipped)':'استبعاد من المتوسطات (مثلاً عند انزلاق العيّنة)','Notes':'ملاحظات','Save details':'حفظ التفاصيل','Cancel':'إلغاء',
 'Filament settings':'إعدادات الفتيلة','List':'القائمة','Materials':'المواد','Brands':'العلامات التجارية','Colors':'الألوان','Spools / batches':'البكرات / الدفعات','Printers':'الطابعات',
 'Entry':'العنصر','Rename or remove':'إعادة التسمية أو الحذف','Add option':'إضافة خيار','Name':'الاسم','Save option':'حفظ الخيار','Remove from dropdown':'إزالة من القائمة المنسدلة',
 'Browser storage only. Start Open_TensileBench.cmd to enable saving beside the app.':'التخزين في المتصفح فقط. شغّل Open_TensileBench.cmd لتفعيل الحفظ بجانب التطبيق.',
 'Force (N)':'القوة (N)','Elapsed time (s)':'الزمن المنقضي (s)','Record a test or open a saved trace':'سجّل اختبارًا أو افتح منحنى محفوظًا','Ready to connect the load cell.':'جاهز لتوصيل خلية الحِمل.',
 'All materials':'كل المواد','All brands':'كل العلامات التجارية','All colors':'كل الألوان','All spools / batches':'كل البكرات / الدفعات','All orientations':'كل الاتجاهات','All printers':'كل الطابعات',
 'Choose a material to number repeat pulls.':'اختر مادة لترقيم السحبات المتكررة.','Choose an entry':'اختر عنصرًا',
 'Beige':'بيج','Black':'أسود','Blue':'أزرق','Brown':'بني','Green':'أخضر','Grey':'رمادي','Gray':'رمادي','Natural':'طبيعي','Orange':'برتقالي','Pink':'وردي','Purple':'بنفسجي',
 'Red':'أحمر','Silver':'فضي','Teal':'أزرق مخضرّ','Transparent':'شفاف','White':'أبيض','Yellow':'أصفر',
 'YouTube: Booster (@AhmedAlsarraf)':'يوتيوب: Booster (@AhmedAlsarraf)',
 'Waiting for TensileLogger on the selected USB port.':'بانتظار TensileLogger على منفذ USB المحدد.',
 'Device connected. Unload the grips, then tare the load cell.':'الجهاز متصل. أزل الحِمل عن الفكّين، ثم صفّر خلية الحِمل.',
 'Needs tare':'يحتاج إلى تصفير','Arrow: pull axis':'السهم: محور السحب','not annealed':'غير ملدّن','annealed':'ملدّن',
 'Broad face on the bed. Pull along the layer planes.':'الوجه العريض على السرير. السحب على امتداد مستويات الطبقات.',
 'Narrow edge on the bed. Pull along the layer planes.':'الحافة الضيقة على السرير. السحب على امتداد مستويات الطبقات.',
 'Pull across the stacked layer planes.':'السحب عبر مستويات الطبقات المتراكبة.','Pull axis at 45° to the bed.':'محور السحب بزاوية 45° على السرير.',
 'Completed tests will appear here.':'ستظهر الاختبارات المكتملة هنا.','Record and complete tests to build the map. Excluded pulls are left out.':'سجّل اختبارات وأكملها لبناء الخريطة. تُستثنى السحبات المستبعدة.',
 'No series has both values. Choose other axes.':'لا توجد سلسلة تحمل القيمتين. اختر محاور أخرى.','Hover a point for details; click it to compare its pulls.':'مرّر المؤشر على نقطة لعرض التفاصيل، وانقر عليها لمقارنة سحباتها.',
 'Completed.':'مكتمل.','Completed':'مكتمل','Starting acquisition…':'جارٍ بدء الاستحواذ على البيانات…','Recording. Start motion on the motor controller.':'جارٍ التسجيل. ابدأ الحركة من وحدة التحكم في المحرك.',
 'Recording':'جارٍ التسجيل','Saved series, one row per filament, orientation and print profile':'السلاسل المحفوظة، صف لكل فتيلة واتجاه وملف طباعة',
 'Select every series shown':'تحديد كل السلاسل المعروضة','Filament series':'سلسلة الفتيلة','Tests':'الاختبارات','Mean peak force':'متوسط ذروة القوة','Mean peak stress':'متوسط ذروة الإجهاد',
 'Mean peak stress ↓':'متوسط ذروة الإجهاد ↓','Mean peak stress ↑':'متوسط ذروة الإجهاد ↑','Specific strength':'المقاومة النوعية','CV':'CV','Last tested':'آخر اختبار',
 'Print settings not recorded':'إعدادات الطباعة غير مسجلة','No saved results match this search or these filters.':'لا توجد نتائج محفوظة تطابق هذا البحث أو عوامل التصفية هذه.',
 'Break detected. Ending the recording…':'اكتُشف الكسر. جارٍ إنهاء التسجيل…','Saving test…':'جارٍ حفظ الاختبار…',
 'Break detected, recording stopped automatically. Stop the motor. The test is available in Saved tests.':'اكتُشف الكسر وتوقف التسجيل تلقائيًا. أوقف المحرك. الاختبار متاح في «الاختبارات المحفوظة».',
 'Overlay all pulls':'تراكب كل السحبات','Edit series':'تعديل السلسلة','Overlay':'تراكب','force':'القوة','stress':'الإجهاد','Peak stress · force':'ذروة الإجهاد · القوة',
 'Open':'فتح','Delete':'حذف','Deleting removes tests and their samples from this browser and the results folder.':'الحذف يزيل الاختبارات وعيّناتها من هذا المتصفح ومن مجلد النتائج.',
 'Taring. Keep the grips unloaded and stationary.':'جارٍ التصفير. أبقِ الفكّين دون حِمل وثابتين.','Load cell ready. Enter the specimen details and record a test.':'خلية الحِمل جاهزة. أدخل تفاصيل العيّنة وسجّل اختبارًا.','Ready':'جاهز',
 'kN·m/kg':'kN·m/kg','samples/s':'عيّنة/s','tests and actions':'الاختبارات والإجراءات',
 'Each row compares an orientation (Z) with the flat series (XY) printed with the same filament and settings, XY as the reference. Completed, included pulls only; the filters above apply, except orientation.':
   'يقارن كل صف اتجاهًا (Z) بالسلسلة المسطّحة (XY) المطبوعة بالفتيلة والإعدادات نفسها، و XY هي المرجع. السحبات المكتملة والمشمولة فقط؛ وتنطبق عوامل التصفية أعلاه باستثناء الاتجاه.'
});
/* ===== report ===== */
add({
 'Specimens':'العيّنات','Tested':'تاريخ الاختبار','Issued':'تاريخ الإصدار','Specimen':'العيّنة','Time to peak':'الزمن حتى الذروة','Original area A₀':'المساحة الأصلية A₀',
 'Specimen preparation':'تحضير العيّنة','Parameter':'المُعامل','Value':'القيمة','Nozzle temperature':'حرارة الفوهة','Bed temperature':'حرارة السرير','Nozzle diameter':'قطر الفوهة',
 'Part cooling fan':'مروحة تبريد القطعة','— not recorded.':'— غير مسجّل.','Flat orientation on the build plate':'اتجاه مسطّح على سطح الطباعة',
 'Peak time¹':'زمن الذروة¹','Samples':'العيّنات المسجّلة','Rate':'المعدّل','Remarks':'ملاحظات','Force–time curve':'منحنى القوة–الزمن','Stress–time curve':'منحنى الإجهاد–الزمن',
 'Lightweight design':'التصميم خفيف الوزن','ρ, assumed':'ρ، مفترضة','Specific strength σ/ρ':'المقاومة النوعية σ/ρ','ties':'قضبان شد','spars, booms':'دعامات وأذرع','skins, webs':'أغلفة وألواح',
 'kN·m/kg · ties':'kN·m/kg · قضبان شد',
 'From mean peak stress σ (MPa) and density ρ (g/cm³); higher is lighter for the same strength. Use σ/ρ for parts in pure tension, σ²ᐟ³/ρ for beams in bending and σ¹ᐟ²/ρ for panels in bending, and compare materials only within one index.':
   'من متوسط ذروة الإجهاد σ (MPa) والكثافة ρ (g/cm³)؛ القيمة الأعلى تعني وزنًا أخف للمقاومة نفسها. استخدم σ/ρ للأجزاء تحت شد خالص، و σ²ᐟ³/ρ للعوارض تحت الانحناء، و σ¹ᐟ²/ρ للألواح تحت الانحناء، وقارن بين المواد ضمن مؤشر واحد فقط.',
 'Stiffness-limited parts (deflection, buckling, flutter) need Young’s modulus, which this bench does not measure.':'الأجزاء التي تحكمها الصلابة (الانحراف والانبعاج والرفرفة) تحتاج إلى معامل يونغ، وهذه المنصة لا تقيسه.',
 'Test conditions':'ظروف الاختبار','Uniaxial tension; force recorded against time':'شد أحادي المحور؛ تُسجَّل القوة مقابل الزمن','Force sensor':'حسّاس القوة',
 'Calibration factor':'معامل المعايرة','Sampling rate':'معدّل أخذ العيّنات','Tare':'التصفير','Pull clock':'ساعة السحب','Time zero on curve':'صفر الزمن على المنحنى',
 'Force tolerance':'تفاوت القوة','Not specified':'غير محدد','Motion':'الحركة','Engineering stress σ = F / A₀ (original area)':'الإجهاد الهندسي σ = F / A₀ (المساحة الأصلية)',
 'Displacement, strain and modulus are not measured.':'لا تُقاس الإزاحة ولا الانفعال ولا معامل المرونة.','Results relate only to the specimens tested.':'تخص النتائج العيّنات المختبَرة فقط.',
 'Tested by':'أجرى الاختبار','Signature':'التوقيع','Date':'التاريخ','Reviewed by':'راجعه','A₀':'A₀',
 'Tensile comparison report':'تقرير مقارنة الشد','Filament averages report':'تقرير متوسطات الفتائل','Orientation comparison report':'تقرير مقارنة الاتجاهات',
 'Materials comparison':'مقارنة المواد','Results relate only to the specimens tested':'تخص النتائج العيّنات المختبَرة فقط'
});
/* ===== messages and labels built by the scripts ===== */
add({
 '% infill':'% حشو','Actions':'الإجراءات','Add':'إضافة','Annealing not recorded':'التلدين غير مسجّل','Annealing temperature':'حرارة التلدين','Annealing time':'زمن التلدين',
 'Areas differ':'المساحات مختلفة','Average':'المتوسط',
 'Average curves: each point averages every included specimen of the series over their shared, aligned time range.':'المنحنيات المتوسطة: كل نقطة متوسط لكل العيّنات المشمولة في السلسلة ضمن مداها الزمني المشترك بعد المحاذاة.',
 'Brand unspecified':'العلامة التجارية غير محددة',
 'Browser preferences could not be saved for your next visit.':'تعذّر حفظ تفضيلات المتصفح لزيارتك القادمة.',
 'Browser storage failed. End the recording and export the displayed samples to CSV before closing this page.':'فشل التخزين في المتصفح. أنهِ التسجيل وصدّر العيّنات المعروضة إلى CSV قبل إغلاق هذه الصفحة.',
 'Changes apply to all':'تنطبق التغييرات على الكل','Check':'تحقق','Check the rig and stop motion on the controller.':'افحص جهاز الاختبار وأوقف الحركة من وحدة التحكم.',
 'Check the sheet and choose the orientation before recording.':'راجع البيانات واختر الاتجاه قبل التسجيل.','Check the values, choose the orientation, then save.':'راجع القيم واختر الاتجاه، ثم احفظ.',
 'Checking firmware':'جارٍ فحص البرنامج الثابت','Choose':'اختر','Choose a .3mf project file.':'اختر ملف مشروع ‎.3mf.','Choose a material first.':'اختر مادة أولًا.',
 'Choose a material for these tests.':'اختر مادة لهذه الاختبارات.','Close other Tensile Bench tabs to finish opening saved results.':'أغلق علامات تبويب Tensile Bench الأخرى لإكمال فتح النتائج المحفوظة.',
 'Coefficient of variation of stress':'معامل اختلاف الإجهاد','Compare':'مقارنة','Compare pulls':'مقارنة السحبات','Compared':'مُقارن',
 'Could not load curves.':'تعذّر تحميل المنحنيات.','Could not remove this option.':'تعذّرت إزالة هذا الخيار.','Could not save this option.':'تعذّر حفظ هذا الخيار.',
 'Curves plotted':'المنحنيات المرسومة','Custom orientation:':'اتجاه مخصص:','Damaged 3MF (ZIP directory).':'ملف 3MF تالف (فهرس ZIP).','Damaged 3MF (ZIP64 directory).':'ملف 3MF تالف (فهرس ZIP64).',
 'Deleted':'حُذف','Density is assumed: the typical filament value from the Tensile Bench materials library, not measured on the coupon. Printed parts are usually a little lighter, so these indices are conservative for 100 % infill.':
   'الكثافة مفترضة: هي القيمة النموذجية للفتيلة من مكتبة مواد Tensile Bench، وليست مقيسة على العيّنة. الأجزاء المطبوعة عادةً أخف قليلًا، لذا فهذه المؤشرات متحفظة عند حشو 100 %.',
 'Density, assumed':'الكثافة، مفترضة','Details saved for':'حُفظت التفاصيل لـ','Device disconnected.':'انقطع اتصال الجهاز.',
 'Device is already recording. End that run in Serial Monitor or reset the device.':'الجهاز يسجّل بالفعل. أنهِ ذلك التشغيل من Serial Monitor أو أعد تشغيل الجهاز.',
 'Device is disconnected.':'الجهاز غير متصل.','Device restarted during the pull. Recorded samples are available.':'أُعيد تشغيل الجهاز أثناء السحب. العيّنات المسجّلة متاحة.',
 'Difference':'الفرق','Dropdown option saved.':'حُفظ خيار القائمة المنسدلة.',
 'Each included specimen contributes one peak. SD is the sample standard deviation (n − 1).':'تُسهم كل عيّنة مشمولة بذروة واحدة. SD هو الانحراف المعياري للعيّنة (n − 1).',
 'Each included specimen contributes one peak. SD is the sample standard deviation (n − 1); CV = SD / mean.':'تُسهم كل عيّنة مشمولة بذروة واحدة. SD هو الانحراف المعياري للعيّنة (n − 1)؛ و CV = SD / المتوسط.',
 'Each included specimen contributes one peak. SD is the sample standard deviation and requires at least two specimens. σ/ρ uses the assumed typical filament density.':'تُسهم كل عيّنة مشمولة بذروة واحدة. SD هو الانحراف المعياري للعيّنة ويتطلب عيّنتين على الأقل. تستخدم σ/ρ الكثافة النموذجية المفترضة للفتيلة.',
 'Edit':'تعديل','Enter a nonnegative force tolerance, or leave it blank.':'أدخل تفاوت قوة غير سالب، أو اتركه فارغًا.','Enter a positive alignment force.':'أدخل قوة محاذاة موجبة.',
 'Enter a positive original area between 0.0001 and 1000000 mm².':'أدخل مساحة أصلية موجبة بين 0.0001 و 1000000 mm².','Enter a positive pull-start force, or leave it blank for recording time.':'أدخل قوة بدء سحب موجبة، أو اتركها فارغة للعمل بزمن التسجيل.',
 'Enter a positive reference force.':'أدخل قوة مرجع موجبة.','Excluded from statistics':'مستبعد من الإحصاءات','Export series CSV':'تصدير السلسلة CSV',
 'Fewer than 5 coupons per orientation; ISO 527 and ASTM D638 ask for at least 5.':'أقل من 5 عيّنات لكل اتجاه؛ يطلب المعياران ISO 527 و ASTM D638 خمس عيّنات على الأقل.',
 'Fields left on “Mixed” or blank keep each test’s own value. Tolerance, exclusion and notes stay per test.':'الحقول المتروكة على «مختلط» أو الفارغة تحتفظ بقيمة كل اختبار. يبقى التفاوت والاستبعاد والملاحظات خاصة بكل اختبار.',
 'Filament vendor is "Generic"; choose the brand.':'مورّد الفتيلة «Generic»؛ اختر العلامة التجارية.','Finish the current recording before editing tests.':'أنهِ التسجيل الحالي قبل تعديل الاختبارات.',
 'Folder copy up to date · TensileBench_Data/tests.json':'نسخة المجلد محدّثة · TensileBench_Data/tests.json',
 'Folder save pending. Keep the launcher open, check folder write access, then retry.':'الحفظ في المجلد معلّق. أبقِ المشغّل مفتوحًا وتحقق من صلاحية الكتابة في المجلد، ثم أعد المحاولة.',
 'Folder sync will resume when recording ends.':'ستُستأنف مزامنة المجلد عند انتهاء التسجيل.','From':'من','From recording start':'من بداية التسجيل',
 'Inclined':'مائل','Included tests':'الاختبارات المشمولة','Incomplete':'غير مكتمل','Interrupted':'متقطع',
 'Invalid backup contents. Restore cancelled.':'محتوى النسخة الاحتياطية غير صالح. أُلغيت الاستعادة.','Invalid catalog in backup.':'فهرس غير صالح في النسخة الاحتياطية.',
 'Loaded':'محمّل','Loading selected samples…':'جارٍ تحميل العيّنات المحددة…','Loading specimen samples…':'جارٍ تحميل عيّنات القياس…',
 'Local storage is unavailable. Open the localhost address in a normal browser profile.':'التخزين المحلي غير متاح. افتح عنوان localhost في ملف تعريف عادي للمتصفح.',
 'Mean':'المتوسط','Mean peak':'متوسط الذروة','Mean peak (MPa)':'متوسط الذروة (MPa)','Mean peak (N)':'متوسط الذروة (N)','Mean results':'نتائج المتوسطات','Measured':'مقيس',
 'Mixed':'مختلط','Mixed — keep each test’s value':'مختلط — الاحتفاظ بقيمة كل اختبار','Mixed:':'مختلط:',
 'Needs 2 or more coupons per orientation for a confidence interval.':'تحتاج فترة الثقة إلى عيّنتين أو أكثر لكل اتجاه.',
 'No TensileLogger reply. Check the selected USB port and the sketch, then reconnect.':'لا يوجد رد من TensileLogger. تحقق من منفذ USB المحدد ومن البرنامج المرفوع، ثم أعد الاتصال.',
 'No interval':'لا توجد فترة','No pairs yet. Record a flat (XY) series and an upright (ZX) or on-edge (XZ) series with the same filament and print settings, or clear the filters.':
   'لا توجد أزواج بعد. سجّل سلسلة مسطّحة (XY) وسلسلة عمودية (ZX) أو على الحافة (XZ) بالفتيلة وإعدادات الطباعة نفسها، أو امسح عوامل التصفية.',
 'No peak recorded':'لم تُسجّل ذروة','No recorded rising':'لا يوجد صعود مسجّل','No reference time':'لا يوجد زمن مرجعي','No samples':'لا توجد عيّنات',
 'No shared samples at this alignment':'لا توجد عيّنات مشتركة عند هذه المحاذاة','No shared time interval':'لا يوجد مدى زمني مشترك',
 'No slicer settings found in this 3MF. Save it as a project from Bambu Studio, OrcaSlicer or PrusaSlicer (File > Save project), not as an exported model.':
   'لم تُوجد إعدادات تقطيع في ملف 3MF هذا. احفظه مشروعًا من Bambu Studio أو OrcaSlicer أو PrusaSlicer (File > Save project)، وليس نموذجًا مُصدَّرًا.',
 'No start acknowledgement from the device.':'لم يصل تأكيد البدء من الجهاز.','No stop acknowledgement. Available samples have been kept.':'لم يصل تأكيد الإيقاف. احتُفظ بالعيّنات المتاحة.',
 'No traces at this alignment':'لا توجد منحنيات عند هذه المحاذاة','Not in file:':'غير موجود في الملف:','Not plotted at this alignment:':'غير مرسوم عند هذه المحاذاة:',
 'Omitted:':'محذوف:','Open this page in desktop Chrome or Edge at the local address in the guide.':'افتح هذه الصفحة في Chrome أو Edge على الحاسوب، على العنوان المحلي الوارد في الدليل.',
 'Open this version with Open_TensileBench.cmd.':'افتح هذا الإصدار بواسطة Open_TensileBench.cmd.','Opened':'فُتح',
 'Option removed from the test setup dropdown.':'أُزيل الخيار من قائمة إعداد الاختبار المنسدلة.','Orientation':'الاتجاه','Orientation and printer not set':'لم يُحدَّد الاتجاه والطابعة',
 'Orientation not recorded':'الاتجاه غير مسجّل','Orientation unspecified':'الاتجاه غير محدد','Orientations':'الاتجاهات','Out of range, left blank:':'خارج النطاق، تُرك فارغًا:',
 'Outside recorded time':'خارج الزمن المسجّل','Outside this alignment:':'خارج هذه المحاذاة:','Peak':'الذروة','Peak at':'الذروة عند',
 'Peak force is not compared where coupon cross-sections differ.':'لا تُقارن ذروة القوة عندما تختلف مقاطع العيّنات.','Peak stress CV':'معامل اختلاف ذروة الإجهاد CV',
 'Points: series means of completed pulls':'النقاط: متوسطات السلاسل للسحبات المكتملة','Port still open':'المنفذ ما زال مفتوحًا','Print':'طباعة',
 'Print settings not recorded. Add them with Edit details.':'إعدادات الطباعة غير مسجّلة. أضفها من «تعديل التفاصيل».','Print settings not recorded. Add them with Edit series.':'إعدادات الطباعة غير مسجّلة. أضفها من «تعديل السلسلة».',
 'Print speed is the outer wall speed.':'سرعة الطباعة هي سرعة الجدار الخارجي.','Property':'الخاصية','Pull clock starts at':'تبدأ ساعة السحب عند',
 'Reading':'جارٍ القراءة','Recorded':'مسجّل','Recorded force':'القوة المسجّلة','Recorded peak force':'ذروة القوة المسجّلة',
 'Recording ended with missing samples. Available rows have been saved.':'انتهى التسجيل مع عيّنات مفقودة. حُفظت الصفوف المتاحة.','Recording ended. The test is available in Saved tests.':'انتهى التسجيل. الاختبار متاح في «الاختبارات المحفوظة».',
 'Reduction':'الانخفاض','Reference':'المرجع','Release port':'تحرير المنفذ','Releasing port':'جارٍ تحرير المنفذ','Remove filter':'إزالة عامل التصفية','Report':'التقرير','Restored':'مُستعاد',
 'Retention':'الاحتفاظ','Retention = Z ÷ XY × 100. Reduction = (XY − Z) ÷ XY × 100 = 100 − retention. XY advantage = (XY − Z) ÷ Z × 100. Reduction and advantage describe the same difference against different references. CI = 95 % confidence interval.':
   'الاحتفاظ = Z ÷ XY × 100. الانخفاض = (XY − Z) ÷ XY × 100 = 100 − الاحتفاظ. أفضلية XY = (XY − Z) ÷ Z × 100. يصف الانخفاض والأفضلية الفرق نفسه منسوبًا إلى مرجعين مختلفين. CI = فترة الثقة 95 %.',
 'Retention = Z ÷ XY × 100. Reduction = (XY − Z) ÷ XY × 100 = 100 − retention. XY advantage = (XY − Z) ÷ Z × 100; reduction and advantage state the same difference against different references. Under each percentage, its 95 % confidence interval; under the difference, its p-value: Fieller’s method for the ratios, Welch’s t-test for the difference, Welch–Satterthwaite degrees of freedom. XY is the flat series printed with the same filament and settings; completed, included pulls only. Orientation notation after ISO/ASTM 52921.':
   'الاحتفاظ = Z ÷ XY × 100. الانخفاض = (XY − Z) ÷ XY × 100 = 100 − الاحتفاظ. أفضلية XY = (XY − Z) ÷ Z × 100؛ يعبّر الانخفاض والأفضلية عن الفرق نفسه منسوبًا إلى مرجعين مختلفين. تحت كل نسبة مئوية فترة ثقتها 95 %، وتحت الفرق قيمة p: طريقة فيلر (Fieller) للنسب، واختبار ويلش (Welch’s t-test) للفرق، ودرجات حرية ويلش–ساترثويت. XY هي السلسلة المسطّحة المطبوعة بالفتيلة والإعدادات نفسها؛ السحبات المكتملة والمشمولة فقط. رموز الاتجاه وفق ISO/ASTM 52921.',
 'SD (MPa)':'SD (MPa)','SD / mean':'SD / المتوسط','Same area':'المساحة نفسها','Sample SD (n − 1)':'الانحراف المعياري للعيّنة SD (n − 1)',
 'Sample stream timed out. Stop motion on the controller.':'انتهت مهلة تدفق العيّنات. أوقف الحركة من وحدة التحكم.','Samples missing at the first crossing':'عيّنات مفقودة عند العبور الأول',
 'Saved':'محفوظ','Saving is unavailable until storage works again.':'الحفظ غير متاح حتى يعود التخزين إلى العمل.','Saving to the results folder…':'جارٍ الحفظ في مجلد النتائج…',
 'Select':'تحديد','Select a Tensile Bench JSON backup.':'اختر نسخة احتياطية JSON من Tensile Bench.','Select two or more series to compare their averages.':'اختر سلسلتين أو أكثر لمقارنة متوسطاتهما.',
 'Serial link closed.':'أُغلق الاتصال التسلسلي.','Serial link closed. Available samples have been kept. Stop motion on the controller.':'أُغلق الاتصال التسلسلي. احتُفظ بالعيّنات المتاحة. أوقف الحركة من وحدة التحكم.',
 'Serial setup failed. Reconnect the device and try again.':'فشل إعداد الاتصال التسلسلي. أعد توصيل الجهاز وحاول مرة أخرى.',
 'Serial write failed while checking the device. Reconnect its USB cable and try again.':'فشلت الكتابة التسلسلية أثناء فحص الجهاز. أعد توصيل كابل USB وحاول مرة أخرى.',
 'Serial write failed. Available samples have been kept.':'فشلت الكتابة التسلسلية. احتُفظ بالعيّنات المتاحة.','Series compared':'السلاسل المقارنة','Several':'عدة',
 'Show all':'عرض الكل','Show the first':'عرض الأول','Signed live readings. Zero display band is off.':'قراءات حيّة بإشارتها. نطاق عرض الصفر متوقف.',
 'Simulated':'محاكى','Simulated pull':'سحبة محاكاة','Simulation':'محاكاة','Single':'منفرد','Specific strength σ/ρ ':'المقاومة النوعية σ/ρ',
 'Starts at':'تبدأ عند','Storage transaction failed':'فشلت عملية التخزين','Strength reduction':'انخفاض المقاومة','Strength retention':'الاحتفاظ بالمقاومة','Strength retention vs XY':'الاحتفاظ بالمقاومة مقابل XY',
 'Stress (MPa)':'الإجهاد (MPa)','Stress retention,':'الاحتفاظ بالإجهاد،','Switch to':'التبديل إلى','Taring':'جارٍ التصفير','Test details saved.':'حُفظت تفاصيل الاختبار.',
 'The USB port could not open. Retrying once…':'تعذّر فتح منفذ USB. إعادة المحاولة مرة واحدة…',
 'The browser could not release the serial port. Click Release port again, or close this tab and reopen Tensile Bench.':'تعذّر على المتصفح تحرير المنفذ التسلسلي. انقر «تحرير المنفذ» مرة أخرى، أو أغلق علامة التبويب هذه وأعد فتح Tensile Bench.',
 'The interval is unbounded: the XY scatter is too large for this number of coupons.':'الفترة غير محدودة: تشتت XY كبير جدًا بالنسبة إلى هذا العدد من العيّنات.',
 'The launcher could not access the results folder.':'تعذّر على المشغّل الوصول إلى مجلد النتائج.','The slicer settings in this 3MF could not be read.':'تعذّرت قراءة إعدادات التقطيع في ملف 3MF هذا.',
 'This 3MF could not be read.':'تعذّرت قراءة ملف 3MF هذا.','This 3MF is larger than 1 GB.':'ملف 3MF هذا أكبر من 1 GB.','This file is not a 3MF project (no ZIP directory found).':'هذا الملف ليس مشروع 3MF (لم يُعثر على فهرس ZIP).',
 'Time from':'الزمن من','Time from peak force (s)':'الزمن من ذروة القوة (s)','Time zero:':'صفر الزمن:','Unassigned':'غير مُسند','Unassigned material':'مادة غير مُسندة',
 'Unexpected serial data.':'بيانات تسلسلية غير متوقعة.','Unfinished':'غير منتهٍ','Unknown results file.':'ملف نتائج غير معروف.','Variation':'التباين',
 'Wait for the average curves to finish loading.':'انتظر حتى يكتمل تحميل المنحنيات المتوسطة.','Waiting for first sample':'بانتظار العيّنة الأولى',
 'Windows or the browser could not open the selected serial port. Close other Tensile Bench tabs and Arduino Serial Monitor / Plotter. Unplug and reconnect the device, then select its USB serial port in Connect device.':
   'تعذّر على Windows أو المتصفح فتح المنفذ التسلسلي المحدد. أغلق علامات تبويب Tensile Bench الأخرى و Arduino Serial Monitor / Plotter. افصل الجهاز وأعد توصيله، ثم اختر منفذه التسلسلي USB من «توصيل الجهاز».',
 'Wide CI':'فترة ثقة واسعة','XY advantage':'أفضلية XY','XY strength advantage':'أفضلية مقاومة XY',
 'Young’s modulus and elongation at break are not compared: the bench records force against time, not displacement.':'لا يُقارن معامل يونغ ولا الاستطالة عند الكسر: تسجّل المنصة القوة مقابل الزمن، لا الإزاحة.',
 'an unnamed material':'مادة بلا اسم','cool plate':'لوح بارد','cool plate (supertack)':'لوح بارد (Supertack)','engineering plate':'لوح هندسي','high temp plate':'لوح الحرارة العالية',
 'smooth pei plate':'لوح PEI أملس','supertack plate':'لوح Supertack','textured cool plate':'لوح بارد محبّب','textured pei plate':'لوح PEI محبّب',
 'every coupon has the same area: measure each one':'لكل العيّنات المساحة نفسها: قِس كل واحدة','excluded from the statistics.':'مستبعد من الإحصاءات.',
 'fewer than 5 coupons per orientation (ISO 527 and ASTM D638 ask for 5)':'أقل من 5 عيّنات لكل اتجاه (يطلب ISO 527 و ASTM D638 خمسًا)',
 'in averages':'في المتوسطات','included in averages':'مشمول في المتوسطات','layer height':'ارتفاع الطبقة','needs 2 or more coupons per orientation':'تحتاج إلى عيّنتين أو أكثر لكل اتجاه',
 'no typical density':'لا توجد كثافة نموذجية','not recorded':'غير مسجّل','orientation on the build plate':'الاتجاه على سطح الطباعة','outer wall':'الجدار الخارجي','peak force':'ذروة القوة','peak stress':'ذروة الإجهاد',
 'peak force is compared only when every coupon has the same cross-section; use stress':'تُقارن ذروة القوة فقط عندما يكون لكل العيّنات المقطع نفسه؛ استخدم الإجهاد',
 'print settings not recorded':'إعدادات الطباعة غير مسجّلة','the XY scatter is too large for this number of coupons':'تشتت XY كبير جدًا بالنسبة إلى هذا العدد من العيّنات',
 'the peak (comparison alignment)':'الذروة (محاذاة المقارنة)','the recording start':'بداية التسجيل','this material':'هذه المادة',
 'Excluded':'مستبعد','Outside shared data':'خارج البيانات المشتركة','Test trace ':'منحنى الاختبار',
 'Hover a point for details':'مرّر المؤشر على نقطة لعرض التفاصيل','Bars: ±1 SD':'الأشرطة: ±1 SD','No material':'لا توجد مادة','Simulation ·':'محاكاة ·',
 'Print orientation report for':'تقرير اتجاه الطباعة لـ','Print settings loaded from':'حُمّلت إعدادات الطباعة من','Project has':'المشروع يحتوي على',
 'Opening':'جارٍ الفتح','Rising force crossing':'عبور القوة الصاعدة','Peak force alignment':'محاذاة ذروة القوة'
});

/* ===== second pass: averages, orientation, comparison, dialogs ===== */
add({
 'SD':'SD','SD (N)':'SD (N)','σ/ρ (kN·m/kg)':'σ/ρ (kN·m/kg)','Stress retention':'الاحتفاظ بالإجهاد','Peak stress (MPa)':'ذروة الإجهاد (MPa)','Peak force (N)':'ذروة القوة (N)',
 'Each point averages all included specimens over their shared time range.':'كل نقطة متوسط لكل العيّنات المشمولة ضمن مداها الزمني المشترك.',
 'Mean peak stress (MPa) per series.':'متوسط ذروة الإجهاد (MPa) لكل سلسلة.','Mean peak force (N) per series.':'متوسط ذروة القوة (N) لكل سلسلة.',
 'Average stress–time curves':'منحنيات الإجهاد–الزمن المتوسطة','Average force–time curves':'منحنيات القوة–الزمن المتوسطة',
 'Time zero':'صفر الزمن','Outside this alignment':'خارج هذه المحاذاة','Not plotted at this alignment':'غير مرسوم عند هذه المحاذاة','Not in file':'غير موجود في الملف',
 'Omitted':'محذوف','Custom orientation':'اتجاه مخصص','Out of range, left blank':'خارج النطاق، تُرك فارغًا','Original label':'الاسم الأصلي','Mixed ':'مختلط',
 'Recorded peak force':'ذروة القوة المسجّلة','Showing recording time.':'يُعرض زمن التسجيل.','Try a different time reference.':'جرّب مرجعًا زمنيًا آخر.',
 'Dots mark the recorded peaks.':'تشير النقاط إلى الذروات المسجّلة.','unnamed':'بلا اسم','Peak force of each orientation against the flat (XY) series printed the same way':'ذروة القوة لكل اتجاه مقابل السلسلة المسطّحة (XY) المطبوعة بالطريقة نفسها',
 'Peak stress of each orientation against the flat (XY) series printed the same way':'ذروة الإجهاد لكل اتجاه مقابل السلسلة المسطّحة (XY) المطبوعة بالطريقة نفسها',
 'Pull-start force':'قوة بدء السحب','Original area':'المساحة الأصلية','Reference force':'قوة المرجع','Alignment force':'قوة المحاذاة',
 'Part cooling fan maximum':'أقصى سرعة لمروحة تبريد القطعة','Part cooling fan minimum':'أدنى سرعة لمروحة تبريد القطعة',
 'Every coupon has the same area':'لكل العيّنات المساحة نفسها','Record or restore completed tests for at least two filament series.':'سجّل اختبارات مكتملة أو استعدها لسلسلتين من الفتائل على الأقل.','Simulated pull':'سحبة محاكاة','Peak force ':'ذروة القوة'
});
add({
 '# of # series plotted.':'السلاسل المرسومة: # من #.','# of # plotted.':'المرسوم: # من #.','Series #':'السلسلة #','# °C, # mm (n = #)':'# °C، # mm (n = #)',
 'Every coupon has the same area (# mm²).':'لكل العيّنات المساحة نفسها (# mm²).',
 'Measure each one: # mm of thickness on a # mm coupon is a # % stress error.':'قِس كل واحدة: فرق # mm في السُمك على عيّنة سُمكها # mm يعني خطأً بنسبة # % في الإجهاد.',
 'Showing pairs for the # selected series.':'عرض الأزواج للسلاسل المحددة (#).','Show all #':'عرض الكل (#)','Show all # pairs':'عرض كل الأزواج (#)','Show the first #':'عرض أول #',
 'nozzle # °C':'الفوهة # °C','bed # °C':'السرير # °C','layer # mm':'الطبقة # mm','infill # %':'الحشو # %','# mm':'# mm',
 'Changes apply to all # tests.':'تنطبق التغييرات على كل الاختبارات (#).','Entered force tolerance ±# N.':'تفاوت القوة المُدخل ±# N.','±# MPa at this area.':'±# MPa عند هذه المساحة.',
 '# s aligned / # s recorded':'# s بعد المحاذاة / # s من التسجيل','# s recorded':'# s من التسجيل','Mean # N':'المتوسط # N','Mean peak stress # MPa':'متوسط ذروة الإجهاد # MPa',
 'Sample SD # MPa':'الانحراف المعياري للعيّنة # MPa','Mean peak force # N':'متوسط ذروة القوة # N','Sample SD # N':'الانحراف المعياري للعيّنة # N',
 'the first rising crossing of # N':'أول عبور صاعد لقيمة # N','Peak at # s':'الذروة عند # s'
});
/* ===== names that stay as they are (kept out of the miss list) ===== */
for(const k of ['ABS','ASA','PA','PC','PETG','PETG-CF','PLA','PLA+','TPU','eSUN','Polymaker','Prusament','SUNLU','TINMORRY','Bambu Lab','Bambu Lab A1','Bambu Lab P1S','Bambu Lab X1 Carbon','Bambu Lab H2S',
  'Creality K1','Prusa MK4S','XY','ZX','XZ','N','MPa','mm','mm²','s','h','°C','mm/s','g/cm³','kN·m/kg','CV','PrusaSlicer','Bambu Studio / OrcaSlicer','ABS Pro','Tough PLA','TPU 64D','TPU 95A',
  'PAHT-CF / PA12-CF','PEI (ULTEM)','PPA-CF Core','Nylon (PA6/CoPA)','TESTBRAND'])add({[k]:k});

/* ===== number templates: '#' stands for each number in order; '#2' picks the second ===== */
add({
 'Next: Test #':'التالي: الاختبار #','Test #':'الاختبار #','# mm nozzle':'فوهة # mm','# mm layer':'طبقة # mm','# walls':'# جدران','# % infill':'حشو # %','fan # %':'المروحة # %','fan #–# %':'المروحة #–# %',
 '# mm nozzle, not annealed':'فوهة # mm، غير ملدّن','Filters (#)':'عوامل التصفية (#)','Compare orientations (#)':'مقارنة الاتجاهات (#)',
 'Recorded force # N':'القوة المسجّلة # N','Waiting for the pull to reach # N. Recording signed samples.':'بانتظار وصول السحب إلى # N. تُسجَّل العيّنات بإشارتها.',
 'Peak at # s recorded':'الذروة عند # s من التسجيل','Peak # s after pull start':'الذروة بعد # s من بدء السحب','Time from # N rising (s)':'الزمن من صعود # N (s)',
 'Pull clock starts at # N (# s on the recording).':'تبدأ ساعة السحب عند # N (# s من التسجيل).','Force (N) versus Time from # N rising (s), # samples':'القوة (N) مقابل الزمن من صعود # N (s)، عدد العيّنات #',
 'Force (N) versus Elapsed time (s), # samples':'القوة (N) مقابل الزمن المنقضي (s)، عدد العيّنات #','Stress (MPa) versus Elapsed time (s), # samples':'الإجهاد (MPa) مقابل الزمن المنقضي (s)، عدد العيّنات #',
 'Stress (MPa) versus Time from # N rising (s), # samples':'الإجهاد (MPa) مقابل الزمن من صعود # N (s)، عدد العيّنات #',
 'beam #':'العارضة #','panel #':'اللوح #','ρ #':'ρ #','ρ # assumed':'ρ # مفترضة','last #-#-#':'آخر اختبار #-#-#','# in averages':'في المتوسطات: #',
 'Live zero band ±# N. Signed samples appear on the plot.':'نطاق الصفر الحيّ ±# N. تظهر العيّنات بإشارتها على الرسم.',
 'Auto stop ends the recording # s after force falls below # % of peak (armed above # N). Peak values are unchanged. The motor keeps running.':'ينهي الإيقاف التلقائي التسجيل بعد # s من هبوط القوة دون # % من الذروة (يتفعّل فوق # N). لا تتغير قيم الذروة. يبقى المحرك يعمل.',
 'Start and stop motion on the ZK-SMC# motor controller.':'ابدأ الحركة وأوقفها من وحدة التحكم في المحرك ZK-SMC#.','Use # to display all signed readings.':'استخدم # لعرض كل القراءات بإشارتها.',
 'The library file (library.html) was not found next to TensileBench.html. Copy it into the same folder, or open it online at almohands#.github.io/Filament-Spec-Index/docs/library.html.':'لم يُعثر على ملف المكتبة (library.html) بجانب TensileBench.html. انسخه إلى المجلد نفسه، أو افتحه عبر الإنترنت على almohands#.github.io/Filament-Spec-Index/docs/library.html.',
 'Tensile Bench v#.#.# · Force measured against time':'Tensile Bench v#.#.# · القوة مقيسة مقابل الزمن','YouTube: Booster (@AhmedAlsarraf) · Instagram: @a_alsarraf#s':'يوتيوب: Booster (@AhmedAlsarraf) · إنستغرام: @a_alsarraf#s',
 'Load cell, HX# amplifier, Arduino Nano running TensileLogger':'خلية حِمل، ومضخم HX#، و Arduino Nano يعمل ببرنامج TensileLogger','# counts/kg':'# عدّة/kg',
 'Unloaded, mean of # readings':'دون حِمل، متوسط # قراءة','Starts at # N rising':'تبدأ عند صعود # N','First rising crossing of # N':'أول عبور صاعد لقيمة # N','From # N rising':'من صعود # N',
 'ZK-SMC# motor controller; crosshead speed not recorded':'وحدة التحكم في المحرك ZK-SMC#؛ سرعة الرأس المتحرك غير مسجّلة',
 '¹ Measured from the first rising crossing of # N.':'¹ مقيس من أول عبور صاعد لقيمة # N.','Time zero: First rising crossing of # N. Dots mark the recorded peaks.':'صفر الزمن: أول عبور صاعد لقيمة # N. تشير النقاط إلى الذروات المسجّلة.',
 '# samples/s':'# عيّنة/s','Issued #-#-# #:#':'صدر في #-#-# #:#','# °C, # mm':'# °C، # mm','Bars: ±# SD':'الأشرطة: ±# SD','±# SD bars':'أشرطة ±# SD','Inclined #°':'مائل #°',
 'Fan max must be at least fan min (# %).':'يجب ألّا تقل أقصى سرعة للمروحة عن أدناها (# %).','Live zero band ±# N':'نطاق الصفر الحيّ ±# N',
 'mean ± SD, n = #':'المتوسط ± SD، n = #','# s recorded':'# s مسجّلة','Recording began above # N':'بدأ التسجيل فوق # N','No recorded rising crossing at # N':'لا يوجد عبور صاعد مسجّل عند # N',
 'Entered force tolerance ±# N':'تفاوت القوة المُدخل ±# N','Entered tolerance ±# N':'التفاوت المُدخل ±# N','# MPa at this area.':'# MPa عند هذه المساحة.',
 '# s after pull start':'# s بعد بدء السحب','Peak # s after pull start':'الذروة بعد # s من بدء السحب','Peak time #':'زمن الذروة #'
});

/* ===== pattern rules for sentences built from parts ===== */

/* keep: orientation notation, statistics and symbols only */
rule(/^[XYZ\d\s÷×−+().,%·<>=–±/]+$/,m=>m[0]);
rule(/^p [<=>≤] [\d.]+(?: × 10\S+)?$/,m=>m[0]);
rule(/^(?:95 % )?CI [\d.]+–[\d.]+(?: %)?$/,m=>m[0]);
rule(/^n [<=>] \d+$/,m=>m[0]);
rule(/^(?:SD|CV) [\d.]+(?: %| MPa| N)?$/,m=>m[0]);
rule(/^[\d.]+ ± [\d.]+ (?:N|MPa|%|kN·m\/kg)$/,m=>m[0]);
rule(/^([^\n]+)\n([\s\S]+)$/,m=>m[0].split('\n').map(x=>tr(x)).join('\n'));
rule(/^of (XY|ZX|XZ)$/,m=>'من '+m[1]);
rule(/^over (XY|ZX|XZ)$/,m=>'أعلى من '+m[1]);
rule(/^(.+) and (XY|ZX|XZ)$/,m=>tr(m[1])+' و '+m[2]);
rule(/^: (.+)$/,m=>': '+tr(m[1]));
rule(/^(.+) \(n = (\d+)\)$/,m=>tr(m[1])+' (n = '+m[2]+')');
rule(/^(.+) ([↑↓])$/,m=>tr(m[1])+' '+m[2]);
rule(/^Time zero = (.+?)\.?$/,m=>'صفر الزمن = '+tr(m[1])+'.');
rule(/^(Force \(N\)|Stress \(MPa\)) versus (.+), (\d+) samples$/,m=>tr(m[1])+' مقابل '+tr(m[2])+'، عدد العيّنات '+m[3]);
rule(/^(.+?) — (.+)$/,m=>tr(m[1])+' — '+tr(m[2]));
rule(/^(.+?) \/ (.+)$/,m=>{const a=tr(m[1]),b=tr(m[2]);return a===m[1]&&b===m[2]?null:a+' / '+b;});
rule(/^Edit (\d+) tests?$/,m=>'تعديل '+P(m[1],TESTS));
rule(/^Deleted (\d+) tests?\.$/,m=>'حُذف '+P(m[1],TESTS)+'.');
rule(/^Details saved for (\d+) tests?\.$/,m=>'حُفظت التفاصيل لـ '+P(m[1],TESTS)+'.');
rule(/^(\d+) tests? included in the backup\.$/,m=>'تتضمن النسخة الاحتياطية '+P(m[1],TESTS)+'.');
rule(/^Rename or remove (.+)$/,m=>'إعادة تسمية أو حذف: '+tr(m[1]));
rule(/^Reading (.+)…$/,m=>'جارٍ قراءة '+m[1]+'…');
rule(/^Print settings loaded from (.+)\. Check them before recording\.$/,m=>'حُمّلت إعدادات الطباعة من '+m[1]+'. راجعها قبل التسجيل.');
rule(/^Project has (\d+) filaments; filament 1 was used\. Check material and color\.$/,m=>'يحتوي المشروع على '+P(m[1],['فتيلة واحدة','فتيلتين','# فتائل','# فتيلة'])+'؛ استُخدمت الفتيلة 1. تحقق من المادة واللون.');
rule(/^Objects use (\d+) filaments; filament (\d+) was used\. Check material and color\.$/,m=>'تستخدم الكائنات '+P(m[1],['فتيلة واحدة','فتيلتين','# فتائل','# فتيلة'])+'؛ استُخدمت الفتيلة '+m[2]+'. تحقق من المادة واللون.');
rule(/^Objects differ in (.+) \((.+)\); left blank\.$/,m=>'تختلف الكائنات في '+tr(m[1])+' ('+m[2]+')؛ تُرك فارغًا.');
rule(/^(.+) is too large to read\.$/,m=>m[1]+' أكبر من أن يُقرأ.');
rule(/^(.+) uses an unsupported compression method\.$/,m=>m[1]+' يستخدم طريقة ضغط غير مدعومة.');
rule(/^(.+) must be a whole number\.$/,m=>'يجب أن تكون قيمة «'+tr(m[1])+'» عددًا صحيحًا.');
rule(/^(.+) must be between (\S+) and (\S+?)(?: (.+?))?\.$/,m=>'يجب أن تكون قيمة «'+tr(m[1])+'» بين '+m[2]+' و '+m[3]+(m[4]?' '+m[4]:'')+'.');
rule(/^Enter the (.+)\.$/,m=>'أدخل '+tr(m[1])+'.');
rule(/^Recorded as “(.+)”\. Saving print settings replaces this label with them\.$/,m=>'سُجّل باسم «'+m[1]+'». حفظ إعدادات الطباعة يستبدل هذا الاسم بها.');
rule(/^(.+) was recorded as “(.+)” before print settings were captured\.$/,m=>tr(m[1])+' سُجّل باسم «'+m[2]+'» قبل تسجيل إعدادات الطباعة.');
rule(/^(.+) (?:is|are) excluded from the statistics\.$/,m=>'مستبعد من الإحصاءات: '+m[1].split(', ').map(x=>tr(x)).join('، ')+'.');
rule(/^No typical density is listed for (.+)\.$/,m=>'لا توجد كثافة نموذجية مدرجة لـ '+m[1].split(', ').map(x=>tr(x)).join('، ')+'.');
rule(/^No typical density for (.+)$/,m=>'لا توجد كثافة نموذجية لـ '+tr(m[1]));
rule(/^(Not in file|Out of range, left blank|Mixed|Omitted): (.+)\.$/,m=>tr(m[1])+': '+m[2].split(/, |\. /).map(x=>tr(x)).join('، ')+'.');
rule(/^Color (#[0-9A-Fa-f]{6}) read as (.+)\.$/,m=>'قُرئ اللون '+m[1]+' على أنه '+tr(m[2])+'.');
rule(/^Saved (.+)\.$/,m=>'حُفظ '+tr(m[1])+'.');
rule(/^Compare (.+)$/,m=>'مقارنة '+tr(m[1]));
rule(/^(Peak stress|Peak force) of each orientation against the flat \(XY\) series printed the same way$/,m=>tr(m[1])+' لكل اتجاه مقابل السلسلة المسطّحة (XY) المطبوعة بالطريقة نفسها');
rule(/^Print orientation report for (.+), (.+)$/,m=>'طباعة تقرير الاتجاه لـ '+tr(m[1])+'، '+tr(m[2]));
rule(/^Print orientation report for (.+)$/,m=>'طباعة تقرير الاتجاه لـ '+tr(m[1]));
rule(/^¹ Measured from (.+)\.$/,m=>'¹ مقيس من '+tr(m[1])+'.');
rule(/^Delete (\d+) tests?$/,m=>'حذف '+P(m[1],TESTS));

rule(/^(\d+) samples$/,m=>P(m[1],SAMPLES));
rule(/^(\d+) tests?$/,m=>P(m[1],TESTS));
rule(/^(\d+) series$/,m=>P(m[1],SERIES));
rule(/^(\d+) pulls?$/,m=>P(m[1],PULLS));
rule(/^(\d+) included pulls?$/,m=>P(m[1],INC));
rule(/^(\d+) series selected$/,m=>'المحدد: '+P(m[1],SERIES));
rule(/^(\d+) series · (\d+) tests?$/,m=>P(m[1],SERIES)+' · '+P(m[2],TESTS));
rule(/^Delete series \((\d+) tests?\)…$/,m=>'حذف السلسلة ('+P(m[1],TESTS)+')…');
rule(/^Restored (\d+) tests?\. Skipped (\d+) existing or duplicate entr(?:y|ies)\.$/,m=>'استُعيد: '+P(m[1],TESTS)+'. تُخطّي: '+m[2]+' من الإدخالات الموجودة أو المكررة.');
rule(/^(\d+) of (\d+) series plotted \((\d+) included pulls?\)\.$/,m=>'السلاسل المرسومة: '+m[1]+' من '+m[2]+' (السحبات المشمولة: '+m[3]+').');
rule(/^(\d+) without (.+) not shown\.$/,m=>'لم تُعرض '+P(m[1],SERIES)+' لعدم توفر '+list(m[2])+'.');
rule(/^Property map: (.+) against (.+), (\d+) series\.$/,m=>'خريطة الخصائص: '+tr(m[1])+' مقابل '+tr(m[2])+'، '+P(m[3],SERIES)+'.');
rule(/^Delete (\d+) tests? from “(.+)”\? The selected tests and their samples will be removed from this browser and its linked folder archive\.$/,
     m=>'حذف '+P(m[1],TESTS)+' من «'+tr(m[2])+'»؟ ستُزال الاختبارات المحددة وعيّناتها من هذا المتصفح ومن أرشيف المجلد المرتبط به.');
rule(/^Opened (.+?)(\.?)$/,m=>'فُتح: '+tr(m[1])+m[2]);
rule(/^Select (.+)$/,m=>'تحديد '+tr(m[1]));
rule(/^Open (.+): tests and actions$/,m=>'فتح '+tr(m[1])+': الاختبارات والإجراءات');
rule(/^Open (.+)$/,m=>'فتح '+tr(m[1]));
rule(/^Overlay (.+)$/,m=>'تراكب '+tr(m[1]));
rule(/^Delete (.+)$/,m=>'حذف '+tr(m[1]));
rule(/^Remove filter (.+)$/,m=>'إزالة عامل التصفية '+tr(m[1]));
rule(/^(.+) ✕$/,m=>tr(m[1])+' ✕');
rule(/^Add (.+)$/,m=>'إضافة '+tr(m[1]));
rule(/^(.+), (Flat|Upright|On edge|Inclined 45°)$/,m=>tr(m[1])+'، '+tr(m[2]));
rule(/^(XY|ZX|XZ) (Flat|Upright|On edge|Inclined 45°)$/,m=>m[1]+' '+tr(m[2]));
rule(/^(\d+\/\d+\/\d+), (\d+:\d+) (AM|PM)$/,m=>m[1]+'، '+m[2]+(m[3]==='AM'?' ص':' م'));
rule(/^(TB-\d{8}-[0-9A-F]{4})$/,m=>m[1]);
rule(/^Report (TB-\d{8}-[0-9A-F]{4})$/,m=>'التقرير '+m[1]);
rule(/^(.+) orientation on the build plate$/,m=>'اتجاه '+tr(m[1])+' على سطح الطباعة');
rule(/^(Flat|Upright|On edge|Inclined 45°) orientation\. (.+)$/,m=>'اتجاه '+tr(m[1])+'. '+tr(m[2]));
rule(/^v\d+\.\d+\.\d+$/,m=>m[0]);
rule(/^Tensile Bench v\d+\.\d+\.\d+$/,m=>m[0]);
rule(/^Instagram: (@\S+)$/,m=>'إنستغرام: '+m[1]);
})();
