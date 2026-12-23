// ==========================================================================
// Encarta MindMaze — Classic Castle Trivia Adventure (Ctrl+Z Easter Egg!)
// Multi-floor connected maze, timed trivia doors, 5 burnable matches/torches,
// BFS path reveal to Stairs, Encarta article lookup, and high scores!
// ==========================================================================

window.ENCARTA_MINDMAZE = (function () {
  const GRID = 6;
  const NPC_LIST = [
    { icon: '🧙‍♂️', name: 'Merlin the Librarian', line: 'Answer swiftly to earn a speed bonus! Burn a match if you lose the trail to the golden stairs.' },
    { icon: '🃏', name: 'Jester Barnaby', line: 'Ha-ha! One door hides wisdom, another hides more stairs! Click "Read Article" if you need a clue!' },
    { icon: '🛡️', name: 'Sir Cedric', line: 'Stand tall, scholar! Every room you unlock pushes back King Miser’s silly curse.' },
    { icon: '🦉', name: 'Professor Hoot', line: 'Hoo-hoo! Check the mini-map on the right to see where you have already explored.' }
  ];

  let state = null;
  let timerId = null;

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function idx(r, c) { return r * GRID + c; }

  // Build a connected maze floor with guaranteed path from (0,0) to (GRID-1, GRID-1)
  function generateFloor(floorNum) {
    const rooms = Array.from({ length: GRID * GRID }, (_, i) => ({
      r: Math.floor(i / GRID),
      c: i % GRID,
      doors: { N: false, E: false, S: false, W: false },
      visited: false,
      npc: Math.random() < 0.45 ? NPC_LIST[Math.floor(Math.random() * NPC_LIST.length)] : null
    }));

    // Randomized DFS spanning tree
    const stack = [[0, 0]];
    const seen = new Set([0]);
    const dirs = [
      { d: 'N', opp: 'S', dr: -1, dc: 0 },
      { d: 'E', opp: 'W', dr: 0, dc: 1 },
      { d: 'S', opp: 'N', dr: 1, dc: 0 },
      { d: 'W', opp: 'E', dr: 0, dc: -1 }
    ];

    while (stack.length) {
      const [r, c] = stack[stack.length - 1];
      const neighbors = dirs
        .map(dir => ({ ...dir, nr: r + dir.dr, nc: c + dir.dc }))
        .filter(n => n.nr >= 0 && n.nr < GRID && n.nc >= 0 && n.nc < GRID && !seen.has(idx(n.nr, n.nc)));

      if (!neighbors.length) {
        stack.pop();
        continue;
      }
      const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
      rooms[idx(r, c)].doors[pick.d] = true;
      rooms[idx(pick.nr, pick.nc)].doors[pick.opp] = true;
      seen.add(idx(pick.nr, pick.nc));
      stack.push([pick.nr, pick.nc]);
    }

    // Add a few extra loops so exploration feels lively
    for (let k = 0; k < 6; k++) {
      const r = Math.floor(Math.random() * GRID);
      const c = Math.floor(Math.random() * GRID);
      const pick = dirs[Math.floor(Math.random() * dirs.length)];
      const nr = r + pick.dr, nc = c + pick.dc;
      if (nr >= 0 && nr < GRID && nc >= 0 && nc < GRID) {
        rooms[idx(r, c)].doors[pick.d] = true;
        rooms[idx(nr, nc)].doors[pick.opp] = true;
      }
    }

    rooms[0].visited = true;
    const stairsR = GRID - 1 - (Math.random() < 0.35 ? 1 : 0);
    const stairsC = GRID - 1 - (Math.random() < 0.35 ? 1 : 0);
    return {
      floorNum,
      rooms,
      stairsIdx: idx(stairsR, stairsC),
      r: 0,
      c: 0
    };
  }

  // BFS shortest path from current room to stairs
  function findShortestPath(floor) {
    const start = idx(floor.r, floor.c);
    const goal = floor.stairsIdx;
    const q = [[start]];
    const vis = new Set([start]);
    const dirMap = { N: [-1, 0], E: [0, 1], S: [1, 0], W: [0, -1] };

    while (q.length) {
      const path = q.shift();
      const cur = path[path.length - 1];
      if (cur === goal) return path;
      const room = floor.rooms[cur];
      for (const [d, [dr, dc]] of Object.entries(dirMap)) {
        if (!room.doors[d]) continue;
        const ni = idx(room.r + dr, room.c + dc);
        if (!vis.has(ni)) {
          vis.add(ni);
          q.push([...path, ni]);
        }
      }
    }
    return [];
  }

  function nextQuestion() {
    const pool = window.ENCARTA_TRIVIA;
    const available = pool.filter((_, i) => !state.usedQ.has(i));
    if (!available.length) state.usedQ.clear();
    let tries = 0;
    let qi = Math.floor(Math.random() * pool.length);
    while (state.usedQ.has(qi) && tries++ < 80) {
      qi = Math.floor(Math.random() * pool.length);
    }
    state.usedQ.add(qi);
    return pool[qi];
  }

  function newGame() {
    stopTimer();
    state = {
      floor: generateFloor(1),
      maxFloors: 3,
      score: 0,
      matches: 5,
      streak: 0,
      usedQ: new Set(),
      revealedPath: new Set(),
      pendingDoor: null,
      activeQ: null,
      qTime: 25,
      qFeedback: null,
      won: false,
      narrator: 'Welcome to Encarta MindMaze! Choose a castle door, answer trivia to unlock it, and reach the Golden Stairs (⭐) on all 3 floors!'
    };
  }

  function render(container) {
    if (!state) newGame();
    const fl = state.floor;
    const curIdx = idx(fl.r, fl.c);
    const room = fl.rooms[curIdx];
    const best = Number(localStorage.getItem('encarta_best_mindmaze') || 0);

    const doorButtons = [
      { dir: 'N', label: '⬆️ North Door' },
      { dir: 'W', label: '⬅️ West Door' },
      { dir: 'E', label: '➡️ East Door' },
      { dir: 'S', label: '⬇️ South Door' }
    ];

    const minimapHTML = fl.rooms.map((rm, i) => {
      const classes = ['mm-cell'];
      if (rm.visited) classes.push('visited');
      if (state.revealedPath.has(i)) classes.push('path');
      if (i === fl.stairsIdx) classes.push('stairs');
      if (i === curIdx) classes.push('current');
      let sym = '';
      if (i === curIdx) sym = '🙂';
      else if (i === fl.stairsIdx) sym = '⭐';
      else if (state.revealedPath.has(i)) sym = '•';
      return `<div class="${classes.join(' ')}" title="Room ${rm.r+1},${rm.c+1}">${sym}</div>`;
    }).join('');

    const matchesHTML = Array.from({ length: 5 }).map((_, i) => {
      const avail = i < state.matches;
      return `<button class="match-stick ${avail ? '' : 'used'}" data-match="${i}" ${avail ? '' : 'disabled'} title="${avail ? 'Burn a Match to illuminate the path to the Stairs!' : 'Match already used'}"></button>`;
    }).join('');

    let overlayHTML = '';
    if (state.won) {
      overlayHTML = `
        <div class="mindmaze-question-overlay" style="text-align:center;justify-content:center;gap:12px;">
          <div style="font-size:58px;">👑🏆✨</div>
          <h2 style="margin:0;color:#4a1d8f;">Huzzah! You Broke the Castle Curse!</h2>
          <p style="margin:0;font-size:15px;">You conquered all <strong>${state.maxFloors} floors</strong> of Encarta MindMaze!</p>
          <p style="margin:0;font-size:20px;font-weight:900;color:#2e7d00;">Final Score: ${state.score} pts</p>
          <p style="margin:0;font-size:13px;color:#555;">Best Ever: ${Math.max(best, state.score)} pts</p>
          <div style="display:flex;gap:10px;justify-content:center;margin-top:6px;">
            <button class="glossy-btn purple" id="mmPlayAgain">🔄 Play Again</button>
            <button class="glossy-btn" id="mmBackHub">🎮 Games Hub</button>
          </div>
        </div>
      `;
    } else if (state.activeQ) {
      const q = state.activeQ;
      const art = window.ENCARTA_ARTICLES.find(a => a.id === q.articleId);
      overlayHTML = `
        <div class="mindmaze-question-overlay">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;">
              <span style="background:#54289e;color:#ffe970;font-size:12px;font-weight:800;padding:3px 10px;border-radius:12px;">${q.cat} Trivia Door</span>
              <span style="font-weight:900;font-size:15px;color:${state.qTime <= 7 ? '#cc1f00' : '#2f5f06'};" id="mmTimerText">⏱️ ${state.qTime}s</span>
            </div>
            <h3 style="margin:4px 0 10px;font-size:18px;color:#1d1500;">${q.q}</h3>
            <div id="mmChoices">
              ${q.options.map((opt, idxOpt) => {
                let cls = 'quiz-choice';
                let dis = '';
                if (state.qFeedback) {
                  dis = 'disabled';
                  if (idxOpt === q.a) cls += ' correct';
                  else if (idxOpt === state.qFeedback.picked) cls += ' wrong';
                }
                return `<button class="${cls}" data-opt="${idxOpt}" ${dis}>${String.fromCharCode(65 + idxOpt)}. ${opt}</button>`;
              }).join('')}
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:10px;padding-top:8px;border-top:1px dashed #b9d98c;">
            ${art ? `<button class="glossy-btn small orange" id="mmReadClue">📖 Clue: Look up "${art.title}"</button>` : '<span></span>'}
            ${state.qFeedback ? `<span style="font-weight:900;color:${state.qFeedback.ok ? '#267800' : '#b8210f'};">${state.qFeedback.msg}</span>` : `<button class="glossy-btn small" id="mmCancelDoor">Cancel</button>`}
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="mindmaze-shell">
        <div class="mindmaze-top">
          <span>🏰 MindMaze — Floor ${fl.floorNum} of ${state.maxFloors}</span>
          <span>⭐ Score: ${state.score}</span>
          <span>🔥 Streak: ${state.streak}</span>
          <span>🏆 Best: ${Math.max(best, state.score)}</span>
        </div>
        <div class="mindmaze-layout">
          <div class="mindmaze-view">
            ${window.ENCARTA_SVG.mindMazeHall()}
            ${overlayHTML}
            <div class="mindmaze-narrator">
              ${room.npc && !state.activeQ ? `<strong>${room.npc.icon} ${room.npc.name}:</strong> ` : '<strong>🏰 Guide:</strong> '}
              ${state.narrator}
            </div>
            <div class="mindmaze-door-overlay">
              ${doorButtons.map(b => {
                const open = room.doors[b.dir];
                return `<button class="door-btn" data-door="${b.dir}" ${(!open || state.activeQ || state.won) ? 'disabled' : ''}>${b.label}</button>`;
              }).join('')}
            </div>
          </div>
          <aside class="mindmaze-side">
            <div style="font-weight:800;font-size:13px;color:#ffe675;text-align:center;">🗺️ Castle Map (Floor ${fl.floorNum})</div>
            <div class="minimap-grid">${minimapHTML}</div>
            <div style="font-size:11.5px;color:#d6c6f5;text-align:center;line-height:1.45;">
              <div>🙂 You are here</div>
              <div>⭐ Golden Stairs</div>
              <div>• Lit Match Path</div>
            </div>
            <button class="glossy-btn small orange" id="mmRestart" style="margin-top:auto;">🔄 New Maze</button>
          </aside>
        </div>
        <div class="matches-bar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span style="font-weight:800;font-size:13px;color:#ffe675;">🔥 Matches Left (${state.matches}):</span>
            <div style="display:flex;gap:8px;">${matchesHTML}</div>
          </div>
          <span style="font-size:12px;color:#decfff;">Click a glowing match to briefly light the shortest path to the ⭐ stairs!</span>
        </div>
      </div>
    `;

    // Bind events
    container.querySelectorAll('[data-door]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dir = btn.dataset.door;
        window.audio.click();
        state.pendingDoor = dir;
        state.activeQ = nextQuestion();
        state.qFeedback = null;
        state.qTime = 25;
        startQTimer(container);
        render(container);
      });
    });

    container.querySelectorAll('[data-opt]').forEach(btn => {
      btn.addEventListener('click', () => handleAnswer(Number(btn.dataset.opt), container));
    });

    container.querySelectorAll('[data-match]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.matches <= 0 || state.won) return;
        state.matches--;
        const p = findShortestPath(state.floor);
        state.revealedPath = new Set(p);
        state.narrator = 'Your match flares bright! Follow the glowing golden dots on the mini-map to the Stairs!';
        window.audio.torch();
        render(container);
        setTimeout(() => {
          if (state) {
            state.revealedPath.clear();
            const mapAlive = container.querySelector('.minimap-grid');
            if (mapAlive) render(container);
          }
        }, 7000);
      });
    });

    const cancel = container.querySelector('#mmCancelDoor');
    if (cancel) cancel.addEventListener('click', () => {
      stopTimer();
      state.activeQ = null;
      state.pendingDoor = null;
      render(container);
    });

    const readClue = container.querySelector('#mmReadClue');
    if (readClue) readClue.addEventListener('click', () => {
      const art = window.ENCARTA_ARTICLES.find(a => a.id === state.activeQ.articleId);
      if (art) {
        window.app.showModal(`📖 Encarta Quick Lookup: ${art.title}`, `
          <div style="font-size:14px;line-height:1.6;">
            <p><strong>${art.emoji} ${art.title}</strong> — ${art.summary}</p>
            <p>${art.body[0]}</p>
            <div class="article-highlight-box"><strong>Did you know?</strong> ${art.didYouKnow}</div>
          </div>
        `);
      }
    });

    const restart = container.querySelector('#mmRestart');
    if (restart) restart.addEventListener('click', () => { newGame(); window.audio.click(); render(container); });
    const playAgain = container.querySelector('#mmPlayAgain');
    if (playAgain) playAgain.addEventListener('click', () => { newGame(); window.audio.home(); render(container); });
    const backHub = container.querySelector('#mmBackHub');
    if (backHub) backHub.addEventListener('click', () => window.app.navigate({ type: 'games' }));
  }

  function startQTimer(container) {
    stopTimer();
    timerId = setInterval(() => {
      if (!state || !state.activeQ || state.qFeedback) { stopTimer(); return; }
      state.qTime--;
      const el = container.querySelector('#mmTimerText');
      if (el) {
        el.textContent = `⏱️ ${state.qTime}s`;
        if (state.qTime <= 7) el.style.color = '#cc1f00';
      }
      if (state.qTime <= 0) {
        handleAnswer(-1, container);
      }
    }, 1000);
  }

  function handleAnswer(picked, container) {
    stopTimer();
    const q = state.activeQ;
    const ok = picked === q.a;
    if (ok) {
      const bonus = 100 + state.qTime * 4 + state.streak * 20;
      state.score += bonus;
      state.streak++;
      state.qFeedback = { ok: true, picked, msg: `✅ Door Unlocked! +${bonus} pts!` };
      window.audio.doorOpen();
      saveBest(state.score);
    } else {
      state.streak = 0;
      state.qFeedback = { ok: false, picked, msg: picked === -1 ? '⏰ Time’s up! Door stays shut.' : '❌ Not quite! Try another door or try again!' };
      window.audio.wrong();
    }
    render(container);

    setTimeout(() => {
      if (!state || !state.activeQ) return;
      if (ok && state.pendingDoor) {
        const dirMap = { N: [-1, 0], E: [0, 1], S: [1, 0], W: [0, -1] };
        const [dr, dc] = dirMap[state.pendingDoor];
        state.floor.r += dr;
        state.floor.c += dc;
        const ni = idx(state.floor.r, state.floor.c);
        state.floor.rooms[ni].visited = true;

        if (ni === state.floor.stairsIdx) {
          if (state.floor.floorNum >= state.maxFloors) {
            state.won = true;
            state.score += 500;
            saveBest(state.score);
            window.audio.win();
          } else {
            const nextF = state.floor.floorNum + 1;
            state.score += 250;
            state.matches = Math.min(5, state.matches + 1);
            state.floor = generateFloor(nextF);
            state.revealedPath.clear();
            state.narrator = `🎉 You climbed the Golden Stairs to Floor ${nextF}! (+250 pts & +1 bonus match!)`;
            window.audio.win();
          }
        } else {
          const rm = state.floor.rooms[ni];
          state.narrator = rm.npc ? rm.npc.line : `You stepped into Room (${rm.r + 1}, ${rm.c + 1}). Pick your next arched door!`;
        }
      }
      state.activeQ = null;
      state.pendingDoor = null;
      state.qFeedback = null;
      render(container);
    }, 1250);
  }

  function saveBest(s) {
    const prev = Number(localStorage.getItem('encarta_best_mindmaze') || 0);
    if (s > prev) localStorage.setItem('encarta_best_mindmaze', String(s));
  }

  return {
    mount(el) {
      render(el);
    },
    destroy() {
      stopTimer();
    },
    newGame() {
      newGame();
    }
  };
})();
