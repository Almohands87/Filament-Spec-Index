# Tensile Bench design system

Direction: **a test-and-measurement instrument**. The bench is framed like a machine: a graphite chassis (header, console and status bar, in both themes) holds white working surfaces in light mode and slate ones in dark mode. Live data sits on a dark scope screen. Signal yellow marks the main action and held values, nothing else. Windows lab PCs run this offline, so fonts are system fonts only (no web fonts).

All CSS lives in one `<style>` layer in `TensileBench.html`, ordered: tokens, base, keys, form controls, chassis (header, console, status bar), layout, panels, specimen sheet, trace, switcher, saved results, tables, averages, compare, reference, dialogs, report, responsive, print.

## Principles
1. **Chassis is graphite, work is paper.** Header, console and status bar never change with the theme; panels do.
2. **Yellow means act or held.** Primary keys (Connect device, Record test, Save, Print), the peak-hold bar over Peak force, the next-test tag and the first scope trace. Never decoration, never text on white.
3. **DIN for what you read off a machine, Segoe for sentences.** Labels, units, numbers, buttons and headings are Bahnschrift; help text, notes and status messages are Segoe UI.
4. **Statistics are part of the table.** Every series ends with Mean, SD and CV rows, as on a test machine.
5. **The report is a test certificate.** Title block, numbered sections, preparation, results with statistics, curve on graph paper, conditions, remarks, sign-off. Always light, monochrome except for curve colours.

## Color tokens
| Token | Light | Dark | Role |
|---|---|---|---|
| `--chassis` / `--chassis-2` / `--chassis-line` | #1f2429 / #2a3036 / #3b434b | #121518 / #1c2024 / #30373e | header, console, status bar; hover; edges |
| `--chassis-ink` / `--chassis-muted` | #f1f3f5 / #aab4bd | same | text on the chassis |
| `--chassis-live` / `--chassis-rec` / `--chassis-off` | #4cd18b / #ff7480 / #5c656e | same | lamps: connected, recording, off |
| `--rec-key` / `--on-rec-key` | #d12f41 / #fff | same | End recording key, REC tag |
| `--signal` / `--signal-hover` / `--on-signal` | #ffc21a / #ffce4a / #1a1d20 | same | primary keys, peak hold, next-test tag |
| `--signal-edge` | #c99300 | #ffc21a | edge of yellow keys on white |
| `--scope` / `--scope-ink` / `--scope-muted` | #111417 / #f1f3f5 / #8f9aa4 | same | live display and plots (always dark) |
| `--bg` | #e3e6e9 | #1a1e22 | page (bench aluminium / graphite) |
| `--surface` / `--surface-alt` / `--surface-top` | #fff / #f4f5f7 / #eaedf0 | #23282d / #1e2327 / #2c3238 | panels; panel header strips and insets; hover |
| `--line` / `--line-strong` | #d3d8dd / #9ea8b1 | #363d44 / #525b65 | dividers / control borders |
| `--ink` / `--muted` | #15181b / #505a64 | #e9ecef / #a3adb6 | text (≥ 4.5:1 on every surface) |
| `--accent-ink` | #8a6100 | #ffc21a | yellow-family text where text must carry the accent |
| `--select` / `--on-select` | #23282d / #fff | #ffc21a / #1a1d20 | pressed segment, checked choice, selected-row bar |
| `--highlight` | #fff3c9 | #3a3321 | selected table row |
| `--live` / `--rec` / `--warn` | #1e7f4c / #c42b3c / #985a00 | #4cd18b / #ff6b77 / #ffb86b | state text on surfaces |
| `--bar` / `--bar-track` | #2b3137 / #dfe3e7 | #ffc21a / #333a41 | mean bars |
| `--focus` | #15181b | #ffc21a | focus ring (yellow inside the chassis in both themes) |

Trace colours live in the script: `traceColors` for the scope (first channel signal yellow, then cyan, pink, green, orange, violet, teal, light grey) and `paperColors` for reports (first curve in graphite ink, then blue, red, green, violet, orange, teal, olive). The orientation sketch takes its colours from `sketchColors()`. The report sheet re-declares light tokens on `.report-sheet`.

## Type
- **Bahnschrift** (DIN 1451 lineage, ships with Windows), tabular figures: headings 600, labels and buttons 500, readouts 500 at 87.5 % width. Live load 2.75 rem, trace readouts 1.75–2.5 rem.
- **Segoe UI Variable Text**: body 15 px, help 0.8 rem, notes.
- **Cambria Math**: formulas. **Cascadia Mono**: code only.
- No all-caps labels; `REC` is the one exception.

## Shape, size and depth
Radius 3 px for keys and fields, 6 px for panels and dialogs. Key height 36 px (`--ctl`), compact 32 px (`--ctl-sm`); console keys 44 px. No shadows on the page; hierarchy comes from the chassis, surface steps and 1 px lines. Floating layers (dialogs, plot tooltip, report sheet on screen) use `--shadow-float`.

## Components
- **Chassis header**: logo, name, version; Settings and theme are quiet; the connection pill has a lamp; *Connect device* is yellow until connected.
- **Console** (sticky, full-bleed): scope-black live display with a lamp (grey off, green connected, red pulsing with `REC` while recording), notes, Tare and Record keys. End recording is red.
- **Run column** (v1.8.4): there is no left rail. The trace panel holds the plot on the left and a 300 px run column on the right, split from it by a 1 px line. The plot header names the test being viewed; the column is about the next pull, top to bottom in working order: *Next specimen* (with the next-test tag), then *Run control* (Original area, Start pull clock, Tare and Record, notes). Column headings are small muted capitals, so the plot title stays the only h2. At 1440 × 900 the Test tab fits one screen with a 1035 × 450 px plot. Under 860 px the column drops below the plot actions with a top rule.
- **Auto stop after break** (v1.8.4): a tick box under the coupon fields, on by default and remembered per browser. The app arms once the peak passes 20 N and sends End (`X`) when force stays below 10 % of the peak for 1.0 s (about 10 samples). It only reads samples, so peak force, stress, peak time and the pull clock are as measured; only the unloaded tail is shorter. The status bar says "Break detected … Stop the motor." The ZK-SMC02 is not stopped. Static run notes sit in a collapsed *How a pull runs* toggle so the column fits 1440 × 900.
- **Specimen card** (v1.8.3): the series in three lines (material · brand · colour · spool; orientation · printer; print profile) with *Edit specimen* and *Load from 3MF*. Original area and Start pull clock sit in Run control above Tare and Record, because they are checked every coupon. *Edit specimen* opens the full sheet in a right-side drawer (`<dialog id="specDrawer">`, modal, 780 px): Filament, the orientation sketch and Readings on the left; Print settings on the right, a two-column grid of number fields with units inside, right-aligned. Annealing is a two-way choice; Annealed reveals temperature (°C) and time (h). Under 900 px the drawer is one column with Readings last. The next test number is a tag in the Next specimen heading.
- **Panels**: header strip in `--surface-alt` with a hairline.
- **Type** (v1.9.1): IBM Plex Sans (400/600, Latin + Greek), Plex Sans Arabic (400/600) and Plex Mono (400/500), SIL OFL 1.1, from npm @fontsource. The library embeds all of them as base64; the bench embeds the Latin/Greek ones inside `@media screen` (the printed report keeps its fonts); the website loads them from `docs/assets/fonts`. Family names are `TB Sans` / `TB Mono` with unicode-range subsets.
- **Library v2.1** (v1.9.1): tabs are Property map, Compare, Filament finder, Filaments (Classes merged as a folding explainer + group-by-structure), Industrial materials. One item model (`allItems`) covers filaments (`f:`), industrial materials (`e:`) and your series (`u:`). Map: axes auto-range on log decades to the visible groups; shapes encode class (circle filament, square metal, triangle polymer, diamond composite/ceramic/wood, star = your series); a search box highlights and labels matches and dims the rest; presets Everything / Plastics vs metals / Filaments only. Compare: up to 8 keys, first = reference; table (ρ, tensile, Z, yield, E, elongation, σ/ρ, E/ρ, mass for the same tie/beam/panel and stiffness-limited panel) + bars + mini map. Design strength = yield where one exists, else tensile (composites, ceramics, wood: flexural/MOR flagged). RTL: no letter-spacing or capitals in Arabic, SVG and the temperature ramp stay left-to-right, names inside Arabic text are wrapped in `<bdi>`.
- **Materials library** (v1.9.0): a *Library* tab between Results and Calibration loads `library.html?embed=1&tab=map` in an iframe on first open (lazy), so the bench's own load is unchanged. The bench posts `{type:'tb-series', items:[{label, material, orientation, mean, sd, n, rho, rhoSource}]}` (eligible tests only, grouped by `seriesKey`, density from `densityOf`) when the frame says `tb-library-ready` and each time the tab is shown. If the file is missing, a message names it. The library is built from the Filament Spec Index by `tools/library/build_lib.py`: navy skin (`--void #08111d`, accent `#4ea3f0`, system DIN/Segoe fonts, no web fonts so it works offline), embed mode hides the site bar and header. Map: log–log, density 0.5–10 g/cm³; strength 5–3000 MPa or E 0.01–300 GPa. Filaments are teal circles, benchmarks are squares in family colours, your series are white diamonds with a yellow edge. Metal whiskers run from the spec minimum to the typical value. Strength is yield for metals and plastics and tensile for composites (Ashby convention), with an *Ultimate* switch. The reference line has the index slope (strength: 1, 1.5, 2; stiffness: 1, 2, 3) and passes through your best series, or Al 6061-T6. The ranking shows the top 15 plus all of your series. Tab label is *Library* so the tab row fits 360 px; the row scrolls if needed.
- **Lightweight design** (v1.8.8): density is assumed from the material type, using the 33 typical values of the Filament Spec Index (PETG-CF 1.30 g/cm³), with aliases (PLA+, Silk PLA, TPU, Nylon, PA12-CF…); nothing is stored per test, so series never split by density. Indices from mean peak stress: specific strength σ/ρ (kN·m/kg, ties), beam index σ^(2/3)/ρ (spars, booms) and panel index σ^(1/2)/ρ (skins, webs). Shown as a sortable *Specific strength* column in Saved results (beam index and ρ below), a fourth KPI tile in the series drawer, a σ/ρ column in the averages table, four Property map axes (σ/ρ with ±1 SD, beam, panel, density) and a *Lightweight design* report section (test, averages and orientation reports) with the use of each index, the assumed-density note and a reminder that stiffness-limited parts need E. A material with no listed density shows "—" and says so.
- **Saved results** (v1.8.7): one table, one row per series (filament + orientation + print profile), grouped by material with plain divider rows. Columns: tick box, series (brand · colour, an orientation badge XY blue / ZX amber / XZ green, printer and short profile below), tests, mean peak force ± SD, mean peak stress ± SD with a blue bar scaled to the highest shown, CV, last tested, chevron. Every header sorts (remembered). Above it a pill search box (all words must match material, brand, colour, spool, orientation and notation, printer, profile) and *Filters (n)*, which unfolds the six selects; active filters show as removable blue chips. Ticking rows raises a sticky pill selection bar above the status bar: *Compare averages* (primary), *Compare orientations* (narrows that panel to the ticked series, with *Show all*), *Overlay curves*, *Clear*. The averages and orientation panels have their own *Close* buttons; their old header toggles are hidden. Clicking a row (or its name, by keyboard) opens a 720 px right drawer: KPI tiles, *Overlay all pulls*, *Export CSV*, *Edit series*, the tests (tick to overlay, Open, Delete) and a danger zone with *Delete series (n tests)…*. Nothing destructive sits on the list itself; every delete still asks to confirm. Under 700 px rows and drawer tests stack as labelled cards.
- **Orientation comparison** (v1.8.6): opens on demand from *Compare orientations (n)* in the Saved results head (n = pairs found; open state and sort are remembered), so it takes no room until asked for. It sits between Saved results and the Property map as one compact table row per pair: a flat (XY) series and a series in another orientation printed the same way (material, brand, colour, spool, printer and print profile all match). A Stress / Force switch picks the property (force only where every coupon of the pair has the same cross-section; otherwise the row shows dashes and an *Areas differ* tag). XY is always the reference. Columns: series, XY mean ± SD (n), compared mean ± SD (orientation, n), difference XY − Z with Welch p, strength retention Z ÷ XY × 100 (amber figure beside a pill bar with the 95 % CI whisker and a dashed XY = 100 % line), reduction (XY − Z) ÷ XY × 100 = 100 − retention, XY advantage (XY − Z) ÷ Z × 100, each percentage with its CI below, Check tags (n < 5, Same area, No CI, Wide CI, explained once below the table) and Print. Sort: retention high/low, Z strength, name. The first 12 rows show, then *Show all*. Under 700 px each row stacks as a labelled card with the retention first. Orientation notation after ISO/ASTM 52921: Flat = XY, On edge = XZ, Upright = ZX. CI by Fieller with Welch–Satterthwaite df (verified against SciPy). The same section prints on the test, comparison and averages reports (after the curve, kept on one page) as a datasheet table: one row per property (peak stress, and peak force when areas match) with XY, Z, difference, retention, reduction and XY advantage, each CI on the line below, plus the definitions and a note that modulus and elongation are not measured, and *Print* on a row gives an Orientation comparison report. The Property map offers "Strength retention vs XY (%)" as an axis.
- **Site skin** (v1.8.5): the screen matches the website. A screen-only layer at the end of the stylesheet sets a navy chassis (#071222 light, #060d17 dark) with a blue glow in the header, navy-tinted surfaces in dark, 10 px fields, 16 px panels, pill buttons, switchers and segmented toggles, 14 px tiles, and pill labels for the run column headings. The bench opens dark unless light was chosen. Print is untouched, so the A4 report keeps its paper look.
- **Readouts**: one strip; Peak force carries a 3 px yellow peak-hold bar. From 521 px wide the strip is sticky (v1.8.4): it pins directly under the sticky header (`top: var(--head-h)`, measured by a ResizeObserver) on a `--bg` backing, so live values stay visible while the plot or run column scrolls. Focus scrolling clears both (`scroll-padding-top`). Phones (≤ 520 px, three rows of tiles) scroll it away to keep the plot usable.
- **Scope**: graticule with five minor divisions per major step, framed plot area.
- **Saved results**: series heading shows brand, orientation and short print profile, then the full print profile; table ends with Mean / SD / CV.
- **Report**: header with logo and report number (`TB-<first test date>-<checksum of test IDs>`), title block grid, key results, sections 1 to 5, sign-off boxes, footer; printed pages numbered "Page n of N".

## Landing page
`landing/index.html` uses the same tokens, type and trace colours: graphite chassis bands for the header, hero and call to action, the trace panel as the hero figure (yellow peak-hold bar on Highest peak), scope-black step visuals, and a preview of the test certificate. Off Windows, headings and numbers fall back to DIN Alternate (macOS, iOS) and then the system font.

## Rules
Use tokens, never raw hex, outside the report sheet and the canvas drawing code. Any new state colour needs a light and dark value and a stated role here. Yellow never carries text on a light surface; use `--accent-ink`.


## v1.8 lab-workstation skin
A layer at the end of the `<style>` block re-tokens and re-arranges the bench; the report sheet is unchanged.
References: Shimadzu Trapezium X (navy readout tiles, white graph), Instron Bluehill (workflow tabs), Test Resources (green Start / red Stop, status bar).
| Token | Light | Dark | Role |
|---|---|---|---|
| `--signal` | #0a62b0 | #4ea3f0 | main action, selection, active tab (was yellow) |
| `--tile` / `--tile-ink` / `--tile-label` | #0e2236 / #eaf3ff / #9fb8d2 | #0b1a29 | readout tiles |
| `--held` | #ffd166 | same | peak value in tiles; status needing attention |
| `--run` | #1d8a4b | #2fae67 | Record key |
| `--rec-key` | (existing) | | End key, Recording tile |
| `--plot-bg` | #fff | `--scope` | plot background on screen |
Screen trace colors: dark scope starts with #5ab4ff then #ffc21a; light screen uses `lightScreenColors` (blue first). Paper colors are unchanged.

## v1.9.2 library additions
- **Value tags** after a number say what kind of value it is: `min` (specification minimum, #7CC0FF), `est` (estimate or derived, #FBBF24), `test` (your measurement, white), `yours` (a value typed into a calculator, #F472B6), `MOR`/`HDT` (basis notes, dim). Typical values carry no tag. Estimates are also prefixed with ≈ and set in italics in tables.
- **Charts**: one renderer for every pair of properties (log or linear axes). Hollow markers are estimates (printed Z strength) or HDT used as a temperature limit; thin bars show a published range; whiskers on metals run from the specification minimum to the typical value. Guides are dashed grey; the steel hardness curve is amber.
- **Radar**: family colours when every selected material is from a different group, otherwise the eight-colour series palette; always with a legend.
- **Units switch**: an end-aligned row above every library view except the Finder; it is visible in the embedded library too. Units inside Arabic text are isolated (`.ltr`, or U+2066/U+2069 in SVG) so "(°C)" does not flip.
- **Forms** (Selection, Calculators): number fields with the unit beside them, red border and message for invalid input; safety factors are green from 1.5, amber from 1 to 1.5 and red below 1.

## v1.9.3 equations tab and calculator diagrams
- **Palette** (the landing page's): page band `#08111d`, cards and figures `#0b1a29`, formula wells `#06101b`, lines `rgba(124,192,255,.16)`. In a diagram, green `#4cd18b` is what you set or measure, yellow `#ffd166` what is calculated, blue `#5ab4ff` a recorded trace, amber `#ffc21a` the upright (Z) series as on the landing chart, orange `#ffb86b` a limit. The tab stays navy in the light theme, like the landing page's chassis bands.
- **Diagrams** live in `tools/library/eqviz.js` (one function per figure, symbols only, so English and Arabic share them; a few words are passed in per language). `tools/bench/eq_bench.py` renders them with Node and writes the tab into `TensileBench.html`; the library calls the same functions live.
- **Cards**: diagram, title, formula well with a yellow edge, symbols in green, text, then a dashed rule and the worked example ("Your pull" for measured data, "Example" for textbook cases) with results in yellow.



## v2.0 palette, themes and languages
The CriptoKit template's global colours, applied to the existing tokens (layout and components unchanged). Screen only: the printed report keeps its paper look.
| Token | Dark (default) | Light | Role |
|---|---|---|---|
| `--chassis` / `--chassis-2` / `--chassis-line` | #0f0f0f / #1a1a1a / #2c2c2c | same | header, console, status bar |
| `--bg` / `--surface` / `--surface-alt` / `--surface-top` | #151515 / #202020 / #1b1b1b / #262626 | #f4f4f1 / #ffffff / #f8f8f5 / #ededE8 | page and panels |
| `--line` / `--line-strong` | #2e2e2e / #474747 | #e2e2dc / #b8b8b0 | dividers, control borders |
| `--ink` / `--muted` | #ffffff / #a3a3a3 | #151515 / #5c5c5c | text |
| `--signal` / `--on-signal` | #CBFC01 / #151515 | same | primary keys, active tab, selection bar |
| `--accent-ink` | #CBFC01 | #4F6500 | lime-family text (lime never carries text on white) |
| `--tile` | #1b1b1b | #151515 | readout tiles stay dark in both themes |
| `--trace-1` | #CBFC01 | #151515 | first scope trace |
| `--eq-in` / `--eq-out` | #4FD1E8 / #CBFC01 | #0E7490 / #4F6500 | equations: set or measured / calculated |

Scope traces: `#CBFC01, #4FD1E8, #FF6B9A, #FFB020, #A78BFA, #7CFFB2, #FF8A4C, #E6E6E6` (dark) and `#151515, #0E7490, #C2185B, #B45D00, #6D28D9, #2F7D32, #C2410C, #5C5C5C` (light). Orientation badges: XY lime, ZX cyan, XZ pink.

**Library.** `tools/library/libtheme.css` sets the same palette on the library tokens (`--void`, `--panel*`, `--text`, `--dim*`, `--accent`) for `:root` (dark) and `:root[data-theme=light]`, and replaces every hard-coded colour of the map, tables and tags with a token. Family colours switch to darker variants in light (`lib_v2.js`, `FAM_LIGHT`); your series are white stars in dark and #151515 in light.

**Theme and language are one setting** in `localStorage` (`tensile-bench/theme`, `tensile-bench/lang`), read by the bench, the library and the website. The bench passes both to the embedded library in its URL (`library.html?embed=1&tab=map&theme=…&lang=…`) and with `postMessage({type:'tb-prefs',theme,lang})` whenever they change.

**Header icons.** 36 px round outline buttons (`.ico`), lime fill on hover and focus: play-in-circle (channel), camera (Instagram), sun / moon (theme, the icon shows the theme you switch to), ع / EN (language). Original drawings; the brands' logos are not used.

**Arabic.** English is the source language. `tools/i18n/i18n.js` translates visible text nodes and the `title`, `aria-label`, `placeholder`, `alt` and `label` attributes as they appear (MutationObserver), keeping each English source in a WeakMap so the language switches live. Lookup order: exact phrase, number template (`#` for each number), pattern rules (Arabic plural forms for counts), then sentences, ` · ` lists, `Label: value` and short comma lists. Canvas text is translated in `fillText`/`measureText` and drawn right to left in TB Sans. Code that reads text back from the page uses `I18N.en(el)`, so logic and stored data never see Arabic. Numbers with units, dates and Latin-only values are wrapped in LRI…PDI so they keep their order in right-to-left text. Charts, readouts and formulas stay left to right. Blocks rendered in both languages by their own code (the equation cards) carry `data-i18n` and are skipped. Arabic glyphs come from IBM Plex Sans Arabic 400/600 inside the `TB Sans` family (unicode-range), embedded in the bench and loaded from `docs/assets/fonts` on the website.

**Equation animations** (`eqviz.css`, inside `prefers-reduced-motion: no-preference`): `.draw` lines trace in (pathLength 1), `.pop` and `.seq` reveal labels in order, `.push`, `.flow`, `.pulse`, `.sway`, `.breathe` loop while the diagram is on screen (`.vis`). `EV.watch()` adds `.in` and `.vis` with an IntersectionObserver (threshold 0.25) and pauses SVG animation off screen.
