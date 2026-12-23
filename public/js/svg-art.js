// Custom Vector Art matching Microsoft Encarta Kids 2009

window.ENCARTA_SVG = {
  // Glowing 3-petal green leaf/butterfly Encarta Kids logo mark
  leafLogo: (cls = 'hero-leaf-svg') => `
    <svg class="${cls}" viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="leafL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f2ff9e"/>
          <stop offset="48%" stop-color="#9fe82e"/>
          <stop offset="100%" stop-color="#4ba608"/>
        </linearGradient>
        <linearGradient id="leafM" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#e5ff80"/>
          <stop offset="45%" stop-color="#76d816"/>
          <stop offset="100%" stop-color="#2c8200"/>
        </linearGradient>
        <linearGradient id="leafR" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stop-color="#f6ffb5"/>
          <stop offset="45%" stop-color="#a6ef38"/>
          <stop offset="100%" stop-color="#3c9705"/>
        </linearGradient>
        <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="rgba(255,255,255,0.88)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0.05)"/>
        </linearGradient>
      </defs>
      <!-- Back Left Petal -->
      <path d="M55 104 C20 82, 8 42, 22 14 C52 24, 68 58, 55 104 Z" fill="url(#leafL)" stroke="#ffffff" stroke-width="2" stroke-opacity="0.7"/>
      <path d="M26 24 C42 34, 52 58, 48 84 C32 68, 22 44, 26 24 Z" fill="url(#gloss)" opacity="0.65"/>
      <!-- Back Middle Petal -->
      <path d="M56 104 C50 62, 68 20, 98 6 C110 42, 92 84, 56 104 Z" fill="url(#leafM)" stroke="#ffffff" stroke-width="2" stroke-opacity="0.65"/>
      <path d="M92 17 C76 32, 66 56, 62 82 C78 62, 88 38, 92 17 Z" fill="url(#gloss)" opacity="0.58"/>
      <!-- Front Sweeping Right Petal -->
      <path d="M54 106 C76 58, 126 30, 170 30 C162 72, 118 106, 54 106 Z" fill="url(#leafR)" stroke="#ffffff" stroke-width="2.5" stroke-opacity="0.82"/>
      <path d="M68 92 C92 58, 128 38, 160 36 C138 56, 108 78, 68 92 Z" fill="url(#gloss)" opacity="0.78"/>
    </svg>
  `,

  // Iconic orange-and-white swoosh background of Encarta Kids 2009
  homeSwoosh: () => `
    <svg class="home-bg-swoosh" viewBox="0 0 1200 680" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgOrange" x1="0" y1="0" x2="1" y2="0.85">
          <stop offset="0%" stop-color="#ffd02b"/>
          <stop offset="38%" stop-color="#ffa100"/>
          <stop offset="72%" stop-color="#f57800"/>
          <stop offset="100%" stop-color="#ffffff"/>
        </linearGradient>
        <linearGradient id="fadeRight" x1="0.45" y1="0" x2="0.96" y2="0.2">
          <stop offset="0%" stop-color="rgba(255,255,255,0)"/>
          <stop offset="68%" stop-color="rgba(255,255,255,0.65)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,1)"/>
        </linearGradient>
        <linearGradient id="waveWhite" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="rgba(255,255,255,0.34)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0.03)"/>
        </linearGradient>
        <linearGradient id="bottomOrange" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffaa00"/>
          <stop offset="55%" stop-color="#f37400"/>
          <stop offset="100%" stop-color="#ffffff"/>
        </linearGradient>
      </defs>
      <!-- Base white canvas -->
      <rect width="1200" height="680" fill="#ffffff"/>
      <!-- Main sweeping orange body -->
      <path d="M0 0 H1020 C900 180, 940 420, 1140 620 C900 660, 560 580, 320 460 C160 380, 60 360, 0 385 Z" fill="url(#bgOrange)"/>
      <!-- Glowing translucent diagonal ribbons -->
      <path d="M0 24 C290 12, 500 105, 670 300 C820 470, 970 550, 1200 570 L1200 645 C930 615, 760 525, 595 340 C430 155, 240 60, 0 90 Z" fill="url(#waveWhite)"/>
      <path d="M0 220 C240 165, 450 225, 660 390 C840 530, 1020 585, 1200 585 L1200 620 C990 620, 790 555, 600 410 C400 260, 210 215, 0 275 Z" fill="rgba(255,230,115,0.28)"/>
      <!-- Lower left white swoosh cutting across -->
      <path d="M0 375 C230 330, 480 415, 740 545 C930 640, 1080 650, 1200 635 L1200 680 L0 680 Z" fill="#ffffff"/>
      <!-- Lower ribbon accent under white swoosh -->
      <path d="M0 445 C240 395, 510 475, 780 585 C960 655, 1085 660, 1200 648 L1200 680 C1020 680, 820 670, 610 590 C380 500, 190 455, 0 510 Z" fill="url(#bottomOrange)" opacity="0.88"/>
      <path d="M0 530 C210 480, 440 540, 690 635 C860 680, 1040 680, 1200 680 L0 680 Z" fill="#ffffff" opacity="0.86"/>
      <!-- Soft right white fade -->
      <rect width="1200" height="680" fill="url(#fadeRight)"/>
      <!-- Subtle crisp thin white arc highlights -->
      <path d="M120 0 C320 95, 455 245, 585 450" stroke="rgba(255,255,255,0.42)" stroke-width="2" fill="none"/>
      <path d="M0 165 C220 120, 430 165, 650 325" stroke="rgba(255,255,255,0.52)" stroke-width="2.5" fill="none"/>
    </svg>
  `,

  // Detailed US Capitol Dome SVG (Social Studies card)
  socialCapitol: () => `
    <svg class="cat-card-icon" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="skyGlow" cx="55%" cy="42%" r="48%">
          <stop offset="0%" stop-color="#8cd3ff"/>
          <stop offset="65%" stop-color="#b8e4ff" stop-opacity="0.75"/>
          <stop offset="100%" stop-color="#b8e4ff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="domeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#cfd8dc"/>
          <stop offset="40%" stop-color="#ffffff"/>
          <stop offset="78%" stop-color="#eceff1"/>
          <stop offset="100%" stop-color="#9fb0b8"/>
        </linearGradient>
      </defs>
      <circle cx="64" cy="48" r="46" fill="url(#skyGlow)"/>
      <!-- Top Spire & Statue -->
      <rect x="59" y="10" width="2.5" height="10" fill="#5b6d75"/>
      <circle cx="60.2" cy="10" r="2.2" fill="#455a64"/>
      <ellipse cx="60.2" cy="24" rx="7" ry="4" fill="url(#domeGrad)" stroke="#78909c" stroke-width="0.8"/>
      <!-- Cupola -->
      <rect x="54.5" y="25" width="11.5" height="10" fill="url(#domeGrad)" stroke="#607d8b" stroke-width="0.8"/>
      <!-- Main Dome -->
      <path d="M35 60 C35 38, 46 31, 60 31 C74 31, 85 38, 85 60 Z" fill="url(#domeGrad)" stroke="#607d8b" stroke-width="1"/>
      <path d="M44 59 C44 41, 51 32, 60 32" stroke="#90a4ae" stroke-width="0.9" fill="none"/>
      <path d="M52 59 C52 40, 56 32, 60 32" stroke="#90a4ae" stroke-width="0.9" fill="none"/>
      <path d="M68 59 C68 40, 64 32, 60 32" stroke="#90a4ae" stroke-width="0.9" fill="none"/>
      <path d="M76 59 C76 41, 69 32, 60 32" stroke="#90a4ae" stroke-width="0.9" fill="none"/>
      <!-- Dome Drum Colonnade -->
      <rect x="30" y="60" width="60" height="14" fill="#edf2f5" stroke="#607d8b" stroke-width="1"/>
      ${Array.from({length:11}).map((_,i)=>`<rect x="${33+i*5}" y="62" width="2.2" height="10" fill="#455a64" opacity="0.65"/>`).join('')}
      <!-- Rotunda Base -->
      <rect x="20" y="74" width="80" height="10" fill="#cfd8dc" stroke="#607d8b" stroke-width="1"/>
      <!-- Lower Neoclassical Wing & Columns -->
      <polygon points="10,88 110,88 114,104 6,104" fill="url(#domeGrad)" stroke="#546e7a" stroke-width="1"/>
      <rect x="16" y="81" width="88" height="7" fill="#ffffff" stroke="#607d8b" stroke-width="0.8"/>
      ${Array.from({length:12}).map((_,i)=>`<rect x="${15+i*8}" y="89" width="3" height="14" fill="#546e7a" opacity="0.58"/>`).join('')}
      <!-- Lawn strip -->
      <rect x="8" y="103" width="104" height="6" rx="3" fill="#4e8f24"/>
      <circle cx="19" cy="101" r="6" fill="#3a7517"/>
      <circle cx="29" cy="102" r="5" fill="#4d8f20"/>
      <circle cx="96" cy="101" r="6.5" fill="#376e14"/>
      <circle cx="86" cy="102" r="4.5" fill="#529a22"/>
    </svg>
  `,

  // Glossy 3D Lime Green Paint Splat SVG (Games and Fun Stuff! card)
  gamesSplat: () => `
    <svg class="cat-card-icon" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="splatGrad" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#e5ff80"/>
          <stop offset="42%" stop-color="#8cf024"/>
          <stop offset="82%" stop-color="#53be09"/>
          <stop offset="100%" stop-color="#2e8300"/>
        </radialGradient>
        <linearGradient id="splatGloss" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stop-color="rgba(255,255,255,0.9)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </linearGradient>
      </defs>
      <path d="M58 14 C68 10, 74 20, 70 30 C77 33, 86 24, 96 29 C105 34, 99 45, 90 48 C96 56, 112 58, 110 70 C108 82, 93 78, 86 73 C84 82, 96 92, 87 101 C78 109, 69 98, 66 89 C58 93, 52 110, 40 107 C28 104, 34 89, 41 81 C32 82, 16 90, 11 78 C7 67, 22 61, 31 58 C23 51, 10 42, 17 31 C24 20, 38 30, 44 37 C47 26, 48 18, 58 14 Z"
            fill="url(#splatGrad)" stroke="#ffffff" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Glossy droplets -->
      <circle cx="94" cy="18" r="6.5" fill="url(#splatGrad)" stroke="#fff" stroke-width="1.3"/>
      <circle cx="24" cy="96" r="5" fill="url(#splatGrad)" stroke="#fff" stroke-width="1.2"/>
      <circle cx="104" cy="88" r="4" fill="url(#splatGrad)" stroke="#fff" stroke-width="1"/>
      <!-- Specular bubbles -->
      <ellipse cx="44" cy="48" rx="14" ry="8" transform="rotate(-24 44 48)" fill="url(#splatGloss)" opacity="0.82"/>
      <ellipse cx="64" cy="36" rx="6" ry="3.5" transform="rotate(15 64 36)" fill="rgba(255,255,255,0.75)"/>
      <circle cx="38" cy="70" r="3.5" fill="rgba(255,255,255,0.55)"/>
    </svg>
  `,

  // MindMaze First-Person Illustrated Castle Hall SVG
  mindMazeHall: () => `
    <svg class="mindmaze-bg" viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="stoneWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3c3052"/>
          <stop offset="60%" stop-color="#584770"/>
          <stop offset="100%" stop-color="#2c223c"/>
        </linearGradient>
        <linearGradient id="sideWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#241b35"/>
          <stop offset="100%" stop-color="#4e3d66"/>
        </linearGradient>
        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#312442"/>
          <stop offset="100%" stop-color="#191124"/>
        </linearGradient>
        <radialGradient id="torchGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(255,208,82,0.85)"/>
          <stop offset="50%" stop-color="rgba(255,120,24,0.32)"/>
          <stop offset="100%" stop-color="rgba(255,90,0,0)"/>
        </radialGradient>
        <linearGradient id="woodDoor" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#593010"/>
          <stop offset="50%" stop-color="#8a4e1e"/>
          <stop offset="100%" stop-color="#4a260a"/>
        </linearGradient>
      </defs>
      <!-- Ceiling & Back Wall -->
      <rect width="800" height="420" fill="url(#stoneWall)"/>
      <polygon points="0,0 800,0 600,90 200,90" fill="#231932"/>
      <!-- Perspective Side Walls -->
      <polygon points="0,0 200,90 200,300 0,420" fill="url(#sideWall)"/>
      <polygon points="800,0 600,90 600,300 800,420" fill="url(#sideWall)"/>
      <!-- Floor & Red Royal Carpet Runner -->
      <polygon points="0,420 200,300 600,300 800,420" fill="url(#floorGrad)"/>
      <polygon points="295,420 355,300 445,300 505,420" fill="#8f1c2e" stroke="#e8ba38" stroke-width="4"/>
      <polygon points="315,420 365,300 435,300 485,420" fill="#b0243b"/>
      <!-- Stained Glass Rose Window -->
      <circle cx="400" cy="112" r="34" fill="#20386e" stroke="#d4af37" stroke-width="5"/>
      <circle cx="400" cy="112" r="20" fill="#7035a8" stroke="#ffd84d" stroke-width="3"/>
      <circle cx="400" cy="112" r="8" fill="#ffbf2e"/>
      <!-- Straight Ahead Arched Castle Door -->
      <path d="M342 300 V206 C342 162, 458 162, 458 206 V300 Z" fill="#1b1024" stroke="#85739e" stroke-width="10"/>
      <path d="M348 300 V208 C348 170, 452 170, 452 208 V300 Z" fill="url(#woodDoor)"/>
      <line x1="400" y1="176" x2="400" y2="300" stroke="#361a05" stroke-width="3"/>
      <circle cx="386" cy="246" r="5" fill="#ffd43b"/>
      <circle cx="414" cy="246" r="5" fill="#ffd43b"/>
      <!-- Left Side Door -->
      <polygon points="65,365 65,175 148,198 148,325" fill="url(#woodDoor)" stroke="#70608a" stroke-width="6"/>
      <circle cx="134" cy="264" r="4" fill="#ffd43b"/>
      <!-- Right Side Door -->
      <polygon points="735,365 735,175 652,198 652,325" fill="url(#woodDoor)" stroke="#70608a" stroke-width="6"/>
      <circle cx="666" cy="264" r="4" fill="#ffd43b"/>
      <!-- Stone Brick Accent Lines -->
      <g stroke="rgba(255,255,255,0.08)" stroke-width="1.5">
        <line x1="200" y1="150" x2="342" y2="150"/><line x1="458" y1="150" x2="600" y2="150"/>
        <line x1="200" y1="220" x2="342" y2="220"/><line x1="458" y1="220" x2="600" y2="220"/>
        <line x1="200" y1="270" x2="342" y2="270"/><line x1="458" y1="270" x2="600" y2="270"/>
      </g>
      <!-- Wall Torches with Glowing Halos -->
      <circle cx="272" cy="182" r="68" fill="url(#torchGlow)"/>
      <circle cx="528" cy="182" r="68" fill="url(#torchGlow)"/>
      <rect x="267" y="192" width="10" height="36" rx="2" fill="#4a311e"/>
      <path d="M272 158 C286 175, 286 196, 272 198 C258 196, 258 175, 272 158 Z" fill="#ff9500"/>
      <path d="M272 169 C280 180, 280 192, 272 194 C264 192, 264 180, 272 169 Z" fill="#fff07a"/>
      <rect x="523" y="192" width="10" height="36" rx="2" fill="#4a311e"/>
      <path d="M528 158 C542 175, 542 196, 528 198 C514 196, 514 175, 528 158 Z" fill="#ff9500"/>
      <path d="M528 169 C536 180, 536 192, 528 194 C520 192, 520 180, 528 169 Z" fill="#fff07a"/>
      <!-- Friendly Medieval Banners -->
      <polygon points="230,108 258,108 258,162 244,174 230,162" fill="#5e2ea6" stroke="#ffd43b" stroke-width="2"/>
      <polygon points="542,108 570,108 570,162 556,174 542,162" fill="#5e2ea6" stroke="#ffd43b" stroke-width="2"/>
    </svg>
  `,

  // Simplified Vibrant Equirectangular World Map SVG (for Atlas & Where in the World?)
  worldMapBase: () => `
    <defs>
      <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#89ceff"/>
        <stop offset="50%" stop-color="#58b0f0"/>
        <stop offset="100%" stop-color="#3c92d8"/>
      </linearGradient>
    </defs>
    <rect width="1000" height="490" fill="url(#oceanGrad)"/>
    <!-- Subtle latitude/longitude grid -->
    <g stroke="rgba(255,255,255,0.22)" stroke-width="1" stroke-dasharray="4 4">
      <line x1="0" y1="245" x2="1000" y2="245"/>
      <line x1="0" y1="122" x2="1000" y2="122"/>
      <line x1="0" y1="368" x2="1000" y2="368"/>
      <line x1="485" y1="0" x2="485" y2="490"/>
    </g>
    <!-- North America -->
    <path d="M90,72 L165,55 L290,60 L340,98 L305,148 L272,188 L235,232 L252,258 L236,272 L202,250 L178,225 L142,195 L105,145 Z" fill="#82d14f" stroke="#2d7a0e" stroke-width="2"/>
    <!-- Greenland -->
    <path d="M352,28 L428,22 L438,68 L392,98 L355,72 Z" fill="#eaf8ff" stroke="#5a9bc4" stroke-width="1.5"/>
    <!-- South America -->
    <path d="M258,266 L318,260 L388,302 L396,348 L355,405 L322,456 L296,450 L292,390 L262,332 Z" fill="#70c440" stroke="#2d7a0e" stroke-width="2"/>
    <!-- Europe -->
    <path d="M460,115 L535,96 L595,112 L608,162 L555,198 L508,205 L472,195 L462,155 Z" fill="#ffd94a" stroke="#a67500" stroke-width="2"/>
    <!-- Africa -->
    <path d="M465,212 L550,204 L610,235 L640,275 L615,342 L578,408 L536,410 L512,350 L470,295 L452,252 Z" fill="#ffad33" stroke="#9e5600" stroke-width="2"/>
    <!-- Asia -->
    <path d="M582,82 L750,62 L905,92 L925,145 L865,198 L835,248 L770,275 L728,288 L675,260 L635,222 L592,188 L572,135 Z" fill="#9de060" stroke="#367a0d" stroke-width="2"/>
    <!-- Japan Islands -->
    <path d="M842,176 L860,170 L868,195 L850,218 L838,208 Z" fill="#6cc438" stroke="#2d7a0e" stroke-width="1.5"/>
    <!-- Australia / Oceania -->
    <path d="M780,335 L858,318 L908,358 L885,408 L818,412 L772,382 Z" fill="#f79f40" stroke="#994b00" stroke-width="2"/>
    <!-- Antarctica -->
    <path d="M120,468 L880,468 L910,490 L90,490 Z" fill="#f0faff" stroke="#6aa6d4" stroke-width="1.5"/>
    <!-- Continent Labels -->
    <g font-family="Trebuchet MS, sans-serif" font-size="13" font-weight="800" fill="rgba(16,42,8,0.52)" text-anchor="middle">
      <text x="180" y="160">NORTH AMERICA</text>
      <text x="328" y="365">SOUTH AMERICA</text>
      <text x="530" y="138">EUROPE</text>
      <text x="540" y="315">AFRICA</text>
      <text x="735" y="160">ASIA</text>
      <text x="840" y="388">AUSTRALIA</text>
    </g>
  `
};
