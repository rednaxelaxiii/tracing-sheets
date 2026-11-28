// Bold, thick-line coloring-book SVG illustrations tailored to Shane's interests:
// Monster trucks, school buses, pickup trucks, race cars, dump trucks,
// teddy bears, stuffed puppies, big bears, and fun path/letter/counting icons.
// All shapes use white fills and crisp dark outlines for clean coloring on paper.

(function (global) {
  'use strict';

  const S = 'stroke="#111827" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"';
  const S_THIN = 'stroke="#111827" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const S_DASH = 'stroke="#111827" stroke-width="2.4" stroke-dasharray="5 5" stroke-linecap="round"';

  // Helper to generate knobby monster truck wheel centered at (cx, cy) with radius r
  function knobbyWheel(cx, cy, r) {
    let out = '';
    const knobs = 12;
    for (let i = 0; i < knobs; i++) {
      const a = (i * 360) / knobs;
      out += `<g transform="translate(${cx},${cy}) rotate(${a})">`;
      out += `<rect x="-7" y="${-r - 6}" width="14" height="10" rx="3" fill="#ffffff" ${S_THIN}/>`;
      out += `</g>`;
    }
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" ${S}/>`;
    out += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.56).toFixed(1)}" fill="#ffffff" ${S_THIN}/>`;
    out += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.22).toFixed(1)}" fill="#ffffff" ${S_THIN}/>`;
    // 5 hub lug dots
    for (let i = 0; i < 5; i++) {
      const rad = (i * 72 - 90) * (Math.PI / 180);
      const lx = cx + Math.cos(rad) * (r * 0.39);
      const ly = cy + Math.sin(rad) * (r * 0.39);
      out += `<circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="2.6" fill="#111827"/>`;
    }
    return out;
  }

  // Helper for standard smooth wheel
  function smoothWheel(cx, cy, r) {
    return `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" ${S}/>
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.58).toFixed(1)}" fill="#ffffff" ${S_THIN}/>
      <circle cx="${cx}" cy="${cy}" r="${(r * 0.22).toFixed(1)}" fill="#ffffff" ${S_THIN}/>
    `;
  }

  // Helper for 5-point star centered at (cx, cy)
  function starPoints(cx, cy, outerR, innerR) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const rad = ((i * 36 - 90) * Math.PI) / 180;
      pts.push(`${(cx + Math.cos(rad) * r).toFixed(1)},${(cy + Math.sin(rad) * r).toFixed(1)}`);
    }
    return pts.join(' ');
  }

  const HERO_SVGS = {
    monsterTruck: {
      id: 'monsterTruck',
      label: 'MONSTER TRUCK',
      shortLabel: 'TRUCK',
      theme: 'monster',
      viewBox: '0 0 320 220',
      svg: `
        <!-- Ground line -->
        <line x1="18" y1="204" x2="302" y2="204" ${S_THIN}/>
        <!-- Exhaust pipes behind cab -->
        <path d="M 118 82 L 118 40 L 106 30" fill="none" stroke="#111827" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 118 82 L 118 40 L 106 30" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Suspension struts & chassis -->
        <rect x="86" y="130" width="148" height="16" rx="6" fill="#ffffff" ${S}/>
        <path d="M 92 146 L 86 164 M 106 146 L 100 164 M 214 146 L 220 164 M 228 146 L 234 164" fill="none" ${S_THIN}/>
        <!-- Coil springs -->
        <path d="M 96 124 L 84 132 L 104 138 L 86 146 M 222 124 L 234 132 L 214 138 L 232 146" fill="none" ${S_THIN}/>
        <!-- Truck body -->
        <path d="M 38 86 L 122 86 L 140 46 L 220 46 L 238 86 L 282 90 C 292 92 294 100 294 114 L 294 130 L 38 130 Z" fill="#ffffff" ${S}/>
        <!-- Roof roll-bar lights -->
        <rect x="164" y="34" width="34" height="12" rx="5" fill="#ffffff" ${S_THIN}/>
        <circle cx="173" cy="40" r="3" fill="#ffffff" ${S_THIN}/>
        <circle cx="189" cy="40" r="3" fill="#ffffff" ${S_THIN}/>
        <!-- Cab window -->
        <path d="M 148 56 L 212 56 L 224 86 L 136 86 Z" fill="#ffffff" ${S_THIN}/>
        <line x1="176" y1="56" x2="176" y2="86" ${S_THIN}/>
        <!-- Door panel & handle -->
        <rect x="142" y="92" width="76" height="32" rx="4" fill="#ffffff" ${S_THIN}/>
        <line x1="154" y1="100" x2="166" y2="100" ${S_THIN}/>
        <!-- Cool star decal on door -->
        <polygon points="${starPoints(192, 108, 12, 5.2)}" fill="#ffffff" ${S_THIN}/>
        <!-- Racing stripe on cargo bed -->
        <rect x="46" y="100" width="84" height="14" rx="3" fill="#ffffff" ${S_THIN}/>
        <!-- Front bumper & headlight -->
        <rect x="284" y="114" width="16" height="16" rx="5" fill="#ffffff" ${S_THIN}/>
        <rect x="278" y="94" width="16" height="14" rx="4" fill="#ffffff" ${S_THIN}/>
        <!-- Rear bumper -->
        <rect x="28" y="116" width="14" height="14" rx="4" fill="#ffffff" ${S_THIN}/>
        <!-- Giant knobby wheels -->
        ${knobbyWheel(90, 158, 39)}
        ${knobbyWheel(232, 158, 39)}
      `
    },

    schoolBus: {
      id: 'schoolBus',
      label: 'SCHOOL BUS',
      shortLabel: 'BUS',
      theme: 'bus',
      viewBox: '0 0 320 220',
      svg: `
        <!-- Road line -->
        <line x1="14" y1="192" x2="306" y2="192" ${S_THIN}/>
        <!-- Flashing roof lights -->
        <rect x="66" y="42" width="20" height="10" rx="4" fill="#ffffff" ${S_THIN}/>
        <rect x="218" y="42" width="20" height="10" rx="4" fill="#ffffff" ${S_THIN}/>
        <!-- Main Bus Body -->
        <path d="M 32 52 L 242 52 C 254 52 260 60 264 76 L 268 100 L 296 106 C 304 108 308 116 308 128 L 308 164 L 24 164 L 24 64 C 24 56 28 52 32 52 Z" fill="#ffffff" ${S}/>
        <!-- Classic side stripe -->
        <rect x="24" y="122" width="284" height="16" fill="#ffffff" ${S_THIN}/>
        <!-- Big passenger windows (4 spacious windows to color) -->
        <rect x="40" y="68" width="38" height="40" rx="6" fill="#ffffff" ${S_THIN}/>
        <rect x="88" y="68" width="38" height="40" rx="6" fill="#ffffff" ${S_THIN}/>
        <rect x="136" y="68" width="38" height="40" rx="6" fill="#ffffff" ${S_THIN}/>
        <rect x="184" y="68" width="36" height="40" rx="6" fill="#ffffff" ${S_THIN}/>
        <!-- Front bus door -->
        <rect x="228" y="68" width="26" height="90" rx="4" fill="#ffffff" ${S_THIN}/>
        <line x1="241" y1="68" x2="241" y2="158" ${S_THIN}/>
        <line x1="228" y1="112" x2="254" y2="112" ${S_THIN}/>
        <!-- Front grille & headlight -->
        <rect x="294" y="124" width="14" height="16" rx="4" fill="#ffffff" ${S_THIN}/>
        <rect x="298" y="150" width="16" height="14" rx="4" fill="#ffffff" ${S_THIN}/>
        <rect x="16" y="150" width="14" height="14" rx="4" fill="#ffffff" ${S_THIN}/>
        <!-- Folding STOP sign on side! -->
        <polygon points="108,118 122,118 132,128 132,142 122,152 108,152 98,142 98,128" fill="#ffffff" ${S_THIN}/>
        <text x="115" y="139" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="10" fill="#111827">STOP</text>
        <!-- Wheels -->
        ${smoothWheel(84, 166, 26)}
        ${smoothWheel(258, 166, 26)}
      `
    },

    pickupTruck: {
      id: 'pickupTruck',
      label: 'PICKUP TRUCK',
      shortLabel: 'TRUCK',
      theme: 'trucks',
      viewBox: '0 0 320 220',
      svg: `
        <line x1="16" y1="192" x2="304" y2="192" ${S_THIN}/>
        <!-- Truck body -->
        <path d="M 32 104 L 138 104 L 154 56 L 222 56 L 244 102 L 288 106 C 296 108 300 116 300 128 L 300 162 L 28 162 L 28 112 C 28 106 30 104 32 104 Z" fill="#ffffff" ${S}/>
        <!-- Cargo bed inner rail -->
        <rect x="38" y="114" width="92" height="14" rx="4" fill="#ffffff" ${S_THIN}/>
        <!-- Cab window -->
        <path d="M 162 66 L 216 66 L 234 102 L 150 102 Z" fill="#ffffff" ${S_THIN}/>
        <line x1="190" y1="66" x2="190" y2="102" ${S_THIN}/>
        <!-- Door outline & handle -->
        <rect x="150" y="108" width="76" height="46" rx="5" fill="#ffffff" ${S_THIN}/>
        <rect x="160" y="118" width="16" height="6" rx="3" fill="#ffffff" ${S_THIN}/>
        <!-- Headlight & bumpers -->
        <rect x="284" y="116" width="16" height="16" rx="4" fill="#ffffff" ${S_THIN}/>
        <rect x="292" y="144" width="16" height="16" rx="5" fill="#ffffff" ${S_THIN}/>
        <rect x="18" y="144" width="16" height="16" rx="5" fill="#ffffff" ${S_THIN}/>
        <!-- Wheel wells -->
        <path d="M 56 162 A 34 34 0 0 1 124 162" fill="#ffffff" ${S_THIN}/>
        <path d="M 210 162 A 34 34 0 0 1 278 162" fill="#ffffff" ${S_THIN}/>
        <!-- Wheels -->
        ${smoothWheel(90, 162, 29)}
        ${smoothWheel(244, 162, 29)}
      `
    },

    raceCar: {
      id: 'raceCar',
      label: 'RACE CAR',
      shortLabel: 'CAR',
      theme: 'cars',
      viewBox: '0 0 320 220',
      svg: `
        <line x1="16" y1="190" x2="304" y2="190" ${S_THIN}/>
        <!-- Rear spoiler -->
        <path d="M 40 112 L 26 78 L 58 78 L 62 110" fill="#ffffff" ${S}/>
        <!-- Sleek car body -->
        <path d="M 32 122 C 32 108 50 104 82 104 L 116 68 C 134 54 186 54 210 72 L 244 104 L 284 112 C 298 116 304 126 304 142 L 304 160 L 28 160 Z" fill="#ffffff" ${S}/>
        <!-- Cockpit window -->
        <path d="M 122 76 C 138 66 178 66 198 78 L 222 104 L 102 104 Z" fill="#ffffff" ${S_THIN}/>
        <line x1="164" y1="68" x2="164" y2="104" ${S_THIN}/>
        <!-- Racing stripe -->
        <path d="M 32 128 L 300 128 L 300 140 L 32 140 Z" fill="#ffffff" ${S_THIN}/>
        <!-- Racing number circle -->
        <circle cx="164" cy="134" r="20" fill="#ffffff" ${S_THIN}/>
        <text x="164" y="142" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="22" fill="#111827">1</text>
        <!-- Headlight -->
        <ellipse cx="288" cy="126" rx="10" ry="8" fill="#ffffff" ${S_THIN}/>
        <!-- Wheels -->
        ${smoothWheel(88, 160, 29)}
        ${smoothWheel(242, 160, 29)}
      `
    },

    dumpTruck: {
      id: 'dumpTruck',
      label: 'DUMP TRUCK',
      shortLabel: 'DUMP TRUCK',
      theme: 'trucks',
      viewBox: '0 0 320 220',
      svg: `
        <line x1="16" y1="194" x2="304" y2="194" ${S_THIN}/>
        <!-- Chassis -->
        <rect x="44" y="138" width="244" height="24" rx="6" fill="#ffffff" ${S}/>
        <!-- Big Tilted Dump Bed -->
        <path d="M 28 56 L 182 56 L 182 138 L 52 138 L 28 84 Z" fill="#ffffff" ${S}/>
        <!-- Dump bed overhang shield -->
        <path d="M 182 56 L 226 56 L 226 70 L 182 70 Z" fill="#ffffff" ${S}/>
        <!-- Dump bed ribs -->
        <line x1="80" y1="56" x2="86" y2="138" ${S_THIN}/>
        <line x1="130" y1="56" x2="130" y2="138" ${S_THIN}/>
        <!-- Cab -->
        <path d="M 192 78 L 254 78 L 274 110 L 292 114 L 292 160 L 192 160 Z" fill="#ffffff" ${S}/>
        <!-- Cab window -->
        <path d="M 204 88 L 248 88 L 262 114 L 204 114 Z" fill="#ffffff" ${S_THIN}/>
        <!-- Headlight & bumper -->
        <rect x="278" y="122" width="14" height="14" rx="3" fill="#ffffff" ${S_THIN}/>
        <rect x="284" y="146" width="16" height="14" rx="4" fill="#ffffff" ${S_THIN}/>
        <!-- Chunky tires -->
        ${knobbyWheel(90, 162, 28)}
        ${knobbyWheel(242, 162, 28)}
      `
    },

    teddyBear: {
      id: 'teddyBear',
      label: 'TEDDY BEAR',
      shortLabel: 'BEAR',
      theme: 'bears',
      viewBox: '0 0 320 220',
      svg: `
        <!-- Ears -->
        <circle cx="114" cy="46" r="24" fill="#ffffff" ${S}/>
        <circle cx="114" cy="46" r="13" fill="#ffffff" ${S_THIN}/>
        <circle cx="206" cy="46" r="24" fill="#ffffff" ${S}/>
        <circle cx="206" cy="46" r="13" fill="#ffffff" ${S_THIN}/>
        <!-- Sitting arms -->
        <ellipse cx="96" cy="134" rx="28" ry="18" transform="rotate(-24 96 134)" fill="#ffffff" ${S}/>
        <ellipse cx="224" cy="134" rx="28" ry="18" transform="rotate(24 224 134)" fill="#ffffff" ${S}/>
        <!-- Big cozy tummy body -->
        <ellipse cx="160" cy="150" rx="58" ry="52" fill="#ffffff" ${S}/>
        <!-- Inner belly patch with stitched heart -->
        <ellipse cx="160" cy="152" rx="38" ry="34" fill="#ffffff" ${S_THIN}/>
        <path d="M 160 168 C 160 168 140 156 140 144 C 140 136 150 134 160 144 C 170 134 180 136 180 144 C 180 156 160 168 160 168 Z" fill="#ffffff" ${S_THIN}/>
        <!-- Sitting feet with paw pads -->
        <ellipse cx="112" cy="186" rx="28" ry="22" fill="#ffffff" ${S}/>
        <ellipse cx="112" cy="188" rx="16" ry="12" fill="#ffffff" ${S_THIN}/>
        <ellipse cx="208" cy="186" rx="28" ry="22" fill="#ffffff" ${S}/>
        <ellipse cx="208" cy="188" rx="16" ry="12" fill="#ffffff" ${S_THIN}/>
        <!-- Cute Bowtie -->
        <polygon points="160,114 136,102 136,126" fill="#ffffff" ${S_THIN}/>
        <polygon points="160,114 184,102 184,126" fill="#ffffff" ${S_THIN}/>
        <circle cx="160" cy="114" r="7" fill="#ffffff" ${S_THIN}/>
        <!-- Head -->
        <circle cx="160" cy="74" r="46" fill="#ffffff" ${S}/>
        <!-- Snout -->
        <ellipse cx="160" cy="86" rx="22" ry="16" fill="#ffffff" ${S_THIN}/>
        <!-- Nose & Smile -->
        <ellipse cx="160" cy="79" rx="9" ry="6" fill="#111827"/>
        <path d="M 160 85 L 160 93 M 149 91 C 153 98 167 98 171 91" fill="none" ${S_THIN}/>
        <!-- Friendly Eyes -->
        <circle cx="141" cy="64" r="5.5" fill="#111827"/>
        <circle cx="179" cy="64" r="5.5" fill="#111827"/>
        <circle cx="139" cy="62" r="1.8" fill="#ffffff"/>
        <circle cx="177" cy="62" r="1.8" fill="#ffffff"/>
        <!-- Stitched plush seam detail on forehead -->
        <line x1="160" y1="30" x2="160" y2="44" ${S_DASH}/>
      `
    },

    plushPuppy: {
      id: 'plushPuppy',
      label: 'STUFFED PUPPY',
      shortLabel: 'PUPPY',
      theme: 'bears',
      viewBox: '0 0 320 220',
      svg: `
        <!-- Wagging tail -->
        <path d="M 212 166 C 244 156 254 132 240 120 C 228 112 220 132 208 148" fill="#ffffff" ${S}/>
        <!-- Body -->
        <ellipse cx="158" cy="152" rx="52" ry="48" fill="#ffffff" ${S}/>
        <ellipse cx="158" cy="158" rx="30" ry="30" fill="#ffffff" ${S_THIN}/>
        <!-- Front Paws -->
        <ellipse cx="128" cy="186" rx="22" ry="16" fill="#ffffff" ${S}/>
        <ellipse cx="188" cy="186" rx="22" ry="16" fill="#ffffff" ${S}/>
        <line x1="122" y1="194" x2="122" y2="201" ${S_THIN}/>
        <line x1="134" y1="194" x2="134" y2="201" ${S_THIN}/>
        <line x1="182" y1="194" x2="182" y2="201" ${S_THIN}/>
        <line x1="194" y1="194" x2="194" y2="201" ${S_THIN}/>
        <!-- Collar & round tag -->
        <rect x="122" y="106" width="72" height="14" rx="7" fill="#ffffff" ${S_THIN}/>
        <circle cx="158" cy="126" r="10" fill="#ffffff" ${S_THIN}/>
        <!-- Floppy ears -->
        <ellipse cx="102" cy="84" rx="22" ry="38" transform="rotate(14 102 84)" fill="#ffffff" ${S}/>
        <ellipse cx="214" cy="84" rx="22" ry="38" transform="rotate(-14 214 84)" fill="#ffffff" ${S}/>
        <!-- Head -->
        <circle cx="158" cy="70" r="44" fill="#ffffff" ${S}/>
        <!-- Cute eye patch -->
        <circle cx="140" cy="64" r="16" fill="#ffffff" ${S_THIN}/>
        <!-- Snout -->
        <ellipse cx="158" cy="84" rx="22" ry="15" fill="#ffffff" ${S_THIN}/>
        <!-- Nose & Happy Smile -->
        <ellipse cx="158" cy="77" rx="10" ry="6.5" fill="#111827"/>
        <path d="M 158 84 L 158 91 M 146 90 C 151 97 165 97 170 90" fill="none" ${S_THIN}/>
        <!-- Eyes -->
        <circle cx="140" cy="64" r="5.5" fill="#111827"/>
        <circle cx="176" cy="64" r="5.5" fill="#111827"/>
        <circle cx="138" cy="62" r="1.8" fill="#ffffff"/>
        <circle cx="174" cy="62" r="1.8" fill="#ffffff"/>
      `
    },

    bigBear: {
      id: 'bigBear',
      label: 'BIG BEAR',
      shortLabel: 'BEAR',
      theme: 'bears',
      viewBox: '0 0 320 220',
      svg: `
        <line x1="36" y1="204" x2="284" y2="204" ${S_THIN}/>
        <!-- Ears -->
        <circle cx="122" cy="40" r="18" fill="#ffffff" ${S}/>
        <circle cx="122" cy="40" r="9" fill="#ffffff" ${S_THIN}/>
        <circle cx="198" cy="40" r="18" fill="#ffffff" ${S}/>
        <circle cx="198" cy="40" r="9" fill="#ffffff" ${S_THIN}/>
        <!-- Standing Legs -->
        <rect x="114" y="158" width="38" height="44" rx="16" fill="#ffffff" ${S}/>
        <rect x="168" y="158" width="38" height="44" rx="16" fill="#ffffff" ${S}/>
        <!-- Waving Arms -->
        <ellipse cx="94" cy="116" rx="30" ry="18" transform="rotate(-30 94 116)" fill="#ffffff" ${S}/>
        <ellipse cx="226" cy="116" rx="30" ry="18" transform="rotate(30 226 116)" fill="#ffffff" ${S}/>
        <!-- Sturdy Body -->
        <ellipse cx="160" cy="134" rx="54" ry="50" fill="#ffffff" ${S}/>
        <ellipse cx="160" cy="138" rx="34" ry="32" fill="#ffffff" ${S_THIN}/>
        <!-- Cozy Scarf -->
        <rect x="118" y="92" width="84" height="16" rx="8" fill="#ffffff" ${S_THIN}/>
        <path d="M 180 108 L 194 142 L 176 146 L 166 108 Z" fill="#ffffff" ${S_THIN}/>
        <!-- Head -->
        <circle cx="160" cy="66" r="40" fill="#ffffff" ${S}/>
        <!-- Snout -->
        <ellipse cx="160" cy="76" rx="20" ry="14" fill="#ffffff" ${S_THIN}/>
        <ellipse cx="160" cy="70" rx="8.5" ry="5.5" fill="#111827"/>
        <path d="M 160 76 L 160 82 M 150 81 C 154 87 166 87 170 81" fill="none" ${S_THIN}/>
        <!-- Eyes -->
        <circle cx="144" cy="58" r="5" fill="#111827"/>
        <circle cx="176" cy="58" r="5" fill="#111827"/>
      `
    }
  };

  // Compact bold icons (viewBox 0 0 120 120) for endpoints, counting, letters, and sight words
  const ICON_SVGS = {
    garage: `
      <polygon points="14,52 60,18 106,52" fill="#ffffff" ${S}/>
      <rect x="20" y="52" width="80" height="54" fill="#ffffff" ${S}/>
      <rect x="34" y="64" width="52" height="42" rx="4" fill="#ffffff" ${S_THIN}/>
      <line x1="34" y1="78" x2="86" y2="78" ${S_THIN}/>
      <line x1="34" y1="92" x2="86" y2="92" ${S_THIN}/>
    `,
    school: `
      <rect x="52" y="14" width="16" height="18" fill="#ffffff" ${S_THIN}/>
      <polygon points="14,54 60,26 106,54" fill="#ffffff" ${S}/>
      <rect x="20" y="54" width="80" height="52" fill="#ffffff" ${S}/>
      <rect x="48" y="72" width="24" height="34" rx="3" fill="#ffffff" ${S_THIN}/>
      <rect x="28" y="66" width="14" height="16" rx="2" fill="#ffffff" ${S_THIN}/>
      <rect x="78" y="66" width="14" height="16" rx="2" fill="#ffffff" ${S_THIN}/>
      <circle cx="60" cy="42" r="7" fill="#ffffff" ${S_THIN}/>
    `,
    ramp: `
      <polygon points="16,96 102,42 102,96" fill="#ffffff" ${S}/>
      <line x1="48" y1="76" x2="48" y2="96" ${S_THIN}/>
      <line x1="76" y1="58" x2="76" y2="96" ${S_THIN}/>
      <polygon points="${starPoints(46, 36, 18, 8)}" fill="#ffffff" ${S_THIN}/>
    `,
    flag: `
      <line x1="28" y1="20" x2="28" y2="106" stroke="#111827" stroke-width="5.5" stroke-linecap="round"/>
      <rect x="28" y="24" width="66" height="44" rx="4" fill="#ffffff" ${S}/>
      <line x1="50" y1="24" x2="50" y2="68" ${S_THIN}/>
      <line x1="72" y1="24" x2="72" y2="68" ${S_THIN}/>
      <line x1="28" y1="46" x2="94" y2="46" ${S_THIN}/>
      <rect x="28" y="24" width="22" height="22" fill="#111827"/>
      <rect x="72" y="24" width="22" height="22" fill="#111827"/>
      <rect x="50" y="46" width="22" height="22" fill="#111827"/>
    `,
    honeyPot: `
      <ellipse cx="60" cy="70" rx="36" ry="34" fill="#ffffff" ${S}/>
      <rect x="34" y="28" width="52" height="16" rx="7" fill="#ffffff" ${S}/>
      <path d="M 32 44 C 38 56 48 46 54 56 C 60 66 72 52 78 58 C 84 62 88 48 88 44" fill="none" ${S_THIN}/>
      <rect x="36" y="66" width="48" height="18" rx="4" fill="#ffffff" ${S_THIN}/>
    `,
    bed: `
      <rect x="16" y="44" width="12" height="58" rx="4" fill="#ffffff" ${S}/>
      <rect x="92" y="58" width="12" height="44" rx="4" fill="#ffffff" ${S}/>
      <rect x="24" y="66" width="72" height="24" rx="5" fill="#ffffff" ${S}/>
      <ellipse cx="42" cy="60" rx="14" ry="8" fill="#ffffff" ${S_THIN}/>
      <path d="M 52 66 L 94 66 L 94 86 L 52 86 Z" fill="#ffffff" ${S_THIN}/>
    `,
    star: `
      <polygon points="${starPoints(60, 62, 46, 20)}" fill="#ffffff" ${S}/>
    `,
    wheel: `
      ${knobbyWheel(60, 60, 36)}
    `,
    paw: `
      <ellipse cx="60" cy="74" rx="26" ry="22" fill="#ffffff" ${S}/>
      <circle cx="32" cy="48" r="11" fill="#ffffff" ${S}/>
      <circle cx="50" cy="34" r="11" fill="#ffffff" ${S}/>
      <circle cx="70" cy="34" r="11" fill="#ffffff" ${S}/>
      <circle cx="88" cy="48" r="11" fill="#ffffff" ${S}/>
    `,
    apple: `
      <path d="M 60 36 C 36 24 20 46 24 72 C 28 96 48 104 60 96 C 72 104 92 96 96 72 C 100 46 84 24 60 36 Z" fill="#ffffff" ${S}/>
      <path d="M 60 36 C 60 22 66 16 72 16" fill="none" ${S}/>
      <ellipse cx="76" cy="24" rx="12" ry="6" transform="rotate(-25 76 24)" fill="#ffffff" ${S_THIN}/>
    `,
    ball: `
      <circle cx="60" cy="60" r="42" fill="#ffffff" ${S}/>
      <path d="M 24 38 C 46 52 74 52 96 38 M 24 82 C 46 68 74 68 96 82" fill="none" ${S_THIN}/>
      <line x1="60" y1="18" x2="60" y2="102" ${S_THIN}/>
    `,
    bone: `
      <path d="M 32 48 L 88 48 C 94 38 108 42 106 54 C 110 64 98 76 88 68 L 32 68 C 22 76 10 64 14 54 C 12 42 26 38 32 48 Z" fill="#ffffff" ${S}/>
    `,
    sun: `
      <circle cx="60" cy="60" r="26" fill="#ffffff" ${S}/>
      ${[0, 45, 90, 135, 180, 225, 270, 315]
        .map((a) => {
          const r = (a * Math.PI) / 180;
          const x1 = (60 + Math.cos(r) * 34).toFixed(1);
          const y1 = (60 + Math.sin(r) * 34).toFixed(1);
          const x2 = (60 + Math.cos(r) * 48).toFixed(1);
          const y2 = (60 + Math.sin(r) * 48).toFixed(1);
          return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${S}/>`;
        })
        .join('')}
    `,
    house: `
      <polygon points="16,56 60,18 104,56" fill="#ffffff" ${S}/>
      <rect x="24" y="56" width="72" height="48" fill="#ffffff" ${S}/>
      <rect x="48" y="72" width="24" height="32" fill="#ffffff" ${S_THIN}/>
      <rect x="32" y="64" width="12" height="12" fill="#ffffff" ${S_THIN}/>
      <rect x="76" y="64" width="12" height="12" fill="#ffffff" ${S_THIN}/>
    `,
    hat: `
      <ellipse cx="60" cy="84" rx="46" ry="12" fill="#ffffff" ${S}/>
      <path d="M 30 82 C 30 42 90 42 90 82 Z" fill="#ffffff" ${S}/>
      <circle cx="60" cy="38" r="8" fill="#ffffff" ${S_THIN}/>
    `,
    fish: `
      <polygon points="24,60 8,40 8,80" fill="#ffffff" ${S}/>
      <ellipse cx="66" cy="60" rx="42" ry="26" fill="#ffffff" ${S}/>
      <circle cx="88" cy="54" r="4" fill="#111827"/>
      <path d="M 56 42 C 48 56 48 64 56 78" fill="none" ${S_THIN}/>
    `,
    moon: `
      <path d="M 74 22 C 44 24 26 48 30 74 C 34 98 62 106 86 92 C 62 92 50 76 52 56 C 54 38 64 28 74 22 Z" fill="#ffffff" ${S}/>
    `,
    rocket: `
      <path d="M 60 14 C 78 32 82 62 78 86 L 42 86 C 38 62 42 32 60 14 Z" fill="#ffffff" ${S}/>
      <polygon points="42,68 22,94 42,88" fill="#ffffff" ${S}/>
      <polygon points="78,68 98,94 78,88" fill="#ffffff" ${S}/>
      <circle cx="60" cy="52" r="12" fill="#ffffff" ${S_THIN}/>
      <path d="M 48 88 L 60 108 L 72 88 Z" fill="#ffffff" ${S_THIN}/>
    `,
    heart: `
      <path d="M 60 98 C 60 98 18 70 18 44 C 18 26 36 20 50 32 L 60 42 L 70 32 C 84 20 102 26 102 44 C 102 70 60 98 60 98 Z" fill="#ffffff" ${S}/>
    `,
    trophy: `
      <path d="M 32 24 L 88 24 L 82 56 C 78 72 42 72 38 56 Z" fill="#ffffff" ${S}/>
      <path d="M 34 32 C 18 32 18 54 36 54 M 86 32 C 102 32 102 54 84 54" fill="none" ${S}/>
      <rect x="52" y="68" width="16" height="18" fill="#ffffff" ${S}/>
      <rect x="36" y="86" width="48" height="14" rx="4" fill="#ffffff" ${S}/>
      <polygon points="${starPoints(60, 44, 12, 5)}" fill="#ffffff" ${S_THIN}/>
    `,
    tree: `
      <rect x="50" y="72" width="20" height="32" fill="#ffffff" ${S}/>
      <circle cx="60" cy="46" r="30" fill="#ffffff" ${S}/>
      <circle cx="38" cy="58" r="20" fill="#ffffff" ${S}/>
      <circle cx="82" cy="58" r="20" fill="#ffffff" ${S}/>
    `,
    cup: `
      <path d="M 28 34 L 82 34 L 76 92 C 74 98 36 98 34 92 Z" fill="#ffffff" ${S}/>
      <path d="M 80 44 C 102 44 102 76 78 76" fill="none" ${S}/>
    `,
    // Mini hero wrappers for use in 120x120 counting/icon slots
    miniMonsterTruck: null,
    miniSchoolBus: null,
    miniRaceCar: null,
    miniPickupTruck: null,
    miniTeddyBear: null,
    miniPlushPuppy: null
  };

  // Render any illustration (hero or compact icon) scaled inside an SVG box (x, y, w, h)
  function renderIllustrationSVG(id, x, y, w, h) {
    if (HERO_SVGS[id]) {
      const hero = HERO_SVGS[id];
      const [vx, vy, vw, vh] = hero.viewBox.split(' ').map(Number);
      const scale = Math.min(w / vw, h / vh);
      const rw = vw * scale;
      const rh = vh * scale;
      const dx = x + (w - rw) / 2;
      const dy = y + (h - rh) / 2;
      return `<g transform="translate(${dx.toFixed(1)},${dy.toFixed(1)}) scale(${scale.toFixed(4)})">${hero.svg}</g>`;
    }
    if (ICON_SVGS[id]) {
      const scale = Math.min(w / 120, h / 120);
      const rw = 120 * scale;
      const rh = 120 * scale;
      const dx = x + (w - rw) / 2;
      const dy = y + (h - rh) / 2;
      return `<g transform="translate(${dx.toFixed(1)},${dy.toFixed(1)}) scale(${scale.toFixed(4)})">${ICON_SVGS[id]}</g>`;
    }
    return '';
  }

  // Letter -> Shane-themed word & illustration mapping (A-Z)
  const LETTER_WORDS = {
    A: { word: 'APPLE', icon: 'apple' },
    B: { word: 'BEAR', icon: 'teddyBear' },
    C: { word: 'CAR', icon: 'raceCar' },
    D: { word: 'DUMP TRUCK', icon: 'dumpTruck' },
    E: { word: 'ENGINE', icon: 'raceCar' },
    F: { word: 'FLAG', icon: 'flag' },
    G: { word: 'GARAGE', icon: 'garage' },
    H: { word: 'HONEY', icon: 'honeyPot' },
    I: { word: 'ICE CREAM', icon: 'cup' },
    J: { word: 'JUMP RAMP', icon: 'ramp' },
    K: { word: 'KING BEAR', icon: 'bigBear' },
    L: { word: 'LITTLE BEAR', icon: 'teddyBear' },
    M: { word: 'MONSTER TRUCK', icon: 'monsterTruck' },
    N: { word: 'NIGHT', icon: 'moon' },
    O: { word: 'OFF-ROAD', icon: 'monsterTruck' },
    P: { word: 'PUPPY', icon: 'plushPuppy' },
    Q: { word: 'QUICK CAR', icon: 'raceCar' },
    R: { word: 'RACE CAR', icon: 'raceCar' },
    S: { word: 'SCHOOL BUS', icon: 'schoolBus' },
    T: { word: 'TRUCK', icon: 'pickupTruck' },
    U: { word: 'UP RAMP', icon: 'ramp' },
    V: { word: 'VAN / BUS', icon: 'schoolBus' },
    W: { word: 'WHEEL', icon: 'wheel' },
    X: { word: 'X-TRUCK', icon: 'monsterTruck' },
    Y: { word: 'YELLOW BUS', icon: 'schoolBus' },
    Z: { word: 'ZOOM CAR', icon: 'raceCar' }
  };

  // Word -> matching illustration lookup for Sight Words
  const WORD_ICONS = {
    SHANE: 'monsterTruck',
    TRUCK: 'pickupTruck',
    MONSTER: 'monsterTruck',
    'MONSTER TRUCK': 'monsterTruck',
    BUS: 'schoolBus',
    'SCHOOL BUS': 'schoolBus',
    CAR: 'raceCar',
    'RACE CAR': 'raceCar',
    BEAR: 'teddyBear',
    TEDDY: 'teddyBear',
    'TEDDY BEAR': 'teddyBear',
    DOG: 'plushPuppy',
    PUPPY: 'plushPuppy',
    STAR: 'star',
    BALL: 'ball',
    HOME: 'house',
    HOUSE: 'house',
    SCHOOL: 'school',
    GARAGE: 'garage',
    GO: 'raceCar',
    STOP: 'schoolBus',
    BIG: 'bigBear',
    PLAY: 'teddyBear',
    SUN: 'sun',
    MOON: 'moon',
    FISH: 'fish',
    HAT: 'hat',
    CUP: 'cup',
    HEART: 'heart',
    MOM: 'heart',
    DAD: 'trophy',
    LOVE: 'heart',
    WHEEL: 'wheel',
    PAW: 'paw',
    HONEY: 'honeyPot',
    BED: 'bed',
    ROCKET: 'rocket',
    APPLE: 'apple',
    BONE: 'bone'
  };

  // Clean vector UI icons for the Top Routine Strip (no emoji font mismatches across OSes!)
  const ROUTINE_ICONS = {
    pencil: `
      <g transform="rotate(-35 16 16)">
        <rect x="11" y="4" width="10" height="19" rx="2" fill="#ffffff" stroke="#111827" stroke-width="2.2"/>
        <polygon points="11,23 21,23 16,30" fill="#ffffff" stroke="#111827" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="11" y1="9" x2="21" y2="9" stroke="#111827" stroke-width="2"/>
      </g>
    `,
    crayon: `
      <g transform="rotate(-35 16 16)">
        <rect x="11" y="6" width="10" height="18" rx="1.5" fill="#ffffff" stroke="#111827" stroke-width="2.2"/>
        <polygon points="12,24 20,24 18,30 14,30" fill="#ffffff" stroke="#111827" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="11" y1="11" x2="21" y2="11" stroke="#111827" stroke-width="2"/>
        <line x1="11" y1="19" x2="21" y2="19" stroke="#111827" stroke-width="2"/>
      </g>
    `,
    star: `<polygon points="${starPoints(16, 16, 13, 5.6)}" fill="#ffffff" stroke="#111827" stroke-width="2.2" stroke-linejoin="round"/>`
  };

  global.ShaneArt = {
    HERO_SVGS,
    ICON_SVGS,
    LETTER_WORDS,
    WORD_ICONS,
    ROUTINE_ICONS,
    starPoints,
    renderIllustrationSVG
  };
})(typeof window !== 'undefined' ? window : globalThis);
