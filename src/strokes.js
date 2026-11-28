// Single-stroke vector handwriting glyph definitions (Zaner-Bloser / HWT school print)
// Coordinate box:
//   x: 16..84 (width ~68, centered at 50)
//   y: 10 = capline / ascender, 48 = midline (x-height), 90 = baseline, 116 = descender
// Each glyph is { w: widthUnits (default 100), strokes: [ "M ... L/Q/C ...", ... ] }
// Strokes are ordered in standard developmental handwriting order (top-down, left-to-right).

(function (global) {
  'use strict';

  const GLYPHS = {
    // ================= UPPERCASE A-Z =================
    A: {
      w: 96,
      strokes: [
        'M 48 10 L 18 90',
        'M 48 10 L 78 90',
        'M 28 62 L 68 62'
      ]
    },
    B: {
      w: 90,
      strokes: [
        'M 22 10 L 22 90',
        'M 22 10 L 54 10 C 74 10 74 48 52 48 L 22 48',
        'M 22 48 L 56 48 C 78 48 78 90 56 90 L 22 90'
      ]
    },
    C: {
      w: 90,
      strokes: [
        'M 76 24 C 66 10 34 8 22 28 C 12 45 12 58 22 74 C 34 92 66 90 76 76'
      ]
    },
    D: {
      w: 92,
      strokes: [
        'M 22 10 L 22 90',
        'M 22 10 L 46 10 C 82 10 82 90 46 90 L 22 90'
      ]
    },
    E: {
      w: 84,
      strokes: [
        'M 22 10 L 22 90',
        'M 22 10 L 72 10',
        'M 22 48 L 64 48',
        'M 22 90 L 72 90'
      ]
    },
    F: {
      w: 82,
      strokes: [
        'M 22 10 L 22 90',
        'M 22 10 L 70 10',
        'M 22 48 L 62 48'
      ]
    },
    G: {
      w: 94,
      strokes: [
        'M 76 24 C 66 10 34 8 22 28 C 12 45 12 58 22 74 C 34 92 68 92 76 74 L 76 52 L 50 52'
      ]
    },
    H: {
      w: 92,
      strokes: [
        'M 22 10 L 22 90',
        'M 72 10 L 72 90',
        'M 22 48 L 72 48'
      ]
    },
    I: {
      w: 66,
      strokes: [
        'M 33 10 L 33 90',
        'M 16 10 L 50 10',
        'M 16 90 L 50 90'
      ]
    },
    J: {
      w: 78,
      strokes: [
        'M 56 10 L 56 68 C 56 90 22 92 18 72',
        'M 34 10 L 70 10'
      ]
    },
    K: {
      w: 88,
      strokes: [
        'M 22 10 L 22 90',
        'M 72 10 L 24 52',
        'M 38 40 L 74 90'
      ]
    },
    L: {
      w: 78,
      strokes: [
        'M 22 10 L 22 90',
        'M 22 90 L 68 90'
      ]
    },
    M: {
      w: 104,
      strokes: [
        'M 18 10 L 18 90',
        'M 18 10 L 52 62 L 86 10',
        'M 86 10 L 86 90'
      ]
    },
    N: {
      w: 94,
      strokes: [
        'M 22 10 L 22 90',
        'M 22 10 L 72 90',
        'M 72 10 L 72 90'
      ]
    },
    O: {
      w: 96,
      strokes: [
        'M 48 10 C 14 10 14 90 48 90 C 82 90 82 10 48 10'
      ]
    },
    P: {
      w: 86,
      strokes: [
        'M 22 10 L 22 90',
        'M 22 10 L 52 10 C 76 10 76 52 52 52 L 22 52'
      ]
    },
    Q: {
      w: 96,
      strokes: [
        'M 48 10 C 14 10 14 90 48 90 C 82 90 82 10 48 10',
        'M 56 68 L 80 92'
      ]
    },
    R: {
      w: 88,
      strokes: [
        'M 22 10 L 22 90',
        'M 22 10 L 52 10 C 74 10 74 50 52 50 L 22 50',
        'M 46 50 L 74 90'
      ]
    },
    S: {
      w: 86,
      strokes: [
        'M 70 22 C 64 8 24 8 22 28 C 20 46 72 48 72 70 C 72 92 28 92 18 76'
      ]
    },
    T: {
      w: 86,
      strokes: [
        'M 43 10 L 43 90',
        'M 14 10 L 72 10'
      ]
    },
    U: {
      w: 92,
      strokes: [
        'M 22 10 L 22 64 C 22 92 72 92 72 64 L 72 10'
      ]
    },
    V: {
      w: 92,
      strokes: [
        'M 18 10 L 46 90',
        'M 74 10 L 46 90'
      ]
    },
    W: {
      w: 112,
      strokes: [
        'M 14 10 L 32 90 L 56 36 L 80 90 L 98 10'
      ]
    },
    X: {
      w: 88,
      strokes: [
        'M 20 10 L 70 90',
        'M 70 10 L 20 90'
      ]
    },
    Y: {
      w: 88,
      strokes: [
        'M 18 10 L 44 50',
        'M 70 10 L 44 50 L 44 90'
      ]
    },
    Z: {
      w: 86,
      strokes: [
        'M 18 10 L 70 10 L 18 90 L 70 90'
      ]
    },

    // ================= LOWERCASE a-z (school print, single-story a & g) =================
    a: {
      w: 82,
      strokes: [
        'M 64 56 C 54 44 20 44 20 69 C 20 92 54 92 64 78',
        'M 64 48 L 64 90'
      ]
    },
    b: {
      w: 82,
      strokes: [
        'M 22 10 L 22 90',
        'M 22 58 C 32 44 66 44 66 69 C 66 92 32 92 22 80'
      ]
    },
    c: {
      w: 76,
      strokes: [
        'M 64 56 C 54 44 20 44 20 69 C 20 92 54 92 64 80'
      ]
    },
    d: {
      w: 82,
      strokes: [
        'M 64 58 C 54 44 20 44 20 69 C 20 92 54 92 64 80',
        'M 64 10 L 64 90'
      ]
    },
    e: {
      w: 80,
      strokes: [
        'M 20 68 L 66 68 C 66 44 20 44 20 69 C 20 92 54 92 64 82'
      ]
    },
    f: {
      w: 64,
      strokes: [
        'M 52 16 C 40 6 28 12 28 28 L 28 90',
        'M 14 48 L 50 48'
      ]
    },
    g: {
      w: 82,
      strokes: [
        'M 64 58 C 54 44 20 44 20 69 C 20 92 54 92 64 80',
        'M 64 48 L 64 102 C 64 120 30 120 22 108'
      ]
    },
    h: {
      w: 82,
      strokes: [
        'M 22 10 L 22 90',
        'M 22 62 C 26 44 64 44 64 64 L 64 90'
      ]
    },
    i: {
      w: 44,
      strokes: [
        'M 22 48 L 22 90',
        'M 22 24 L 22 26'
      ]
    },
    j: {
      w: 52,
      strokes: [
        'M 34 48 L 34 102 C 34 120 14 120 10 108',
        'M 34 24 L 34 26'
      ]
    },
    k: {
      w: 76,
      strokes: [
        'M 22 10 L 22 90',
        'M 62 48 L 24 72',
        'M 36 64 L 64 90'
      ]
    },
    l: {
      w: 44,
      strokes: [
        'M 22 10 L 22 90'
      ]
    },
    m: {
      w: 106,
      strokes: [
        'M 18 48 L 18 90',
        'M 18 62 C 22 44 54 44 54 64 L 54 90',
        'M 54 62 C 58 44 90 44 90 64 L 90 90'
      ]
    },
    n: {
      w: 82,
      strokes: [
        'M 22 48 L 22 90',
        'M 22 62 C 26 44 64 44 64 64 L 64 90'
      ]
    },
    o: {
      w: 82,
      strokes: [
        'M 42 48 C 14 48 14 90 42 90 C 70 90 70 48 42 48'
      ]
    },
    p: {
      w: 82,
      strokes: [
        'M 22 48 L 22 116',
        'M 22 58 C 32 44 66 44 66 69 C 66 92 32 92 22 80'
      ]
    },
    q: {
      w: 82,
      strokes: [
        'M 64 58 C 54 44 20 44 20 69 C 20 92 54 92 64 80',
        'M 64 48 L 64 116'
      ]
    },
    r: {
      w: 64,
      strokes: [
        'M 22 48 L 22 90',
        'M 22 64 C 26 48 44 46 54 52'
      ]
    },
    s: {
      w: 72,
      strokes: [
        'M 58 55 C 50 44 20 44 20 58 C 20 70 60 68 60 80 C 60 92 26 92 18 82'
      ]
    },
    t: {
      w: 62,
      strokes: [
        'M 30 16 L 30 90',
        'M 14 48 L 48 48'
      ]
    },
    u: {
      w: 82,
      strokes: [
        'M 22 48 L 22 72 C 22 92 64 92 64 72 L 64 48',
        'M 64 48 L 64 90'
      ]
    },
    v: {
      w: 78,
      strokes: [
        'M 16 48 L 39 90 L 62 48'
      ]
    },
    w: {
      w: 104,
      strokes: [
        'M 14 48 L 30 90 L 52 56 L 74 90 L 90 48'
      ]
    },
    x: {
      w: 76,
      strokes: [
        'M 18 48 L 58 90',
        'M 58 48 L 18 90'
      ]
    },
    y: {
      w: 78,
      strokes: [
        'M 18 48 L 40 90',
        'M 62 48 L 26 116'
      ]
    },
    z: {
      w: 74,
      strokes: [
        'M 18 48 L 58 48 L 18 90 L 58 90'
      ]
    },

    // ================= DIGITS 0-9 =================
    '0': {
      w: 88,
      strokes: [
        'M 44 10 C 14 10 14 90 44 90 C 74 90 74 10 44 10'
      ]
    },
    '1': {
      w: 64,
      strokes: [
        'M 34 10 L 34 90'
      ]
    },
    '2': {
      w: 86,
      strokes: [
        'M 20 28 C 24 8 68 8 68 30 C 68 48 38 66 18 90 L 72 90'
      ]
    },
    '3': {
      w: 86,
      strokes: [
        'M 22 22 C 28 8 68 8 68 28 C 68 44 50 48 38 48 C 56 48 72 56 72 72 C 72 92 28 94 20 78'
      ]
    },
    '4': {
      w: 88,
      strokes: [
        'M 24 10 L 24 54 L 74 54',
        'M 60 10 L 60 90'
      ]
    },
    '5': {
      w: 86,
      strokes: [
        'M 66 10 L 26 10 L 22 46 C 34 38 72 40 72 66 C 72 92 30 94 20 78'
      ]
    },
    '6': {
      w: 86,
      strokes: [
        'M 62 12 C 30 16 18 48 18 68 C 18 92 68 92 68 68 C 68 46 26 44 19 64'
      ]
    },
    '7': {
      w: 84,
      strokes: [
        'M 18 10 L 70 10 L 34 90'
      ]
    },
    '8': {
      w: 88,
      strokes: [
        'M 44 10 C 16 10 16 46 44 48 C 74 50 74 90 44 90 C 14 90 14 50 44 48 C 72 46 72 10 44 10'
      ]
    },
    '9': {
      w: 86,
      strokes: [
        'M 66 32 C 66 8 20 8 20 32 C 20 56 64 56 66 34',
        'M 66 28 L 66 90'
      ]
    },
    ' ': {
      w: 44,
      strokes: []
    },
    '-': {
      w: 56,
      strokes: ['M 14 50 L 42 50']
    }
  };

  // Evaluate exact point and tangent along the first segment of an SVG path (M, L, Q, C)
  // so arrows on curved strokes (S, C, O, 2, 3, 6, 8, 9...) hug the actual curve cleanly!
  function analyzeStroke(d) {
    const tokens = d.match(/[MLQC]|-?\d*\.?\d+/g) || [];
    let i = 0;
    let cmd = '';
    let x0 = 0, y0 = 0;
    let cx = 0, cy = 0;
    let startSet = false;
    let firstSeg = null;

    while (i < tokens.length) {
      const t = tokens[i];
      if (/^[MLQC]$/.test(t)) {
        cmd = t;
        i++;
        continue;
      }
      if (cmd === 'M') {
        cx = parseFloat(tokens[i++]);
        cy = parseFloat(tokens[i++]);
        if (!startSet) {
          x0 = cx;
          y0 = cy;
          startSet = true;
        }
        cmd = 'L';
      } else if (cmd === 'L') {
        const nx = parseFloat(tokens[i++]);
        const ny = parseFloat(tokens[i++]);
        if (!firstSeg && (nx !== cx || ny !== cy)) {
          firstSeg = { type: 'L', p0: [cx, cy], p1: [nx, ny] };
        }
        cx = nx;
        cy = ny;
      } else if (cmd === 'Q') {
        const qx = parseFloat(tokens[i++]);
        const qy = parseFloat(tokens[i++]);
        const nx = parseFloat(tokens[i++]);
        const ny = parseFloat(tokens[i++]);
        if (!firstSeg) {
          firstSeg = { type: 'Q', p0: [cx, cy], p1: [qx, qy], p2: [nx, ny] };
        }
        cx = nx;
        cy = ny;
      } else if (cmd === 'C') {
        const c1x = parseFloat(tokens[i++]);
        const c1y = parseFloat(tokens[i++]);
        const c2x = parseFloat(tokens[i++]);
        const c2y = parseFloat(tokens[i++]);
        const nx = parseFloat(tokens[i++]);
        const ny = parseFloat(tokens[i++]);
        if (!firstSeg) {
          firstSeg = { type: 'C', p0: [cx, cy], p1: [c1x, c1y], p2: [c2x, c2y], p3: [nx, ny] };
        }
        cx = nx;
        cy = ny;
      } else {
        i++;
      }
    }

    // Sample point + tangent at arc distance `dist` along firstSeg
    function sampleAtDist(dist) {
      if (!firstSeg) return { x: x0, y: y0, angle: 90 };
      if (firstSeg.type === 'L') {
        const dx = firstSeg.p1[0] - firstSeg.p0[0];
        const dy = firstSeg.p1[1] - firstSeg.p0[1];
        const len = Math.hypot(dx, dy) || 1;
        const frac = Math.min(dist / len, 0.85);
        return {
          x: firstSeg.p0[0] + dx * frac,
          y: firstSeg.p0[1] + dy * frac,
          angle: Math.atan2(dy, dx) * (180 / Math.PI)
        };
      }
      // Step along Bezier in small increments to hit target arc length accurately
      const steps = 40;
      let prevX = firstSeg.p0[0];
      let prevY = firstSeg.p0[1];
      let accum = 0;
      for (let s = 1; s <= steps; s++) {
        const u = s / steps;
        const mu = 1 - u;
        let px, py, tx, ty;
        if (firstSeg.type === 'Q') {
          const [p0, p1, p2] = [firstSeg.p0, firstSeg.p1, firstSeg.p2];
          px = mu * mu * p0[0] + 2 * mu * u * p1[0] + u * u * p2[0];
          py = mu * mu * p0[1] + 2 * mu * u * p1[1] + u * u * p2[1];
          tx = 2 * mu * (p1[0] - p0[0]) + 2 * u * (p2[0] - p1[0]);
          ty = 2 * mu * (p1[1] - p0[1]) + 2 * u * (p2[1] - p1[1]);
        } else {
          const [p0, p1, p2, p3] = [firstSeg.p0, firstSeg.p1, firstSeg.p2, firstSeg.p3];
          px = mu * mu * mu * p0[0] + 3 * mu * mu * u * p1[0] + 3 * mu * u * u * p2[0] + u * u * u * p3[0];
          py = mu * mu * mu * p0[1] + 3 * mu * mu * u * p1[1] + 3 * mu * u * u * p2[1] + u * u * u * p3[1];
          tx = 3 * mu * mu * (p1[0] - p0[0]) + 6 * mu * u * (p2[0] - p1[0]) + 3 * u * u * (p3[0] - p2[0]);
          ty = 3 * mu * mu * (p1[1] - p0[1]) + 6 * mu * u * (p2[1] - p1[1]) + 3 * u * u * (p3[1] - p2[1]);
        }
        accum += Math.hypot(px - prevX, py - prevY);
        if (accum >= dist || s === steps) {
          return { x: px, y: py, angle: Math.atan2(ty, tx) * (180 / Math.PI) };
        }
        prevX = px;
        prevY = py;
      }
      return { x: x0, y: y0, angle: 90 };
    }

    const isDot = Math.hypot(cx - x0, cy - y0) < 4 && tokens.length <= 6;
    const initSample = sampleAtDist(6);
    return {
      start: [x0, y0],
      end: [cx, cy],
      angle: initSample.angle,
      sampleAtDist,
      isDot
    };
  }

  // Render a single glyph inside a <g transform="translate(x,y) scale(s)">
  // mode: 'model' | 'level1' | 'level2' | 'level3' | 'level4'
  function renderGlyphSVG(ch, opts) {
    const glyph = GLYPHS[ch] || GLYPHS[ch.toUpperCase()];
    if (!glyph) return '';

    const mode = opts.mode || 'level1';
    const bw = !!opts.bw;
    const showNumbers = opts.showNumbers !== false;
    const showArrows = opts.showArrows !== false;

    const colors = bw
      ? {
          model: '#111827',
          road: '#d4d4d8',
          roadEdge: '#a1a1aa',
          dash: '#3f3f46',
          dot: '#71717a',
          ghost: '#e4e4e7',
          startFill: '#18181b',
          startText: '#ffffff',
          arrow: '#18181b',
          stopFill: '#52525b'
        }
      : {
          model: '#1e293b',
          road: '#dbe4ee',
          roadEdge: '#b8c7d9',
          dash: '#475569',
          dot: '#94a3b8',
          ghost: '#e8edf3',
          startFill: '#16a34a',
          startText: '#ffffff',
          arrow: '#15803d',
          stopFill: '#dc2626'
        };

    let out = '';

    // 1. Base strokes (wide road / model / dashed / dotted)
    glyph.strokes.forEach((d) => {
      if (mode === 'model') {
        out += `<path d="${d}" fill="none" stroke="${colors.model}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
      } else if (mode === 'level1') {
        // Wide tracing road + crisp dashed centerline
        out += `<path d="${d}" fill="none" stroke="${colors.roadEdge}" stroke-width="17.5" stroke-linecap="round" stroke-linejoin="round"/>`;
        out += `<path d="${d}" fill="none" stroke="${colors.road}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`;
        out += `<path d="${d}" fill="none" stroke="${colors.dash}" stroke-width="2.3" stroke-dasharray="4.5 5.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      } else if (mode === 'level2') {
        // Narrow subtle guide + bold dashed centerline
        out += `<path d="${d}" fill="none" stroke="${colors.ghost}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
        out += `<path d="${d}" fill="none" stroke="${colors.dash}" stroke-width="3" stroke-dasharray="5 5.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      } else if (mode === 'level3') {
        // Light dotted centerline
        out += `<path d="${d}" fill="none" stroke="${colors.dot}" stroke-width="2.4" stroke-dasharray="1.2 6.8" stroke-linecap="round" stroke-linejoin="round"/>`;
      } else if (mode === 'level4') {
        // Ultra-faint ghost for independent writing confidence
        out += `<path d="${d}" fill="none" stroke="${colors.ghost}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
      }
    });

    // 2. Start dots, stroke numbers, and directional arrows (rendered on top)
    glyph.strokes.forEach((d, idx) => {
      const info = analyzeStroke(d);
      const [sx, sy] = info.start;

      // Avoid overlapping start dots when two strokes begin at exact same point (like A, B, E, F, H, P, R)
      // Offset later identical start dots cleanly along their own stroke curve
      let dotX = sx;
      let dotY = sy;
      let sameStartCount = 0;
      for (let prev = 0; prev < idx; prev++) {
        const pInfo = analyzeStroke(glyph.strokes[prev]);
        if (Math.hypot(pInfo.start[0] - sx, pInfo.start[1] - sy) < 6) {
          sameStartCount++;
        }
      }
      const dotDist = sameStartCount > 0 && !info.isDot ? 13.5 * sameStartCount : 0;
      if (dotDist > 0) {
        const dp = info.sampleAtDist(dotDist);
        dotX = dp.x;
        dotY = dp.y;
      }

      // Direction arrow hugging the actual stroke curve (model, level1, level2)
      if (showArrows && !info.isDot && (mode === 'model' || mode === 'level1' || mode === 'level2')) {
        const arrowDist = dotDist + 13.5;
        const ap = info.sampleAtDist(arrowDist);
        const arrowSize = mode === 'model' ? 5.2 : 4.2;
        out += `<g transform="translate(${ap.x.toFixed(1)},${ap.y.toFixed(1)}) rotate(${ap.angle.toFixed(1)})">`;
        out += `<polygon points="${arrowSize},0 ${-arrowSize * 0.8},${-arrowSize * 0.72} ${-arrowSize * 0.35},0 ${-arrowSize * 0.8},${arrowSize * 0.72}" fill="${colors.arrow}" stroke="#ffffff" stroke-width="1" stroke-linejoin="round"/>`;
        out += `</g>`;
      }

      // Start dot (every mode! In level 4, smaller green start dot gives errorless anchor)
      const dotR = mode === 'model' ? 6.6 : mode === 'level1' ? 5.8 : mode === 'level2' ? 5.0 : 4.2;
      out += `<circle cx="${dotX.toFixed(1)}" cy="${dotY.toFixed(1)}" r="${dotR}" fill="${colors.startFill}" stroke="#ffffff" stroke-width="1.4"/>`;
      if (showNumbers && (mode === 'model' || mode === 'level1' || (mode === 'level2' && glyph.strokes.length > 1))) {
        const fontSize = mode === 'model' ? 8.2 : 7.0;
        out += `<text x="${dotX.toFixed(1)}" y="${(dotY + fontSize * 0.36).toFixed(1)}" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="${fontSize}" fill="${colors.startText}">${idx + 1}</text>`;
      }
    });

    return out;
  }

  // Render an entire word (e.g., "SHANE", "TRUCK") scaled to fit inside (boxX, boxY, boxW, boxH)
  // Includes clean primary handwriting guide lines (top solid, midline dashed, baseline solid)
  function renderWordRowSVG(word, opts) {
    const x = opts.x || 0;
    const y = opts.y || 0;
    const w = opts.w || 680;
    const h = opts.h || 110;
    const mode = opts.mode || 'level1';
    const bw = !!opts.bw;
    const showLines = opts.showLines !== false;
    const align = opts.align || 'center'; // 'center' | 'left'
    const letterGap = opts.letterGap !== undefined ? opts.letterGap : 14;
    const showArrows = opts.showArrows !== false;
    const showNumbers = opts.showNumbers !== false;

    const chars = Array.from(word);
    const hasDescender = chars.some((c) => 'gjpqy'.includes(c));
    const glyphHeight = hasDescender ? 124 : 100;

    let totalUnits = 0;
    chars.forEach((c, idx) => {
      const g = GLYPHS[c] || GLYPHS[c.toUpperCase()] || GLYPHS[' '];
      totalUnits += g.w + (idx < chars.length - 1 ? letterGap : 0);
    });

    // Scale to fit height (with comfortable padding) and width
    const scaleByH = (h * 0.92) / glyphHeight;
    const scaleByW = (w * 0.94) / Math.max(totalUnits, 1);
    const scale = Math.min(scaleByH, scaleByW, opts.maxScale || 1.6);

    const renderedW = totalUnits * scale;
    const renderedH = glyphHeight * scale;
    const startX = align === 'left' ? x + 12 : x + (w - renderedW) / 2;
    const startY = y + (h - renderedH) / 2;

    let out = '';

    // Handwriting guide lines (capline=10, midline=48, baseline=90)
    if (showLines) {
      const topY = startY + 10 * scale;
      const midY = startY + 48 * scale;
      const baseY = startY + 90 * scale;
      const lineStroke = bw ? '#a1a1aa' : '#93c5fd';
      const baseStroke = bw ? '#52525b' : '#3b82f6';
      out += `<line x1="${x}" y1="${topY.toFixed(1)}" x2="${x + w}" y2="${topY.toFixed(1)}" stroke="${lineStroke}" stroke-width="1.2"/>`;
      out += `<line x1="${x}" y1="${midY.toFixed(1)}" x2="${x + w}" y2="${midY.toFixed(1)}" stroke="${lineStroke}" stroke-width="1.2" stroke-dasharray="6 6"/>`;
      out += `<line x1="${x}" y1="${baseY.toFixed(1)}" x2="${x + w}" y2="${baseY.toFixed(1)}" stroke="${baseStroke}" stroke-width="1.8"/>`;
      if (hasDescender) {
        const descY = startY + 116 * scale;
        out += `<line x1="${x}" y1="${descY.toFixed(1)}" x2="${x + w}" y2="${descY.toFixed(1)}" stroke="${lineStroke}" stroke-width="0.9" stroke-dasharray="3 5"/>`;
      }
    }

    let cursorX = startX;
    chars.forEach((c) => {
      const g = GLYPHS[c] || GLYPHS[c.toUpperCase()] || GLYPHS[' '];
      if (g.strokes.length > 0) {
        out += `<g transform="translate(${cursorX.toFixed(1)},${startY.toFixed(1)}) scale(${scale.toFixed(4)})">`;
        out += renderGlyphSVG(c, { mode, bw, showArrows, showNumbers });
        out += `</g>`;
      }
      cursorX += (g.w + letterGap) * scale;
    });

    return out;
  }

  // Render a single large glyph centered inside a box with guide lines
  function renderGlyphBoxSVG(ch, opts) {
    const x = opts.x || 0;
    const y = opts.y || 0;
    const w = opts.w || 160;
    const h = opts.h || 160;
    const bw = !!opts.bw;
    const showBox = opts.showBox !== false;

    let out = '';
    if (showBox) {
      out += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#ffffff" stroke="${bw ? '#a1a1aa' : '#cbd5e1'}" stroke-width="1.8"/>`;
    }
    out += renderWordRowSVG(ch, {
      x: x + 8,
      y: y + 8,
      w: w - 16,
      h: h - 16,
      mode: opts.mode || 'level1',
      bw,
      showLines: opts.showLines !== false,
      showArrows: opts.showArrows !== false,
      showNumbers: opts.showNumbers !== false,
      maxScale: opts.maxScale || 2.2
    });
    return out;
  }

  global.ShaneStrokes = {
    GLYPHS,
    analyzeStroke,
    renderGlyphSVG,
    renderWordRowSVG,
    renderGlyphBoxSVG
  };
})(typeof window !== 'undefined' ? window : globalThis);
