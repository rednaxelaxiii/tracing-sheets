// Printable SVG/HTML worksheet generator engine for Shane's Tracing Sheets.
// Research-aligned for Down syndrome + left-handed learners:
//   - Errorless learning with 4 faded-cue levels (wide road -> dashed -> dotted -> ghost)
//   - Top-mounted models (never covered by a left-handed child's hand)
//   - Ten-frames + structured rows on counting pages (visual subitizing)
//   - First -> Then -> Star routine strip on every worksheet
//   - Shape + number + color cues (100% black-and-white printer safe)

(function (global) {
  'use strict';

  const Strokes = global.ShaneStrokes;
  const Art = global.ShaneArt;

  const NUMBER_WORDS = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN'];

  // Developmental OT letter orders
  const LETTER_ORDERS = {
    shane: ['S', 'H', 'A', 'N', 'E'],
    hwt: ['F', 'E', 'D', 'P', 'B', 'R', 'N', 'M', 'H', 'K', 'L', 'U', 'V', 'W', 'X', 'Y', 'Z', 'C', 'O', 'Q', 'G', 'S', 'A', 'I', 'T', 'J'],
    az: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  };

  // Pick hero illustrations filtered by selected theme toggles (interleaved vehicles & bears!)
  const HERO_DISPLAY_ORDER = [
    'monsterTruck',
    'teddyBear',
    'schoolBus',
    'plushPuppy',
    'raceCar',
    'bigBear',
    'pickupTruck',
    'dumpTruck'
  ];

  function getActiveHeroes(config) {
    const themes = config.themes || { monster: true, bus: true, trucks: true, cars: true, bears: true };
    const ordered = HERO_DISPLAY_ORDER.map((id) => Art.HERO_SVGS[id]).filter(Boolean);
    const filtered = ordered.filter((h) => themes[h.theme]);
    return filtered.length > 0 ? filtered : ordered;
  }

  // Color palette helper (supports Color and B&W Printer Mode)
  function palette(bw) {
    if (bw) {
      return {
        frame: '#a1a1aa',
        stripBg: '#f4f4f5',
        stripBorder: '#52525b',
        accent: '#18181b',
        accentSoft: '#e4e4e7',
        text: '#111827',
        muted: '#52525b',
        road: '#d4d4d8',
        roadEdge: '#a1a1aa',
        dash: '#3f3f46',
        dot: '#71717a',
        ghost: '#e4e4e7',
        start: '#18181b',
        stop: '#52525b',
        starFill: '#ffffff'
      };
    }
    return {
      frame: '#cbd5e1',
      stripBg: '#f8fafc',
      stripBorder: '#94a3b8',
      accent: '#2563eb',
      accentSoft: '#dbeafe',
      text: '#0f172a',
      muted: '#64748b',
      road: '#dbe4ee',
      roadEdge: '#b8c7d9',
      dash: '#475569',
      dot: '#94a3b8',
      ghost: '#e8edf3',
      start: '#16a34a',
      stop: '#dc2626',
      starFill: '#ffffff'
    };
  }

  function escapeXML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Wrap SVG page content inside consistent 800x1040 print frame + First-Then-Star routine strip
  function wrapSheetSVG(innerContent, opts) {
    const bw = !!opts.bw;
    const p = palette(bw);
    const step1 = opts.step1 || { label: '1. TRACE', icon: 'pencil' };
    const step2 = opts.step2 || { label: '2. COLOR', icon: 'crayon' };
    const footer = opts.footer || '';
    const title = opts.title || '';

    return `
      <svg class="sheet-svg" viewBox="0 0 800 1040" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
        <!-- Crisp white page background & calm outer border -->
        <rect x="0" y="0" width="800" height="1040" fill="#ffffff"/>
        <rect x="16" y="16" width="768" height="1008" rx="18" fill="#ffffff" stroke="${p.frame}" stroke-width="2"/>

        <!-- TOP VISUAL ROUTINE STRIP: First -> Then -> Reward Star -->
        <rect x="34" y="30" width="732" height="64" rx="14" fill="${p.stripBg}" stroke="${p.stripBorder}" stroke-width="1.6"/>

        <!-- Step 1 pill -->
        <rect x="48" y="40" width="176" height="44" rx="10" fill="#ffffff" stroke="${p.stripBorder}" stroke-width="1.5"/>
        <circle cx="70" cy="62" r="11" fill="#ffffff" stroke="${p.text}" stroke-width="2"/>
        <g transform="translate(88, 46)">${Art.ROUTINE_ICONS[step1.icon] || Art.ROUTINE_ICONS.pencil}</g>
        <text x="128" y="68" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="16" fill="${p.text}">${escapeXML(step1.label)}</text>

        <!-- Arrow 1 -->
        <path d="M 234 62 L 254 62 M 248 55 L 256 62 L 248 69" fill="none" stroke="${p.muted}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Step 2 pill -->
        <rect x="266" y="40" width="176" height="44" rx="10" fill="#ffffff" stroke="${p.stripBorder}" stroke-width="1.5"/>
        <circle cx="288" cy="62" r="11" fill="#ffffff" stroke="${p.text}" stroke-width="2"/>
        <g transform="translate(306, 46)">${Art.ROUTINE_ICONS[step2.icon] || Art.ROUTINE_ICONS.crayon}</g>
        <text x="346" y="68" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="16" fill="${p.text}">${escapeXML(step2.label)}</text>

        <!-- Arrow 2 -->
        <path d="M 452 62 L 472 62 M 466 55 L 474 62 L 466 69" fill="none" stroke="${p.muted}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>

        <!-- Step 3: Colorable Done Star -->
        <rect x="484" y="40" width="268" height="44" rx="10" fill="#ffffff" stroke="${p.stripBorder}" stroke-width="1.5"/>
        <text x="502" y="68" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="16" fill="${p.text}">3. DONE! COLOR STAR</text>
        <polygon points="${Art.starPoints(722, 62, 18, 7.8)}" fill="${p.starFill}" stroke="${p.text}" stroke-width="2.4" stroke-linejoin="round"/>

        ${title ? `<text x="400" y="124" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="20" letter-spacing="1.2" fill="${p.muted}">${escapeXML(title)}</text>` : ''}

        <!-- MAIN WORKSHEET CONTENT -->
        ${innerContent}

        <!-- Quiet parent footer -->
        <text x="40" y="1008" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="11" fill="${p.muted}">${escapeXML(footer)}</text>
        <text x="760" y="1008" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-weight="600" font-size="11" fill="${p.muted}">${escapeXML(opts.pageTag || '')}</text>
      </svg>
    `;
  }

  // Helper to render a wide-road / faded-cue tracing path (for prewriting & shapes)
  function renderTracePathSVG(d, opts) {
    const mode = opts.mode || 'level1';
    const bw = !!opts.bw;
    const p = palette(bw);
    const roadW = opts.roadWidth || 32;
    const startPt = opts.start;
    const endPt = opts.end;
    const angle = opts.angle !== undefined ? opts.angle : 0;
    const num = opts.num;

    let out = '';
    if (mode === 'model') {
      out += `<path d="${d}" fill="none" stroke="${p.text}" stroke-width="${(roadW * 0.48).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (mode === 'level1') {
      out += `<path d="${d}" fill="none" stroke="${p.roadEdge}" stroke-width="${roadW + 4}" stroke-linecap="round" stroke-linejoin="round"/>`;
      out += `<path d="${d}" fill="none" stroke="${p.road}" stroke-width="${roadW}" stroke-linecap="round" stroke-linejoin="round"/>`;
      out += `<path d="${d}" fill="none" stroke="${p.dash}" stroke-width="3.6" stroke-dasharray="10 11" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (mode === 'level2') {
      out += `<path d="${d}" fill="none" stroke="${p.ghost}" stroke-width="${(roadW * 0.55).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`;
      out += `<path d="${d}" fill="none" stroke="${p.dash}" stroke-width="4.2" stroke-dasharray="11 11" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else if (mode === 'level3') {
      out += `<path d="${d}" fill="none" stroke="${p.dot}" stroke-width="3.8" stroke-dasharray="2 14" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else {
      // level4
      out += `<path d="${d}" fill="none" stroke="${p.ghost}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    }

    // Start marker (green circle + arrow or number — shape + color!)
    if (startPt) {
      const [sx, sy] = startPt;
      const rad = (angle * Math.PI) / 180;
      if (mode === 'model' || mode === 'level1' || mode === 'level2') {
        const ax = sx + Math.cos(rad) * 28;
        const ay = sy + Math.sin(rad) * 28;
        out += `<g transform="translate(${ax.toFixed(1)},${ay.toFixed(1)}) rotate(${angle.toFixed(1)})">`;
        out += `<polygon points="10,0 -7,-7 -3,0 -7,7" fill="${p.start}" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>`;
        out += `</g>`;
      }
      out += `<circle cx="${sx}" cy="${sy}" r="13" fill="${p.start}" stroke="#ffffff" stroke-width="2.4"/>`;
      if (num) {
        out += `<text x="${sx}" y="${sy + 5}" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="14" fill="#ffffff">${num}</text>`;
      } else {
        out += `<g transform="translate(${sx},${sy}) rotate(${angle.toFixed(1)})"><polygon points="5,0 -3.5,-4.5 -3.5,4.5" fill="#ffffff"/></g>`;
      }
    }

    // Stop marker (red square / star — shape + color!)
    if (endPt && opts.showStop !== false) {
      const [ex, ey] = endPt;
      out += `<rect x="${ex - 9}" y="${ey - 9}" width="18" height="18" rx="3" fill="${p.stop}" stroke="#ffffff" stroke-width="2"/>`;
      out += `<rect x="${ex - 3.5}" y="${ey - 3.5}" width="7" height="7" rx="1" fill="#ffffff"/>`;
    }

    return out;
  }

  function cueLabel(level) {
    const map = {
      level1: 'Level 1 (Wide Road)',
      level2: 'Level 2 (Bold Dashed)',
      level3: 'Level 3 (Light Dots)',
      level4: 'Level 4 (Independent)'
    };
    return map[level] || 'Level 1';
  }

  function formatName(config) {
    const raw = (config.childName || 'SHANE').trim() || 'SHANE';
    if (config.nameCase === 'title') {
      return raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
    }
    return raw.toUpperCase();
  }

  // =========================================================================
  // 0. PARENT QUICK GUIDE (1-page printable HTML sheet)
  // =========================================================================
  function buildParentGuidePage(config) {
    const name = formatName(config);
    const bw = !!config.bw;

    // Live mini previews of the 4 cue levels using Shane's first letter
    const sampleChar = name.charAt(0) || 'S';
    const levelCards = [
      { id: 'level1', title: 'Level 1: Wide Road', desc: 'Trace inside the wide gray road. Start on the circle, follow the arrow!' },
      { id: 'level2', title: 'Level 2: Bold Dashed', desc: 'Follow the bold dashes with the start dot and direction arrow.' },
      { id: 'level3', title: 'Level 3: Light Dots', desc: 'Light dotted guide with a start dot — he takes over the shape.' },
      { id: 'level4', title: 'Level 4: Independent', desc: 'Start dot + faint ghost line so he writes confidently on his own.' }
    ]
      .map(
        (lvl) => `
        <div class="guide-level-card">
          <svg viewBox="0 0 110 110" class="guide-level-svg">
            ${Strokes.renderGlyphBoxSVG(sampleChar, { x: 5, y: 5, w: 100, h: 100, mode: lvl.id, bw, showBox: true })}
          </svg>
          <div class="guide-level-title">${lvl.title}</div>
          <div class="guide-level-desc">${lvl.desc}</div>
        </div>`
      )
      .join('');

    return {
      type: 'html',
      title: `Parent Quick Guide`,
      html: `
        <div class="guide-sheet ${bw ? 'bw-mode' : ''}">
          <div class="guide-header">
            <div>
              <div class="guide-eyebrow">PARENT QUICK GUIDE • PERSONALIZED FOR ${escapeXML(name)}</div>
              <h1>How to Use ${escapeXML(name)}’s Tracing &amp; Coloring Sheets</h1>
            </div>
            <svg viewBox="0 0 320 220" class="guide-hero-art">${Art.HERO_SVGS.monsterTruck.svg}</svg>
          </div>

          <div class="guide-grid">
            <div class="guide-box">
              <h2>Why These Pages Work (Down Syndrome Research)</h2>
              <ul>
                <li><strong>Visual learning is a superpower:</strong> Every skill is paired with big, clean visuals and coloring he already loves.</li>
                <li><strong>Errorless learning builds joy:</strong> Wide gray "tracing roads" let chunky crayons succeed on day one — staying inside the road is a win!</li>
                <li><strong>One concept per page:</strong> Clean whitespace protects working memory and reduces visual overwhelm.</li>
                <li><strong>Ten-frames for numbers:</strong> Structured boxes help him <em>see</em> quantities visually instead of losing count.</li>
                <li><strong>Whole words first:</strong> Tracing meaningful words (his name, TRUCK, BUS, BEAR) builds real sight-word reading.</li>
              </ul>
            </div>

            <div class="guide-box guide-lefty">
              <h2>Left-Handed Setup Tips for ${escapeXML(name)}</h2>
              <ul>
                <li><strong>Tilt the paper 20–30° clockwise</strong> (top-right corner angled slightly up). This lets his left hand slide smoothly without hooking his wrist.</li>
                <li><strong>Shift the page slightly left</strong> of the center of his body.</li>
                <li><strong>Use chunky crayons or quick-dry thick markers:</strong> Easier for low muscle tone (hypotonia) and prevents left-hand smudging.</li>
                <li><strong>Top-mounted models:</strong> Every model letter and word sits at the <em>top</em> of the page so his left hand never covers what he is tracing.</li>
              </ul>
            </div>
          </div>

          <div class="guide-section-title">The 4 Faded-Cue Levels (Start at Level 1!)</div>
          <div class="guide-levels">${levelCards}</div>

          <div class="guide-bottom">
            <div class="guide-box">
              <h2>Daily Routine: Keep It Short &amp; Happy</h2>
              <p>Point to the strip at the top of each page: <strong>1. Trace → 2. Color → 3. Color the Star!</strong> Start with just <strong>1 or 2 pages</strong> (5–10 minutes of tracing), and let him color for as long as he wants. Always end on a win.</p>
            </div>
            <div class="guide-box">
              <h2>When to Move Up a Level</h2>
              <p>Stay on <strong>Level 1</strong> for weeks if he is happy — there is no rush! Move to the next level once he traces a shape or letter smoothly <strong>3 times without frustration</strong>. If a page feels hard, drop back one level immediately.</p>
            </div>
          </div>
        </div>
      `
    };
  }

  // =========================================================================
  // 1. COLORING PAGES (Hero vehicles & bears + optional traceable title word)
  // =========================================================================
  function buildColoringPage(hero, config) {
    const bw = !!config.bw;
    const p = palette(bw);
    const mode = config.cueLevel || 'level1';

    let content = `
      <!-- Giant Coloring Canvas -->
      <rect x="48" y="120" width="704" height="590" rx="20" fill="#ffffff" stroke="${p.frame}" stroke-width="1.8"/>
      ${Art.renderIllustrationSVG(hero.id, 68, 138, 664, 554)}

      <!-- Subtle word tracing section at bottom -->
      <text x="400" y="752" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="16" letter-spacing="1.4" fill="${p.muted}">TRACE THE WORD</text>
      ${Strokes.renderWordRowSVG(hero.label, {
        x: 56,
        y: 770,
        w: 688,
        h: 170,
        mode,
        bw,
        showLines: true,
        maxScale: 1.35
      })}
    `;

    return {
      type: 'svg',
      title: `Coloring: ${hero.label}`,
      svg: wrapSheetSVG(content, {
        bw,
        step1: { label: '1. COLOR', icon: 'crayon' },
        step2: { label: '2. TRACE', icon: 'pencil' },
        footer: `${formatName(config)}'s Pack • Coloring + Sight Word • ${cueLabel(mode)}`,
        pageTag: hero.label
      })
    };
  }

  // =========================================================================
  // 2. PRE-WRITING PATHS (OT Developmental Order)
  // =========================================================================
  function buildPrewritingPage(stageId, config) {
    const bw = !!config.bw;
    const p = palette(bw);
    const mode = config.cueLevel || 'level1';
    let content = '';
    let stageTitle = '';

    if (stageId === 'vertical') {
      stageTitle = 'LINES GOING DOWN';
      const pairs = [
        { top: 'monsterTruck', bot: 'ramp', label: 'Drive down!' },
        { top: 'schoolBus', bot: 'school', label: 'Drive down!' },
        { top: 'raceCar', bot: 'flag', label: 'Drive down!' },
        { top: 'teddyBear', bot: 'honeyPot', label: 'Slide down!' }
      ];
      pairs.forEach((pair, i) => {
        const cx = 130 + i * 180;
        content += Art.renderIllustrationSVG(pair.top, cx - 72, 140, 144, 110);
        content += renderTracePathSVG(`M ${cx} 276 L ${cx} 790`, {
          mode,
          bw,
          roadWidth: 34,
          start: [cx, 276],
          end: [cx, 790],
          angle: 90
        });
        content += Art.renderIllustrationSVG(pair.bot, cx - 54, 822, 108, 108);
      });
    } else if (stageId === 'horizontal') {
      stageTitle = 'DRIVE ACROSS THE ROAD';
      const rows = [
        { left: 'schoolBus', right: 'school', y: 248 },
        { left: 'pickupTruck', right: 'garage', y: 528 },
        { left: 'teddyBear', right: 'bed', y: 808 }
      ];
      rows.forEach((row) => {
        content += Art.renderIllustrationSVG(row.left, 42, row.y - 72, 152, 130);
        content += renderTracePathSVG(`M 222 ${row.y} L 610 ${row.y}`, {
          mode,
          bw,
          roadWidth: 36,
          start: [222, row.y],
          end: [610, row.y],
          angle: 0
        });
        content += Art.renderIllustrationSVG(row.right, 636, row.y - 62, 122, 122);
      });
    } else if (stageId === 'circles') {
      stageTitle = 'TRACE THE BIG WHEELS';
      // 2 giant circles on top, 2 medium on bottom + monster truck reward
      const bigCircles = [
        { cx: 230, cy: 320, r: 122 },
        { cx: 570, cy: 320, r: 122 }
      ];
      bigCircles.forEach((c) => {
        const d = `M ${c.cx} ${c.cy - c.r} C ${c.cx - c.r * 1.32} ${c.cy - c.r} ${c.cx - c.r * 1.32} ${c.cy + c.r} ${c.cx} ${c.cy + c.r} C ${c.cx + c.r * 1.32} ${c.cy + c.r} ${c.cx + c.r * 1.32} ${c.cy - c.r} ${c.cx} ${c.cy - c.r}`;
        content += renderTracePathSVG(d, {
          mode,
          bw,
          roadWidth: 32,
          start: [c.cx, c.cy - c.r],
          angle: 180,
          showStop: false
        });
        // Inner wheel hub to color!
        content += `<circle cx="${c.cx}" cy="${c.cy}" r="38" fill="#ffffff" stroke="${p.text}" stroke-width="3.2"/>`;
        content += `<circle cx="${c.cx}" cy="${c.cy}" r="12" fill="#ffffff" stroke="${p.text}" stroke-width="2.4"/>`;
      });

      const medCircles = [
        { cx: 190, cy: 620, r: 84 },
        { cx: 400, cy: 620, r: 84 },
        { cx: 610, cy: 620, r: 84 }
      ];
      medCircles.forEach((c) => {
        const d = `M ${c.cx} ${c.cy - c.r} C ${c.cx - c.r * 1.32} ${c.cy - c.r} ${c.cx - c.r * 1.32} ${c.cy + c.r} ${c.cx} ${c.cy + c.r} C ${c.cx + c.r * 1.32} ${c.cy + c.r} ${c.cx + c.r * 1.32} ${c.cy - c.r} ${c.cx} ${c.cy - c.r}`;
        content += renderTracePathSVG(d, {
          mode,
          bw,
          roadWidth: 26,
          start: [c.cx, c.cy - c.r],
          angle: 180,
          showStop: false
        });
      });

      content += `<rect x="190" y="756" width="420" height="218" rx="18" fill="#ffffff" stroke="${p.frame}" stroke-width="1.6"/>`;
      content += Art.renderIllustrationSVG('monsterTruck', 235, 766, 330, 198);
    } else if (stageId === 'crosses') {
      stageTitle = 'TRACE THE CROSS ROADS';
      const centers = [
        [230, 310],
        [570, 310],
        [230, 610],
        [570, 610]
      ];
      centers.forEach(([cx, cy]) => {
        content += renderTracePathSVG(`M ${cx} ${cy - 104} L ${cx} ${cy + 104}`, {
          mode,
          bw,
          roadWidth: 32,
          start: [cx, cy - 104],
          end: [cx, cy + 104],
          angle: 90,
          num: 1
        });
        content += renderTracePathSVG(`M ${cx - 104} ${cy} L ${cx + 104} ${cy}`, {
          mode,
          bw,
          roadWidth: 32,
          start: [cx - 104, cy],
          end: [cx + 104, cy],
          angle: 0,
          num: 2
        });
      });
      content += Art.renderIllustrationSVG('pickupTruck', 240, 760, 320, 210);
    } else if (stageId === 'squares') {
      stageTitle = 'TRACE THE BUS WINDOWS';
      const boxes = [
        [120, 200, 210],
        [470, 200, 210],
        [120, 480, 210],
        [470, 480, 210]
      ];
      boxes.forEach(([x, y, s]) => {
        const d = `M ${x} ${y} L ${x + s} ${y} L ${x + s} ${y + s} L ${x} ${y + s} Z`;
        content += renderTracePathSVG(d, {
          mode,
          bw,
          roadWidth: 30,
          start: [x, y],
          angle: 0,
          showStop: false
        });
      });
      content += Art.renderIllustrationSVG('schoolBus', 220, 748, 360, 224);
    } else if (stageId === 'diagonals') {
      stageTitle = 'MONSTER TRUCK JUMPS';
      const rows = [
        { left: 'monsterTruck', right: 'ramp', y: 260 },
        { left: 'dumpTruck', right: 'flag', y: 540 },
        { left: 'raceCar', right: 'trophy', y: 820 }
      ];
      rows.forEach((row) => {
        const y = row.y;
        const d = `M 214 ${y + 38} L 310 ${y - 46} L 408 ${y + 38} L 506 ${y - 46} L 604 ${y + 38}`;
        content += Art.renderIllustrationSVG(row.left, 36, y - 66, 152, 130);
        content += renderTracePathSVG(d, {
          mode,
          bw,
          roadWidth: 32,
          start: [214, y + 38],
          end: [604, y + 38],
          angle: -41
        });
        content += Art.renderIllustrationSVG(row.right, 636, y - 60, 122, 122);
      });
    } else {
      // waves
      stageTitle = 'ROLLING HILLS';
      const rows = [
        { left: 'schoolBus', right: 'school', y: 260 },
        { left: 'raceCar', right: 'flag', y: 540 },
        { left: 'teddyBear', right: 'honeyPot', y: 820 }
      ];
      rows.forEach((row) => {
        const y = row.y;
        const d = `M 214 ${y} Q 264 ${y - 78} 314 ${y} T 414 ${y} T 514 ${y} T 614 ${y}`;
        content += Art.renderIllustrationSVG(row.left, 36, y - 66, 152, 130);
        content += renderTracePathSVG(d, {
          mode,
          bw,
          roadWidth: 32,
          start: [214, y],
          end: [614, y],
          angle: -54
        });
        content += Art.renderIllustrationSVG(row.right, 636, y - 60, 122, 122);
      });
    }

    return {
      type: 'svg',
      title: `Pre-Writing: ${stageTitle}`,
      svg: wrapSheetSVG(content, {
        bw,
        title: stageTitle,
        footer: `${formatName(config)}'s Pack • Pre-Writing Paths • ${cueLabel(mode)}`,
        pageTag: stageTitle
      })
    };
  }

  // =========================================================================
  // 3. SHAPE PAGES (1 big shape per page + themed coloring buddy)
  // =========================================================================
  const SHAPE_DEFS = {
    CIRCLE: {
      name: 'CIRCLE',
      hero: 'monsterTruck',
      makePath: (cx, cy, r) => ({
        d: `M ${cx} ${cy - r} C ${cx - r * 1.33} ${cy - r} ${cx - r * 1.33} ${cy + r} ${cx} ${cy + r} C ${cx + r * 1.33} ${cy + r} ${cx + r * 1.33} ${cy - r} ${cx} ${cy - r}`,
        start: [cx, cy - r],
        angle: 180
      })
    },
    SQUARE: {
      name: 'SQUARE',
      hero: 'schoolBus',
      makePath: (cx, cy, r) => ({
        d: `M ${cx - r} ${cy - r} L ${cx + r} ${cy - r} L ${cx + r} ${cy + r} L ${cx - r} ${cy + r} Z`,
        start: [cx - r, cy - r],
        angle: 0
      })
    },
    TRIANGLE: {
      name: 'TRIANGLE',
      hero: 'dumpTruck',
      makePath: (cx, cy, r) => ({
        d: `M ${cx} ${cy - r} L ${cx + r * 1.08} ${cy + r * 0.88} L ${cx - r * 1.08} ${cy + r * 0.88} Z`,
        start: [cx, cy - r],
        angle: 60
      })
    },
    RECTANGLE: {
      name: 'RECTANGLE',
      hero: 'pickupTruck',
      makePath: (cx, cy, r) => ({
        d: `M ${cx - r * 1.28} ${cy - r * 0.78} L ${cx + r * 1.28} ${cy - r * 0.78} L ${cx + r * 1.28} ${cy + r * 0.78} L ${cx - r * 1.28} ${cy + r * 0.78} Z`,
        start: [cx - r * 1.28, cy - r * 0.78],
        angle: 0
      })
    },
    STAR: {
      name: 'STAR',
      hero: 'teddyBear',
      makePath: (cx, cy, r) => {
        const pts = Art.starPoints(cx, cy, r * 1.08, r * 0.48).split(' ');
        const d = `M ${pts[0].replace(',', ' ')} ` + pts.slice(1).map((pt) => `L ${pt.replace(',', ' ')}`).join(' ') + ' Z';
        const [sx, sy] = pts[0].split(',').map(Number);
        return { d, start: [sx, sy], angle: 72 };
      }
    }
  };

  function buildShapePage(shapeKey, config) {
    const bw = !!config.bw;
    const p = palette(bw);
    const mode = config.cueLevel || 'level1';
    const def = SHAPE_DEFS[shapeKey] || SHAPE_DEFS.CIRCLE;

    const topModel = def.makePath(210, 232, 74);
    const bigTrace = def.makePath(400, 496, 118);
    const med1 = def.makePath(215, 766, 78);
    const med2 = def.makePath(585, 766, 78);

    const content = `
      <!-- Top-left/center Model Shape (top-mounted for lefties) -->
      <rect x="48" y="124" width="324" height="216" rx="18" fill="#ffffff" stroke="${p.frame}" stroke-width="1.8"/>
      ${renderTracePathSVG(topModel.d, { mode: 'model', bw, roadWidth: 20, start: topModel.start, angle: topModel.angle, showStop: false })}

      <!-- Top-right Shape Name + Buddy to Color -->
      <rect x="392" y="124" width="360" height="216" rx="18" fill="#ffffff" stroke="${p.frame}" stroke-width="1.8"/>
      <text x="572" y="168" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="34" letter-spacing="2" fill="${p.text}">${def.name}</text>
      ${Art.renderIllustrationSVG(def.hero, 438, 178, 268, 152)}

      <!-- Giant Wide-Road Shape -->
      ${renderTracePathSVG(bigTrace.d, { mode, bw, roadWidth: 34, start: bigTrace.start, angle: bigTrace.angle, showStop: false })}

      <!-- Two Practice Shapes -->
      ${renderTracePathSVG(med1.d, { mode, bw, roadWidth: 26, start: med1.start, angle: med1.angle, showStop: false })}
      ${renderTracePathSVG(med2.d, { mode, bw, roadWidth: 26, start: med2.start, angle: med2.angle, showStop: false })}

      <!-- Bottom shape word trace -->
      ${Strokes.renderWordRowSVG(def.name, { x: 140, y: 882, w: 520, h: 92, mode, bw, showLines: true, maxScale: 0.9 })}
    `;

    return {
      type: 'svg',
      title: `Shape: ${def.name}`,
      svg: wrapSheetSVG(content, {
        bw,
        footer: `${formatName(config)}'s Pack • Shapes • ${cueLabel(mode)}`,
        pageTag: def.name
      })
    };
  }

  // =========================================================================
  // 4. NAME TRACING PAGES (Personalized for SHANE, top-mounted model for lefty!)
  // =========================================================================
  function buildNamePage(config, variantIdx) {
    const bw = !!config.bw;
    const p = palette(bw);
    const name = formatName(config);
    const heroes = getActiveHeroes(config);
    const buddy = heroes[variantIdx % heroes.length];

    // Row modes: either uniform current cueLevel, or progressive auto-fade across rows!
    const baseMode = config.cueLevel || 'level1';
    const rowModes = config.nameAutoFade
      ? ['level1', 'level2', 'level3']
      : [baseMode, baseMode, baseMode];

    const content = `
      <!-- TOP MODEL BANNER (always directly above tracing rows so left hand never covers it!) -->
      <rect x="44" y="120" width="712" height="162" rx="18" fill="${bw ? '#f4f4f5' : '#f0f9ff'}" stroke="${bw ? '#71717a' : '#93c5fd'}" stroke-width="2"/>
      <text x="64" y="144" font-family="system-ui, sans-serif" font-weight="800" font-size="13" letter-spacing="1.2" fill="${p.muted}">MY NAME MODEL</text>
      ${Strokes.renderWordRowSVG(name, {
        x: 56,
        y: 148,
        w: 688,
        h: 126,
        mode: 'model',
        bw,
        showLines: true,
        maxScale: 1.35
      })}

      <!-- 3 SPACIOUS TRACING ROWS (generous vertical gap prevents left-hand smudging) -->
      ${rowModes
        .map((m, idx) => {
          const ry = 310 + idx * 158;
          return `
            <rect x="44" y="${ry}" width="712" height="138" rx="14" fill="#ffffff" stroke="${p.frame}" stroke-width="1.4"/>
            ${Strokes.renderWordRowSVG(name, {
              x: 56,
              y: ry + 8,
              w: 688,
              h: 122,
              mode: m,
              bw,
              showLines: true,
              maxScale: 1.32
            })}
          `;
        })
        .join('')}

      <!-- BOTTOM REWARD COLORING BUDDY -->
      <rect x="44" y="790" width="712" height="190" rx="18" fill="#ffffff" stroke="${p.frame}" stroke-width="1.8"/>
      <text x="72" y="838" font-family="system-ui, sans-serif" font-weight="900" font-size="22" fill="${p.text}">GREAT JOB, ${escapeXML(name)}!</text>
      <text x="72" y="870" font-family="system-ui, sans-serif" font-weight="700" font-size="16" fill="${p.muted}">Now color your ${escapeXML(buddy.label.toLowerCase())}:</text>
      <polygon points="${Art.starPoints(118, 926, 26, 11)}" fill="#ffffff" stroke="${p.text}" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="${Art.starPoints(184, 926, 26, 11)}" fill="#ffffff" stroke="${p.text}" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="${Art.starPoints(250, 926, 26, 11)}" fill="#ffffff" stroke="${p.text}" stroke-width="2.6" stroke-linejoin="round"/>
      ${Art.renderIllustrationSVG(buddy.id, 386, 796, 350, 178)}
    `;

    return {
      type: 'svg',
      title: `Name Tracing: ${name}`,
      svg: wrapSheetSVG(content, {
        bw,
        footer: `${name}'s Pack • Name Tracing • ${config.nameAutoFade ? 'Auto-Fade (Levels 1→3)' : cueLabel(baseMode)}`,
        pageTag: `NAME: ${name}`
      })
    };
  }

  // =========================================================================
  // 5. LETTER PAGES (1 letter per page, top model + themed art + 6 wide boxes + find-the-letter)
  // =========================================================================
  function buildLetterPage(rawLetter, config) {
    const bw = !!config.bw;
    const p = palette(bw);
    const mode = config.cueLevel || 'level1';
    const upper = rawLetter.toUpperCase();
    const ch = config.letterCase === 'lower' ? upper.toLowerCase() : upper;
    const info = Art.LETTER_WORDS[upper] || { word: upper, icon: 'monsterTruck' };

    // Deterministic visual discrimination bubbles (2 matching + 2 visually distinct distractors)
    const distractorPool = ['O', 'T', 'M', 'B', 'X', 'L', 'S', 'A', 'W', 'C'].filter((d) => d !== upper);
    const code = upper.charCodeAt(0);
    const d1 = distractorPool[code % distractorPool.length];
    const d2 = distractorPool[(code + 3) % distractorPool.length];
    const bubbleLetters = [
      ch,
      config.letterCase === 'lower' ? d1.toLowerCase() : d1,
      ch,
      config.letterCase === 'lower' ? d2.toLowerCase() : d2
    ];
    // Deterministic rotate so target isn't always in positions 0 & 2
    const rot = code % 4;
    const orderedBubbles = bubbleLetters.slice(rot).concat(bubbleLetters.slice(0, rot));

    // 2 rows x 3 generous boxes
    let grid = '';
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const bx = 48 + c * 242;
        const by = 374 + r * 196;
        grid += Strokes.renderGlyphBoxSVG(ch, {
          x: bx,
          y: by,
          w: 220,
          h: 176,
          mode,
          bw,
          maxScale: 1.7
        });
      }
    }

    const content = `
      <!-- TOP-LEFT/CENTER MODEL LETTER (always above tracing zone for left-handed comfort) -->
      <rect x="48" y="122" width="330" height="226" rx="18" fill="${bw ? '#f4f4f5' : '#f0f9ff'}" stroke="${bw ? '#71717a' : '#93c5fd'}" stroke-width="2"/>
      ${Strokes.renderGlyphBoxSVG(ch, {
        x: 92,
        y: 136,
        w: 242,
        h: 198,
        mode: 'model',
        bw,
        showBox: false,
        maxScale: 1.85
      })}

      <!-- TOP-RIGHT MATCHING COLORING ILLUSTRATION -->
      <rect x="398" y="122" width="354" height="226" rx="18" fill="#ffffff" stroke="${p.frame}" stroke-width="1.8"/>
      ${Art.renderIllustrationSVG(info.icon, 424, 134, 302, 166)}
      <text x="575" y="332" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="24" letter-spacing="1.4" fill="${p.text}">${escapeXML(info.word)}</text>

      <!-- MIDDLE TRACING PRACTICE (6 big wide-road boxes) -->
      ${grid}

      <!-- BOTTOM FIND & COLOR VISUAL DISCRIMINATION STRIP -->
      <rect x="48" y="782" width="704" height="194" rx="18" fill="#ffffff" stroke="${p.frame}" stroke-width="1.8"/>
      <text x="400" y="820" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="20" letter-spacing="1" fill="${p.text}">FIND AND COLOR THE  ${escapeXML(ch)} !</text>
      ${orderedBubbles
        .map((b, i) => {
          const cx = 148 + i * 168;
          const cy = 900;
          return `
            <circle cx="${cx}" cy="${cy}" r="58" fill="#ffffff" stroke="${p.text}" stroke-width="3.2"/>
            <text x="${cx}" y="${cy + 22}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="62" fill="${p.text}">${escapeXML(b)}</text>
          `;
        })
        .join('')}
    `;

    return {
      type: 'svg',
      title: `Letter ${ch} (${info.word})`,
      svg: wrapSheetSVG(content, {
        bw,
        footer: `${formatName(config)}'s Pack • Letter ${ch} • ${cueLabel(mode)}`,
        pageTag: `LETTER ${ch}`
      })
    };
  }

  // =========================================================================
  // 6. NUMBER PAGES 1-10 (Model + TEN-FRAME + Tracing + Structured Count & Color!)
  // =========================================================================
  function buildNumberPage(num, config) {
    const bw = !!config.bw;
    const p = palette(bw);
    const mode = config.cueLevel || 'level1';
    const numStr = String(num);
    const numWord = NUMBER_WORDS[num] || numStr;
    const heroes = getActiveHeroes(config);
    const hero = heroes[(num - 1) % heroes.length];

    // Ten-Frame (2 rows x 5 cols) at top-right: x=374..744, y=170..318
    let tenFrame = '';
    const cellS = 68;
    const tfX = 390;
    const tfY = 176;
    for (let i = 0; i < 10; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = tfX + col * cellS;
      const y = tfY + row * cellS;
      tenFrame += `<rect x="${x}" y="${y}" width="${cellS}" height="${cellS}" fill="#ffffff" stroke="${p.text}" stroke-width="2.8"/>`;
      if (i < num) {
        // Bold colorable dot/circle inside the ten-frame cell
        tenFrame += `<circle cx="${x + cellS / 2}" cy="${y + cellS / 2}" r="22" fill="${bw ? '#e4e4e7' : '#dbeafe'}" stroke="${p.text}" stroke-width="3"/>`;
      }
    }

    // Tracing boxes row (3 big boxes; for 10, 2 wider boxes so both digits have generous space!)
    let traceRow = '';
    if (num < 10) {
      for (let i = 0; i < 3; i++) {
        traceRow += Strokes.renderGlyphBoxSVG(numStr, {
          x: 48 + i * 242,
          y: 374,
          w: 220,
          h: 184,
          mode,
          bw,
          maxScale: 1.75
        });
      }
    } else {
      for (let i = 0; i < 2; i++) {
        const bx = 48 + i * 364;
        traceRow += `<rect x="${bx}" y="374" width="340" height="184" rx="14" fill="#ffffff" stroke="${p.frame}" stroke-width="1.8"/>`;
        traceRow += Strokes.renderWordRowSVG('10', {
          x: bx + 12,
          y: 384,
          w: 316,
          h: 164,
          mode,
          bw,
          maxScale: 1.65
        });
      }
    }

    // Structured Count & Color objects (rows of up to 5, matching ten-frame structure!)
    let countArt = '';
    const rows = num <= 5 ? 1 : 2;
    const colsTop = Math.min(num, 5);
    const colsBot = Math.max(0, num - 5);
    const zoneX = 64;
    const zoneW = 672;
    const zoneY = 636;
    const zoneH = 324;

    if (rows === 1) {
      const maxSlot = colsTop === 1 ? 430 : colsTop === 2 ? 310 : 220;
      const slotW = Math.min(maxSlot, zoneW / colsTop);
      const startX = zoneX + (zoneW - slotW * colsTop) / 2;
      const itemH = Math.min(zoneH - 20, slotW * 0.78);
      const itemY = zoneY + (zoneH - itemH) / 2;
      for (let i = 0; i < colsTop; i++) {
        countArt += Art.renderIllustrationSVG(hero.id, startX + i * slotW + 6, itemY, slotW - 12, itemH);
      }
    } else {
      const slotW = zoneW / 5;
      const rowH = zoneH / 2;
      for (let i = 0; i < 5; i++) {
        countArt += Art.renderIllustrationSVG(hero.id, zoneX + i * slotW + 4, zoneY + 8, slotW - 8, rowH - 16);
      }
      const startX2 = zoneX + (zoneW - slotW * colsBot) / 2;
      for (let i = 0; i < colsBot; i++) {
        countArt += Art.renderIllustrationSVG(hero.id, startX2 + i * slotW + 4, zoneY + rowH + 8, slotW - 8, rowH - 16);
      }
    }

    const plural = num === 1 ? hero.label : hero.label.endsWith('S') ? hero.label + 'ES' : hero.label + 'S';

    const content = `
      <!-- TOP-LEFT MODEL NUMBER -->
      <rect x="48" y="122" width="300" height="226" rx="18" fill="${bw ? '#f4f4f5' : '#f0f9ff'}" stroke="${bw ? '#71717a' : '#93c5fd'}" stroke-width="2"/>
      ${Strokes.renderWordRowSVG(numStr, {
        x: 64,
        y: 132,
        w: 268,
        h: 170,
        mode: 'model',
        bw,
        showLines: true,
        maxScale: 1.65
      })}
      <text x="198" y="334" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="24" letter-spacing="2" fill="${p.text}">${numWord}</text>

      <!-- TOP-RIGHT TEN-FRAME (DS Visual Math Scaffolding) -->
      <rect x="368" y="122" width="384" height="226" rx="18" fill="#ffffff" stroke="${p.frame}" stroke-width="1.8"/>
      <text x="560" y="156" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="16" letter-spacing="1.2" fill="${p.muted}">COUNT &amp; COLOR ${num}</text>
      ${tenFrame}

      <!-- MIDDLE TRACING ROW -->
      ${traceRow}

      <!-- BOTTOM STRUCTURED COUNTING & COLORING ZONE -->
      <rect x="48" y="582" width="704" height="394" rx="18" fill="#ffffff" stroke="${p.frame}" stroke-width="1.8"/>
      <text x="400" y="618" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="22" letter-spacing="1" fill="${p.text}">COLOR ${num} ${escapeXML(plural)}!</text>
      ${countArt}
    `;

    return {
      type: 'svg',
      title: `Number ${num} (${hero.label})`,
      svg: wrapSheetSVG(content, {
        bw,
        footer: `${formatName(config)}'s Pack • Numbers & Ten-Frame • ${cueLabel(mode)}`,
        pageTag: `NUMBER ${num}`
      })
    };
  }

  // =========================================================================
  // 7. SIGHT WORD PAGES (Whole-word visual reading + matching picture + trace)
  // =========================================================================
  function buildSightWordPage(rawWord, config, idx) {
    const bw = !!config.bw;
    const p = palette(bw);
    const mode = config.cueLevel || 'level1';
    const clean = rawWord.trim();
    const upper = clean.toUpperCase();
    const displayWord = config.wordCase === 'lower' ? clean.toLowerCase() : upper;
    const iconId = Art.WORD_ICONS[upper] || getActiveHeroes(config)[idx % getActiveHeroes(config).length].id;

    const content = `
      <!-- TOP MATCHING PICTURE TO COLOR + BOLD MODEL WORD -->
      <rect x="48" y="122" width="704" height="278" rx="18" fill="#ffffff" stroke="${p.frame}" stroke-width="1.8"/>
      ${Art.renderIllustrationSVG(iconId, 200, 130, 400, 186)}
      <line x1="88" y1="324" x2="712" y2="324" stroke="${p.frame}" stroke-width="1.4"/>
      <text x="400" y="380" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="52" letter-spacing="4" fill="${p.text}">${escapeXML(displayWord)}</text>

      <!-- TWO SPACIOUS WHOLE-WORD TRACING ROWS -->
      <rect x="48" y="424" width="704" height="168" rx="16" fill="#ffffff" stroke="${p.frame}" stroke-width="1.6"/>
      ${Strokes.renderWordRowSVG(displayWord, {
        x: 64,
        y: 436,
        w: 672,
        h: 144,
        mode,
        bw,
        showLines: true,
        maxScale: 1.4
      })}

      <rect x="48" y="618" width="704" height="168" rx="16" fill="#ffffff" stroke="${p.frame}" stroke-width="1.6"/>
      ${Strokes.renderWordRowSVG(displayWord, {
        x: 64,
        y: 630,
        w: 672,
        h: 144,
        mode,
        bw,
        showLines: true,
        maxScale: 1.4
      })}

      <!-- POINT & READ CARD -->
      <rect x="48" y="814" width="704" height="160" rx="18" fill="${bw ? '#f4f4f5' : '#f0f9ff'}" stroke="${bw ? '#71717a' : '#93c5fd'}" stroke-width="2"/>
      <text x="84" y="862" font-family="system-ui, sans-serif" font-weight="800" font-size="16" letter-spacing="1.2" fill="${p.muted}">POINT AND SAY THE WORD OUT LOUD:</text>
      <text x="84" y="936" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="56" letter-spacing="4" fill="${p.text}">${escapeXML(displayWord)}</text>
      <polygon points="${Art.starPoints(684, 896, 36, 15)}" fill="#ffffff" stroke="${p.text}" stroke-width="3" stroke-linejoin="round"/>
    `;

    return {
      type: 'svg',
      title: `Sight Word: ${displayWord}`,
      svg: wrapSheetSVG(content, {
        bw,
        footer: `${formatName(config)}'s Pack • Sight Words • ${cueLabel(mode)}`,
        pageTag: `WORD: ${displayWord}`
      })
    };
  }

  // =========================================================================
  // PACK BUILDER: Assembles the ordered array of pages from config
  // =========================================================================
  function generatePack(config) {
    const pages = [];
    const heroes = getActiveHeroes(config);

    // 0. Optional 1-Page Parent Guide
    if (config.includeParentGuide) {
      pages.push(buildParentGuidePage(config));
    }

    // 1. Coloring Pages
    const colorCount = Math.max(0, Math.min(12, parseInt(config.coloringCount, 10) || 0));
    for (let i = 0; i < colorCount; i++) {
      pages.push(buildColoringPage(heroes[i % heroes.length], config));
    }

    // 2. Pre-Writing Paths (in OT developmental order)
    const preStages = config.prewritingStages || [];
    preStages.forEach((stageId) => {
      pages.push(buildPrewritingPage(stageId, config));
    });

    // 3. Shapes
    const shapes = config.shapes || [];
    shapes.forEach((shapeKey) => {
      pages.push(buildShapePage(shapeKey, config));
    });

    // 4. Name Tracing Pages
    const nameCount = Math.max(0, Math.min(8, parseInt(config.nameCount, 10) || 0));
    for (let i = 0; i < nameCount; i++) {
      pages.push(buildNamePage(config, i));
    }

    // 5. Letters
    const letters = (config.selectedLetters || []).filter((c) => /^[A-Za-z]$/.test(c));
    letters.forEach((letter) => {
      pages.push(buildLetterPage(letter, config));
    });

    // 6. Numbers 1-10
    const numbers = (config.selectedNumbers || []).filter((n) => n >= 1 && n <= 10);
    numbers.forEach((n) => {
      pages.push(buildNumberPage(n, config));
    });

    // 7. Sight Words
    const words = (config.sightWords || '')
      .split(/[\n,]+/)
      .map((w) => w.trim())
      .filter((w) => w.length > 0 && w.length <= 16);
    words.forEach((w, i) => {
      pages.push(buildSightWordPage(w, config, i));
    });

    return pages;
  }

  // Curated one-click starter presets tailored to Shane!
  const PRESETS = {
    week1: {
      label: 'Week 1 Starter Pack (Recommended)',
      desc: 'Guaranteed early joy: Parent Guide + Monster Truck & Bear coloring + straight roads + SHANE name pages + S & 1.',
      config: {
        includeParentGuide: true,
        cueLevel: 'level1',
        nameAutoFade: false,
        coloringCount: 2,
        prewritingStages: ['vertical', 'horizontal'],
        shapes: [],
        nameCount: 2,
        selectedLetters: ['S'],
        selectedNumbers: [1],
        sightWords: ''
      }
    },
    vehicles: {
      label: 'Trucks, Buses & Tracing Fun',
      desc: 'All 5 vehicle coloring pages + vehicle tracing roads + SHANE name practice.',
      config: {
        includeParentGuide: false,
        cueLevel: 'level1',
        nameAutoFade: false,
        coloringCount: 4,
        prewritingStages: ['vertical', 'horizontal', 'circles', 'diagonals'],
        shapes: ['CIRCLE', 'SQUARE'],
        nameCount: 2,
        selectedLetters: [],
        selectedNumbers: [],
        sightWords: ''
      }
    },
    nameLetters: {
      label: 'SHANE Name & Letters',
      desc: 'Focus on SHANE name pages + the 5 letters in his name (S, H, A, N, E).',
      config: {
        includeParentGuide: false,
        cueLevel: 'level1',
        nameAutoFade: true,
        coloringCount: 1,
        prewritingStages: [],
        shapes: [],
        nameCount: 2,
        selectedLetters: ['S', 'H', 'A', 'N', 'E'],
        selectedNumbers: [],
        sightWords: 'SHANE, TRUCK, BUS, BEAR'
      }
    },
    bearsCounting: {
      label: 'Bears & Counting 1–5',
      desc: 'Teddy bear & puppy coloring + Numbers 1–5 with ten-frames and structured counting.',
      config: {
        includeParentGuide: false,
        cueLevel: 'level1',
        nameAutoFade: false,
        coloringCount: 2,
        prewritingStages: [],
        shapes: ['CIRCLE'],
        nameCount: 1,
        selectedLetters: [],
        selectedNumbers: [1, 2, 3, 4, 5],
        sightWords: ''
      }
    },
    sightWordsPack: {
      label: 'Favorite Sight Words',
      desc: 'Whole-word reading & tracing with Shane’s favorite trucks, buses, bears, and family words.',
      config: {
        includeParentGuide: false,
        cueLevel: 'level1',
        nameAutoFade: false,
        coloringCount: 0,
        prewritingStages: [],
        shapes: [],
        nameCount: 1,
        selectedLetters: [],
        selectedNumbers: [],
        sightWords: 'SHANE, TRUCK, BUS, CAR, BEAR, PUPPY, MOM, DAD'
      }
    }
  };

  global.ShaneSheets = {
    LETTER_ORDERS,
    SHAPE_DEFS,
    PRESETS,
    generatePack,
    formatName,
    cueLabel
  };
})(typeof window !== 'undefined' ? window : globalThis);
