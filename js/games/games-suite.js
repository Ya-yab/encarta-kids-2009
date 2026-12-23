// ==========================================================================
// Encarta Kids 2009 — ALL 9 "Games and Fun Stuff!" Interactive Activities
// ==========================================================================

window.ENCARTA_GAMES = (function () {
  let activeCleanup = null;

  function setCleanup(fn) {
    if (activeCleanup) { try { activeCleanup(); } catch (e) {} activeCleanup = null; }
    activeCleanup = fn || null;
  }

  function saveBest(key, score) {
    const k = 'encarta_best_' + key;
    const prev = Number(localStorage.getItem(k) || 0);
    if (score > prev) {
      localStorage.setItem(k, String(score));
      return true;
    }
    return false;
  }

  function getBest(key) {
    return Number(localStorage.getItem('encarta_best_' + key) || 0);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ========================================================================
  // 1. CRITTER CORNER — Habitat Pads + Animal Memory Match (Concentration)
  // ========================================================================
  function mountCritter(el) {
    let mode = 'pads';
    let score = 0, streak = 0, lives = 3;
    let queue = shuffle(window.ENCARTA_ANIMALS_GAME);
    let qIdx = 0;
    let feedback = '';

    // Memory state
    let deck = [], flipped = [], matched = new Set(), moves = 0, lock = false;

    function initMemory() {
      const picks = shuffle(window.ENCARTA_ANIMALS_GAME).slice(0, 6);
      deck = shuffle([...picks.map(p => ({ ...p, uid: p.id + '_a' })), ...picks.map(p => ({ ...p, uid: p.id + '_b' }))]);
      flipped = []; matched = new Set(); moves = 0; lock = false;
    }
    initMemory();

    function draw() {
      const cur = queue[qIdx % queue.length];
      el.innerHTML = `
        <div class="game-arena">
          <div class="mode-tabs">
            <button class="mode-tab ${mode === 'pads' ? 'active' : ''}" data-mode="pads">🐾 Animal Pads (Habitats)</button>
            <button class="mode-tab ${mode === 'memory' ? 'active' : ''}" data-mode="memory">🃏 Animal Memory Match</button>
          </div>
          ${mode === 'pads' ? `
            <div class="game-hud">
              <div class="hud-pills">
                <span class="hud-pill">⭐ Score: ${score}</span>
                <span class="hud-pill">🔥 Streak: ${streak}</span>
                <span class="hud-pill">❤️ Lives: ${lives}</span>
              </div>
              <span class="hud-pill">🏆 Best: ${getBest('critter')}</span>
            </div>
            ${lives <= 0 ? `
              <div style="text-align:center;padding:24px;">
                <div style="font-size:52px;">🦁🎉</div>
                <h3>Great Animal Exploring!</h3>
                <p>Final Score: <strong>${score}</strong></p>
                <button class="glossy-btn" id="ccRestart">Play Again</button>
              </div>
            ` : `
              <div style="text-align:center;background:#f4fce6;border:2px solid #96dd45;border-radius:14px;padding:16px;">
                <div style="font-size:66px;line-height:1.1;">${cur.emoji}</div>
                <h2 style="margin:6px 0 4px;color:#194e05;">${cur.name}</h2>
                <p style="margin:0;font-size:14.5px;color:#394c24;">"${cur.clue}"</p>
                <p style="margin:10px 0 0;font-weight:800;color:#c96800;">Which habitat pad is my home?</p>
              </div>
              <div class="habitat-grid">
                ${window.ENCARTA_HABITATS.map(h => `
                  <button class="habitat-pad" data-hab="${h.id}">
                    <span class="pad-icon">${h.emoji}</span>
                    <span class="pad-name">${h.name}</span>
                  </button>
                `).join('')}
              </div>
              ${feedback ? `<div style="text-align:center;margin-top:12px;font-weight:900;font-size:15px;">${feedback}</div>` : ''}
            `}
          ` : `
            <div class="game-hud">
              <div class="hud-pills">
                <span class="hud-pill">🔄 Moves: ${moves}</span>
                <span class="hud-pill">✅ Pairs: ${matched.size / 2} / 6</span>
              </div>
              <button class="glossy-btn small orange" id="ccMemNew">Shuffle Cards</button>
            </div>
            <div class="memory-grid">
              ${deck.map((card, i) => {
                const isUp = flipped.includes(i) || matched.has(i);
                const isM = matched.has(i);
                return `
                  <button class="memory-card ${isUp ? 'flipped' : ''} ${isM ? 'matched' : ''}" data-card="${i}" ${isM ? 'disabled' : ''}>
                    ${isUp ? `<span>${card.emoji}</span><span class="mem-label">${card.name}</span>` : '<span>?</span>'}
                  </button>
                `;
              }).join('')}
            </div>
            ${matched.size === 12 ? `<div style="text-align:center;margin-top:14px;font-weight:900;color:#277500;font-size:17px;">🎉 Awesome! You matched all 6 animal pairs in ${moves} moves!</div>` : ''}
          `}
        </div>
      `;

      el.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; window.audio.click(); draw(); });
      el.querySelectorAll('[data-hab]').forEach(b => b.onclick = () => {
        if (b.dataset.hab === cur.habitat) {
          streak++; score += 100 + streak * 15;
          saveBest('critter', score);
          feedback = `✅ Yes! ${cur.name} lives in the ${window.ENCARTA_HABITATS.find(h => h.id === cur.habitat).name}!`;
          window.audio.correct();
        } else {
          streak = 0; lives--;
          feedback = `❌ Oops! ${cur.name} actually lives in the ${window.ENCARTA_HABITATS.find(h => h.id === cur.habitat).name}.`;
          window.audio.wrong();
        }
        qIdx++;
        if (qIdx % queue.length === 0) queue = shuffle(window.ENCARTA_ANIMALS_GAME);
        draw();
      });
      const rBtn = el.querySelector('#ccRestart');
      if (rBtn) rBtn.onclick = () => { score = 0; streak = 0; lives = 3; feedback = ''; queue = shuffle(window.ENCARTA_ANIMALS_GAME); qIdx = 0; window.audio.click(); draw(); };

      const memNew = el.querySelector('#ccMemNew');
      if (memNew) memNew.onclick = () => { initMemory(); window.audio.click(); draw(); };

      el.querySelectorAll('[data-card]').forEach(btn => btn.onclick = () => {
        if (lock) return;
        const i = Number(btn.dataset.card);
        if (flipped.includes(i) || matched.has(i)) return;
        window.audio.flip();
        flipped.push(i);
        draw();
        if (flipped.length === 2) {
          moves++;
          lock = true;
          const [a, b] = flipped;
          if (deck[a].id === deck[b].id) {
            matched.add(a); matched.add(b);
            flipped = []; lock = false;
            window.audio.match();
            if (matched.size === 12) window.audio.win();
            draw();
          } else {
            setTimeout(() => { flipped = []; lock = false; draw(); }, 750);
          }
        }
      });
    }
    draw();
  }

  // ========================================================================
  // 2. BACK IN TIME — Chronological Timeline Ordering Challenge
  // ========================================================================
  function mountBackInTime(el) {
    let round = 1, score = 0, items = [], checked = null;

    function startRound() {
      items = shuffle(window.ENCARTA_TIMELINE).slice(0, 5);
      checked = null;
    }
    startRound();

    function draw() {
      const sortedYears = items.map(x => x.year).sort((a, b) => a - b);
      el.innerHTML = `
        <div class="game-arena">
          <div class="game-hud">
            <div class="hud-pills">
              <span class="hud-pill">⏳ Round: ${round}</span>
              <span class="hud-pill">⭐ Score: ${score}</span>
            </div>
            <span class="hud-pill">🏆 Best: ${getBest('backintime')}</span>
          </div>
          <p style="margin:0 0 10px;font-weight:700;color:#2c4d10;">Arrange these historical events from <strong>OLDEST (top)</strong> to <strong>NEWEST (bottom)</strong> using the arrows!</p>
          <div class="timeline-slots">
            ${items.map((it, i) => {
              let cls = 'tl-item';
              if (checked) cls += (it.year === sortedYears[i] ? ' correct' : ' wrong');
              return `
                <div class="${cls}">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <span style="font-size:26px;">${it.emoji}</span>
                    <div>
                      <div>${i + 1}. ${it.title}</div>
                      ${checked ? `<div style="font-size:12px;color:#333;">${it.label} — ${it.desc}</div>` : ''}
                    </div>
                  </div>
                  <div class="tl-controls">
                    <button class="glossy-btn small" data-move="${i}" data-dir="-1" ${i === 0 ? 'disabled' : ''}>▲</button>
                    <button class="glossy-btn small" data-move="${i}" data-dir="1" ${i === items.length - 1 ? 'disabled' : ''}>▼</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
            ${!checked ? `<button class="glossy-btn orange" id="btCheck">✅ Check My Timeline!</button>` : `<button class="glossy-btn" id="btNext">➡️ Next Time Travel Round</button>`}
            <button class="glossy-btn small" id="btShuffle">🔀 Shuffle New Events</button>
          </div>
          ${checked ? `<div style="text-align:center;margin-top:10px;font-weight:900;font-size:15px;">${checked.msg}</div>` : ''}
        </div>
      `;

      el.querySelectorAll('[data-move]').forEach(btn => btn.onclick = () => {
        const i = Number(btn.dataset.move);
        const d = Number(btn.dataset.dir);
        const j = i + d;
        if (j < 0 || j >= items.length) return;
        [items[i], items[j]] = [items[j], items[i]];
        checked = null;
        window.audio.click();
        draw();
      });

      const chk = el.querySelector('#btCheck');
      if (chk) chk.onclick = () => {
        let right = 0;
        items.forEach((it, i) => { if (it.year === sortedYears[i]) right++; });
        const pts = right * 40 + (right === 5 ? 100 : 0);
        score += pts;
        saveBest('backintime', score);
        if (right === 5) {
          window.audio.win();
          checked = { msg: `🎉 PERFECT! All 5 events in exact order! +${pts} pts!` };
        } else {
          window.audio.nav();
          checked = { msg: `You got ${right} / 5 in the exact spot! Check the green dates above (+${pts} pts).` };
        }
        draw();
      };

      const nxt = el.querySelector('#btNext');
      if (nxt) nxt.onclick = () => { round++; startRound(); window.audio.click(); draw(); };
      const shf = el.querySelector('#btShuffle');
      if (shf) shf.onclick = () => { startRound(); window.audio.click(); draw(); };
    }
    draw();
  }

  // ========================================================================
  // 3. GRAB BAG — "What Time Is It?" Analog Clock & World Time Zones!
  // ========================================================================
  function drawClockSVG(h, m, size = 210) {
    const hAngle = ((h % 12) + m / 60) * 30;
    const mAngle = m * 6;
    const ticks = Array.from({ length: 12 }).map((_, i) => {
      const a = (i * 30 - 90) * Math.PI / 180;
      const num = i === 0 ? 12 : i;
      const nx = 100 + Math.cos(a) * 72;
      const ny = 100 + Math.sin(a) * 72 + 5;
      return `<text x="${nx}" y="${ny}" font-size="14" font-weight="900" fill="#1f3b06" text-anchor="middle">${num}</text>`;
    }).join('');
    const minMarks = Array.from({ length: 60 }).map((_, i) => {
      const a = (i * 6 - 90) * Math.PI / 180;
      const r1 = i % 5 === 0 ? 85 : 88;
      return `<line x1="${100 + Math.cos(a)*r1}" y1="${100 + Math.sin(a)*r1}" x2="${100 + Math.cos(a)*92}" y2="${100 + Math.sin(a)*92}" stroke="#4f8f18" stroke-width="${i%5===0?2.6:1}"/>`;
    }).join('');
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="96" fill="#ffea3b" stroke="#62c412" stroke-width="6"/>
        <circle cx="100" cy="100" r="89" fill="#ffffff"/>
        ${minMarks}${ticks}
        <line x1="100" y1="100" x2="100" y2="54" stroke="#1f3b06" stroke-width="6" stroke-linecap="round" transform="rotate(${hAngle} 100 100)"/>
        <line x1="100" y1="100" x2="100" y2="32" stroke="#f07500" stroke-width="4" stroke-linecap="round" transform="rotate(${mAngle} 100 100)"/>
        <circle cx="100" cy="100" r="6" fill="#62c412" stroke="#1f3b06" stroke-width="2"/>
      </svg>
    `;
  }

  function fmtTime(h, m) {
    return `${h === 0 ? 12 : h}:${String(m).padStart(2, '0')}`;
  }

  function mountGrabBag(el) {
    let mode = 'read';
    let score = 0, streak = 0;
    let targetH = 3, targetM = 15, userH = 12, userM = 0;
    let choices = [], msg = '';

    function newReadQ() {
      targetH = Math.floor(Math.random() * 12) + 1;
      targetM = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55][Math.floor(Math.random() * 12)];
      const correct = fmtTime(targetH, targetM);
      const set = new Set([correct]);
      while (set.size < 4) {
        const rh = Math.floor(Math.random() * 12) + 1;
        const rm = [0, 15, 30, 45, 10, 20, 40, 50][Math.floor(Math.random() * 8)];
        set.add(fmtTime(rh, rm));
      }
      choices = shuffle([...set]);
      msg = '';
    }
    newReadQ();

    function draw() {
      const now = new Date();
      const cities = [
        { name: 'New York', tz: 'America/New_York', flag: '🇺🇸' },
        { name: 'London', tz: 'Europe/London', flag: '🇬🇧' },
        { name: 'Addis Ababa', tz: 'Africa/Addis_Ababa', flag: '🇪🇹' },
        { name: 'Tokyo', tz: 'Asia/Tokyo', flag: '🇯🇵' }
      ];

      el.innerHTML = `
        <div class="game-arena">
          <div class="mode-tabs">
            <button class="mode-tab ${mode === 'read' ? 'active' : ''}" data-mode="read">🕒 Read the Clock</button>
            <button class="mode-tab ${mode === 'set' ? 'active' : ''}" data-mode="set">🎯 Set the Clock</button>
            <button class="mode-tab ${mode === 'world' ? 'active' : ''}" data-mode="world">🌍 World Clocks Live</button>
          </div>
          <div class="game-hud">
            <div class="hud-pills">
              <span class="hud-pill">⭐ Score: ${score}</span>
              <span class="hud-pill">🔥 Streak: ${streak}</span>
            </div>
            <span class="hud-pill">🏆 Best: ${getBest('grabbag')}</span>
          </div>
          ${mode === 'read' ? `
            <div class="clock-arena">
              <div class="clock-face-wrap">${drawClockSVG(targetH, targetM)}</div>
              <div>
                <h3 style="margin:0 0 10px;color:#1b4f05;">What time is shown on the clock?</h3>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                  ${choices.map(c => `<button class="glossy-btn" style="justify-content:center;font-size:18px;padding:12px;" data-tchoice="${c}">${c}</button>`).join('')}
                </div>
                ${msg ? `<p style="font-weight:900;margin-top:12px;font-size:15px;">${msg}</p>` : ''}
              </div>
            </div>
          ` : mode === 'set' ? `
            <div class="clock-arena">
              <div class="clock-face-wrap">
                ${drawClockSVG(userH, userM)}
                <div style="font-weight:900;font-size:18px;">Your Clock: ${fmtTime(userH, userM)}</div>
              </div>
              <div>
                <h3 style="margin:0 0 8px;color:#1b4f05;">Set the hands to: <span style="background:#ffea3b;padding:2px 10px;border-radius:10px;">${fmtTime(targetH, targetM)}</span></h3>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;">
                  <button class="glossy-btn small" data-adj="h-1">−1 Hour</button>
                  <button class="glossy-btn small" data-adj="h+1">+1 Hour</button>
                  <button class="glossy-btn small orange" data-adj="m-5">−5 Min</button>
                  <button class="glossy-btn small orange" data-adj="m+5">+5 Min</button>
                </div>
                <button class="glossy-btn purple" id="gbCheckSet">✅ Check My Clock!</button>
                ${msg ? `<p style="font-weight:900;margin-top:12px;font-size:15px;">${msg}</p>` : ''}
              </div>
            </div>
          ` : `
            <p style="margin:0 0 12px;font-weight:700;color:#2c4d10;">Right now, different parts of Earth experience totally different times of day!</p>
            <div class="world-clocks-row">
              ${cities.map(ct => {
                const str = now.toLocaleTimeString('en-US', { timeZone: ct.tz, hour: '2-digit', minute: '2-digit' });
                return `<div class="world-clock-card"><div style="font-size:28px;">${ct.flag}</div><div style="font-weight:900;margin:4px 0;">${ct.name}</div><div style="font-size:22px;font-weight:900;color:#0e4f96;">${str}</div></div>`;
              }).join('')}
            </div>
            <div style="text-align:center;">
              <button class="glossy-btn" id="gbRefreshWorld">🔄 Refresh Live Times</button>
              <button class="glossy-btn orange" id="gbReadZones">📖 Read "Time Zones" Article</button>
            </div>
          `}
        </div>
      `;

      el.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; msg = ''; if (mode !== 'world') newReadQ(); window.audio.click(); draw(); });
      el.querySelectorAll('[data-tchoice]').forEach(b => b.onclick = () => {
        const right = fmtTime(targetH, targetM);
        if (b.dataset.tchoice === right) {
          streak++; score += 50 + streak * 10; saveBest('grabbag', score);
          window.audio.correct(); msg = `✅ Spot on! It’s ${right}!`;
          setTimeout(() => { newReadQ(); draw(); }, 750);
        } else {
          streak = 0; window.audio.wrong(); msg = `❌ Almost! That clock shows ${right}.`;
        }
        draw();
      });
      el.querySelectorAll('[data-adj]').forEach(b => b.onclick = () => {
        const a = b.dataset.adj;
        if (a === 'h+1') userH = userH === 12 ? 1 : userH + 1;
        if (a === 'h-1') userH = userH === 1 ? 12 : userH - 1;
        if (a === 'm+5') userM = (userM + 5) % 60;
        if (a === 'm-5') userM = (userM + 55) % 60;
        window.audio.click(); draw();
      });
      const cs = el.querySelector('#gbCheckSet');
      if (cs) cs.onclick = () => {
        if (userH === targetH && userM === targetM) {
          streak++; score += 100; saveBest('grabbag', score);
          window.audio.win(); msg = `🎉 Nailed it! You set ${fmtTime(targetH, targetM)}!`;
          setTimeout(() => { newReadQ(); draw(); }, 950);
        } else {
          streak = 0; window.audio.wrong(); msg = `Keep trying! Your clock says ${fmtTime(userH, userM)}, aim for ${fmtTime(targetH, targetM)}.`;
        }
        draw();
      };
      const rw = el.querySelector('#gbRefreshWorld');
      if (rw) rw.onclick = () => { window.audio.click(); draw(); };
      const rz = el.querySelector('#gbReadZones');
      if (rz) rz.onclick = () => window.app.navigate({ type: 'article', id: 'world-clocks' });
    }
    draw();
  }

  // ========================================================================
  // 4. SCIENCE ZONE — Solar System Builder + Human Body Lab
  // ========================================================================
  function mountScienceZone(el) {
    let mode = 'planets';
    const order = [
      { name: 'Mercury', color: '#a8a29e', icon: '⚪', fact: 'Smallest & closest to the Sun!' },
      { name: 'Venus', color: '#e5b869', icon: '🟡', fact: 'Hottest planet with thick clouds.' },
      { name: 'Earth', color: '#3b82f6', icon: '🌍', fact: 'Our home planet full of liquid water!' },
      { name: 'Mars', color: '#ef4444', icon: '🔴', fact: 'The dusty Red Planet with Olympus Mons.' },
      { name: 'Jupiter', color: '#d9965b', icon: '🟠', fact: 'Giant planet with the Great Red Spot.' },
      { name: 'Saturn', color: '#eab308', icon: '🪐', fact: 'Famous for glittering ice rings!' },
      { name: 'Uranus', color: '#67e8f9', icon: '🔵', fact: 'Spins tilted sideways in pale blue.' },
      { name: 'Neptune', color: '#2563eb', icon: '🫐', fact: 'Farthest windy ice giant!' }
    ];
    let slots = Array(8).fill(null);
    let selected = null;
    let pool = shuffle(order);
    let msg = '';

    // Body quiz
    const organs = [
      { id: 'brain', name: 'Brain', clue: 'Command center that thinks, dreams, and sends nerve signals!', y: 42 },
      { id: 'lungs', name: 'Lungs', clue: 'Two spongy organs that breathe oxygen into your blood.', y: 112 },
      { id: 'heart', name: 'Heart', clue: 'Strong fist-sized muscle pumping blood 100,000 times a day!', y: 122 },
      { id: 'stomach', name: 'Stomach', clue: 'Breaks down your lunch into fuel your body can use.', y: 158 }
    ];
    let organTarget = organs[Math.floor(Math.random() * organs.length)];
    let bodyMsg = '';

    function draw() {
      el.innerHTML = `
        <div class="game-arena">
          <div class="mode-tabs">
            <button class="mode-tab ${mode === 'planets' ? 'active' : ''}" data-mode="planets">🪐 Build the Solar System</button>
            <button class="mode-tab ${mode === 'body' ? 'active' : ''}" data-mode="body">🫀 Human Body Explorer</button>
          </div>
          ${mode === 'planets' ? `
            <p style="margin:0 0 8px;font-weight:700;color:#1d4206;">Click a planet below, then click its numbered orbit slot from the ☀️ <strong>Sun (1 = closest, 8 = farthest)</strong>!</p>
            <div style="background:#081226;border:2px solid #4ca1ff;border-radius:14px;padding:14px;">
              <div style="text-align:center;color:#ffd93b;font-weight:900;margin-bottom:8px;">☀️ THE SUN ──────────▶</div>
              <div class="planet-strip">
                ${slots.map((pl, i) => `
                  <button class="planet-slot ${pl ? 'filled' : ''}" data-slot="${i}">
                    <span style="font-size:10px;opacity:0.75;">Orbit #${i + 1}</span>
                    ${pl ? `<span style="font-size:28px;">${pl.icon}</span><span>${pl.name}</span>` : `<span style="font-size:22px;">＋</span>`}
                  </button>
                `).join('')}
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0;">
              ${pool.map(p => `<button class="planet-token ${selected === p.name ? 'selected' : ''}" data-ptok="${p.name}">${p.icon} ${p.name}</button>`).join('')}
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="glossy-btn orange" id="szCheck">✅ Check Planet Order</button>
              <button class="glossy-btn small" id="szReset">🔄 Reset</button>
            </div>
            ${msg ? `<p style="text-align:center;font-weight:900;margin-top:10px;">${msg}</p>` : ''}
          ` : `
            <div style="display:grid;grid-template-columns:220px 1fr;gap:18px;align-items:center;">
              <svg viewBox="0 0 180 260" style="width:100%;max-width:210px;background:#eef9ff;border:2px solid #59a8e8;border-radius:14px;">
                <circle cx="90" cy="44" r="30" fill="#ffe0bd" stroke="#6c4d2e" stroke-width="2"/>
                <rect x="78" y="72" width="24" height="16" fill="#ffe0bd"/>
                <rect x="50" y="88" width="80" height="106" rx="22" fill="#ffe0bd" stroke="#6c4d2e" stroke-width="2"/>
                <rect x="26" y="96" width="24" height="82" rx="12" fill="#ffe0bd" stroke="#6c4d2e" stroke-width="2"/>
                <rect x="130" y="96" width="24" height="82" rx="12" fill="#ffe0bd" stroke="#6c4d2e" stroke-width="2"/>
                <rect x="60" y="194" width="24" height="54" rx="10" fill="#ffe0bd" stroke="#6c4d2e" stroke-width="2"/>
                <rect x="96" y="194" width="24" height="54" rx="10" fill="#ffe0bd" stroke="#6c4d2e" stroke-width="2"/>
                <!-- Clickable Organs -->
                <ellipse cx="90" cy="40" rx="19" ry="13" fill="#ff9ebb" stroke="#a62e58" stroke-width="2" style="cursor:pointer" data-organ="brain"/>
                <ellipse cx="72" cy="118" rx="14" ry="20" fill="#ffccd5" stroke="#c2465c" stroke-width="2" style="cursor:pointer" data-organ="lungs"/>
                <ellipse cx="108" cy="118" rx="14" ry="20" fill="#ffccd5" stroke="#c2465c" stroke-width="2" style="cursor:pointer" data-organ="lungs"/>
                <circle cx="94" cy="122" r="10" fill="#e63946" stroke="#7d0e18" stroke-width="2" style="cursor:pointer" data-organ="heart"/>
                <ellipse cx="96" cy="158" rx="16" ry="11" fill="#f4a261" stroke="#9e5010" stroke-width="2" style="cursor:pointer" data-organ="stomach"/>
              </svg>
              <div>
                <h3 style="margin:0 0 8px;color:#174f05;">Find the Body Part!</h3>
                <div class="article-highlight-box" style="font-size:15px;">
                  <strong>Clue:</strong> ${organTarget.clue}
                </div>
                <p style="font-size:13.5px;color:#444;">Click the matching glowing organ on the diagram (or choose below):</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                  ${organs.map(o => `<button class="glossy-btn small" data-organ="${o.id}">${o.name}</button>`).join('')}
                </div>
                ${bodyMsg ? `<p style="font-weight:900;margin-top:12px;">${bodyMsg}</p>` : ''}
              </div>
            </div>
          `}
        </div>
      `;

      el.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; window.audio.click(); draw(); });
      el.querySelectorAll('[data-ptok]').forEach(b => b.onclick = () => { selected = b.dataset.ptok; window.audio.click(); draw(); });
      el.querySelectorAll('[data-slot]').forEach(b => b.onclick = () => {
        const i = Number(b.dataset.slot);
        if (slots[i]) { pool.push(slots[i]); slots[i] = null; }
        if (selected) {
          const found = pool.find(p => p.name === selected);
          if (found) {
            slots[i] = found;
            pool = pool.filter(p => p.name !== selected);
            selected = null;
          }
        }
        window.audio.click();
        draw();
      });
      const chk = el.querySelector('#szCheck');
      if (chk) chk.onclick = () => {
        let right = 0;
        slots.forEach((s, i) => { if (s && s.name === order[i].name) right++; });
        if (right === 8) {
          saveBest('science', 800);
          window.audio.win();
          msg = '🎉 BLAST OFF! All 8 planets are in PERFECT order from the Sun!';
        } else {
          window.audio.wrong();
          msg = `You have ${right} / 8 planets in the right orbit. Hint: My Very Educated Mother Just Served Us Noodles!`;
        }
        draw();
      };
      const rst = el.querySelector('#szReset');
      if (rst) rst.onclick = () => { slots = Array(8).fill(null); pool = shuffle(order); selected = null; msg = ''; window.audio.click(); draw(); };

      el.querySelectorAll('[data-organ]').forEach(oEl => oEl.onclick = () => {
        const pick = oEl.dataset.organ;
        if (pick === organTarget.id) {
          window.audio.correct();
          bodyMsg = `✅ YES! That’s the ${organTarget.name}!`;
          organTarget = organs[Math.floor(Math.random() * organs.length)];
        } else {
          window.audio.wrong();
          bodyMsg = `❌ Nope! That’s the ${organs.find(x => x.id === pick).name}. Try again!`;
        }
        draw();
      });
    }
    draw();
  }

  // ========================================================================
  // 5. WHERE IN THE WORLD? — Map Pins + Flag Match + Capitals Quiz
  // ========================================================================
  function mountWorld(el) {
    let mode = 'flags';
    let score = 0, streak = 0;
    let target = window.ENCARTA_COUNTRIES[Math.floor(Math.random() * window.ENCARTA_COUNTRIES.length)];
    let options = [], msg = '';

    function newQ() {
      target = window.ENCARTA_COUNTRIES[Math.floor(Math.random() * window.ENCARTA_COUNTRIES.length)];
      const others = shuffle(window.ENCARTA_COUNTRIES.filter(c => c.id !== target.id)).slice(0, 3);
      options = shuffle([target, ...others]);
      msg = '';
    }
    newQ();

    function draw() {
      el.innerHTML = `
        <div class="game-arena">
          <div class="mode-tabs">
            <button class="mode-tab ${mode === 'flags' ? 'active' : ''}" data-mode="flags">🚩 Flag Match</button>
            <button class="mode-tab ${mode === 'map' ? 'active' : ''}" data-mode="map">🗺️ Pin on World Map</button>
            <button class="mode-tab ${mode === 'capitals' ? 'active' : ''}" data-mode="capitals">🏛️ Capital Cities</button>
          </div>
          <div class="game-hud">
            <div class="hud-pills">
              <span class="hud-pill">⭐ Score: ${score}</span>
              <span class="hud-pill">🔥 Streak: ${streak}</span>
            </div>
            <span class="hud-pill">🏆 Best: ${getBest('world')}</span>
          </div>
          ${mode === 'flags' ? `
            <div style="text-align:center;">
              <h3 style="margin:0 0 10px;color:#124b94;">Which flag belongs to <span style="background:#ffea3b;padding:2px 10px;border-radius:10px;">${target.name}</span>?</h3>
              <p style="margin:0;font-size:13px;color:#555;">Hint: It’s in ${target.continent} — Capital: ${target.capital}</p>
            </div>
            <div class="flag-grid">
              ${options.map(o => `
                <button class="flag-option" data-fpick="${o.id}">
                  ${window.renderFlagSVG(o.flag, 92, 60)}
                  <span>Click to pick</span>
                </button>
              `).join('')}
            </div>
          ` : mode === 'map' ? `
            <div style="text-align:center;margin-bottom:8px;">
              <strong>Find this country on the world map:</strong>
              <span style="background:#ffea3b;padding:3px 12px;border-radius:12px;font-weight:900;margin-left:6px;">${target.name}</span>
              <span style="margin-left:8px;font-size:12.5px;color:#444;">(Hint: ${target.continent})</span>
            </div>
            <div class="world-map-wrap">
              <svg viewBox="0 0 1000 490" style="width:100%;display:block;">
                ${window.ENCARTA_SVG.worldMapBase()}
                ${window.ENCARTA_COUNTRIES.map(c => `
                  <g class="map-country-pin" data-mpick="${c.id}">
                    <circle cx="${c.x}" cy="${c.y}" r="9" fill="#ffe600" stroke="#a63c00" stroke-width="2.5"/>
                  </g>
                `).join('')}
              </svg>
            </div>
          ` : `
            <div style="text-align:center;">
              <div style="display:flex;justify-content:center;margin-bottom:8px;">${window.renderFlagSVG(target.flag, 96, 62)}</div>
              <h3 style="margin:0 0 12px;">What is the capital city of <strong>${target.name}</strong>?</h3>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:480px;margin:0 auto;">
                ${options.map(o => `<button class="glossy-btn blue" style="justify-content:center;padding:11px;" data-cpick="${o.id}">${o.capital}</button>`).join('')}
              </div>
            </div>
          `}
          ${msg ? `<p style="text-align:center;font-weight:900;margin-top:12px;font-size:15px;">${msg}</p>` : ''}
        </div>
      `;

      const checkPick = (id) => {
        if (id === target.id) {
          streak++; score += 100 + streak * 15; saveBest('world', score);
          window.audio.correct();
          msg = `✅ Correct! ${target.name} — ${target.fact}`;
          setTimeout(() => { newQ(); draw(); }, 1050);
        } else {
          streak = 0; window.audio.wrong();
          const picked = window.ENCARTA_COUNTRIES.find(c => c.id === id);
          msg = `❌ That’s ${picked ? picked.name : 'another spot'}! Look for ${target.name} (${target.continent}).`;
        }
        draw();
      };

      el.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; newQ(); window.audio.click(); draw(); });
      el.querySelectorAll('[data-fpick]').forEach(b => b.onclick = () => checkPick(b.dataset.fpick));
      el.querySelectorAll('[data-mpick]').forEach(b => b.onclick = () => checkPick(b.dataset.mpick));
      el.querySelectorAll('[data-cpick]').forEach(b => b.onclick = () => checkPick(b.dataset.cpick));
    }
    draw();
  }

  // ========================================================================
  // 6. WORD PLAY — Rocket Rescue (Hangman) + Word Scramble
  // ========================================================================
  function mountWordPlay(el) {
    let mode = 'rocket';
    let score = 0, wordObj = null, guessed = new Set(), wrong = 0, scrambled = '', guessInput = '', msg = '';
    const maxWrong = 6;

    function pickWord() {
      wordObj = window.ENCARTA_WORDS[Math.floor(Math.random() * window.ENCARTA_WORDS.length)];
      guessed = new Set();
      wrong = 0;
      guessInput = '';
      msg = '';
      let s = shuffle(wordObj.word.split('')).join('');
      if (s === wordObj.word) s = wordObj.word.split('').reverse().join('');
      scrambled = s;
    }
    pickWord();

    function draw() {
      const letters = wordObj.word.split('');
      const won = letters.every(ch => guessed.has(ch));
      const lost = wrong >= maxWrong;

      el.innerHTML = `
        <div class="game-arena">
          <div class="mode-tabs">
            <button class="mode-tab ${mode === 'rocket' ? 'active' : ''}" data-mode="rocket">🚀 Rocket Rescue (Word Guess)</button>
            <button class="mode-tab ${mode === 'scramble' ? 'active' : ''}" data-mode="scramble">🔤 Word Scramble</button>
          </div>
          <div class="game-hud">
            <div class="hud-pills">
              <span class="hud-pill">⭐ Score: ${score}</span>
              <span class="hud-pill">📚 Topic: ${wordObj.cat}</span>
            </div>
            <span class="hud-pill">🏆 Best: ${getBest('wordplay')}</span>
          </div>
          ${mode === 'rocket' ? `
            <div style="text-align:center;">
              <div style="font-size:15px;font-weight:800;color:#4a3500;background:#fff8b8;display:inline-block;padding:5px 14px;border-radius:14px;border:1.5px solid #f0b000;">
                💡 Clue: ${wordObj.clue}
              </div>
              <div style="font-size:28px;margin:8px 0;">${'🚀'.repeat(Math.max(0, maxWrong - wrong))}${'💨'.repeat(wrong)} <span style="font-size:13px;font-weight:800;color:#555;">(${maxWrong - wrong} fuel left)</span></div>
              <div class="word-display">
                ${letters.map(ch => `<div class="letter-box">${(guessed.has(ch) || lost) ? ch : ''}</div>`).join('')}
              </div>
              ${won ? `<p style="font-weight:900;color:#267800;font-size:16px;">🎉 Woohoo! You solved "${wordObj.word}"! +150 pts!</p><button class="glossy-btn" id="wpNext">Next Word ➡️</button>` :
                lost ? `<p style="font-weight:900;color:#b82214;font-size:16px;">Blast off! The word was "${wordObj.word}".</p><button class="glossy-btn orange" id="wpNext">Try Another Word</button>` :
                `<div class="kbd-grid">
                  ${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(k => {
                    const hit = guessed.has(k) && wordObj.word.includes(k);
                    const miss = guessed.has(k) && !wordObj.word.includes(k);
                    return `<button class="kbd-key ${hit ? 'hit' : ''} ${miss ? 'miss' : ''}" data-key="${k}" ${guessed.has(k) ? 'disabled' : ''}>${k}</button>`;
                  }).join('')}
                </div>`
              }
            </div>
          ` : `
            <div style="text-align:center;">
              <p style="margin:0 0 8px;font-weight:800;color:#1e5405;">Unscramble this ${wordObj.cat} word!</p>
              <div class="word-display">
                ${scrambled.split('').map(ch => `<div class="letter-box" style="background:#e9fccf;">${ch}</div>`).join('')}
              </div>
              <p style="font-size:13.5px;color:#555;">💡 Hint: ${wordObj.clue}</p>
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:12px 0;">
                <input id="wpScrInput" type="text" value="${guessInput}" placeholder="Type word..." style="padding:8px 14px;border:2.5px solid #6bc918;border-radius:18px;font-size:16px;font-weight:800;text-transform:uppercase;text-align:center;outline:none;width:200px;"/>
                <button class="glossy-btn" id="wpScrCheck">Check!</button>
                <button class="glossy-btn small orange" id="wpScrShuffle">Shuffle</button>
              </div>
              ${msg ? `<p style="font-weight:900;font-size:15px;">${msg}</p>` : ''}
              <button class="glossy-btn small" id="wpNext">New Word ➡️</button>
            </div>
          `}
        </div>
      `;

      el.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; pickWord(); window.audio.click(); draw(); });
      el.querySelectorAll('[data-key]').forEach(b => b.onclick = () => {
        const k = b.dataset.key;
        guessed.add(k);
        if (wordObj.word.includes(k)) {
          window.audio.correct();
          if (wordObj.word.split('').every(ch => guessed.has(ch))) {
            score += 150; saveBest('wordplay', score); window.audio.win();
          }
        } else {
          wrong++; window.audio.wrong();
        }
        draw();
      });
      const nxt = el.querySelector('#wpNext');
      if (nxt) nxt.onclick = () => { pickWord(); window.audio.click(); draw(); };
      const scSh = el.querySelector('#wpScrShuffle');
      if (scSh) scSh.onclick = () => { scrambled = shuffle(scrambled.split('')).join(''); window.audio.click(); draw(); };
      const scIn = el.querySelector('#wpScrInput');
      if (scIn) scIn.oninput = (e) => { guessInput = e.target.value; };
      const scChk = el.querySelector('#wpScrCheck');
      if (scChk) scChk.onclick = () => {
        if (guessInput.trim().toUpperCase() === wordObj.word) {
          score += 120; saveBest('wordplay', score); window.audio.win();
          msg = `🎉 AWESOME! "${wordObj.word}" is right! +120 pts!`;
        } else {
          window.audio.wrong();
          msg = '❌ Not quite yet — try shuffling the letters!';
        }
        draw();
      };
    }
    draw();
  }

  // ========================================================================
  // 7. ICKY AND SCARY PICTURES — Interactive Gross-Science Specimen Lab
  // ========================================================================
  function mountIcky(el) {
    let mode = 'gallery';
    let quizItem = window.ENCARTA_ICKY[Math.floor(Math.random() * window.ENCARTA_ICKY.length)];
    let qOpts = shuffle([quizItem, ...shuffle(window.ENCARTA_ICKY.filter(x => x.id !== quizItem.id)).slice(0, 3)]);
    let qMsg = '';

    function draw() {
      el.innerHTML = `
        <div class="game-arena" style="background:linear-gradient(180deg,#1a2212,#12180c);color:#e9ffcb;border-color:#a2f028;">
          <div class="mode-tabs">
            <button class="mode-tab ${mode === 'gallery' ? 'active' : ''}" data-mode="gallery">🦠 Specimen Gallery</button>
            <button class="mode-tab ${mode === 'quiz' ? 'active' : ''}" data-mode="quiz">🔍 Mystery Close-Up Quiz</button>
          </div>
          ${mode === 'gallery' ? `
            <p style="margin:0 0 12px;color:#d6f5a3;">Click any creepy-crawly or slimy wonder to zoom in under the microscope and hear an <strong>EWW reaction</strong>!</p>
            <div class="icky-grid">
              ${window.ENCARTA_ICKY.map(item => `
                <div class="icky-card" data-icky="${item.id}">
                  <div style="font-size:11px;font-weight:800;color:#b8ff42;">${item.tag}</div>
                  <div class="icky-specimen">${item.emoji}</div>
                  <div style="font-weight:900;font-size:16px;">${item.name}</div>
                  <div class="eww-meter"><div class="eww-fill" style="width:${item.eww}%"></div></div>
                  <div style="font-size:11.5px;color:#c8e09e;">Eww Factor: ${item.eww}%</div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div style="text-align:center;padding:10px;">
              <h3 style="margin:0 0 10px;color:#cfff66;">🔍 Mystery Specimen! Which creature has this trait?</h3>
              <div style="font-size:15px;background:#263616;display:inline-block;padding:8px 18px;border-radius:14px;border:2px solid #8ce622;margin-bottom:12px;">
                "${quizItem.closeup}"
              </div>
              <div style="font-size:86px;filter:blur(5px) brightness(0.35);transition:filter 0.3s;" id="ickyBlur">${quizItem.emoji}</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:460px;margin:14px auto;">
                ${qOpts.map(o => `<button class="glossy-btn" style="justify-content:center;" data-iq="${o.id}">${o.name}</button>`).join('')}
              </div>
              ${qMsg ? `<p style="font-weight:900;font-size:15px;">${qMsg}</p>` : ''}
            </div>
          `}
        </div>
      `;

      el.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { mode = b.dataset.mode; window.audio.click(); draw(); });
      el.querySelectorAll('[data-icky]').forEach(card => card.onclick = () => {
        const it = window.ENCARTA_ICKY.find(x => x.id === card.dataset.icky);
        window.audio.eww();
        window.app.showModal(`🔬 Microscope View: ${it.name}`, `
          <div style="text-align:center;">
            <div style="font-size:90px;">${it.emoji}</div>
            <div style="display:inline-block;background:#283b12;color:#b8ff42;font-weight:800;padding:3px 12px;border-radius:12px;margin-bottom:8px;">Eww Factor: ${it.eww}% — ${it.tag}</div>
            <p style="font-size:14.5px;text-align:left;">${it.fact}</p>
          </div>
        `);
      });
      el.querySelectorAll('[data-iq]').forEach(btn => btn.onclick = () => {
        const blur = el.querySelector('#ickyBlur');
        if (blur) blur.style.filter = 'none';
        if (btn.dataset.iq === quizItem.id) {
          window.audio.correct();
          qMsg = `✅ YES! It’s the ${quizItem.name}! ${quizItem.fact}`;
          setTimeout(() => {
            quizItem = window.ENCARTA_ICKY[Math.floor(Math.random() * window.ENCARTA_ICKY.length)];
            qOpts = shuffle([quizItem, ...shuffle(window.ENCARTA_ICKY.filter(x => x.id !== quizItem.id)).slice(0, 3)]);
            qMsg = '';
            draw();
          }, 1900);
        } else {
          window.audio.wrong();
          qMsg = '❌ Not quite! Look closer and guess again!';
        }
        draw();
      });
    }
    draw();
  }

  // ========================================================================
  // 8. VIDEO VAULT — 4 Live Playable HTML5 Canvas Interactive Animations!
  // ========================================================================
  function mountVideoVault(el) {
    let demo = 'volcano';
    let playing = true;
    let param = 60;
    let t = 0;
    let rafId = null;

    const demos = [
      { id: 'volcano', title: '🌋 How a Volcano Erupts', slider: 'Magma Pressure', narration: 'Deep underground, super-hot magma builds pressure until it bursts through the volcano vent as glowing lava and ash!' },
      { id: 'water', title: '💧 The Water Cycle', slider: 'Sunlight Heat', narration: 'Sunlight evaporates ocean water into vapor, which cools into fluffy clouds and falls back to Earth as rain!' },
      { id: 'orbit', title: '🪐 Solar System Orbits', slider: 'Orbit Speed', narration: 'Gravity pulls planets around the Sun! Inner planets like Mercury zoom fast, while outer planets take longer.' },
      { id: 'sound', title: '🎵 Sound Waves Lab', slider: 'Pitch Frequency', narration: 'Fast sound wave vibrations create high-pitched notes, while slower waves create deep low sounds!' }
    ];

    function stopAnim() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    }

    function drawFrame(canvas) {
      const ctx = canvas.getContext('2d');
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      if (demo === 'volcano') {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#1e3557'); g.addColorStop(1, '#57362b');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        // Ash cloud particles
        const puffs = Math.floor(8 + param / 8);
        for (let i = 0; i < puffs; i++) {
          const rise = ((t * (1.2 + param / 60) + i * 24) % 150);
          ctx.fillStyle = `rgba(90,90,98,${Math.max(0.05, 0.7 - rise / 200)})`;
          ctx.beginPath();
          ctx.arc(W / 2 + Math.sin(t / 15 + i) * (rise * 0.42), 115 - rise, 16 + rise * 0.25, 0, Math.PI * 2);
          ctx.fill();
        }
        // Volcano cone
        ctx.fillStyle = '#473028';
        ctx.beginPath(); ctx.moveTo(W / 2 - 190, H); ctx.lineTo(W / 2 - 36, 118); ctx.lineTo(W / 2 + 36, 118); ctx.lineTo(W / 2 + 190, H); ctx.fill();
        // Magma shaft
        ctx.fillStyle = '#ff4e00';
        ctx.beginPath(); ctx.moveTo(W / 2 - 18, H); ctx.lineTo(W / 2 - 14, 118); ctx.lineTo(W / 2 + 14, 118); ctx.lineTo(W / 2 + 18, H); ctx.fill();
        // Erupting lava sparks
        const sparks = Math.floor(10 + param / 4);
        for (let i = 0; i < sparks; i++) {
          const life = ((t * 1.6 + i * 17) % 100) / 100;
          const dir = (i % 2 === 0 ? 1 : -1) * ((i * 37 % 75) + 12);
          const x = W / 2 + dir * life * 1.9;
          const y = 118 - Math.sin(life * Math.PI) * (50 + param * 0.9) + life * life * 90;
          ctx.fillStyle = life < 0.4 ? '#fff266' : '#ff5200';
          ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#fff'; ctx.font = 'bold 14px Trebuchet MS';
        ctx.fillText('Pressure: ' + param + '% — Magma rises & erupts as LAVA!', 16, 26);
      } else if (demo === 'water') {
        ctx.fillStyle = '#6ec6ff'; ctx.fillRect(0, 0, W, H);
        // Sun
        ctx.fillStyle = '#ffea00'; ctx.beginPath(); ctx.arc(85, 62, 26 + param * 0.14, 0, Math.PI * 2); ctx.fill();
        // Ocean
        ctx.fillStyle = '#1565c0'; ctx.fillRect(0, 210, W, 90);
        // Mountain
        ctx.fillStyle = '#5c9c33'; ctx.beginPath(); ctx.moveTo(420, 210); ctx.lineTo(570, 95); ctx.lineTo(W, 210); ctx.fill();
        // Evaporation rising arrows
        for (let i = 0; i < 6; i++) {
          const y = 205 - ((t * (0.8 + param / 80) + i * 24) % 115);
          ctx.fillStyle = 'rgba(255,255,255,0.75)';
          ctx.beginPath(); ctx.arc(110 + i * 44, y, 6, 0, Math.PI * 2); ctx.fill();
        }
        // Cloud
        const cx = 360 + Math.sin(t / 70) * 90;
        ctx.fillStyle = '#ffffff';
        [[-30, 0, 26], [0, -14, 34], [34, 0, 28]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(cx + dx, 76 + dy, r, 0, Math.PI * 2); ctx.fill(); });
        // Rain
        ctx.strokeStyle = '#d4f1ff'; ctx.lineWidth = 2.5;
        for (let i = 0; i < 9; i++) {
          const ry = 100 + ((t * 2.8 + i * 19) % 110);
          ctx.beginPath(); ctx.moveTo(cx - 32 + i * 8, ry); ctx.lineTo(cx - 36 + i * 8, ry + 11); ctx.stroke();
        }
        ctx.fillStyle = '#0e325c'; ctx.font = 'bold 14px Trebuchet MS';
        ctx.fillText('Evaporation → Condensation → Precipitation → Collection', 16, H - 14);
      } else if (demo === 'orbit') {
        ctx.fillStyle = '#070f21'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#ffda29'; ctx.beginPath(); ctx.arc(W / 2, H / 2, 22, 0, Math.PI * 2); ctx.fill();
        const planets = [
          { r: 44, s: 0.045, c: '#bdbdbd', sz: 4 },
          { r: 66, s: 0.032, c: '#f0b860', sz: 6 },
          { r: 92, s: 0.022, c: '#3b82f6', sz: 7 },
          { r: 118, s: 0.015, c: '#ef4444', sz: 5.5 },
          { r: 152, s: 0.009, c: '#e09952', sz: 11 }
        ];
        planets.forEach(p => {
          ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.ellipse(W / 2, H / 2, p.r * 1.45, p.r * 0.78, 0, 0, Math.PI * 2); ctx.stroke();
          const a = t * p.s * (0.4 + param / 50);
          const x = W / 2 + Math.cos(a) * p.r * 1.45;
          const y = H / 2 + Math.sin(a) * p.r * 0.78;
          ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(x, y, p.sz, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = '#d7e8ff'; ctx.font = 'bold 13px Trebuchet MS';
        ctx.fillText('Speed: ' + param + '% — Inner planets orbit faster than outer planets!', 16, 24);
      } else {
        ctx.fillStyle = '#0e1d2f'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#92f028'; ctx.lineWidth = 3.5;
        ctx.beginPath();
        const freq = 0.015 + param * 0.0012;
        for (let x = 0; x < W; x += 4) {
          const y = H / 2 + Math.sin(x * freq + t * 0.14) * 68;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 14px Trebuchet MS';
        ctx.fillText(`Pitch: ${Math.round(180 + param * 6)} Hz — Higher frequency = tighter waves!`, 16, 28);
      }
    }

    function draw() {
      stopAnim();
      const cur = demos.find(d => d.id === demo);
      el.innerHTML = `
        <div class="game-arena">
          <div class="mode-tabs">
            ${demos.map(d => `<button class="mode-tab ${demo === d.id ? 'active' : ''}" data-demo="${d.id}">${d.title}</button>`).join('')}
          </div>
          <div class="vault-stage">
            <canvas class="vault-canvas" id="vaultCanvas" width="760" height="290"></canvas>
            <div class="vault-controls">
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <button class="glossy-btn small" id="vvPlay">${playing ? '⏸ Pause' : '▶ Play'}</button>
                <button class="glossy-btn small orange" id="vvNarrate">🔊 Read Explanation</button>
                ${demo === 'sound' ? `<button class="glossy-btn small blue" id="vvBeep">🎵 Play Tone</button>` : ''}
              </div>
              <label style="font-size:12.5px;font-weight:700;display:flex;align-items:center;gap:8px;">
                ${cur.slider}: <input type="range" id="vvSlider" min="10" max="100" value="${param}" />
              </label>
            </div>
          </div>
          <p style="margin:10px 0 0;font-size:13.5px;color:#2f4c15;"><strong>Narrator:</strong> ${cur.narration}</p>
        </div>
      `;

      const canvas = el.querySelector('#vaultCanvas');
      const loop = () => {
        if (!el.querySelector('#vaultCanvas')) return;
        if (playing) t++;
        drawFrame(canvas);
        rafId = requestAnimationFrame(loop);
      };
      loop();

      el.querySelectorAll('[data-demo]').forEach(b => b.onclick = () => { demo = b.dataset.demo; t = 0; window.audio.click(); draw(); });
      el.querySelector('#vvPlay').onclick = () => { playing = !playing; el.querySelector('#vvPlay').textContent = playing ? '⏸ Pause' : '▶ Play'; };
      el.querySelector('#vvSlider').oninput = (e) => { param = Number(e.target.value); };
      el.querySelector('#vvNarrate').onclick = () => { window.audio.speak(cur.narration); };
      const beep = el.querySelector('#vvBeep');
      if (beep) beep.onclick = () => { window.audio.playFreq(180 + param * 6, 0.55, 'sine'); };
    }
    draw();
    setCleanup(stopAnim);
  }

  // ========================================================================
  // 9. TOTALLY TOUGH TRIVIA — 10-Question Challenge with 50/50 Lifeline!
  // ========================================================================
  function mountTrivia(el) {
    let qs = shuffle(window.ENCARTA_TRIVIA).slice(0, 10);
    let idx = 0, score = 0, used5050 = false, hiddenOpts = new Set(), picked = null;

    function draw() {
      if (idx >= qs.length) {
        saveBest('trivia', score);
        el.innerHTML = `
          <div class="game-arena" style="text-align:center;padding:28px;">
            <div style="font-size:62px;">🏆🎓🌟</div>
            <h2 style="margin:6px 0;color:#1a5204;">Encarta Kids Quiz Champion!</h2>
            <p style="font-size:18px;font-weight:900;">Final Score: ${score} / 1000 pts</p>
            <p style="color:#555;">High Score: ${getBest('trivia')} pts</p>
            <button class="glossy-btn" id="ttRestart">🔄 Play New 10-Question Quiz</button>
          </div>
        `;
        el.querySelector('#ttRestart').onclick = () => { qs = shuffle(window.ENCARTA_TRIVIA).slice(0, 10); idx = 0; score = 0; used5050 = false; hiddenOpts = new Set(); picked = null; window.audio.home(); draw(); };
        return;
      }

      const q = qs[idx];
      el.innerHTML = `
        <div class="game-arena">
          <div class="game-hud">
            <div class="hud-pills">
              <span class="hud-pill">❓ Question ${idx + 1} / 10</span>
              <span class="hud-pill">⭐ Score: ${score}</span>
              <span class="hud-pill">📚 ${q.cat}</span>
            </div>
            <button class="glossy-btn small orange" id="tt5050" ${used5050 || picked !== null ? 'disabled' : ''}>🎯 50/50 Lifeline</button>
          </div>
          <h2 style="margin:8px 0 14px;color:#1c3d05;font-size:20px;">${q.q}</h2>
          <div>
            ${q.options.map((opt, i) => {
              if (hiddenOpts.has(i)) return '';
              let cls = 'quiz-choice';
              if (picked !== null) {
                if (i === q.a) cls += ' correct';
                else if (i === picked) cls += ' wrong';
              }
              return `<button class="${cls}" data-tq="${i}" ${picked !== null ? 'disabled' : ''}>${String.fromCharCode(65 + i)}. ${opt}</button>`;
            }).join('')}
          </div>
          ${picked !== null ? `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;flex-wrap:wrap;gap:10px;">
              <strong style="color:${picked === q.a ? '#257500' : '#b82112'};">${picked === q.a ? '✅ Brilliant! +100 pts!' : '❌ Good try! The green answer is right.'}</strong>
              <button class="glossy-btn" id="ttNext">Next Question ➡️</button>
            </div>
          ` : ''}
        </div>
      `;

      const lf = el.querySelector('#tt5050');
      if (lf) lf.onclick = () => {
        used5050 = true;
        const wrongs = [0, 1, 2, 3].filter(i => i !== q.a);
        shuffle(wrongs).slice(0, 2).forEach(i => hiddenOpts.add(i));
        window.audio.click();
        draw();
      };
      el.querySelectorAll('[data-tq]').forEach(b => b.onclick = () => {
        picked = Number(b.dataset.tq);
        if (picked === q.a) { score += 100; window.audio.correct(); }
        else window.audio.wrong();
        draw();
      });
      const nxt = el.querySelector('#ttNext');
      if (nxt) nxt.onclick = () => { idx++; picked = null; hiddenOpts = new Set(); window.audio.click(); draw(); };
    }
    draw();
  }

  return {
    list: [
      { id: 'mindmaze', title: 'MindMaze Castle', icon: '🏰', badge: 'CLASSIC Ctrl+Z', featured: true, desc: 'Explore the medieval castle maze! Answer timed trivia doors and burn matches to find the Golden Stairs.', bestKey: 'mindmaze' },
      { id: 'critter', title: 'Critter Corner', icon: '🐾', badge: '2 Modes', desc: 'Play Animal Habitat Pads and Animal Memory Match (Concentration) with wildlife clues!', bestKey: 'critter' },
      { id: 'backintime', title: 'Back in Time', icon: '⏳', badge: 'History', desc: 'Put historic discoveries and inventions in chronological order from T. rex to Encarta!', bestKey: 'backintime' },
      { id: 'grabbag', title: 'Grab Bag: What Time Is It?', icon: '🕒', badge: '3 Modes', desc: 'Read analog clocks, set the clock hands yourself, and compare live world time zones!', bestKey: 'grabbag' },
      { id: 'science', title: 'Science Zone', icon: '🪐', badge: '2 Labs', desc: 'Build the Solar System in planet order and explore the clickable Human Body diagram!', bestKey: 'science' },
      { id: 'world', title: 'Where in the World?', icon: '🌍', badge: '3 Modes', desc: 'Flag Match, World Map Pin Challenge, and Capital Cities across every continent!', bestKey: 'world' },
      { id: 'wordplay', title: 'Word Play', icon: '🚀', badge: '2 Games', desc: 'Save the rocket in Rocket Rescue word guessing or beat the clock in Word Scramble!', bestKey: 'wordplay' },
      { id: 'icky', title: 'Icky & Scary Pictures', icon: '🪲', badge: 'Microscope', desc: 'Zoom in on gross & awesome creatures with Eww meters and the Mystery Close-Up Quiz!', bestKey: null },
      { id: 'video', title: 'Video Vault', icon: '🎬', badge: '4 Live Demos', desc: 'Interactive animated demos: Volcano Eruption, Water Cycle, Orbits & Sound Waves!', bestKey: null },
      { id: 'trivia', title: 'Totally Tough Trivia', icon: '🏆', badge: 'Lifeline', desc: '10-question rapid-fire challenge across every school subject with a 50/50 lifeline!', bestKey: 'trivia' }
    ],
    mount(id, el) {
      setCleanup(null);
      window.ENCARTA_MINDMAZE.destroy();
      const map = {
        mindmaze: (e) => { window.ENCARTA_MINDMAZE.mount(e); setCleanup(() => window.ENCARTA_MINDMAZE.destroy()); },
        critter: mountCritter,
        backintime: mountBackInTime,
        grabbag: mountGrabBag,
        science: mountScienceZone,
        world: mountWorld,
        wordplay: mountWordPlay,
        icky: mountIcky,
        video: mountVideoVault,
        trivia: mountTrivia
      };
      if (map[id]) map[id](el);
    },
    destroy() {
      setCleanup(null);
      window.ENCARTA_MINDMAZE.destroy();
    },
    getBest
  };
})();
