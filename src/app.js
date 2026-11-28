// Interactive UI controller for Shane's Tracing Sheets.
// Works 100% offline from a single HTML file (double-click to open in any browser).

(function () {
  'use strict';

  const Sheets = window.ShaneSheets;
  const STORAGE_KEY = 'shane_sheets_config_v1';

  const DEFAULT_CONFIG = {
    activePreset: 'week1',
    childName: 'SHANE',
    nameCase: 'upper', // 'upper' | 'title'
    letterCase: 'upper', // 'upper' | 'lower'
    wordCase: 'upper', // 'upper' | 'lower'
    cueLevel: 'level1', // 'level1' | 'level2' | 'level3' | 'level4'
    nameAutoFade: false,
    paperSize: 'letter', // 'letter' | 'a4'
    bw: false,
    includeParentGuide: true,
    themes: {
      monster: true,
      bus: true,
      trucks: true,
      cars: true,
      bears: true
    },
    coloringCount: 2,
    prewritingStages: ['vertical', 'horizontal'],
    shapes: [],
    nameCount: 2,
    selectedLetters: ['S'],
    selectedNumbers: [1],
    sightWords: ''
  };

  const PREWRITING_OPTIONS = [
    { id: 'vertical', label: '1. Lines Down (|)' },
    { id: 'horizontal', label: '2. Lines Across (—)' },
    { id: 'circles', label: '3. Big Circles (○)' },
    { id: 'crosses', label: '4. Crosses (+)' },
    { id: 'squares', label: '5. Squares (□)' },
    { id: 'diagonals', label: '6. Jumps (/ \\)' },
    { id: 'waves', label: '7. Waves (~)' }
  ];

  const SHAPE_OPTIONS = ['CIRCLE', 'SQUARE', 'TRIANGLE', 'RECTANGLE', 'STAR'];

  const THEME_OPTIONS = [
    { id: 'monster', label: 'Monster Trucks' },
    { id: 'bus', label: 'School Buses' },
    { id: 'trucks', label: 'Pickup & Dump Trucks' },
    { id: 'cars', label: 'Race Cars' },
    { id: 'bears', label: 'Bears & Stuffed Animals' }
  ];

  let config = loadConfig();

  function loadConfig() {
    let base = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        base = Object.assign(base, parsed);
        base.themes = Object.assign({}, DEFAULT_CONFIG.themes, parsed.themes || {});
      }
    } catch (e) {
      // Ignore storage restrictions
    }

    // Optional URL params (e.g. ?preset=week1&bw=1) for direct sharing / PDF export
    try {
      const params = new URLSearchParams(window.location.search);
      const presetKey = params.get('preset');
      if (presetKey && Sheets.PRESETS[presetKey]) {
        base = Object.assign(base, JSON.parse(JSON.stringify(Sheets.PRESETS[presetKey].config)));
        base.activePreset = presetKey;
      }
      if (params.get('bw') === '1') base.bw = true;
      if (params.get('paper') === 'a4') base.paperSize = 'a4';
      if (params.get('cue')) base.cueLevel = params.get('cue');
    } catch (e) {}

    return base;
  }

  function saveConfig() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (e) {}
  }

  function updatePageSizeCSS() {
    let styleEl = document.getElementById('dynamic-page-size');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'dynamic-page-size';
      document.head.appendChild(styleEl);
    }
    const sizeRule = config.paperSize === 'a4' ? 'A4 portrait' : 'letter portrait';
    styleEl.textContent = `@page { size: ${sizeRule}; margin: 0.35in; }`;
  }

  function renderSidebar() {
    // 1. Presets
    const presetContainer = document.getElementById('preset-list');
    presetContainer.innerHTML = Object.entries(Sheets.PRESETS)
      .map(([key, p]) => {
        const active = config.activePreset === key ? 'active' : '';
        return `
          <button type="button" class="preset-btn ${active}" data-preset="${key}">
            <div class="preset-name">${p.label}</div>
            <div class="preset-desc">${p.desc}</div>
          </button>
        `;
      })
      .join('');

    presetContainer.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-preset');
        const preset = Sheets.PRESETS[key];
        if (!preset) return;
        config = Object.assign({}, config, JSON.parse(JSON.stringify(preset.config)), { activePreset: key });
        saveConfig();
        renderAll();
      });
    });

    // 2. Basic inputs
    document.getElementById('child-name').value = config.childName;
    document.getElementById('name-case').value = config.nameCase;
    document.getElementById('cue-level').value = config.cueLevel;
    document.getElementById('letter-case').value = config.letterCase;
    document.getElementById('paper-size').value = config.paperSize;
    document.getElementById('bw-mode').checked = !!config.bw;
    document.getElementById('parent-guide').checked = !!config.includeParentGuide;
    document.getElementById('name-autofade').checked = !!config.nameAutoFade;
    document.getElementById('coloring-count').textContent = config.coloringCount;
    document.getElementById('name-count').textContent = config.nameCount;
    document.getElementById('sight-words').value = config.sightWords;

    // 3. Themes chips
    const themeWrap = document.getElementById('theme-chips');
    themeWrap.innerHTML = THEME_OPTIONS.map((t) => {
      const sel = config.themes[t.id] ? 'selected' : '';
      return `<button type="button" class="chip ${sel}" data-theme="${t.id}">${t.label}</button>`;
    }).join('');
    themeWrap.querySelectorAll('[data-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-theme');
        config.themes[id] = !config.themes[id];
        config.activePreset = 'custom';
        saveConfig();
        renderAll();
      });
    });

    // 4. Prewriting chips
    const preWrap = document.getElementById('prewriting-chips');
    preWrap.innerHTML = PREWRITING_OPTIONS.map((opt) => {
      const sel = config.prewritingStages.includes(opt.id) ? 'selected' : '';
      return `<button type="button" class="chip ${sel}" data-pre="${opt.id}">${opt.label}</button>`;
    }).join('');
    preWrap.querySelectorAll('[data-pre]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-pre');
        const idx = config.prewritingStages.indexOf(id);
        if (idx >= 0) config.prewritingStages.splice(idx, 1);
        else config.prewritingStages.push(id);
        // Keep OT developmental order
        const order = PREWRITING_OPTIONS.map((o) => o.id);
        config.prewritingStages.sort((a, b) => order.indexOf(a) - order.indexOf(b));
        config.activePreset = 'custom';
        saveConfig();
        renderAll();
      });
    });

    // 5. Shapes chips
    const shapeWrap = document.getElementById('shape-chips');
    shapeWrap.innerHTML = SHAPE_OPTIONS.map((s) => {
      const sel = config.shapes.includes(s) ? 'selected' : '';
      return `<button type="button" class="chip ${sel}" data-shape="${s}">${s}</button>`;
    }).join('');
    shapeWrap.querySelectorAll('[data-shape]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-shape');
        const idx = config.shapes.indexOf(id);
        if (idx >= 0) config.shapes.splice(idx, 1);
        else config.shapes.push(id);
        config.activePreset = 'custom';
        saveConfig();
        renderAll();
      });
    });

    // 6. Letters grid A-Z
    const letterGrid = document.getElementById('letter-grid');
    letterGrid.innerHTML = Sheets.LETTER_ORDERS.az
      .map((L) => {
        const sel = config.selectedLetters.includes(L) ? 'selected' : '';
        const disp = config.letterCase === 'lower' ? L.toLowerCase() : L;
        return `<button type="button" class="mini-btn ${sel}" data-letter="${L}">${disp}</button>`;
      })
      .join('');
    letterGrid.querySelectorAll('[data-letter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const L = btn.getAttribute('data-letter');
        const idx = config.selectedLetters.indexOf(L);
        if (idx >= 0) config.selectedLetters.splice(idx, 1);
        else config.selectedLetters.push(L);
        config.activePreset = 'custom';
        saveConfig();
        renderAll();
      });
    });

    // 7. Numbers grid 1-10
    const numGrid = document.getElementById('number-grid');
    numGrid.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
      .map((n) => {
        const sel = config.selectedNumbers.includes(n) ? 'selected' : '';
        return `<button type="button" class="mini-btn ${sel}" data-num="${n}">${n}</button>`;
      })
      .join('');
    numGrid.querySelectorAll('[data-num]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const n = parseInt(btn.getAttribute('data-num'), 10);
        const idx = config.selectedNumbers.indexOf(n);
        if (idx >= 0) config.selectedNumbers.splice(idx, 1);
        else config.selectedNumbers.push(n);
        config.selectedNumbers.sort((a, b) => a - b);
        config.activePreset = 'custom';
        saveConfig();
        renderAll();
      });
    });
  }

  function renderPreview() {
    updatePageSizeCSS();
    const pages = Sheets.generatePack(config);
    const stack = document.getElementById('sheets-stack');
    const countLabel = document.getElementById('page-count-label');
    const modeLabel = document.getElementById('cue-summary-label');

    countLabel.textContent = `${pages.length} ${pages.length === 1 ? 'page' : 'pages'}`;
    modeLabel.textContent = Sheets.cueLabel(config.cueLevel);

    if (pages.length === 0) {
      stack.innerHTML = `
        <div class="empty-state">
          <h3>No pages selected yet</h3>
          <p>Pick a starter pack on the left, or choose coloring pages, paths, name sheets, letters, numbers, or sight words.</p>
        </div>
      `;
      return;
    }

    const paperClass = config.paperSize === 'a4' ? 'a4' : '';
    stack.innerHTML = pages
      .map((page, i) => {
        const body = page.type === 'html' ? page.html : page.svg;
        return `
          <div class="sheet-wrapper">
            <div class="sheet-caption">
              <span>Page ${i + 1} — ${page.title}</span>
              <span>${config.paperSize === 'a4' ? 'A4' : 'US Letter'}</span>
            </div>
            <div class="sheet ${paperClass}">${body}</div>
          </div>
        `;
      })
      .join('');
  }

  function renderAll() {
    renderSidebar();
    renderPreview();
  }

  function wireStaticEvents() {
    document.getElementById('print-btn').addEventListener('click', () => {
      window.print();
    });

    document.getElementById('child-name').addEventListener('input', (e) => {
      config.childName = e.target.value;
      saveConfig();
      renderPreview();
    });

    document.getElementById('name-case').addEventListener('change', (e) => {
      config.nameCase = e.target.value;
      saveConfig();
      renderPreview();
    });

    document.getElementById('cue-level').addEventListener('change', (e) => {
      config.cueLevel = e.target.value;
      saveConfig();
      renderPreview();
    });

    document.getElementById('letter-case').addEventListener('change', (e) => {
      config.letterCase = e.target.value;
      saveConfig();
      renderAll();
    });

    document.getElementById('paper-size').addEventListener('change', (e) => {
      config.paperSize = e.target.value;
      saveConfig();
      renderPreview();
    });

    document.getElementById('bw-mode').addEventListener('change', (e) => {
      config.bw = e.target.checked;
      saveConfig();
      renderPreview();
    });

    document.getElementById('parent-guide').addEventListener('change', (e) => {
      config.includeParentGuide = e.target.checked;
      saveConfig();
      renderPreview();
    });

    document.getElementById('name-autofade').addEventListener('change', (e) => {
      config.nameAutoFade = e.target.checked;
      saveConfig();
      renderPreview();
    });

    document.getElementById('sight-words').addEventListener('input', (e) => {
      config.sightWords = e.target.value;
      config.activePreset = 'custom';
      saveConfig();
      renderPreview();
    });

    // Stepper buttons
    document.getElementById('coloring-minus').addEventListener('click', () => {
      config.coloringCount = Math.max(0, config.coloringCount - 1);
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });
    document.getElementById('coloring-plus').addEventListener('click', () => {
      config.coloringCount = Math.min(12, config.coloringCount + 1);
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });
    document.getElementById('name-minus').addEventListener('click', () => {
      config.nameCount = Math.max(0, config.nameCount - 1);
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });
    document.getElementById('name-plus').addEventListener('click', () => {
      config.nameCount = Math.min(8, config.nameCount + 1);
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });

    // Quick letter selectors
    document.getElementById('letters-shane').addEventListener('click', () => {
      const nameLetters = Array.from(
        new Set(
          (config.childName || 'SHANE')
            .toUpperCase()
            .replace(/[^A-Z]/g, '')
            .split('')
        )
      );
      config.selectedLetters = nameLetters.length ? nameLetters : ['S', 'H', 'A', 'N', 'E'];
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });
    document.getElementById('letters-straight').addEventListener('click', () => {
      // Easy straight-line OT starter capitals
      config.selectedLetters = ['L', 'F', 'E', 'H', 'T', 'I'];
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });
    document.getElementById('letters-clear').addEventListener('click', () => {
      config.selectedLetters = [];
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });

    // Quick number selectors
    document.getElementById('nums-1-5').addEventListener('click', () => {
      config.selectedNumbers = [1, 2, 3, 4, 5];
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });
    document.getElementById('nums-1-10').addEventListener('click', () => {
      config.selectedNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });
    document.getElementById('nums-clear').addEventListener('click', () => {
      config.selectedNumbers = [];
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });

    // Sight word quick buttons
    document.getElementById('words-favorites').addEventListener('click', () => {
      config.sightWords = 'SHANE, TRUCK, BUS, CAR, BEAR, PUPPY';
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });
    document.getElementById('words-family').addEventListener('click', () => {
      config.sightWords = 'MOM, DAD, GO, STOP, BIG, PLAY';
      config.activePreset = 'custom';
      saveConfig();
      renderAll();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    wireStaticEvents();
    renderAll();
  });
})();
