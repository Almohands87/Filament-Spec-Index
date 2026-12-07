# Tensile Bench architecture and decisions

## Overview
```
HX711 + load cell ─ Arduino Nano (TensileLogger.ino, 115200 baud, text protocol)
        │ USB serial (Web Serial, Chrome/Edge only)
        ▼
TensileBench.html  (single file: UI + acquisition + analysis + reports, ~1,700 lines)
   │ IndexedDB (working store, per browser origin)        │ fetch /api/results
   └──────────────────────────────────────────────────────▼
Start_TensileBench.py (127.0.0.1:8765, stdlib only)  →  TensileBench_Data/tests.json (+ backups/)
```
Motion is controlled separately on the ZK-SMC02; the bench only records force against time.

## ADR-001: Local launcher with a fixed origin and a folder archive
**Status:** Accepted (documents existing behavior)  **Context:** Web Serial needs a secure context; results must survive browser profile loss. **Decision:** a stdlib-only Python server on `127.0.0.1:8765` serves the page and mirrors completed tests to `tests.json`; IndexedDB stays the working store. **Consequences:** no install beyond Python; the port must stay fixed because IndexedDB is per origin (changing it hides existing tests); the Host/Origin checks keep other sites and machines out. **Revisit if:** more than one bench PC needs shared results.

## ADR-002: Results are protected by rolling snapshots
**Status:** Accepted, implemented in v1.7  **Context:** `tests.json` was rewritten whole on every change; one bad write or an accidental delete lost everything the browser no longer held. **Decision:** copy the archive to `TensileBench_Data/backups/` before each write (always for deletes and restores, otherwise at most every 5 min), keep the newest 30; refuse to overwrite an archive that does not parse. **Consequences:** recovery is "copy a snapshot back and Restore backup". Disk use grows with archive size × 30. **Revisit:** see ADR-004.

## ADR-003: Consolidate the single HTML file into modules with a build step
**Status:** Proposed (CSS part done: the three stacked CSS layers were merged into one token-based layer and `--green` was renamed `--primary`; see DESIGN.md)  **Context:** the file held three stacked CSS layers (green theme, blue override, v1.7 tokens) and holds 1,500 lines of script. Every change risks a cascade surprise and nothing but manual runs tests it. **Options:** (A) keep one hand-edited file; (B) split into `src/{css,js}` and bundle to one HTML with a small script (esbuild or plain Python concatenation); (C) adopt a framework. | | A | B | C |
|---|---|---|---|
| Complexity | Low | Med | High |
| Keeps "unzip and run" | Yes | Yes (ships built file) | Yes if bundled |
| Enables unit tests for pure functions (interpolation, SD, alignment) | No | Yes | Yes |
**Recommendation:** B. **Action items:** extract pure analysis functions first and test them; delete the superseded CSS layers; rename `--green` to `--primary`.

## ADR-004: One file per test instead of one archive
**Status:** Proposed  **Context:** archive size and write time grow with every test; a single corrupt write affects all tests. **Decision:** `TensileBench_Data/tests/<uuid>.json` plus a small index. **Consequences:** cheaper writes, simpler backups (copy a folder), trivial per-test recovery; needs a one-time migration and a format version bump (`TensileBench/2`). 

## ADR-005: Print settings are recorded per test and define the series
**Status:** Accepted, implemented in v1.7  **Context:** the free-text specimen name was being used to note print conditions ("T=255c"), and pulls printed at different settings fell into the same series and were averaged together. **Decision:** replace the name field with structured, optional print settings (`run.print`: nozzleC, bedC, layerMm, speedMms, fanMinPct, fanMaxPct, infillPct, walls) and annealing (`run.anneal`: `{done:false}` or `{done:true, tempC, hours}`), stored in IndexedDB, the archive and backups (format stays `TensileBench/1`; the fields are additive and validated on restore). The series key becomes source + material + brand + orientation + print profile. `run.name` is generated from the short profile ("255 °C, 0.20 mm") for new tests; older tests keep their typed name until settings are added with Edit details. **Consequences:** averages never mix print profiles; a test whose settings are edited moves to the matching series and is renumbered there; older tests without settings form their own series until edited; CSV exports gain eleven print columns at the end; the landing data script groups the same way and adds `--series`. **Revisit if:** settings need units other than °C, mm, mm/s and %, or slicer profiles should be imported from files.

## Roadmap (suggested, not implemented)
1. **Displacement and strain.** The x-axis is time only. Log crosshead speed from the ZK-SMC02 settings (or add an encoder) to report displacement, strain, modulus and elongation at break; label the compliance of the frame and grips.
2. **Traceability fields.** Operator, test standard (e.g. ISO 527 / ASTM D638 specimen type), crosshead speed, temperature/humidity, filament drying, calibration date and reference mass, printed on the report (print settings and annealing are done, see ADR-005).
3. **Calibration record.** Store each calibration with the date and check mass; warn when a pull is recorded past the due date.
4. **Automated checks.** The launcher now has `tests/`; add tests for the analysis functions once extracted (ADR-003) and a headless smoke test that restores `TINMORRY_255C.json`.
5. **Firmware.** Add a protocol version to `# TENSILE_BENCH 1` replies and a per-line checksum so dropped bytes are detected rather than parsed.


## v2.0: language and theme layer
- `tools/i18n/i18n.js` is inlined in the bench and the website. It runs before first paint (Arabic pages start `dir=rtl`), walks the page once, then observes changes. The app keeps writing English; Arabic exists only in the DOM text, attributes and canvas output. `I18N.en(el)` returns the English source for the few places that read text back.
- Dictionaries: `tools/bench/v2/ar_bench.js` (bench) and `tools/site/ar_site.js` (website). The library has its own bilingual tables (`T`, `T2`) from the Filament Spec Index.
- Coverage was checked by driving the bench through its states in Arabic (recording with a simulated logger, restore, averages, orientations, comparison, reports, dialogs, validation and file errors) and collecting every string the layer could not translate: none left.
- Theme and language persist in `localStorage` as `tensile-bench/theme` and `tensile-bench/lang`; the embedded library also receives them by URL and `postMessage`.
