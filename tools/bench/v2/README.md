# Bench v2.0 layer

`build_bench.py` turns the v1.9.3 page into v2.0.0. It never edits by guesswork: every replacement asserts that its anchor exists once, so a changed base stops the build.

```
git show 78942e1:TensileBench.html > /tmp/base.html
python3 tools/bench/v2/build_bench.py /tmp/base.html TensileBench.html
```

| File | What it adds |
|---|---|
| `palette.css` | CriptoKit palette on the bench tokens (dark default, light), header icon buttons, Arabic layout rules, theme-aware equations tab |
| `eqcards.js` | The *Calibration and equations* cards in English and Arabic, drawn with `tools/library/eqviz.js` |
| `ar_bench.js` | Arabic for every string of the bench: phrases, number templates and pattern rules |
| `../../i18n/i18n.js` | The language layer (shared with the website) |

To translate a new message, add the English text (or a template with `#` for each number) and its Arabic to `ar_bench.js`, then rebuild.
