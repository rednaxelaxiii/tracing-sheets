# Tracing Sheets — Printable Learning & Coloring Worksheet Generator

A zero-dependency, offline-capable web app that generates research-backed printable tracing and coloring worksheets for early learners — designed specifically around **Down syndrome learning research** and **left-handed ergonomics**.

**Live App:** https://rednaxelaxiii.github.io/tracing-sheets/

![Sample printable worksheets: Monster Truck coloring + sight word, Auto-Fade SHANE name tracing, and Number 3 with ten-frame and school buses](docs/worksheets-showcase.png)

---

## Why This Exists

Most printable tracing worksheets are built for neurotypical fine-motor timelines using thin dotted fonts, cluttered layouts, and left-mounted model letters. This tool was designed for a learner who loves tracing and coloring and benefits from visual, high-success scaffolding:

- **Errorless learning with 4 faded-cue levels:** Starts with wide light-gray "tracing roads" suited for chunky crayons and low muscle tone (hypotonia), gradually fading to bold dashes, light dots, and independent writing with a start dot.
- **True single-stroke vector handwriting (`A–Z`, `a–z`, `0–9`):** Built from explicit stroke-order paths rather than outlined fonts, placing numbered start dots and curve-hugging directional arrows directly along each Bezier stroke.
- **Left-handed friendly layout:** Model letters, numbers, shapes, and names sit at the **top** of every page so a left-handed child's hand never blocks the reference, paired with generous row spacing to minimize smudging.
- **Visual math scaffolding:** Number pages (`1–10`) pair traceable numerals with a **ten-frame** and neatly aligned countable objects to support visual subitizing rather than working-memory-heavy counting.
- **Whole-word sight reading:** Supports custom high-interest words (family names, favorite vehicles, animals) alongside bold colorable illustrations.
- **Predictable visual routine:** Every sheet includes a `1. Trace → 2. Color → 3. Done! Color Star` routine strip at the top.
- **Printer & accessibility ready:** Encodes start/stop cues with both **shape and color**, includes a dedicated **Black & White Printer Mode**, and supports **US Letter** and **A4** paper sizes.

---

## Features

- **7 Worksheet Generators:**
  1. **Coloring + Sight Word Pages** — bold thick-line SVG illustrations (monster trucks, school buses, pickup & dump trucks, race cars, teddy bears, plush puppies)
  2. **Pre-Writing Paths** — ordered by occupational therapy developmental sequence (vertical → horizontal → circles → crosses → squares → diagonals/jumps → waves)
  3. **Shapes** — Circle, Square, Triangle, Rectangle, Star
  4. **Name Tracing** — customizable name, ALL CAPS or Title Case, optional Level 1→3 auto-fade across rows
  5. **Letters (`A–Z`, `a–z`)** — one letter per page with top model, themed illustration, 6 wide practice boxes, and a visual discrimination strip
  6. **Numbers (`1–10`)** — top model, ten-frame, tracing row, and structured count-and-color grid
  7. **Sight Words** — built-in favorites plus custom comma-separated parent word lists
- **1-Page Printable Parent Quick Guide** — live visual key of all 4 cue levels, session pacing tips, and left-handed setup guidance.
- **Instant Ready-to-Print PDF Packs** — 6 pre-rendered starter packs in `packs/` for one-tap printing on phones and tablets.
- **Zero Install / Single-File Portable Build** — bundles into one self-contained `shane-sheets.html` / `index.html` (~130 KB) that runs completely offline in any browser.

### Interactive Generator UI

![Interactive worksheet generator studio showing starter packs, cue level controls, and live printable preview](docs/app-preview.png)

---

## Project Structure

```text
├── index.html              # Self-contained hosted build (GitHub Pages)
├── shane-sheets.html       # Single-file portable offline build
├── build.mjs               # Zero-dependency Node bundler (src/ -> single HTML)
├── packs/                  # Pre-rendered ready-to-print PDF starter packs
└── src/
    ├── strokes.js          # Single-stroke SVG glyph definitions & Bezier arrow placement
    ├── illustrations.js    # Bold thick-line SVG coloring artwork & icons
    ├── worksheets.js       # Page layout engine, presets, and Parent Quick Guide
    ├── app.js              # Interactive sidebar state, presets & localStorage persistence
    ├── styles.css          # Screen UI + exact @media print US Letter / A4 rules
    └── index.html          # Source HTML shell
```

---

## Local Development

No external dependencies or package installs required — just Node.js to rebuild the single-file bundle after editing `src/`:

```bash
node build.mjs
```

Then open `index.html` (or `src/index.html`) in any modern browser.
