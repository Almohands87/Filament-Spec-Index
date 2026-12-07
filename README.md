# Tensile Bench

Pull-test your 3D prints on your own bench. Tensile Bench logs force from an HX711 load cell through an Arduino Nano into Chrome, then turns every pull into peak force, peak stress, series statistics and an A4 test certificate. It runs offline on a Windows PC.

**Website:** https://almohands87.github.io/TensileBench/

![Tensile Bench replaying a recorded pull of PETG-CF, peaking at 284.5 N](docs/assets/og.png)

## What's new in v1.9.3

- **Visual equations.** The *Calibration and equations* tab now shows what each equation means: a diagram, the formula, the symbols and a worked example taken from your own pulls. It follows one pull from the load cell to the report (tare, counts to force, calibration factor, zero band, area and stress, sampling rate, peak and pull clock, auto-stop, aligned time, average curves), then a series (mean, SD, CV, XY against Z with Welch's t-test and Fieller's interval, strength per weight), then the library calculators (sections, axial, Euler buckling, four beam cases, torsion, thermal expansion, breaking length, tension plus torsion). Wiring and the calibration steps are drawn too. Colours follow the landing page: navy panels, green for what you set or measure, yellow for what is calculated.
- **Calculator diagrams.** *Library → Calculators* draws the active load case and cross-section with the same diagrams and shows the formulas as maths.

## What's new in v1.9.2

- **Selection.** Set the minimum design strength, tensile strength, modulus, elongation and temperature limit and the maximum density, pick groups and the process (printable, or machined, cast and moulded), and the library ranks what passes by the lightest tie, beam or panel. Every value shows its margin and whether it is a specification minimum, a typical value or an estimate; materials without the data are listed under *Need data* instead of being dropped.
- **Calculators.** Axial member with Euler buckling, beam (cantilever or simply supported, point or uniform load; rectangle, round bar or round tube), torsion, thermal expansion and restraint stress, specific strength and breaking length, and tension plus torsion (von Mises and Tresca). The library fills in E, ν, G, yield, α and ρ, any of them can be overwritten, and each result shows its formula and limits. The maths is checked against textbook cases.
- **Seven property charts.** Strength or stiffness against density, stiffness against strength (σ/E guides), fracture toughness against density, thermal expansion against conductivity, hardness against strength (with the approximate steel conversion curve) and strength against temperature limit. Estimates are drawn hollow and published ranges as bars. Compare adds a radar profile and a property table with numbered sources, and your repeat tests appear as box plots against the datasheet value.
- **Sourced properties.** 359 values for 64 industrial materials from 53 sources (MakeItFrom, Engineering ToolBox, Eurocode 3, AISC and supplier datasheets): thermal expansion, conductivity, specific heat, Poisson's ratio, shear modulus, hardness, fracture toughness, fatigue strength and temperature limits, each linked to its source. The build checks every value (yield ≤ tensile, typical ≥ minimum, G against E and ν within 20 %, physical limits) and stops on a failure. Composites and the PMI foam core have no extra properties yet.
- **SI or imperial.** One switch converts MPa/ksi, GPa/Msi, g/cm³ to lb/in³, °C/°F and the thermal units across the library; the data stay in SI.

## What's new in v1.9.1

- **Ultimate materials library.** 45 printed filaments (now with ABS Pro) and 71 industrial materials: aluminium, steels and cast irons, stainless, titanium, nickel and copper alloys, magnesium and zinc, moulded engineering plastics, elastomers, composites, ceramics, glass, wood and foam cores. Search works on every tab. **Compare** puts any 8 materials side by side (printed, industrial or your own series) with specific strength, specific stiffness and the mass needed for the same tie, beam or panel. Filaments and Classes are merged. The Arabic text and layout have been corrected, and IBM Plex Sans, Sans Arabic and Mono are embedded for offline use.

## What's new in v1.9.0

- **Materials library.** The [Filament Spec Index](https://github.com/Almohands87/Filament-Spec-Index) joins the bench as a *Library* tab and a [public page](https://almohands87.github.io/TensileBench/library.html). It holds 44 printed filaments plus 26 engineering benchmarks: aluminium, steels, stainless, titanium, magnesium, composites and machined plastics. Metals carry the specification minimum and the typical value with sources. A log–log property map plots strength or stiffness against density with tie, beam and panel index lines, and your saved series appear on it. The library is in English and Arabic.

## What's new in v1.8.8

- **Strength-to-weight.** Specific strength σ/ρ for every series, plus the beam (σ²ᐟ³/ρ) and panel (σ¹ᐟ²/ρ) indices for lightweight parts, using the typical filament density from the [Filament Spec Index](https://github.com/Almohands87/Filament-Spec-Index) (assumed, not measured).

## What's new in v1.8.7

- **Saved results as one table.** One row per filament series with mean force, mean stress, CV and the last date; search, filter chips and sortable columns. Tick series to compare averages, orientations or curves; click a series for its tests and actions. Deleting is only inside the series panel and always asks first.

## What's new in v1.8.6

- **XY against Z strength.** The Results tab pairs each flat (XY) series with upright (ZX) or on-edge (XZ) series printed the same way and shows the strength retention with a 95 % confidence interval (Fieller, Welch df) and a Welch t-test. It prints on the reports and can be plotted on the Property map.

## What's new in v1.8.5

- **New look** to match the website: navy header with a blue glow, rounded buttons and panels, dark mode by default. The printed report is unchanged.

## What's new in v1.8.4

- **Auto stop after the break.** Once force passes 20 N, recording ends when it stays below 10 % of the peak for 1 s. It only reads samples, so peak force, stress, peak time and the pull clock are exactly as measured. The motor keeps running on its own controller.
- **Run control beside the plot.** Next specimen, Original area, Start pull clock, Tare and Record sit in a column next to the trace. The Test tab fits one 1440 × 900 screen.
- **Live tiles stay in view.** Status, force, peak force, peak stress and test time stay pinned under the header while you scroll.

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

1. **Download** this repository ([zip](https://github.com/Almohands87/TensileBench/archive/refs/heads/main.zip)) and extract it.
2. **Flash the Nano.** Open `TensileLogger/TensileLogger.ino` in the Arduino IDE, install the HX711 library, select your board and port, and upload. Close Serial Monitor afterwards.
3. **Start the bench.** Double-click `Open_TensileBench.cmd`. It starts a local server at `http://127.0.0.1:8765/` and opens Chrome.
4. **Connect and tare.** Choose *Connect device*, unload the grips, then *Tare unloaded*.
5. **Describe the coupon.** *Edit specimen* (or *Load from 3MF* from Bambu Studio, OrcaSlicer or PrusaSlicer), then enter the measured section area.
6. **Pull.** *Record test*, start the motor on its controller. Auto stop ends the recording after the break; stop the motor.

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
| `tests/` | Launcher tests: `python -m unittest discover tests` |
| `docs/` | The website (GitHub Pages) and `ARCHITECTURE.md` |
| `tools/site/` | Builds `docs/index.html` from a results file: `python3 tools/site/build.py TensileBench_Data/tests.json tools/site/template.html docs` |
| `DESIGN.md` | Design tokens and layout rules |

## Limits

Tensile Bench records force against time, not displacement, so it does not report strain, modulus or elongation. At about 10 readings a second a very fast peak can fall between samples. Built and tested on Windows with Chrome and Edge.

## Author

Ahmed Alsarraf · [YouTube](https://www.youtube.com/@AhmedAlsarraf) · [Instagram](https://www.instagram.com/a_alsarraf80s/)

## Licence

[MIT](LICENSE)
