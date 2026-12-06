# Materials library build

`library.html` is generated: run `python build_lib.py` in this folder.

- `spec.html` is the Filament Spec Index (33 filaments, bilingual Finder/Classes/Compare/Data views), kept unchanged.
- `newfil.js` adds 11 engineering filaments with ratings, safety notes and Arabic text.
- `eng.js` holds the 26 engineering benchmarks (spec minimum + typical, with sources).
- `libext.js` adds the property map, the metals & composites view, the bench bridge (`postMessage`) and the backup loader.
- `lib.css` is the navy skin and embed mode.

Every patch in `build_lib.py` asserts its anchor appears exactly once, so a changed source fails loudly instead of silently.
Copy the output to the repo root (next to TensileBench.html) and to `docs/` for the website.
