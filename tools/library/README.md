# Materials library build

`library.html` is generated: run `python build_lib.py` in this folder (Python 3 and Node.js are needed; Node evaluates the data files for the checks).

- `spec.html` is the Filament Spec Index (33 filaments, bilingual Finder/Classes/Compare/Data views), kept unchanged.
- `newfil.js` adds 12 engineering filaments with ratings, safety notes and Arabic text.
- `eng.js` and `eng2.js` hold the 71 industrial materials (specification minimum and typical values, with sources).
- `props_src.json` holds the sourced extra properties (thermal expansion, conductivity, specific heat, Poisson's ratio, shear modulus, hardness, fracture toughness, fatigue strength, temperature limits), one record per material with its source URLs. A value published as a range is stored with the range; values a source gives but the library does not use are kept with a suffix (`E_mif`, `G_mif`) and a note saying why.
- `xdata.py` turns `props_src.json` into the `XSRC`/`ENGX` tables and checks all library data at build time: yield ≤ tensile, typical ≥ specification minimum, physical ranges, G against E/(2(1+ν)) within 20 %, melting onset above the service limit, a source for every value, and the filament ranges (tLo ≤ tensile ≤ tHi, Z ratio, density, modulus, HDT). Any failure stops the build.
- `libext.js` adds the property charts, the universal comparison, the industrial-materials view, the bench bridge (`postMessage`) and the backup loader.
- `libext2.js` adds the unit switch, value provenance, the extra charts (radar, box plots), the Selection tab and the Calculators tab.
- `eqviz.js` and `eqviz.css` draw the equation diagrams (load cases, sections, the measurement chain). The library's calculators call them live; `tools/bench/eq_bench.py` renders them into the bench's *Calibration and equations* tab.
- `lib.css` is the navy skin and embed mode; `fonts/` holds the IBM Plex subsets embedded by the build (SIL OFL 1.1).

Every patch in `build_lib.py` asserts its anchor appears exactly once, so a changed source fails loudly instead of silently.
Copy the output to the repo root (next to TensileBench.html) and to `docs/` for the website.


## v2.0
- `libtheme.css`: the CriptoKit palette for the library, dark by default and light under `:root[data-theme=light]`, with every hard-coded map and table colour moved to a token.
- `lib_v2.js`: light family colours, theme toggle, shared `tensile-bench/theme` and `tensile-bench/lang` settings, `tb-prefs` messages from the bench, and calculator figures that redraw only when the load case changes.
- The top bar has icon buttons for the channel, Instagram, theme and language. The library opens in English unless Arabic was chosen.
