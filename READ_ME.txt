Tensile Bench v2.1.0
====================

What is new in v2.1.0

Use Back up all before upgrading and keep your old data folder. Extract
into a new folder. Follow Updating from earlier releases below. You can
keep your existing Nano firmware.

- Inspect the specimen after each pull. Select the outcome under the
  chart, then Save review. Gauge fracture and Layer separation in gauge
  can enter averages. Slips, grip breaks, early stops, missing samples
  and unreviewed pulls stay in your history outside the statistics.
- Set the minimum peak under Reading tolerance before recording. The
  default is 2 N. Existing positive completed tests retain their legacy
  status unless reviewed or excluded. Check older tests for false starts.
- Enter both area and force tolerances for worst-case stress bounds.
  Review unusually long sample intervals under the trace.
- Compare mean stress against a reference series. The 95% interval uses
  the between-specimen variation of two or more independent pulls.
- Load cell verification records eight live readings per mass. Use three
  or more distinct reference masses for a suggested factor multiplier.
  Export points before tare or disconnect. No firmware changes are made.
- Separate backups are kept for multiple deletions in the same second.

What is new in v2.0.0
- English and Arabic. The bench, the materials library and the website
  switch languages with the ع / EN button in the header; English is the
  default. Arabic is right to left. Unit symbols, material, brand and
  printer names stay in Latin script; numbers keep their units beside
  them. Messages, tooltips, dialogs, chart labels and printed reports
  are translated. Saved data, CSV files and file names stay in English.
  The bench, library and website share one language setting.
- New palette after the CriptoKit template: #151515 and #202020 panels,
  lime #CBFC01 accent, #828282 and #D9D9D9 greys. Dark by default; the
  light theme keeps the lime accent on warm white. Only the colours
  were taken from the template.
- Light mode now covers every tab, including Library and Calibration
  and equations. The embedded library follows the bench's theme and
  language.
- Header controls are icons: channel (play), Instagram (camera), theme
  (sun / moon) and language (ع / EN). They are original symbols, not
  the YouTube or Instagram logos.
- The equation diagrams animate when they scroll into view (lines draw
  in, arrows push, signals flow, markers pulse). They pause off screen
  and stay still when the system asks for reduced motion.
- Library calculator figures redraw only when the load case changes.
- Fixed: a comparison printed while the alignment force was invalid
  labelled its time axis "Time from undefined N rising".

What is new in v1.9.3
- Calibration and equations tab redrawn: every equation has a diagram,
  the formula, its symbols and a worked example from your own PETG-CF
  pulls of 2 Dec 2026. It runs from the load cell to the report (tare,
  counts to force, calibration factor, zero band, area and stress,
  sampling rate, peak and pull clock, auto-stop, aligned time, average
  curves), then a series (mean, SD, CV, XY against Z, strength per
  weight), then the library calculators (sections, axial and buckling,
  four beam cases, torsion, thermal, breaking length, tension + torsion).
  The wiring and calibration steps are drawn as well.
- Colours as on the landing page: navy panels, green for what you set or
  measure, yellow for what is calculated, blue for recorded traces.
- Library -> Calculators draws the active load case and cross-section
  with the same diagrams and shows the formulas as maths.

What is new in v1.9.2
- Selection tab in the library: enter the minimum design strength,
  tensile strength, modulus, elongation and temperature limit and the
  maximum density, choose groups and the process (printable, or
  machined/cast/moulded), and rank what passes by the lightest tie,
  beam or panel. Each value shows its margin and its type: specification
  minimum (min), typical, your test (test) or estimate (est). Materials
  without the data are listed under "Need data", not dropped.
- Calculators tab: axial member (with Euler buckling), beam (four load
  cases; rectangle, round bar, round tube), torsion, thermal expansion
  and restraint stress, specific strength and breaking length, and
  tension + torsion (von Mises and Tresca). The library fills in the
  properties; you can overwrite any of them. Formulas and limits are
  shown. Checked against textbook cases.
- Property map: seven charts (strength or stiffness vs density,
  stiffness vs strength, toughness vs density, expansion vs
  conductivity, hardness vs strength, strength vs temperature limit).
  Hollow markers are estimates; bars are published ranges.
- Compare: a property table with numbered sources and a radar profile.
  Your repeat tests appear as box plots next to the datasheet value
  (the bench now sends every specimen, not only the mean).
- 359 sourced values for 64 industrial materials (thermal expansion,
  conductivity, specific heat, Poisson's ratio, shear modulus, hardness,
  fracture toughness, fatigue strength, temperature limits). The build
  checks every value and refuses to build if one fails.
- Units switch: SI or imperial (ksi, Msi, lb/in3, F) for the library.

What is new in v1.9.1
- Materials library rebuilt: 45 printed filaments (new: ABS Pro) and 71
  industrial materials (aluminium, steels and cast irons, stainless,
  titanium, nickel and copper alloys, magnesium and zinc, moulded
  engineering plastics, elastomers, composites, ceramics and glass,
  wood and foam cores).
- Search everywhere: type PET-CF, ABS, 6061, 4130... on the property map
  (matches are highlighted and labelled), in Compare, in Filaments and in
  Industrial materials. The ranking can show every material.
- Compare now takes any 8 materials, printed or industrial, plus your own
  series: density, tensile, Z, yield, E, elongation, sigma/rho, E/rho and
  the mass needed for the same tie, beam or panel, against a reference
  you choose. Every card has an "Add to comparison" button.
- Filaments and Classes are one tab; the structure explanation folds
  away at the top.
- Arabic corrected: chart labels and the temperature legend were mirrored,
  letter spacing broke the Arabic script, "enclosure" is now حجرة طباعة
  مغلقة instead of حاضنة, and several phrases were rewritten.
- New type: IBM Plex Sans, Plex Sans Arabic and Plex Mono, embedded so they
  work offline. The bench and the website use the same fonts on screen;
  the printed report is unchanged.

What is new in v1.9.0
- Library tab: the Filament Spec Index is now the Materials library,
  inside the bench. It needs library.html in the same folder as
  TensileBench.html (the launcher serves it too).
- Property map: every material on one strength-density (or
  stiffness-density) chart. Your saved series appear as white diamonds.
  A dashed line through your best series, or Al 6061-T6, shows what is
  lighter for the same job as a tie, beam or panel. A ranking table
  below lists the best materials for that index.
- 44 printed filaments (new: PA12, PA12-CF, PEKK, PEEK-CF, PPSU, PVDF,
  PC-ABS, PP-GF30, LW-PLA, TPU 64D, PEBA). PAHT-CF and PA12-CF are now
  separate entries.
- 26 engineering benchmarks: aluminium (1100, 5052, 6061, 6082, 2024,
  7075), S235/S355, 4140, 304/316, 17-4PH, Ti-6Al-4V, AZ31B magnesium,
  carbon/glass/aramid composites and machined PEEK, POM, PA6, UHMW-PE,
  PC. Metals show the specification minimum and the typical value, with
  advantages, disadvantages, uses and sources.
- The library is English/Arabic (button at the top). The same page is
  public at almohands87.github.io/Filament-Spec-Index/docs/library.html, where you
  can load a backup file to see your own results.

What is new in v1.8.8
- Strength-to-weight. Each series shows its specific strength sigma/rho
  (kN*m/kg) using the typical filament density from the Filament Spec
  Index (assumed, not measured; PETG-CF 1.30 g/cm3). Sort Saved results
  by it to find the strongest material per gram.
- For lightweight design (aircraft, drones) use the index that matches
  the part: sigma/rho for parts in tension, sigma^(2/3)/rho for beams and
  spars, sigma^(1/2)/rho for skins and panels. All three are on the
  Property map and in a "Lightweight design" section of the reports.
- Stiffness-limited parts (deflection, buckling, flutter) need Young's
  modulus, which the bench does not measure yet.

What is new in v1.8.7
- Saved results is one table: one row per filament series with tests,
  mean force, mean stress (with a bar), CV and the last date. Click a
  column heading to sort.
- Search box and Filters button; active filters show as chips you can
  remove with one click.
- Tick series to compare them: a bar appears with Compare averages,
  Compare orientations and Overlay curves.
- Click a series to open its panel: statistics, its tests (Open, overlay,
  delete), Export CSV and Edit series. Deleting a whole series is only
  there, at the bottom, and always asks first.

What is new in v1.8.6
- Orientation comparison: "Compare orientations (n)" in the Results tab
  opens a compact table, one row per pair, sortable, first 12 rows then
  "Show all". For each flat (XY) series that has
  an upright (ZX) or on-edge (XZ) series printed with the same filament and
  settings, the bench shows the strength retention: mean peak stress of the
  other orientation divided by the flat mean, with its 95 % confidence
  interval, the strength lost and a Welch t-test. Example: Z keeps 78.4 % of
  XY strength (95 % CI 76.2-80.7 %).
- Terms, with XY (flat) as the reference:
    Strength retention    = Z / XY x 100              (78.4 %)
    Strength reduction    = (XY - Z) / XY x 100       (21.6 %)
    XY strength advantage = (XY - Z) / Z x 100        (27.5 %)
    Absolute difference   = XY - Z                    (11.70 MPa)
  Reduction and advantage describe the same difference against different
  references. Stress or force can be compared; force only when every
  coupon has the same cross-section. Modulus and elongation are not
  measured by this bench.
- The same comparison prints on test and averages reports, and "Print
  report" on a card gives a full Orientation comparison report.
- The Property map can plot "Strength retention vs XY" on either axis.
- Use at least 5 coupons per orientation and measure every coupon's area;
  the card warns when either is missing.

What is new in v1.8.5
- New look to match the website: navy header with a blue glow, rounded
  buttons and panels, and dark mode by default (Light mode is one click
  away and is remembered). Functions, layout and the printed report are
  unchanged.

What is new in v1.8.4
- Auto stop after the break. A tick box under the area fields in Run
  control, on by default. Once force passes 20 N, recording ends when it
  stays below 10 % of the peak for 1 s, and the test is saved as usual.
  It only reads the samples, so peak force, peak stress, peak time and the
  pull clock are exactly as measured; only the unloaded tail is shorter.
  The motor on the ZK-SMC02 keeps running: stop it by hand. Untick it for
  materials that neck and sag slowly (TPU, annealed PLA).
- Run control moved into the chart panel. The plot keeps its height; the
  column beside it holds Next specimen, Original area, Start pull clock,
  Tare, Record and a "How a pull runs" note. The Test tab fits one
  1440 x 900 screen.
- The live tiles (Status, Load cell, Force, Peak force, Peak stress, Test
  time) stay pinned under the header while you scroll (screens wider than
  520 px).

What is new in v1.8.3
- Specimen card. The Specimen panel shows the series in three lines with
  "Edit specimen" (opens the full sheet in a side drawer) and "Load from
  3MF". Original area and Start pull clock sit in Run control, because
  they are checked every coupon.

What is new in v1.8.2
- Edit many tests at once. Results tab: "Edit series" on each series,
  "Edit all N tests" on each material, and "Edit details" under Compare
  tests for the tests you ticked. Fields that differ show "Mixed - keep
  each test's value"; blank number fields also keep each test's value.
  Tolerance, exclusion and notes stay per test. Load from 3MF works here.
- Spool / batch field (Filament section). Give a new spool or a new print
  batch its own entry (e.g. "Spool 2 - Dec 2026") and its tests form a new
  series with their own Test 1, 2, 3 and average, instead of being mixed
  into the old one. Each series line also shows the dates it was tested.
- Property map (Results tab): one point per series. Choose the Y and X
  axes (strength, force, CV, nozzle/bed temperature, layer, nozzle size,
  speed, fan, infill, walls, annealing temperature), color the points by
  material, brand, color, spool, orientation, printer or annealing, add
  dashed reference lines and +-1 SD bars. Hover a point for its details;
  click it to overlay its pulls in Compare tests. "Save image" writes a
  1600 x 1000 PNG for sharing, with your name and channels.
  The map follows the filters at the top of Saved results.


What is new in v1.8.1
- Filament color and printer on every test. Both are dropdowns with a "+"
  to add your own entries (Settings lists them too). Tests are averaged
  only with the same material, brand, color, orientation and printer, so
  a black and a white PETG-CF are separate series.
- Load from 3MF: in the Specimen panel (and in Edit details for an older
  test) choose a Bambu Studio, OrcaSlicer or PrusaSlicer project file.
  It fills material, brand, color, printer, nozzle and bed temperature,
  layer height, outer wall speed, fan, infill and walls. Per-object
  overrides are used when all objects agree; if objects differ, that field
  is left blank and the note says why. Orientation and annealing are not
  in a 3MF, so set them yourself. Save the 3MF as a project (File > Save
  project), not as an exported model. The file is read in the browser and
  is not copied or uploaded anywhere.
- Nozzle size (mm) under Print settings, 0.4 by default on new tests. Change
  it for other nozzles; the value is remembered for the next coupon. A 3MF
  import sets it from the project. Tests with different nozzle sizes are
  separate series. Older tests stay blank until you enter it.
- Color is named from the slicer's color code (e.g. #2B2B2D -> Black);
  change it in the dropdown if your filament has another name.
- Color and Printer filters on the Results tab, color and printer in the
  report header, CSV exports (filament_color, printer) and backups.

What is new in v1.8 (design only; all v1.7 functions unchanged)
- Lab-workstation layout: workflow tabs under the title bar (Test, Results,
  Calibration and equations). Opening a saved test or starting a recording
  switches to the Test tab.
- Readout band: Status, Load cell, Force, Peak force, Peak stress and Test
  time as instrument tiles. The Status tile reads Offline, Needs tare,
  Ready or Recording, and turns red while recording.
- Run control panel with large Tare, green Record and red End buttons,
  beside the plot. Specimen sheet below it.
- Lab blue replaces signal yellow for actions and selection; held peak
  values stay amber. In light mode the plot is drawn on white with blue-
  first trace colors; dark mode keeps the dark scope.
- Title bar and report header show the YouTube channel (Booster,
  @AhmedAlsarraf) and Instagram (@a_alsarraf80s).
- Larger logo, title and name in the title bar.
- Fresh start: all earlier tests, sample files (TINMORRY) and old snapshots
  were removed on 2026-12-02. TensileBench_Data/tests.json lists the removed
  test IDs so the browser drops its copies on the next launch.


What is new in v1.7
- New instrument-style interface (see DESIGN.md). Live load, Tare and Record
  stay pinned at the top while you scroll; recording turns the bar red.
  Messages appear in a status bar at the bottom of the window.
- Results archive snapshots: before each write the launcher copies
  tests.json into TensileBench_Data/backups/ (newest 30 kept). To recover,
  close the launcher, copy a snapshot over tests.json, or use Restore backup.
- Start_TensileBench.py accepts --no-browser. Run launcher tests with:
  python -m unittest discover tests
- Architecture notes and proposed next steps: docs/ARCHITECTURE.md.

Folder storage in v1.6
Extract the ZIP into a writable folder. Start Open_TensileBench.cmd and keep
its console open. The launcher creates TensileBench_Data/tests.json beside
Start_TensileBench.py. This file contains test metadata and signed samples.
Check the status under Saved results for confirmation or a retry action.
Opening the HTML directly uses browser storage. Use Back up all in the
old page first if you used a different browser, profile, address or port.

Updating from earlier releases
Close the old launcher and tab. Start this version in the same browser
profile at http://127.0.0.1:8765/ to access your existing tests. The
first launch copies those tests into the new folder. A fresh profile at the
launcher address loads tests from that folder. The existing TensileLogger
works with this interface. Every browser recording explicitly
sends its original area; new tests default to 5.2 mm2. Historical test
areas come from the original record.

Aligned comparisons and reports
1. In Saved results, expand the material and use Compare pulls. Select Rising
   force, Peak force or Recording start. Rising force uses linear interpolation
   between consecutive readings. A run which started above the reference is
   listed as omitted. All earlier signed samples are preserved in the recording.
2. Print report opens a single specimen. Print comparison report opens the chosen
   overlay. Use Print / Save PDF in the preview to print or save an A4 report.
   Reports are laid out as test certificates: a report number, a title block,
   key results, the specimen preparation (print settings and an orientation
   sketch), results with mean, SD and CV, the curve on graph paper, test
   conditions, remarks and Tested by / Reviewed by signature boxes. Pages are
   numbered when printed.
3. Reading tolerance lets you set the live zero display band (default +/-0.15 N)
   and, when available, a calibrated force tolerance for new tests. Use Edit
   details to enter a tolerance for a past test or exclude a slipped specimen
   from averages. Force tolerance assumes the original area is fixed.
4. The bench follows the Windows light or dark setting until you
   choose one with the theme button; that choice is kept on this browser.
5. For a new specimen, Start pull clock at defaults to 2 N. Select Record
   before moving the grips. The individual plot's clock starts at the first
   upward crossing. The CSV keeps original timestamps and signed readings
   before the crossing, plus time_from_pull_s. Leave the setting empty to use
   recording time. If a run starts already above the level, the single plot
   uses recording time and explains why.

Materials and saved results
1. Choose a material, brand and print orientation. Use + beside a list to
   add a custom option. The orientation sketch shows the coupon, layers
   and pull direction for each built-in orientation. A custom orientation
   is stored by name. Under Print settings, enter the slicer values you
   know: nozzle and bed temperature, layer height, print speed, part
   cooling fan min and max, infill and walls. All are optional. Choose
   Not annealed or Annealed; annealed specimens need the annealing
   temperature and time. The specimen sheet is remembered for the next
   visit, so repeat pulls only need the area checked.
   A series is one material, brand, orientation and print profile. Pulls
   printed at different settings (for example 245 C and 255 C) form
   separate series, so their averages are never mixed. The yellow tag
   shows the next test number in the chosen series. Tests recorded before
   print settings existed keep their typed label (for example "T=255c")
   until you add their settings with Edit details.
2. Record each coupon with the same selections. Under Saved results,
   expand the material arrow for Test 1, Test 2 and the rest. If it has
   multiple brands, orientations or data sources, expand the appropriate
   series. Two accepted pulls produce a mean peak stress and, for equal
   areas, mean peak force. A single accepted pull shows its own peaks.
   Each specimen contributes equally. Simulations form separate series.
   Export series CSV saves the individual peaks and their mean together.
3. Filter by material, brand or orientation. Choose Compare pulls inside
   a series, or check individual tests across series. Hover or tap a
   curve to read the nearest recorded time, force and stress.
4. Older free-text series keep their original name and test data. To
   classify one, open the pull, choose Edit details, then select its
   material, brand and orientation. Other pulls can be assigned the same
   choices. Test numbers follow the series. No recording is required.
5. Compare filament averages opens a selector for measured series. Choose
   two or more. Each completed, included specimen contributes its peak once.
   Three tests in one series and ten in another use divisors of 3 and 10.
   Compare stress in MPa or, for equal areas, force in N. The table shows each
   count and sample SD. Expand Compare average curves to overlay one
   average curve per series. Choose rising force, peak or recording start.
   Curves use overlapping time with every included specimen contributing.
   Print averages report includes the open curve comparison.
6. To remove a group, expand its arrow and choose Delete N tests. Review
   the name and count before confirming. A material with several series
   also has a delete action at the material level. Filters narrow the
   group action to the tests displayed under that material. Deletions
   are applied to the current browser and the linked folder archive.
7. Back up all includes tests, samples and custom list options. All
   measurement and averaging equations appear at the bottom of the page.

First look on Windows
1. Extract the entire ZIP to a folder, then double-click Open_TensileBench.cmd.
   The launcher uses Python 3 and opens http://127.0.0.1:8765/ on this PC.
   Keep its console open. If your default browser is different, paste that
   same address into desktop Chrome or Edge.
2. Under Saved results, check that the folder copy is up to date.

Record from the machine
1. If the board already runs TensileLogger, continue to step 2. For a
   fresh board, open TensileLogger/TensileLogger.ino in Arduino IDE.
   Install "HX711 Arduino Library" by Bogdan Necula. Select the actual
   board model and its port, then upload. HX711 DOUT goes to D5
   and SCK goes to D4, matching the pin definitions in the original sketch.
2. Close Serial Monitor and Serial Plotter to release the COM port.
   In Tensile Bench choose Connect device, select its port, unload the grips
   and choose Tare unloaded. Wait for Record test to become available.
   If the serial port fails to open, close other Tensile Bench tabs and
   Serial Monitor / Plotter in any open IDE. Pick the USB serial entry
   for the Nano; a CH340 Nano normally appears as USB-SERIAL CH340 (COMx).
   If necessary, unplug the Nano, plug it back in and check the port in
   Windows Device Manager under Ports (COM & LPT). Chrome can label it
   USB2.0-Ser! (COMx). If opening still fails, stop the motor, close the
   bench tabs and serial monitors, then run Check_Nano_Port.cmd. It tests
   Windows port access and the firmware reply, and releases the port.
   Return to the same
   browser address and profile to reopen your previous tests.
3. Verify positive tension with a known reference load. The original
   44250 factor assumes counts per kilogram. If adjustment is needed,
   new factor = old factor x displayed force / known positive force.
   Set COUNTS_PER_KG in the sketch, upload, tare, and verify across the
   intended force range. A direct axial load from 1 kg is about 9.807 N.
4. Fill in the specimen sheet: material, brand, orientation, print
   settings, annealing and the original area in mm2. For a rectangular
   gauge section, use measured width times thickness before the pull.
5. Select Record test before starting motion on the ZK-SMC02. Stop motion
   on that controller and then choose End recording. The HTML and Nano
   control data capture only. The 100 kg cell rating applies to the sensor.
   The frame, grips and fasteners each have their own load limits.
6. Inspect the peak and the curve. In Edit details, note grip slip, a
   grip-side break or an interrupted pull. A load drop alone does not
   distinguish fracture from slip. Engineering stress = force in N divided
   by the initial section in mm2, giving MPa. The horizontal axis is time.

Filament settings
Open Settings in the header. Choose Materials or Brands, select an entry,
then choose Rename or remove. These changes affect the setup dropdowns.
Use the plus button beside the dropdown to add or restore an entry.
To correct an existing test, use Edit details on that test.

Keeping the data
- The browser stores samples during acquisition. At test completion the
  launcher writes the measured data and metadata to TensileBench_Data/tests.json.
  Edits, restored tests and deletions also sync. Pending changes are retained
  by the browser if the launcher closes or the folder becomes unwritable.
  Reopen the launcher at the same address and profile, then retry if prompted.
- To move the bench, close the launcher after the folder status confirms
  saving and copy the app together with TensileBench_Data. Keep a separate
  copy of the archive for recovery after an accidental deletion. The JSON
  works with Restore backup. Theme and dropdown preferences are browser-local.
- Back up all exports a separate JSON file. Export CSV downloads one test
  with sample numbers, timestamps, raw counts, signed force, engineering
  stress, calibration and specimen metadata.
- The browser preserves committed batches after an abrupt shutdown. A run
  without an end marker appears as Unfinished. A detected serial loss is
  marked Interrupted. The last uncommitted samples can be lost.
- The HX711 RATE pin selects nominal 10 or 80 samples/s. Actual received
  throughput appears under the chart. A fast peak can fall between samples.
  Peak force is the highest recorded tensile force for this run.
- The sketch also works with Arduino Serial Monitor at 115200 baud and
  Newline. Z takes a 16-sample unloaded zero, S 5.2 starts recording
  with that area, X ends recording, and ? reports state. The "# END" fields
  are sample count, peak N, peak MPa and peak time in ms (if samples exist).
