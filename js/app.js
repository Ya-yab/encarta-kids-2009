// ==========================================================================
// Microsoft Encarta Kids 2009 — Main App Controller & View Router
// ==========================================================================

window.app = (function () {
  const viewport = document.getElementById('viewport');
  const btnHome = document.getElementById('btnHome');
  const btnBack = document.getElementById('btnBack');
  const btnForward = document.getElementById('btnForward');
  const btnCopy = document.getElementById('btnCopy');
  const btnPrint = document.getElementById('btnPrint');
  const searchInput = document.getElementById('searchInput');
  const btnSearchGo = document.getElementById('btnSearchGo');
  const searchSuggestions = document.getElementById('searchSuggestions');
  const statusText = document.getElementById('statusText');
  const statusSound = document.getElementById('statusSound');
  const favoritesMenuList = document.getElementById('favoritesMenuList');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const toastEl = document.getElementById('toast');

  let historyStack = [{ type: 'home' }];
  let historyIdx = 0;
  let currentRoute = { type: 'home' };
  let toastTimer = null;

  function getFavorites() {
    try { return JSON.parse(localStorage.getItem('encarta_favorites') || '["tiger","saturn","ethiopia"]'); }
    catch { return ['tiger', 'saturn', 'ethiopia']; }
  }

  function saveFavorites(list) {
    localStorage.setItem('encarta_favorites', JSON.stringify(list));
    refreshFavoritesMenu();
  }

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function showModal(title, html) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add('show');
  }

  function hideModal() {
    modalBackdrop.classList.remove('show');
  }

  function setStatus(text) {
    statusText.textContent = text;
  }

  function updateNavButtons() {
    btnBack.disabled = historyIdx <= 0;
    btnForward.disabled = historyIdx >= historyStack.length - 1;
  }

  function navigate(route, push = true) {
    window.audio.stopSpeech();
    window.ENCARTA_GAMES.destroy();

    if (push) {
      historyStack = historyStack.slice(0, historyIdx + 1);
      historyStack.push(route);
      historyIdx = historyStack.length - 1;
    }
    currentRoute = route;
    updateNavButtons();
    viewport.scrollTop = 0;
    searchSuggestions.classList.remove('show');

    switch (route.type) {
      case 'home': renderHome(); break;
      case 'category': renderCategory(route.id); break;
      case 'article': renderArticle(route.id); break;
      case 'games': renderGamesHub(); break;
      case 'game': renderGameView(route.id); break;
      case 'search': renderSearch(route.q || ''); break;
      case 'dictionary': renderDictionary(route.q || ''); break;
      case 'atlas': renderAtlas(); break;
      case 'timeline': renderTimeline(); break;
      default: renderHome();
    }
  }

  function renderCardIcon(cat) {
    if (cat.iconImg) {
      return `<img class="cat-card-icon" src="${cat.iconImg}" alt="${cat.name}" />`;
    }
    if (cat.iconSvg === 'social') return window.ENCARTA_SVG.socialCapitol();
    if (cat.iconSvg === 'games') return window.ENCARTA_SVG.gamesSplat();
    return '';
  }

  // ========================================================================
  // HOME SCREEN — Authentic Encarta Kids 2009 Layout
  // ========================================================================
  function renderHome() {
    setStatus('Ready — Welcome to Microsoft Encarta Kids 2009! Click any category to begin.');
    const leftCats = window.ENCARTA_CATEGORIES.filter(c => c.side === 'left');
    const rightCats = window.ENCARTA_CATEGORIES.filter(c => c.side === 'right');

    const cardHTML = (c) => `
      <button class="cat-card" data-cat="${c.id}" title="${c.subtitle}">
        ${renderCardIcon(c)}
        <span class="cat-card-label">${c.name}</span>
      </button>
    `;

    viewport.innerHTML = `
      <section class="home-screen">
        ${window.ENCARTA_SVG.homeSwoosh()}
        <div class="home-layout">
          <div class="cat-column left">${leftCats.map(cardHTML).join('')}</div>

          <div class="home-hero-center">
            ${window.ENCARTA_SVG.leafLogo('hero-leaf-svg')}
            <div class="hero-wordmark">
              <span class="hero-encarta-text">Encarta<sup>®</sup></span>
              <span class="hero-kids-wrap">
                <span class="hero-kids-text">kids</span>
                <span class="hero-kids-reflect" aria-hidden="true">kids</span>
              </span>
            </div>
          </div>

          <div class="cat-column right">${rightCats.map(cardHTML).join('')}</div>
        </div>

        <div class="home-quick-strip">
          <button class="quick-pill mindmaze-pill" data-quick="mindmaze">🏰 Play MindMaze (Ctrl+Z)</button>
          <button class="quick-pill" data-quick="dictionary">📖 Dictionary</button>
          <button class="quick-pill" data-quick="atlas">🌍 World Atlas</button>
          <button class="quick-pill" data-quick="timeline">⏳ Timeline</button>
        </div>
      </section>
    `;

    viewport.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('mouseenter', () => window.audio.hover());
      btn.addEventListener('click', () => {
        const id = btn.dataset.cat;
        window.audio.nav();
        if (id === 'games') navigate({ type: 'games' });
        else navigate({ type: 'category', id });
      });
    });

    viewport.querySelectorAll('[data-quick]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.audio.click();
        const q = btn.dataset.quick;
        if (q === 'mindmaze') navigate({ type: 'game', id: 'mindmaze' });
        else navigate({ type: q });
      });
    });
  }

  // ========================================================================
  // CATEGORY BROWSE PAGE
  // ========================================================================
  function renderCategory(catId) {
    const cat = window.ENCARTA_CATEGORIES.find(c => c.id === catId);
    if (!cat) return renderHome();
    const arts = window.ENCARTA_ARTICLES.filter(a => a.cat === catId);
    setStatus(`Viewing ${cat.name} — ${arts.length} illustrated articles available`);

    viewport.innerHTML = `
      <div class="subpage">
        <div class="breadcrumb-bar">
          <button class="breadcrumb-link" data-nav-home>Home</button> › <strong>${cat.name}</strong>
        </div>
        <div class="subpage-header">
          <div class="subpage-header-left">
            ${cat.iconImg ? `<img class="subpage-header-icon" src="${cat.iconImg}" alt="${cat.name}"/>` : '<div style="font-size:46px;">🏛️</div>'}
            <div>
              <h1 class="subpage-title">${cat.name}</h1>
              <p class="subpage-subtitle">${cat.subtitle}</p>
            </div>
          </div>
          ${cat.linkedGame ? `<button class="glossy-btn purple" id="catLaunchGame">🎮 ${cat.linkedGameLabel}</button>` : ''}
        </div>

        <div class="articles-grid">
          ${arts.map(a => `
            <article class="article-tile" data-art="${a.id}">
              <div class="article-tile-top">
                <div class="article-emoji-badge">${a.emoji}</div>
                <div>
                  <h3>${a.title}</h3>
                  <span style="font-size:11.5px;font-weight:700;color:#d67600;">Level: ${a.level}</span>
                </div>
              </div>
              <p>${a.summary}</p>
              <div class="article-meta-row">
                <span>Read Article &amp; Quiz</span>
                <span>→</span>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `;

    viewport.querySelector('[data-nav-home]').onclick = () => { window.audio.home(); navigate({ type: 'home' }); };
    const lg = viewport.querySelector('#catLaunchGame');
    if (lg) lg.onclick = () => { window.audio.click(); navigate({ type: 'game', id: cat.linkedGame }); };
    viewport.querySelectorAll('[data-art]').forEach(t => {
      t.onclick = () => { window.audio.nav(); navigate({ type: 'article', id: t.dataset.art }); };
    });
  }

  // ========================================================================
  // ARTICLE PAGE — Tabs, Quick Facts, Read Aloud, Favorites, Quiz!
  // ========================================================================
  function renderArticle(artId) {
    const art = window.ENCARTA_ARTICLES.find(a => a.id === artId);
    if (!art) return renderHome();
    const cat = window.ENCARTA_CATEGORIES.find(c => c.id === art.cat);
    const favs = getFavorites();
    let isFav = favs.includes(art.id);
    let activeTab = 'overview';
    let quizPicked = null;

    setStatus(`Article: ${art.title} (${cat ? cat.name : ''})`);

    function draw() {
      const related = (art.related || []).map(id => window.ENCARTA_ARTICLES.find(x => x.id === id)).filter(Boolean);
      viewport.innerHTML = `
        <div class="subpage">
          <div class="breadcrumb-bar">
            <button class="breadcrumb-link" data-nav-home>Home</button> ›
            <button class="breadcrumb-link" data-nav-cat="${cat.id}">${cat.name}</button> ›
            <strong>${art.title}</strong>
          </div>
          <div class="subpage-header green-theme">
            <div class="subpage-header-left">
              <div style="font-size:48px;background:#fff;border-radius:14px;width:66px;height:66px;display:flex;align-items:center;justify-content:center;border:2px solid #ffd93b;">${art.emoji}</div>
              <div>
                <h1 class="subpage-title">${art.title}</h1>
                <p class="subpage-subtitle">${art.summary}</p>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="glossy-btn small orange" id="artRead">🔊 Read Aloud</button>
              <button class="glossy-btn small" id="artFav">${isFav ? '⭐ Favorited' : '☆ Add Favorite'}</button>
            </div>
          </div>

          <div class="article-view-grid">
            <div class="article-main-card">
              <div class="article-tabs">
                <button class="article-tab ${activeTab === 'overview' ? 'active' : ''}" data-tab="overview">📄 Overview</button>
                <button class="article-tab ${activeTab === 'facts' ? 'active' : ''}" data-tab="facts">✨ Fun Facts</button>
                <button class="article-tab ${activeTab === 'quiz' ? 'active' : ''}" data-tab="quiz">✅ Quiz Yourself!</button>
              </div>
              ${activeTab === 'overview' ? `
                <div class="article-body">
                  ${art.body.map(p => `<p>${p}</p>`).join('')}
                  <div class="article-highlight-box"><strong>💡 Did You Know?</strong> ${art.didYouKnow}</div>
                </div>
              ` : activeTab === 'facts' ? `
                <div class="article-body">
                  <h3 style="margin-top:0;color:#1d5205;">Fast Reference Table</h3>
                  ${art.facts.map(([k, v]) => `<div class="fact-row" style="font-size:15px;padding:9px 4px;"><strong>${k}</strong><span>${v}</span></div>`).join('')}
                  <div class="article-highlight-box"><strong>Bonus Fact:</strong> ${art.didYouKnow}</div>
                </div>
              ` : `
                <div class="quiz-box">
                  <h3 style="margin:0 0 10px;color:#1c4d05;">Quick Check: ${art.quiz.q}</h3>
                  ${art.quiz.options.map((opt, i) => {
                    let cls = 'quiz-choice';
                    if (quizPicked !== null) {
                      if (i === art.quiz.a) cls += ' correct';
                      else if (i === quizPicked) cls += ' wrong';
                    }
                    return `<button class="${cls}" data-aq="${i}" ${quizPicked !== null ? 'disabled' : ''}>${String.fromCharCode(65 + i)}. ${opt}</button>`;
                  }).join('')}
                  ${quizPicked !== null ? `<p style="font-weight:900;margin:10px 0 0;">${quizPicked === art.quiz.a ? '🎉 Awesome job! You remembered the article!' : '❌ Good guess! Check the green highlighted answer.'}</p>` : ''}
                </div>
              `}
            </div>

            <aside class="article-sidebar">
              <div class="facts-panel">
                <h4>📌 Quick Facts</h4>
                ${art.facts.map(([k, v]) => `<div class="fact-row"><strong>${k}</strong><span>${v}</span></div>`).join('')}
              </div>
              ${art.game ? `
                <button class="glossy-btn purple" id="artGame" style="justify-content:center;">🎮 Play Related Game!</button>
              ` : ''}
              ${related.length ? `
                <div class="facts-panel" style="background:linear-gradient(180deg,#f5fde8,#e4f7c8);">
                  <h4>🔗 Related Articles</h4>
                  <div style="display:flex;flex-direction:column;gap:6px;">
                    ${related.map(r => `<button class="glossy-btn small" style="justify-content:flex-start;" data-rel="${r.id}">${r.emoji} ${r.title}</button>`).join('')}
                  </div>
                </div>
              ` : ''}
            </aside>
          </div>
        </div>
      `;

      viewport.querySelector('[data-nav-home]').onclick = () => { window.audio.home(); navigate({ type: 'home' }); };
      viewport.querySelector('[data-nav-cat]').onclick = () => { window.audio.nav(); navigate({ type: 'category', id: cat.id }); };
      viewport.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { activeTab = b.dataset.tab; window.audio.click(); draw(); });
      viewport.querySelectorAll('[data-rel]').forEach(b => b.onclick = () => { window.audio.nav(); navigate({ type: 'article', id: b.dataset.rel }); });
      viewport.querySelectorAll('[data-aq]').forEach(b => b.onclick = () => {
        quizPicked = Number(b.dataset.aq);
        if (quizPicked === art.quiz.a) window.audio.correct(); else window.audio.wrong();
        draw();
      });
      const ag = viewport.querySelector('#artGame');
      if (ag) ag.onclick = () => { window.audio.click(); navigate({ type: 'game', id: art.game }); };
      viewport.querySelector('#artRead').onclick = () => {
        const ok = window.audio.speak(`${art.title}. ${art.body.join(' ')} Did you know? ${art.didYouKnow}`);
        toast(ok ? '🔊 Reading article aloud...' : 'Speech synthesis not available in this browser');
      };
      viewport.querySelector('#artFav').onclick = () => {
        let f = getFavorites();
        if (f.includes(art.id)) { f = f.filter(x => x !== art.id); isFav = false; toast('Removed from Favorites'); }
        else { f.push(art.id); isFav = true; toast('⭐ Added to Favorites!'); }
        saveFavorites(f);
        window.audio.click();
        draw();
      };
    }
    draw();
  }

  // ========================================================================
  // GAMES AND FUN STUFF! HUB
  // ========================================================================
  function renderGamesHub() {
    setStatus('Games and Fun Stuff! — Choose any of 10 fully playable games & interactive labs.');
    viewport.innerHTML = `
      <div class="subpage">
        <div class="breadcrumb-bar">
          <button class="breadcrumb-link" data-nav-home>Home</button> › <strong>Games and Fun Stuff!</strong>
        </div>
        <div class="subpage-header green-theme">
          <div class="subpage-header-left">
            <div style="width:66px;height:66px;display:flex;align-items:center;justify-content:center;">
              <svg viewBox="0 0 120 120" width="66" height="66">${window.ENCARTA_SVG.gamesSplat().replace(/<svg[^>]*>|<\/svg>/g, '')}</svg>
            </div>
            <div>
              <h1 class="subpage-title">Games and Fun Stuff!</h1>
              <p class="subpage-subtitle">All 9 classic Encarta Kids sections + MindMaze Castle — 100% playable!</p>
            </div>
          </div>
          <button class="glossy-btn purple" id="hubQuickMM">🏰 Play MindMaze Now</button>
        </div>

        <div class="games-hub-grid">
          ${window.ENCARTA_GAMES.list.map(g => {
            const best = g.bestKey ? window.ENCARTA_GAMES.getBest(g.bestKey) : 0;
            return `
              <div class="game-hub-card ${g.featured ? 'featured' : ''}" data-play="${g.id}">
                <span class="game-badge">${g.badge}</span>
                <div class="game-hub-icon">${g.icon}</div>
                <h3>${g.title}</h3>
                <p>${g.desc}</p>
                <div class="game-best">${g.bestKey ? (best > 0 ? `🏆 High Score: ${best}` : '🌟 Ready to play!') : '✨ Interactive Experience'}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    viewport.querySelector('[data-nav-home]').onclick = () => { window.audio.home(); navigate({ type: 'home' }); };
    viewport.querySelector('#hubQuickMM').onclick = () => { window.audio.nav(); navigate({ type: 'game', id: 'mindmaze' }); };
    viewport.querySelectorAll('[data-play]').forEach(c => {
      c.onclick = () => { window.audio.nav(); navigate({ type: 'game', id: c.dataset.play }); };
    });
  }

  function renderGameView(gameId) {
    const info = window.ENCARTA_GAMES.list.find(g => g.id === gameId);
    if (!info) return renderGamesHub();
    setStatus(`Playing: ${info.title}`);

    viewport.innerHTML = `
      <div class="subpage">
        <div class="breadcrumb-bar">
          <button class="breadcrumb-link" data-nav-home>Home</button> ›
          <button class="breadcrumb-link" data-nav-games>Games and Fun Stuff!</button> ›
          <strong>${info.title}</strong>
        </div>
        <div class="subpage-header ${gameId === 'mindmaze' ? 'purple-theme' : gameId === 'world' ? 'blue-theme' : ''}">
          <div class="subpage-header-left">
            <div style="font-size:42px;">${info.icon}</div>
            <div>
              <h1 class="subpage-title">${info.title}</h1>
              <p class="subpage-subtitle">${info.desc}</p>
            </div>
          </div>
          <button class="glossy-btn small" id="gvBackHub">← All Games</button>
        </div>
        <div id="gameMountPoint"></div>
      </div>
    `;

    viewport.querySelector('[data-nav-home]').onclick = () => { window.audio.home(); navigate({ type: 'home' }); };
    viewport.querySelector('[data-nav-games]').onclick = () => { window.audio.nav(); navigate({ type: 'games' }); };
    viewport.querySelector('#gvBackHub').onclick = () => { window.audio.click(); navigate({ type: 'games' }); };

    window.ENCARTA_GAMES.mount(gameId, viewport.querySelector('#gameMountPoint'));
  }

  // ========================================================================
  // SEARCH RESULTS PAGE
  // ========================================================================
  function queryAll(q) {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    const out = [];
    window.ENCARTA_ARTICLES.forEach(a => {
      if (a.title.toLowerCase().includes(term) || a.summary.toLowerCase().includes(term) || a.body.join(' ').toLowerCase().includes(term)) {
        out.push({ kind: 'Article', tagClass: '', title: `${a.emoji} ${a.title}`, desc: a.summary, route: { type: 'article', id: a.id } });
      }
    });
    window.ENCARTA_GAMES.list.forEach(g => {
      if (g.title.toLowerCase().includes(term) || g.desc.toLowerCase().includes(term)) {
        out.push({ kind: 'Game', tagClass: 'game', title: `${g.icon} ${g.title}`, desc: g.desc, route: { type: 'game', id: g.id } });
      }
    });
    window.ENCARTA_DICTIONARY.forEach(d => {
      if (d.word.toLowerCase().includes(term) || d.def.toLowerCase().includes(term)) {
        out.push({ kind: 'Dictionary', tagClass: 'dict', title: `📖 ${d.word} (${d.pos})`, desc: d.def, route: { type: 'dictionary', q: d.word } });
      }
    });
    return out;
  }

  function renderSearch(q) {
    const results = queryAll(q);
    setStatus(`Search results for "${q}" — ${results.length} matches`);
    viewport.innerHTML = `
      <div class="subpage">
        <div class="breadcrumb-bar">
          <button class="breadcrumb-link" data-nav-home>Home</button> › <strong>Search: "${q}"</strong>
        </div>
        <div class="subpage-header">
          <div>
            <h1 class="subpage-title">🔍 Search Results for “${q}”</h1>
            <p class="subpage-subtitle">Found ${results.length} matching articles, games, and dictionary entries.</p>
          </div>
        </div>
        ${results.length === 0 ? `
          <div class="article-main-card" style="text-align:center;padding:28px;">
            <div style="font-size:46px;">🤔</div>
            <h3>No exact matches found for “${q}”</h3>
            <p>Try searching for <strong>tiger</strong>, <strong>saturn</strong>, <strong>pyramids</strong>, <strong>volcano</strong>, <strong>ethiopia</strong>, <strong>mindmaze</strong>, or <strong>clock</strong>!</p>
          </div>
        ` : `
          <div class="articles-grid">
            ${results.map((r, i) => `
              <div class="article-tile" data-sr="${i}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <h3 style="margin:0;">${r.title}</h3>
                  <span class="suggestion-tag ${r.tagClass}">${r.kind}</span>
                </div>
                <p>${r.desc}</p>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
    viewport.querySelector('[data-nav-home]').onclick = () => { window.audio.home(); navigate({ type: 'home' }); };
    viewport.querySelectorAll('[data-sr]').forEach(el => {
      el.onclick = () => { window.audio.nav(); navigate(results[Number(el.dataset.sr)].route); };
    });
  }

  // ========================================================================
  // TOOLS: DICTIONARY, WORLD ATLAS, TIMELINE
  // ========================================================================
  function renderDictionary(initialQ = '') {
    let filter = initialQ;
    setStatus('Encarta Kids World English Dictionary');
    function draw() {
      const f = filter.trim().toLowerCase();
      const list = window.ENCARTA_DICTIONARY.filter(d => !f || d.word.toLowerCase().includes(f) || d.def.toLowerCase().includes(f));
      viewport.innerHTML = `
        <div class="subpage">
          <div class="breadcrumb-bar">
            <button class="breadcrumb-link" data-nav-home>Home</button> › <strong>Encarta Kids Dictionary</strong>
          </div>
          <div class="subpage-header blue-theme">
            <div>
              <h1 class="subpage-title">📖 Encarta Kids Dictionary</h1>
              <p class="subpage-subtitle">Simple definitions, example sentences, and audio pronunciation!</p>
            </div>
          </div>
          <div class="dict-search-row">
            <input type="text" id="dictFilter" value="${filter}" placeholder="Type a word (e.g., gravity, fable, orbit)..." style="flex:1;min-width:220px;padding:9px 14px;border:2px solid #6bc918;border-radius:18px;font-size:14px;outline:none;" />
            <button class="glossy-btn small orange" id="dictClear">Show All (${window.ENCARTA_DICTIONARY.length})</button>
          </div>
          <div class="dict-grid">
            ${list.map(d => `
              <div class="dict-card">
                <div class="dict-word">
                  <span>${d.word}</span>
                  <span class="dict-pos">${d.pos}</span>
                </div>
                <p style="margin:6px 0;font-size:13.5px;font-family:var(--font-body);">${d.def}</p>
                <p style="margin:0 0 8px;font-size:12.5px;color:#556b40;font-style:italic;">“${d.ex}”</p>
                <button class="glossy-btn small" data-say="${d.word}. ${d.def}">🔊 Hear Word</button>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      viewport.querySelector('[data-nav-home]').onclick = () => { window.audio.home(); navigate({ type: 'home' }); };
      const inp = viewport.querySelector('#dictFilter');
      inp.oninput = (e) => {
        const pos = e.target.selectionStart;
        filter = e.target.value;
        draw();
        const nextInp = viewport.querySelector('#dictFilter');
        if (nextInp) { nextInp.focus(); try { nextInp.setSelectionRange(pos, pos); } catch {} }
      };
      viewport.querySelector('#dictClear').onclick = () => { filter = ''; draw(); };
      viewport.querySelectorAll('[data-say]').forEach(b => b.onclick = () => window.audio.speak(b.dataset.say));
    }
    draw();
  }

  function renderAtlas() {
    let selected = window.ENCARTA_COUNTRIES.find(c => c.id === 'et') || window.ENCARTA_COUNTRIES[0];
    setStatus('Encarta World Atlas — Click any glowing pin to inspect a country & flag!');
    function draw() {
      viewport.innerHTML = `
        <div class="subpage">
          <div class="breadcrumb-bar">
            <button class="breadcrumb-link" data-nav-home>Home</button> › <strong>Encarta World Atlas</strong>
          </div>
          <div class="subpage-header blue-theme">
            <div>
              <h1 class="subpage-title">🌍 Encarta World Atlas</h1>
              <p class="subpage-subtitle">Explore continents, capitals, flags, and cool geography facts!</p>
            </div>
            <button class="glossy-btn orange" id="atlasQuizBtn">🚩 Play Where in the World?</button>
          </div>
          <div class="world-map-wrap">
            <svg viewBox="0 0 1000 490" style="width:100%;display:block;">
              ${window.ENCARTA_SVG.worldMapBase()}
              ${window.ENCARTA_COUNTRIES.map(c => `
                <g class="map-country-pin" data-country="${c.id}">
                  <circle cx="${c.x}" cy="${c.y}" r="${c.id === selected.id ? 12 : 8.5}" fill="${c.id === selected.id ? '#ff4500' : '#ffea00'}" stroke="#ffffff" stroke-width="2.5"/>
                </g>
              `).join('')}
            </svg>
          </div>
          <div class="article-main-card" style="margin-top:14px;display:flex;align-items:center;gap:18px;flex-wrap:wrap;">
            <div>${window.renderFlagSVG(selected.flag, 110, 72)}</div>
            <div style="flex:1;min-width:220px;">
              <h2 style="margin:0 0 4px;color:#124d96;">${selected.name}</h2>
              <div style="font-size:13.5px;margin-bottom:4px;"><strong>Continent:</strong> ${selected.continent} &nbsp;|&nbsp; <strong>Capital:</strong> ${selected.capital}</div>
              <p style="margin:0;font-size:14px;color:#333;">${selected.fact}</p>
            </div>
          </div>
        </div>
      `;
      viewport.querySelector('[data-nav-home]').onclick = () => { window.audio.home(); navigate({ type: 'home' }); };
      viewport.querySelector('#atlasQuizBtn').onclick = () => navigate({ type: 'game', id: 'world' });
      viewport.querySelectorAll('[data-country]').forEach(p => p.onclick = () => {
        selected = window.ENCARTA_COUNTRIES.find(c => c.id === p.dataset.country);
        window.audio.click();
        draw();
      });
    }
    draw();
  }

  function renderTimeline() {
    setStatus('Interactive History Timeline — Scroll from 66 Million BCE to Encarta!');
    viewport.innerHTML = `
      <div class="subpage">
        <div class="breadcrumb-bar">
          <button class="breadcrumb-link" data-nav-home>Home</button> › <strong>Interactive History Timeline</strong>
        </div>
        <div class="subpage-header">
          <div>
            <h1 class="subpage-title">⏳ Interactive History Timeline</h1>
            <p class="subpage-subtitle">Scroll sideways through key moments in Earth &amp; human history!</p>
          </div>
          <button class="glossy-btn purple" id="tlPlayGame">🎮 Play Back in Time Game</button>
        </div>
        <div class="timeline-track">
          ${window.ENCARTA_TIMELINE.map(t => `
            <div class="timeline-item">
              <span class="timeline-year">${t.label}</span>
              <div style="font-size:38px;margin:4px 0;">${t.emoji}</div>
              <h3 style="margin:4px 0 6px;font-size:15px;color:#1e4d05;">${t.title}</h3>
              <p style="margin:0;font-size:12.5px;color:#444;font-family:var(--font-body);line-height:1.4;">${t.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    viewport.querySelector('[data-nav-home]').onclick = () => { window.audio.home(); navigate({ type: 'home' }); };
    viewport.querySelector('#tlPlayGame').onclick = () => navigate({ type: 'game', id: 'backintime' });
  }

  // ========================================================================
  // FAVORITES MENU & MODALS
  // ========================================================================
  function refreshFavoritesMenu() {
    const favs = getFavorites();
    if (!favs.length) {
      favoritesMenuList.innerHTML = `<div style="padding:8px 10px;font-size:12px;color:#666;">No favorites yet! Open an article and click ☆ Add Favorite.</div>`;
      return;
    }
    favoritesMenuList.innerHTML = favs.map(id => {
      const a = window.ENCARTA_ARTICLES.find(x => x.id === id);
      if (!a) return '';
      return `<button class="menu-option" data-fav-go="${a.id}"><span>${a.emoji} ${a.title}</span></button>`;
    }).join('');
    favoritesMenuList.querySelectorAll('[data-fav-go]').forEach(b => {
      b.onclick = () => { closeMenus(); window.audio.nav(); navigate({ type: 'article', id: b.dataset.favGo }); };
    });
  }

  function closeMenus() {
    document.querySelectorAll('.menu-item-wrap.open').forEach(m => m.classList.remove('open'));
  }

  function openNotesModal() {
    const saved = localStorage.getItem('encarta_notes') || '';
    showModal('📝 My Homework Study Notes', `
      <p style="margin:0 0 8px;">Jot down cool facts for your school project — saved automatically in your browser!</p>
      <textarea id="notesArea" style="width:100%;height:190px;border:2px solid #6bc918;border-radius:10px;padding:10px;font-family:var(--font-body);font-size:13.5px;outline:none;">${saved}</textarea>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px;">
        <button class="glossy-btn small" id="notesSave">💾 Save Notes</button>
      </div>
    `);
    document.getElementById('notesSave').onclick = () => {
      localStorage.setItem('encarta_notes', document.getElementById('notesArea').value);
      toast('📝 Study notes saved!');
      hideModal();
    };
  }

  function openHighScoresModal() {
    const rows = window.ENCARTA_GAMES.list.filter(g => g.bestKey).map(g => {
      return `<div class="fact-row" style="font-size:14px;"><strong>${g.icon} ${g.title}</strong><span>${window.ENCARTA_GAMES.getBest(g.bestKey)} pts</span></div>`;
    }).join('');
    showModal('🏆 My Encarta Kids High Scores', `<div>${rows}</div>`);
  }

  function updateSoundUI() {
    const on = window.audio.enabled;
    statusSound.textContent = on ? '🔊 Sound On' : '🔇 Sound Off';
    const opt = document.getElementById('soundMenuOption');
    if (opt) opt.innerHTML = `<span>${on ? '🔊 Sound Effects: ON' : '🔇 Sound Effects: OFF'}</span>`;
  }

  function handleMenuAction(action) {
    closeMenus();
    switch (action) {
      case 'home': window.audio.home(); navigate({ type: 'home' }); break;
      case 'print': window.print(); break;
      case 'notes': openNotesModal(); break;
      case 'reset-scores':
        ['mindmaze', 'critter', 'backintime', 'grabbag', 'science', 'world', 'wordplay', 'trivia'].forEach(k => localStorage.removeItem('encarta_best_' + k));
        toast('High scores cleared!');
        if (currentRoute.type === 'games') renderGamesHub();
        break;
      case 'copy':
        const txt = currentRoute.type === 'article'
          ? (() => { const a = window.ENCARTA_ARTICLES.find(x => x.id === currentRoute.id); return a ? `${a.title}\n\n${a.body.join('\n\n')}` : document.title; })()
          : viewport.innerText.slice(0, 600);
        navigator.clipboard?.writeText(txt).then(() => toast('📋 Copied to clipboard!')).catch(() => toast('Ready to copy!'));
        break;
      case 'focus-search': searchInput.focus(); break;
      case 'read-aloud': window.audio.speak(viewport.innerText.slice(0, 900)); toast('🔊 Reading page aloud...'); break;
      case 'stop-speech': window.audio.stopSpeech(); toast('Stopped reading.'); break;
      case 'games': navigate({ type: 'games' }); break;
      case 'mindmaze': navigate({ type: 'game', id: 'mindmaze' }); break;
      case 'atlas': navigate({ type: 'atlas' }); break;
      case 'timeline': navigate({ type: 'timeline' }); break;
      case 'dictionary': navigate({ type: 'dictionary' }); break;
      case 'toggle-max': document.getElementById('appDesktop').classList.toggle('maximized'); break;
      case 'toggle-sound': window.audio.setEnabled(!window.audio.enabled); updateSoundUI(); toast(window.audio.enabled ? '🔊 Sounds turned ON' : '🔇 Sounds muted'); break;
      case 'highscores': openHighScoresModal(); break;
      case 'how-to':
        showModal('❓ How to Explore Encarta Kids 2009', `
          <ul style="padding-left:18px;margin:0;">
            <li>Click any of the <strong>10 yellow category cards</strong> on the Home Screen to explore articles or launch games.</li>
            <li>Use the <strong>search bar</strong> at the top for instant autocomplete across articles, dictionary definitions, and games.</li>
            <li>Open <strong>Games and Fun Stuff!</strong> to play all 9 classic sections plus <strong>MindMaze Castle</strong>.</li>
            <li>Press <strong>Ctrl+Z</strong> anytime to jump straight into <strong>MindMaze</strong> — just like classic Microsoft Encarta!</li>
            <li>Use <strong>Tools</strong> for the Kids Dictionary, World Atlas, Timeline, and Homework Notes.</li>
          </ul>
        `);
        break;
      case 'about':
        showModal('About Microsoft Encarta Kids 2009 (Interactive Tribute)', `
          <div style="text-align:center;">
            <div style="display:flex;justify-content:center;">${window.ENCARTA_SVG.leafLogo('')}</div>
            <h3 style="margin:6px 0;">Encarta Kids 2009</h3>
            <p style="font-size:13px;color:#444;">An interactive web recreation celebrating the classic 2009 Windows Vista-era kids encyclopedia, complete with 27+ articles, dictionary, world atlas, timeline, and 10 fully playable games including MindMaze Castle!</p>
          </div>
        `);
        break;
    }
  }

  // ========================================================================
  // BOOTSTRAP & EVENT LISTENERS
  // ========================================================================
  function init() {
    document.getElementById('headerBrandLeaf').innerHTML = window.ENCARTA_SVG.leafLogo('brand-leaf');
    document.getElementById('headerBrand').onclick = () => { window.audio.home(); navigate({ type: 'home' }); };

    btnHome.onclick = () => { window.audio.home(); navigate({ type: 'home' }); };
    btnBack.onclick = () => {
      if (historyIdx > 0) {
        historyIdx--;
        window.audio.nav();
        navigate(historyStack[historyIdx], false);
      }
    };
    btnForward.onclick = () => {
      if (historyIdx < historyStack.length - 1) {
        historyIdx++;
        window.audio.nav();
        navigate(historyStack[historyIdx], false);
      }
    };
    btnCopy.onclick = () => openNotesModal();
    btnPrint.onclick = () => window.print();

    // Window Controls
    document.getElementById('btnMaximize').onclick = () => document.getElementById('appDesktop').classList.toggle('maximized');
    document.getElementById('btnMinimize').onclick = () => {
      document.getElementById('encartaWindow').style.display = 'none';
      document.getElementById('minimizedDock').classList.add('show');
    };
    document.getElementById('minimizedDock').onclick = () => {
      document.getElementById('encartaWindow').style.display = 'flex';
      document.getElementById('minimizedDock').classList.remove('show');
    };
    document.getElementById('btnCloseWin').onclick = () => {
      if (currentRoute.type !== 'home') { window.audio.home(); navigate({ type: 'home' }); }
      else handleMenuAction('about');
    };

    // Menus
    document.querySelectorAll('.menu-item-wrap').forEach(wrap => {
      wrap.querySelector('.menu-trigger').onclick = (e) => {
        e.stopPropagation();
        const wasOpen = wrap.classList.contains('open');
        closeMenus();
        if (!wasOpen) wrap.classList.add('open');
      };
    });
    document.querySelectorAll('.menu-option[data-action]').forEach(opt => {
      opt.onclick = () => handleMenuAction(opt.dataset.action);
    });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.menu-item-wrap')) closeMenus();
      if (!e.target.closest('.search-group')) searchSuggestions.classList.remove('show');
    });

    // Search + Live Autocomplete
    const runSearch = () => {
      const q = searchInput.value.trim();
      if (!q) return;
      window.audio.nav();
      navigate({ type: 'search', q });
    };
    btnSearchGo.onclick = runSearch;
    searchInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') runSearch(); });
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim();
      if (!q) { searchSuggestions.classList.remove('show'); return; }
      const hits = queryAll(q).slice(0, 7);
      if (!hits.length) { searchSuggestions.classList.remove('show'); return; }
      searchSuggestions.innerHTML = hits.map((h, i) => `
        <button class="suggestion-item" data-sug="${i}">
          <span>${h.title}</span>
          <span class="suggestion-tag ${h.tagClass}">${h.kind}</span>
        </button>
      `).join('');
      searchSuggestions.classList.add('show');
      searchSuggestions.querySelectorAll('[data-sug]').forEach(b => {
        b.onclick = () => {
          window.audio.nav();
          navigate(hits[Number(b.dataset.sug)].route);
        };
      });
    });

    // Modal close
    document.getElementById('modalClose').onclick = hideModal;
    modalBackdrop.onclick = (e) => { if (e.target === modalBackdrop) hideModal(); };
    statusSound.onclick = () => handleMenuAction('toggle-sound');

    // Classic Keyboard Shortcuts (Ctrl+Z launches MindMaze!)
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === 'z' && document.activeElement.tagName !== 'TEXTAREA' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        window.audio.torch();
        toast('🏰 Secret Shortcut Activated: Launching MindMaze!');
        navigate({ type: 'game', id: 'mindmaze' });
      }
      if (e.ctrlKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        searchInput.focus();
      }
      if (e.altKey && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        window.audio.home();
        navigate({ type: 'home' });
      }
      if (e.key === 'Escape') hideModal();
    });

    refreshFavoritesMenu();
    updateSoundUI();
    renderHome();
  }

  document.addEventListener('DOMContentLoaded', init);

  return { navigate, showModal, hideModal, toast };
})();
