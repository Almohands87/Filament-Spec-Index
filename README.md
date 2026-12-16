# Tensile Bench

Pull-test your 3D prints on your own bench. Tensile Bench logs force from an HX711 load cell through an Arduino Nano into Chrome, then turns every pull into peak force, peak stress, series statistics and an A4 test certificate. It runs offline on a Windows PC.

**Website:** https://almohands87.github.io/Filament-Spec-Index/docs/ · **Materials library:** https://almohands87.github.io/Filament-Spec-Index/docs/library.html

![Tensile Bench replaying a recorded pull of PETG-CF, peaking at 284.5 N](docs/assets/og.png)

<div dir="rtl" lang="ar">

 اختبر شدّ مطبوعاتك ثلاثية الأبعاد على منصتك الخاصة. يسجّل Tensile Bench القوة من خلية حِمل عبر مضخم HX711 و Arduino Nano مباشرةً في Chrome، ويحوّل كل سحبة إلى ذروة قوة وذروة إجهاد وإحصاءات للسلسلة وشهادة اختبار بحجم A4. يعمل دون اتصال بالإنترنت على حاسوب Windows. الواجهة بالإنجليزية افتراضيًا، ويمكن التبديل إلى العربية من زر **ع** في أعلى الصفحة.

</div>

## Materials catalog

[Browse all 166 entries](https://almohands87.github.io/Filament-Spec-Index/docs/library.html) · [Compare PETG, PETG-CF and Fiberon PETG-rCF08](https://almohands87.github.io/Filament-Spec-Index/docs/library.html?tab=compare&pick=f:petg,f:petgcf,g:fiberonpetgrcf08) · [Import bench results](https://almohands87.github.io/Filament-Spec-Index/docs/library.html?tab=browse&group=you)

Select up to eight rows with **+**, even across searches and pages. In **Compare**, star a reference and choose a property to see differences. Export the values, units and sources as CSV. **Copy link** is available for public materials. Imported test readings stay in the current page and are excluded from saved and shared selections.

- 45 generic filament profiles supply the Finder and printing guidance.
- 40 [Polymaker product and treatment profiles](https://wiki.polymaker.com/polymaker-products/polymaker-filaments/technical-data-at-a-glance) add printed XY strength, density, notched Charpy impact, Vicat softening and HDT at 0.45 MPa where reported. No Z strength or modulus is inferred for these profiles.
- 81 industrial materials include ten additional aluminium tempers with links to the mechanical and density references. Compare like test methods, directions and conditions. Flexural strength (MOR) is excluded from the tensile ranking and tensile requirement.

**Your results** reads current and legacy TensileBench/1 JSON backups. It keeps spools, printers, orientations and print profiles separate and skips excluded or incomplete pulls. Series without a library density appear in the test chart only. Run the library regression checks with `node tools/library/test_catalog.cjs` after rebuilding and copying the page.

## Tensile Bench v2.1.0

Before upgrading, use **Back up all** and keep your old data folder. Extract the new ZIP separately. Close the old launcher and start the new one in the same browser profile. Check your saved tests before recording. Existing Nano firmware is compatible.

- **Review each pull** under the trace. The only accepted outcomes for new tests are **Gauge fracture** and **Layer separation in gauge**. Missing samples, manual exclusions, incomplete recordings and peaks below the chosen minimum stay outside averages. The default 2 N minimum is adjustable under **Reading tolerance**, independent of time alignment. A force drop alone cannot identify the fracture location.
- **Review older tests** if needed. Completed positive legacy results keep their previous eligibility. Inspect old stops or slips and use the outcome selector to correct them. The new minimum applies to new runs.
- **Compare series** in MPa. Choose the reference for percentage differences. The 95% Student t interval estimates each series mean for independent specimens with approximately normal peak values. It requires at least two pulls. The comparison allows force in N only for equal original areas.
- **Check measurements** with a known mass at three or more distinct loads. Capture eight live samples per point. Export your points before a tare or disconnect. The suggested factor multiplier uses a fit through zero and requires independent verification. The app never writes firmware.
- **Estimate stress bounds** by entering both force and original area tolerances. The bounds use the smallest force with the largest section and the largest force with the smallest section. Check the longest sample interval under the chart. A timing warning calls for inspection, while missing sequence numbers exclude the test.
- **Recover prior data** from distinct snapshots even when multiple deletes happen within one second.

## What's new in v2.0.0

- **English and Arabic.** The bench, the materials library and the website switch between English (the default) and Arabic with the **ع / EN** button in the header. Arabic is right to left in clear Modern Standard Arabic. Unit symbols (N, MPa, mm, °C), material, brand and printer names stay in Latin script, and numbers with their units keep their reading order. Messages, tooltips, dialogs, chart labels and the printed reports are translated as well. Saved data, CSV exports and file names stay in English, so results stay comparable whichever language you use. The choice is remembered and shared by the bench, the library and the website.
- **New palette.** The colours now follow the CriptoKit template's palette: near-black #151515 and #202020 panels, a lime accent #CBFC01 and #828282 / #D9D9D9 greys. Dark is the default, and the light theme keeps the same lime accent on warm white. Only the palette was taken from the template; the layout is Tensile Bench's own.
- **Light mode on every tab.** *Library* and *Calibration and equations* now turn light with the rest of the page, including the diagrams. The embedded library follows the bench's theme and language as you switch them.
- **Icons in the header.** The channel, Instagram, theme and language controls are icon buttons. They use original play, camera, sun/moon and ع / EN symbols rather than the brands' logos.
- **Animated equations.** The diagrams in *Calibration and equations* draw themselves in when you scroll to them: lines trace out, labels and values pop in, force arrows push, signals flow along the wiring and markers pulse. Animations pause when a diagram is off screen and are off entirely when the system asks for reduced motion. Library calculator figures redraw only when the load case changes, so typing a value does not restart them.

## What's new in v1.9.x

- **v1.9.3:** a visual *Calibration and equations* tab (diagram, formula, symbols and a worked example from your own pulls for every equation) and calculator diagrams in the library.
- **v1.9.2:** library Selection and Calculators tabs, seven property charts, 359 sourced properties with provenance, SI or imperial units.
- **v1.9.1 / v1.9.0:** the materials library (45 filaments, 71 industrial materials, Compare, property map) as a bench tab and a public page.

Full history: [READ_ME.txt](READ_ME.txt).

## What you need

| Part | This bench | Notes |
|---|---|---|
| Microcontroller | Arduino Nano (classic) | CH340 USB clones work |
| Load cell amplifier | HX711 | DOUT → D5, SCK → D4 |
| Load cell | 100 kg | Calibrate with a known mass |
| Pulling frame | Motorised, own controller (ZK-SMC02) | Tensile Bench records force; it does not drive the motor |
| Computer | Windows PC with Python 3 | Desktop Chrome or Edge (Web Serial) |
| Arduino library | HX711 Arduino Library by Bogdan Necula | From the Arduino IDE library manager |

The 100 kg rating covers the load cell only. Check the limits of your frame, grips and fasteners.

## Quick start

1. **Download** this repository ([zip](https://github.com/Almohands87/Filament-Spec-Index/archive/refs/heads/main.zip)) and extract it.
2. **Flash the Nano.** Open `TensileLogger/TensileLogger.ino` in the Arduino IDE, install the HX711 library, select your board and port, and upload. Close Serial Monitor afterwards.
3. **Start the bench.** Double-click `Open_TensileBench.cmd`. It starts a local server at `http://127.0.0.1:8765/` and opens Chrome.
4. **Connect and tare.** Choose *Connect device*, unload the grips, then *Tare unloaded*.
5. **Describe the coupon.** *Edit specimen* (or *Load from 3MF* from Bambu Studio, OrcaSlicer or PrusaSlicer), then enter the measured section area.
6. **Pull.** *Record test*, start the motor on its controller. Stop the motor on its controller. Auto stop ends recording on a sustained force drop.
7. **Inspect the specimen.** Choose the outcome under the trace and select *Save review*.

If the Nano does not answer, run `Check_Nano_Port.cmd`.

## Calibration

Tare the unloaded cell, then apply a known force in tension (1.000 kg ≈ 9.807 N). If the reading is off:

```
new COUNTS_PER_KG = old COUNTS_PER_KG × displayed force ÷ reference force
```

Upload, tare, and check again at other loads.

## Where your data goes

Results stay in the browser and in `TensileBench_Data/` beside the launcher, with the newest 30 snapshots kept in `TensileBench_Data/backups/`. Nothing is uploaded. `TensileBench_Data/` is ignored by git.

## Files

| Path | What it is |
|---|---|
| `TensileBench.html` | The bench page (single file) |
| `Start_TensileBench.py` | Local server and results archive (`--no-browser` to skip opening a tab) |
| `Open_TensileBench.cmd` | Windows launcher |
| `Check_Nano_Port.cmd` | Serial port check for the Nano |
| `TensileLogger/TensileLogger.ino` | Arduino firmware |
| `tests/` | Run `python -m unittest discover tests`, `node tests/bench_quality.cjs` and `node tools/library/test_catalog.cjs` |
| `docs/` | The website (GitHub Pages) and `ARCHITECTURE.md` |
| `tools/site/` | Builds `docs/index.html` from a results file: `python3 tools/site/build.py TensileBench_Data/tests.json tools/site/template.html docs` |
| `tools/library/` | Builds the materials library: `python3 tools/library/build_lib.py`, then copy `tools/library/library.html` to `library.html` and `docs/library.html` |
| `tools/bench/v2/` and `tools/bench/v21/` | Build the current bench from the v1.9.3 page with `git show 78942e1:TensileBench.html > base.html` then `python3 tools/bench/v2/build_bench.py base.html TensileBench.html` |
| `tools/i18n/` | The language layer shared by the bench and the website |
| `tools/library/FILAMENT_SPEC_INDEX.md` | The original Filament Spec Index notes; this repository was the Filament Spec Index before it became Tensile Bench |
| `.github/ISSUE_TEMPLATE/` | Issue forms for data corrections and measured test data |
| `DESIGN.md` | Design tokens and layout rules |

## Limits

Tensile Bench records force against time, not displacement, so it does not report strain, modulus or elongation. At about 10 readings a second a very fast peak can fall between samples. Built and tested on Windows with Chrome and Edge.

## Author

Ahmed Alsarraf · [YouTube](https://www.youtube.com/@AhmedAlsarraf) · [Instagram](https://www.instagram.com/a_alsarraf80s/)

## Licence

[MIT](LICENSE)
