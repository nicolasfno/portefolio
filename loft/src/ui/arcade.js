import './arcade.css';
import { Profile } from '../data/content.js';

const STORE_KEY = 'nf-arcade-v1';
const W = 960;
const H = 540;
const PLAYER_Y = 478;
const PLAYER_MIN_X = 34;
const PLAYER_MAX_X = W - 34;

const CARTRIDGES = [
  {
    id: 'shipit', num: '01', name: 'SHIP IT!', genre: "SHOOT'EM UP", state: 'JOUABLE', available: true,
    pitch: 'Élimine les bugs avant la mise en production.',
    desc: "Tu pilotes le vaisseau NF. et tu nettoies le build. Chaque palier de score débloque un projet. Un bug qui passe en bas ou qui te percute coûte une vie.",
    controls: '← → ou A / D · glisse sur mobile',
    note: 'Démo · 1 à 2 min'
  },
  {
    id: 'neonbreaker', num: '02', name: 'NEON BREAKER', genre: 'CASSE-BRIQUES', state: 'EN ATELIER', available: false,
    pitch: 'Casse le build, brique par brique.',
    desc: "Un casse-briques néon où chaque tableau compile un projet. La cartouche est en préparation : les projets actuels seront aussi à débloquer ici.",
    controls: 'Souris ou doigt · à venir'
  },
  {
    id: 'debugrush', num: '03', name: 'DEBUG RUSH', genre: 'PUZZLE CODE', state: 'EN ATELIER', available: false,
    pitch: 'Trouve le bug avant la fin du chrono.',
    desc: "Des mini-défis de code inspirés des projets, avec timer et combos. Une cartouche pensée pour montrer le côté développeur.",
    controls: 'Clavier ou tactile · à venir'
  },
  {
    id: 'pixelloft', num: '04', name: 'PIXEL LOFT', genre: 'PLATEFORME', state: 'EN ATELIER', available: false,
    pitch: 'Une petite plateforme dans le loft.',
    desc: "Un platformer pixel-art où chaque salle raconte un projet. La cartouche la plus narrative, prévue pour plus tard.",
    controls: 'Flèches · à venir'
  }
];

const PROJECT_MISSIONS = Profile.projects.map((p, i) => ({
  idx: i,
  title: p.titre,
  tag: p.tag,
  text: p.texte,
  score: 80 + i * 130,
  future: false
}));

const FUTURE_MISSION = {
  idx: Profile.projects.length,
  title: '???',
  tag: 'FUTUR PROJET',
  text: 'Un nouveau projet se prépare.',
  score: 80 + Profile.projects.length * 130,
  future: true
};

const MISSIONS = [...PROJECT_MISSIONS, FUTURE_MISSION];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatScore(value) {
  return String(Math.max(0, Math.round(value))).padStart(6, '0');
}

function loadSave() {
  const fallback = { unlocked: [], highScore: 0, muted: false };
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return fallback;
    const data = JSON.parse(raw);
    return {
      unlocked: Array.isArray(data.unlocked) ? data.unlocked.filter((n) => Number.isInteger(n)) : [],
      highScore: Number.isFinite(data.highScore) ? Math.max(0, data.highScore) : 0,
      muted: !!data.muted
    };
  } catch (error) {
    return fallback;
  }
}

let save = loadSave();

function persist() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(save));
  } catch (error) {
    // stockage indisponible : la partie reste jouable
  }
}

function isUnlocked(idx) {
  return save.unlocked.includes(idx);
}

function unlockedCount() {
  return MISSIONS.filter((mission) => isUnlocked(mission.idx)).length;
}

function nextMission() {
  return MISSIONS.find((mission) => !isUnlocked(mission.idx)) || null;
}

function missionTitle(mission) {
  if (mission.future) return isUnlocked(mission.idx) ? 'Prochain projet' : '???';
  return mission.title;
}

class ArcadeAudio {
  constructor() {
    this.ctx = null;
    this.muted = save.muted;
  }

  ensure() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
  }

  tone(freq, dur, type = 'square', gain = 0.04, delay = 0, slideTo = null) {
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const vol = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    vol.gain.setValueAtTime(0.0001, t0);
    vol.gain.exponentialRampToValueAtTime(gain, t0 + 0.008);
    vol.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(vol);
    vol.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  nav() { this.tone(660, 0.045, 'square', 0.022); }
  select() { this.tone(520, 0.05, 'triangle', 0.045); this.tone(780, 0.07, 'triangle', 0.045, 0.05); }
  start() { [392, 523, 659, 784].forEach((f, i) => this.tone(f, 0.09, 'square', 0.032, i * 0.07)); }
  unlock() { [659, 784, 988, 1319].forEach((f, i) => this.tone(f, 0.12, 'triangle', 0.05, i * 0.09)); }
  hit() { this.tone(140, 0.18, 'sawtooth', 0.045, 0, 55); }
  leak() { this.tone(220, 0.16, 'square', 0.035, 0, 110); }
  pulse() { this.tone(180, 0.3, 'sawtooth', 0.05, 0, 900); }
  over() { [330, 262, 196, 131].forEach((f, i) => this.tone(f, 0.22, 'square', 0.038, i * 0.16)); }
  deny() { this.tone(160, 0.09, 'square', 0.035, 0, 120); }
}

const audio = new ArcadeAudio();

const TEMPLATE = `
  <div class="arcade__room" aria-hidden="true">
    <div class="arcade__stars"></div>
    <div class="arcade__grid"></div>
    <div class="arcade__halo"></div>
  </div>
  <div class="arcade__cabinet" role="dialog" aria-modal="true" aria-labelledby="arcade-title">
    <header class="arcade__marquee">
      <span class="arcade__marquee-label">NF<span>.</span> ARCADE</span>
      <span class="arcade__marquee-sub">Atelier de Nicolas Fino · 1 crédit</span>
      <button class="arcade__close" type="button" data-arcade-close>ESC · QUITTER</button>
    </header>
    <div class="arcade__screen">
      <div class="arcade__screen-inner">
        <section class="arcade__menu" id="arcade-menu" aria-label="Sélection des cartouches">
          <div class="arcade__sysline">
            <span>NF-OS 1.0</span>
            <span class="arcade__blink">● EN LIGNE</span>
            <span id="arcade-count">0 / 5 PROJETS DÉBLOQUÉS</span>
          </div>
          <h1 class="arcade__title" id="arcade-title">CHOISIS TA CARTOUCHE</h1>
          <div class="arcade__layout">
            <nav class="arcade__carts" id="arcade-carts" aria-label="Cartouches"></nav>
            <article class="arcade__detail" id="arcade-detail" aria-live="polite"></article>
          </div>
          <footer class="arcade__foot">
            <span>↑ ↓ CHOISIR</span>
            <span>ENTRÉE JOUER</span>
            <span>ÉCHAP QUITTER</span>
          </footer>
        </section>
        <section class="arcade__play" id="arcade-play" hidden aria-label="Ship It, jeu d'arcade">
          <canvas id="arcade-canvas" width="960" height="540"></canvas>
          <div class="arcade__hud">
            <div class="hud__cell">
              <span>SCORE</span>
              <strong id="arc-score">000000</strong>
            </div>
            <div class="hud__cell hud__cell--mission">
              <span id="arc-next-label">PROCHAIN PROJET</span>
              <strong id="arc-next-name">TanaSync</strong>
              <div class="hud__bar"><span id="arc-next-bar"></span></div>
            </div>
            <div class="hud__cell hud__cell--right">
              <span>INTÉGRITÉ</span>
              <strong id="arc-lives">▲ ▲ ▲</strong>
              <span class="arcade__pulse" id="arc-pulse">PULSE ◆ ×1</span>
            </div>
          </div>
          <div class="arcade__toast" id="arcade-toast" role="status" aria-live="polite" hidden></div>
          <div class="arcade__gameover" id="arcade-gameover" hidden>
            <p class="gameover__kicker">CONNEXION PERDUE</p>
            <h2 class="gameover__title">GAME OVER</h2>
            <div class="gameover__stats">
              <div><span>SCORE</span><strong id="arc-over-score">000000</strong></div>
              <div><span>RECORD</span><strong id="arc-over-high">000000</strong></div>
              <div><span>PROJETS</span><strong id="arc-over-unlocked">0 / 5</strong></div>
            </div>
            <div class="gameover__actions">
              <button class="arcade__small-btn arcade__small-btn--pink" type="button" id="arc-replay">REJOUER</button>
              <button class="arcade__small-btn" type="button" data-arcade-menu>MENU</button>
            </div>
          </div>
          <button class="arcade__menu-back" id="arcade-menu-back" type="button">◀ MENU</button>
        </section>
      </div>
      <div class="arcade__crt" aria-hidden="true"></div>
    </div>
    <footer class="arcade__deck">
      <div class="arcade__stick" aria-hidden="true">
        <span class="arcade__stick-base"></span>
        <span class="arcade__stick-ball"></span>
      </div>
      <div class="arcade__deck-hint">
        <span>JOYSTICK</span>
        <strong>← → / A D</strong>
      </div>
      <button class="arcade__btn arcade__btn--pink" type="button" data-arcade-action="a" aria-label="Bouton A : jouer">
        <span>A</span><small>JOUER</small>
      </button>
      <button class="arcade__btn arcade__btn--cyan" type="button" data-arcade-action="b" aria-label="Bouton B : menu">
        <span>B</span><small>MENU</small>
      </button>
      <button class="arcade__btn arcade__btn--amber" type="button" data-arcade-action="c" aria-label="Bouton C : son">
        <span>C</span><small>SON</small>
      </button>
      <div class="arcade__deck-credit">NF-01 · 1987</div>
    </footer>
  </div>
`;

export function createArcade({ onClose } = {}) {
  const root = document.createElement('div');
  root.className = 'arcade';
  root.id = 'arcade';
  root.setAttribute('aria-hidden', 'true');
  root.setAttribute('inert', '');
  root.innerHTML = TEMPLATE;
  document.body.appendChild(root);

  const refs = {
    menu: root.querySelector('#arcade-menu'),
    play: root.querySelector('#arcade-play'),
    carts: root.querySelector('#arcade-carts'),
    detail: root.querySelector('#arcade-detail'),
    count: root.querySelector('#arcade-count'),
    close: root.querySelector('[data-arcade-close]'),
    gameover: root.querySelector('#arcade-gameover'),
    replay: root.querySelector('#arc-replay'),
    overScore: root.querySelector('#arc-over-score'),
    overHigh: root.querySelector('#arc-over-high'),
    overUnlocked: root.querySelector('#arc-over-unlocked'),
    menuBack: root.querySelector('#arcade-menu-back'),
    canvas: root.querySelector('#arcade-canvas'),
    score: root.querySelector('#arc-score'),
    lives: root.querySelector('#arc-lives'),
    pulse: root.querySelector('#arc-pulse'),
    nextLabel: root.querySelector('#arc-next-label'),
    nextName: root.querySelector('#arc-next-name'),
    nextBar: root.querySelector('#arc-next-bar'),
    toast: root.querySelector('#arcade-toast'),
    btnA: root.querySelector('[data-arcade-action="a"]'),
    btnALabel: root.querySelector('[data-arcade-action="a"] small'),
    btnC: root.querySelector('[data-arcade-action="c"]'),
    ctx: root.querySelector('#arcade-canvas').getContext('2d')
  };

  let isOpen = false;
  let state = 'menu';
  let selectedId = 'shipit';
  let lastFocus = null;
  let toastTimer = 0;
  let game = null;
  let gameRaf = 0;
  let lastTs = 0;
  let pointerActive = false;
  let pointerTarget = null;
  const keys = { left: false, right: false };

  /* ---------- menu rendering ---------- */

  function updateCount() {
    refs.count.textContent = `${unlockedCount()} / ${MISSIONS.length} PROJETS DÉBLOQUÉS`;
  }

  function updateMute() {
    refs.btnC.classList.toggle('is-off', save.muted);
    refs.btnC.setAttribute('aria-pressed', String(save.muted));
  }

  function renderCarts() {
    refs.carts.innerHTML = CARTRIDGES.map((cart) => `
      <button class="cart" type="button" data-cart="${cart.id}" aria-current="${cart.id === selectedId ? 'true' : 'false'}">
        <span class="cart__num">${cart.num}</span>
        <span class="cart__body">
          <span class="cart__name">${escapeHtml(cart.name)}</span>
          <span class="cart__genre">${escapeHtml(cart.genre)}</span>
        </span>
        <span class="cart__state">${escapeHtml(cart.available ? 'JOUABLE' : cart.state)}</span>
      </button>
    `).join('');
    refs.carts.querySelectorAll('[data-cart]').forEach((button) => {
      button.addEventListener('click', () => selectCart(button.dataset.cart, true));
      button.addEventListener('focus', () => {
        if (selectedId !== button.dataset.cart) selectCart(button.dataset.cart, false);
      });
    });
  }

  function updateCartSelection() {
    refs.carts.querySelectorAll('[data-cart]').forEach((button) => {
      const selected = button.dataset.cart === selectedId;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-current', selected ? 'true' : 'false');
    });
  }

  function renderDetail() {
    const cart = CARTRIDGES.find((item) => item.id === selectedId);
    if (!cart) return;
    const unlocked = unlockedCount();
    const allDone = unlocked === MISSIONS.length;
    const record = save.highScore > 0 ? ` · RECORD ${formatScore(save.highScore)}` : '';

    let html = `
      <header class="detail__head">
        <p class="detail__kicker">CARTOUCHE ${cart.num} · ${escapeHtml(cart.genre)}</p>
        <div class="detail__title-row">
          <h2 class="detail__title">${escapeHtml(cart.name)}</h2>
          <span class="detail__state ${cart.available ? '' : 'detail__state--soon'}">${escapeHtml(cart.available ? 'DÉMO JOUABLE' : cart.state)}</span>
        </div>
        <p class="detail__pitch">${escapeHtml(cart.pitch)}</p>
      </header>
      <p class="detail__desc">${escapeHtml(cart.desc)}</p>
    `;

    if (cart.available) {
      html += `
        <div class="detail__missions">
          <div class="detail__subhead">
            <span>PROJETS À DÉBLOQUER</span>
            <span>${unlocked} / ${MISSIONS.length}</span>
          </div>
          <ul class="mission-list">
            ${MISSIONS.map((mission) => {
              const open = isUnlocked(mission.idx);
              const title = missionTitle(mission);
              const tag = mission.future ? 'Futur projet · en préparation' : mission.tag;
              const points = open ? (mission.future ? 'TEASER' : 'DÉBLOQUÉ') : `${mission.score} PTS`;
              return `
                <li class="mission ${open ? 'is-open' : ''} ${mission.future ? 'mission--future' : ''}">
                  <span class="mission__mark">${open ? '◆' : '◇'}</span>
                  <span class="mission__copy">
                    <strong>${escapeHtml(title)}</strong>
                    <small>${escapeHtml(tag)}</small>
                  </span>
                  <span class="mission__pts">${escapeHtml(points)}</span>
                </li>
              `;
            }).join('')}
          </ul>
        </div>
        <div class="detail__controls">
          <span>CONTRÔLES</span>
          <strong>${escapeHtml(cart.controls)}</strong>
          <span>·</span>
          <span>ESPACE / A</span>
          <strong>PULSE</strong>
        </div>
        <div class="detail__cta">
          <button class="arcade__cta ${allDone ? 'arcade__cta--pink' : ''}" type="button" data-start>
            ${allDone ? '▶ BATTRE LE RECORD' : '▶ INSÉRER UNE PIÈCE'}
          </button>
          <span class="detail__cta-note">${escapeHtml(cart.note)}${record}${allDone ? ' · tous les projets sont ouverts' : ''}</span>
        </div>
      `;
    } else {
      html += `
        <div class="detail__missions">
          <div class="detail__subhead">
            <span>CE QUI T'ATTEND</span>
            <span>EN ATELIER</span>
          </div>
          <ul class="mission-list">
            <li class="mission">
              <span class="mission__mark">◇</span>
              <span class="mission__copy">
                <strong>Nouvelle cartouche</strong>
                <small>${escapeHtml(cart.pitch)}</small>
              </span>
              <span class="mission__pts">BIENTÔT</span>
            </li>
            <li class="mission">
              <span class="mission__mark">◇</span>
              <span class="mission__copy">
                <strong>Projets à débloquer</strong>
                <small>Les missions de la borne, avec une nouvelle mécanique</small>
              </span>
              <span class="mission__pts">BIENTÔT</span>
            </li>
          </ul>
        </div>
        <div class="detail__cta">
          <button class="arcade__cta" type="button" disabled>CARTOUCHE EN ATELIER</button>
          <span class="detail__cta-note">Prochainement sur la borne</span>
        </div>
      `;
    }

    refs.detail.innerHTML = html;
    const startButton = refs.detail.querySelector('[data-start]');
    if (startButton) startButton.addEventListener('click', startGame);
  }

  function renderAll() {
    renderCarts();
    updateCartSelection();
    renderDetail();
    updateCount();
    updateMute();
  }

  function selectCart(id, withSound = true) {
    if (!CARTRIDGES.some((cart) => cart.id === id)) return;
    if (selectedId === id) {
      updateCartSelection();
      return;
    }
    selectedId = id;
    updateCartSelection();
    renderDetail();
    if (withSound) audio.select();
  }

  function focusSelectedCart() {
    const button = refs.carts.querySelector(`[data-cart="${selectedId}"]`);
    if (button) button.focus({ preventScroll: true });
  }

  function moveSelection(delta) {
    const idx = CARTRIDGES.findIndex((cart) => cart.id === selectedId);
    const next = (idx + delta + CARTRIDGES.length) % CARTRIDGES.length;
    selectCart(CARTRIDGES[next].id, true);
    focusSelectedCart();
  }

  function startSelected() {
    const cart = CARTRIDGES.find((item) => item.id === selectedId);
    if (!cart || !cart.available) {
      audio.deny();
      return;
    }
    startGame();
  }

  function toggleMute() {
    save.muted = !save.muted;
    audio.setMuted(save.muted);
    persist();
    updateMute();
    if (!save.muted) audio.select();
  }

  /* ---------- open / close ---------- */

  function open() {
    if (isOpen) return;
    lastFocus = document.activeElement;
    isOpen = true;
    document.body.classList.add('arcade-open');
    root.classList.add('is-open');
    root.setAttribute('aria-hidden', 'false');
    root.removeAttribute('inert');
    audio.ensure();
    showMenu();
    requestAnimationFrame(focusSelectedCart);
  }

  function close() {
    if (!isOpen) return;
    stopGame();
    isOpen = false;
    document.body.classList.remove('arcade-open');
    root.classList.remove('is-open');
    root.setAttribute('aria-hidden', 'true');
    root.setAttribute('inert', '');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (error) { /* noop */ }
    }
    if (onClose) onClose();
  }

  function hideToast() {
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = 0;
    refs.toast.hidden = true;
  }

  function showMenu() {
    stopGame();
    state = 'menu';
    refs.play.hidden = true;
    refs.gameover.hidden = true;
    refs.menu.hidden = false;
    refs.btnALabel.textContent = 'JOUER';
    refs.btnA.setAttribute('aria-label', 'Bouton A : jouer');
    hideToast();
    renderAll();
    requestAnimationFrame(() => {
      if (isOpen && state === 'menu') focusSelectedCart();
    });
  }

  /* ---------- game ---------- */

  function makeStars() {
    const stars = [];
    for (let i = 0; i < 90; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        z: 0.3 + Math.random() * 0.9,
        size: Math.random() < 0.22 ? 2 : 1
      });
    }
    return stars;
  }

  function startGame() {
    const cart = CARTRIDGES.find((item) => item.id === selectedId);
    if (!cart || !cart.available) return;
    cancelAnimationFrame(gameRaf);
    state = 'play';
    refs.menu.hidden = true;
    refs.play.hidden = false;
    refs.gameover.hidden = true;
    hideToast();
    keys.left = false;
    keys.right = false;
    pointerActive = false;
    pointerTarget = null;
    game = {
      playerX: W / 2,
      bullets: [],
      enemies: [],
      particles: [],
      stars: makeStars(),
      score: 0,
      lives: 3,
      pulse: 1,
      invuln: 0,
      time: 0,
      spawnTimer: 0.45,
      bigTimer: 7.5,
      fireTimer: 0.15,
      shake: 0,
      flash: 0,
      running: true
    };
    audio.start();
    refs.btnALabel.textContent = 'PULSE';
    refs.btnA.setAttribute('aria-label', 'Bouton A : pulse');
    updateHud();
    lastTs = performance.now();
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    gameRaf = requestAnimationFrame(gameLoop);
  }

  function stopGame() {
    cancelAnimationFrame(gameRaf);
    keys.left = false;
    keys.right = false;
    pointerActive = false;
    pointerTarget = null;
    if (game) game.running = false;
    game = null;
  }

  function updateHud() {
    if (!game) return;
    refs.score.textContent = formatScore(game.score);
    refs.lives.textContent = game.lives > 0 ? '▲ '.repeat(game.lives).trim() : '—';
    refs.pulse.textContent = `PULSE ◆ ×${game.pulse}`;
    refs.pulse.style.opacity = game.pulse > 0 ? '1' : '0.35';
    const next = nextMission();
    if (next) {
      refs.nextLabel.textContent = 'PROCHAIN PROJET';
      refs.nextName.textContent = next.future ? 'Futur projet' : next.title;
      refs.nextBar.style.width = `${clamp((game.score / next.score) * 100, 0, 100).toFixed(1)}%`;
    } else {
      refs.nextLabel.textContent = 'TOUS LES PROJETS';
      refs.nextName.textContent = 'Débloqués';
      refs.nextBar.style.width = '100%';
    }
  }

  function showUnlock(mission) {
    if (toastTimer) window.clearTimeout(toastTimer);
    const title = mission.future ? 'Prochain projet' : mission.title;
    const small = mission.future ? 'Un nouveau projet se prépare.' : `${mission.tag} · ${mission.text}`;
    refs.toast.innerHTML = `<span>${mission.future ? 'TEASER DÉBLOQUÉ' : 'PROJET DÉBLOQUÉ'}</span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(small)}</small>`;
    refs.toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      refs.toast.hidden = true;
      toastTimer = 0;
    }, 2800);
  }

  function checkUnlocks() {
    if (!game) return;
    let next = nextMission();
    while (next && game.score >= next.score) {
      if (!isUnlocked(next.idx)) {
        save.unlocked = Array.from(new Set([...save.unlocked, next.idx])).sort((a, b) => a - b);
        persist();
        showUnlock(next);
        audio.unlock();
      }
      next = nextMission();
    }
    updateHud();
  }

  function addScore(points) {
    if (!game) return;
    game.score += points;
    updateHud();
    checkUnlocks();
  }

  function burst(x, y, color, amount) {
    if (!game) return;
    for (let i = 0; i < amount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 40 + Math.random() * 190;
      game.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.35 + Math.random() * 0.45,
        maxLife: 0.8,
        size: 2 + Math.random() * 4,
        color
      });
    }
  }

  function damagePlayer(reason) {
    if (!game || game.invuln > 0) return;
    game.invuln = 1.25;
    game.shake = 0.28;
    game.flash = 0.34;
    game.lives -= 1;
    if (reason === 'leak') audio.leak();
    else audio.hit();
    updateHud();
    if (game.lives <= 0) endGame();
  }

  function endGame() {
    if (!game) return;
    game.running = false;
    state = 'over';
    cancelAnimationFrame(gameRaf);
    if (game.score > save.highScore) {
      save.highScore = game.score;
      persist();
    }
    hideToast();
    refs.overScore.textContent = formatScore(game.score);
    refs.overHigh.textContent = formatScore(save.highScore);
    refs.overUnlocked.textContent = `${unlockedCount()} / ${MISSIONS.length}`;
    refs.gameover.hidden = false;
    refs.btnALabel.textContent = 'JOUER';
    refs.btnA.setAttribute('aria-label', 'Bouton A : rejouer');
    audio.over();
    updateHud();
    requestAnimationFrame(() => {
      if (state === 'over') refs.replay.focus({ preventScroll: true });
    });
  }

  function triggerPulse() {
    if (!game || state !== 'play') return;
    if (game.pulse <= 0) {
      audio.deny();
      return;
    }
    game.pulse -= 1;
    game.flash = 0.32;
    game.shake = 0.16;
    audio.pulse();
    const targets = game.enemies.slice();
    game.enemies.length = 0;
    for (const enemy of targets) {
      burst(enemy.x, enemy.y, enemy.color, 16);
      game.score += enemy.points;
    }
    updateHud();
    checkUnlocks();
  }

  function spawnSmall() {
    if (!game) return;
    const x = 50 + Math.random() * (W - 100);
    game.enemies.push({
      type: 'bug',
      x,
      y: -26,
      vx: (Math.random() - 0.5) * 52,
      vy: 88 + Math.random() * 54 + Math.min(70, game.time * 0.6),
      r: 17,
      hp: 1,
      points: 10,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() < 0.34 ? '#9d7bff' : '#ff5ad8'
    });
  }

  function spawnBig() {
    if (!game) return;
    const x = 80 + Math.random() * (W - 160);
    game.enemies.push({
      type: 'big',
      x,
      y: -46,
      vx: (Math.random() - 0.5) * 34,
      vy: 52 + Math.min(42, game.time * 0.3),
      r: 29,
      hp: 3,
      maxHp: 3,
      points: 30,
      phase: Math.random() * Math.PI * 2,
      color: '#ffbf76'
    });
  }

  function updateGame(dt) {
    if (!game || !game.running) return;
    game.time += dt;
    game.invuln = Math.max(0, game.invuln - dt);
    game.shake = Math.max(0, game.shake - dt * 2.6);
    game.flash = Math.max(0, game.flash - dt * 2.4);

    const speed = 560;
    let dir = 0;
    if (keys.left) dir -= 1;
    if (keys.right) dir += 1;
    if (dir !== 0) game.playerX += dir * speed * dt;
    if (pointerActive && pointerTarget !== null) {
      const diff = pointerTarget - game.playerX;
      const step = speed * 1.35 * dt;
      game.playerX += clamp(diff, -step, step);
    }
    game.playerX = clamp(game.playerX, PLAYER_MIN_X, PLAYER_MAX_X);

    game.fireTimer -= dt;
    if (game.fireTimer <= 0) {
      game.bullets.push({ x: game.playerX - 6, y: PLAYER_Y - 22, vy: -820 });
      game.bullets.push({ x: game.playerX + 6, y: PLAYER_Y - 22, vy: -820 });
      game.fireTimer = 0.14;
    }

    for (let i = game.bullets.length - 1; i >= 0; i--) {
      const bullet = game.bullets[i];
      bullet.y += bullet.vy * dt;
      if (bullet.y < -20) game.bullets.splice(i, 1);
    }

    game.spawnTimer -= dt;
    if (game.spawnTimer <= 0) {
      spawnSmall();
      game.spawnTimer = Math.max(0.34, 0.86 - game.time * 0.0045);
    }
    game.bigTimer -= dt;
    if (game.time > 6 && game.bigTimer <= 0) {
      spawnBig();
      game.bigTimer = 10 + Math.random() * 4;
    }

    for (let i = game.enemies.length - 1; i >= 0; i--) {
      const enemy = game.enemies[i];
      if (!game || !game.running) return;
      enemy.x += enemy.vx * dt;
      enemy.y += enemy.vy * dt;
      enemy.phase += dt * 3.2;
      if (enemy.x < enemy.r + 8) { enemy.x = enemy.r + 8; enemy.vx = Math.abs(enemy.vx); }
      if (enemy.x > W - enemy.r - 8) { enemy.x = W - enemy.r - 8; enemy.vx = -Math.abs(enemy.vx); }

      if (enemy.y > H + 34) {
        game.enemies.splice(i, 1);
        damagePlayer('leak');
        if (!game || !game.running) return;
        continue;
      }

      if (game.invuln <= 0 && Math.hypot(enemy.x - game.playerX, enemy.y - PLAYER_Y) < enemy.r + 15) {
        game.enemies.splice(i, 1);
        burst(enemy.x, enemy.y, enemy.color, 14);
        damagePlayer('collision');
        if (!game || !game.running) return;
        continue;
      }

      for (let j = game.bullets.length - 1; j >= 0; j--) {
        const bullet = game.bullets[j];
        if (Math.hypot(bullet.x - enemy.x, bullet.y - enemy.y) >= enemy.r + 4) continue;
        game.bullets.splice(j, 1);
        enemy.hp -= 1;
        if (enemy.hp <= 0) {
          burst(enemy.x, enemy.y, enemy.color, 15);
          game.enemies.splice(i, 1);
          addScore(enemy.points);
        } else {
          burst(bullet.x, bullet.y, '#f4ecdd', 3);
        }
        break;
      }
    }

    for (let i = game.particles.length - 1; i >= 0; i--) {
      const particle = game.particles[i];
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vy += 160 * dt;
      particle.life -= dt;
      if (particle.life <= 0) game.particles.splice(i, 1);
    }

    for (const star of game.stars) {
      star.y += (star.z * 58 + 18) * dt;
      if (star.y > H + 4) {
        star.y = -4;
        star.x = Math.random() * W;
      }
    }
  }

  function drawGrid(ctx) {
    ctx.save();
    ctx.strokeStyle = 'rgba(157, 123, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const x = (i / 10) * W;
      ctx.beginPath();
      ctx.moveTo(W / 2 + (x - W / 2) * 0.16, 336);
      ctx.lineTo(x + (i % 2 ? -44 : 44), H + 20);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const y = 336 + Math.pow(t, 1.8) * (H - 336);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(111, 243, 255, 0.16)';
    ctx.beginPath();
    ctx.moveTo(0, 336);
    ctx.lineTo(W, 336);
    ctx.stroke();
    ctx.restore();
  }

  function drawPlayer(ctx, x) {
    ctx.save();
    ctx.translate(x, PLAYER_Y);
    ctx.shadowColor = '#6ff3ff';
    ctx.shadowBlur = 18;
    ctx.fillStyle = '#c9fbff';
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(18, 16);
    ctx.lineTo(6, 12);
    ctx.lineTo(0, 18);
    ctx.lineTo(-6, 12);
    ctx.lineTo(-18, 16);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#0b0615';
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(6, 4);
    ctx.lineTo(-6, 4);
    ctx.closePath();
    ctx.fill();
    const flame = 8 + Math.random() * 8;
    ctx.shadowColor = '#ffbf76';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#ffbf76';
    ctx.beginPath();
    ctx.moveTo(-6, 16);
    ctx.lineTo(0, 16 + flame);
    ctx.lineTo(6, 16);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawEnemy(ctx, enemy) {
    ctx.save();
    ctx.translate(enemy.x, enemy.y);
    ctx.rotate(Math.sin(enemy.phase) * 0.12);
    ctx.shadowColor = enemy.color;
    ctx.shadowBlur = 16;
    ctx.fillStyle = enemy.color;
    if (enemy.type === 'big') {
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const angle = Math.PI / 6 + (k * Math.PI) / 3;
        const px = Math.cos(angle) * enemy.r;
        const py = Math.sin(angle) * enemy.r * 0.82;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#120a20';
      ctx.beginPath();
      ctx.arc(0, 0, enemy.r * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f4ecdd';
      for (const dx of [-10, 0, 10]) {
        ctx.beginPath();
        ctx.arc(dx, -2, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = enemy.color;
      for (let k = 0; k < enemy.maxHp; k++) {
        ctx.globalAlpha = k < enemy.hp ? 1 : 0.22;
        ctx.fillRect(-18 + k * 13, 24, 9, 3);
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -enemy.r);
      ctx.lineTo(enemy.r, 0);
      ctx.lineTo(0, enemy.r);
      ctx.lineTo(-enemy.r, 0);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = enemy.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-6, -enemy.r + 5);
      ctx.lineTo(-12, -enemy.r - 6);
      ctx.moveTo(6, -enemy.r + 5);
      ctx.lineTo(12, -enemy.r - 6);
      ctx.stroke();
      ctx.fillStyle = '#0b0615';
      ctx.fillRect(-8, -4, 4, 5);
      ctx.fillRect(4, -4, 4, 5);
    }
    ctx.restore();
  }

  function drawGame() {
    if (!game) return;
    const ctx = refs.ctx;
    ctx.save();
    if (game.shake > 0) {
      const amount = game.shake * 15;
      ctx.translate((Math.random() - 0.5) * amount, (Math.random() - 0.5) * amount);
    }
    ctx.fillStyle = '#05030c';
    ctx.fillRect(-40, -40, W + 80, H + 80);
    const gradient = ctx.createLinearGradient(0, 0, 0, H);
    gradient.addColorStop(0, '#080414');
    gradient.addColorStop(0.65, '#05030c');
    gradient.addColorStop(1, '#0c0618');
    ctx.fillStyle = gradient;
    ctx.fillRect(-40, -40, W + 80, H + 80);

    drawGrid(ctx);

    for (const star of game.stars) {
      ctx.globalAlpha = 0.25 + star.z * 0.65;
      ctx.fillStyle = star.z > 0.95 ? '#6ff3ff' : '#f4ecdd';
      ctx.fillRect(star.x, star.y, star.size, star.size);
    }
    ctx.globalAlpha = 1;

    ctx.save();
    ctx.shadowColor = '#6ff3ff';
    ctx.shadowBlur = 12;
    ctx.fillStyle = '#aef9ff';
    for (const bullet of game.bullets) {
      ctx.fillRect(bullet.x - 2, bullet.y - 12, 4, 16);
    }
    ctx.restore();

    for (const enemy of game.enemies) drawEnemy(ctx, enemy);

    if (!(game.invuln > 0 && Math.floor(game.invuln * 18) % 2 === 0)) {
      drawPlayer(ctx, game.playerX);
    }

    for (const particle of game.particles) {
      ctx.globalAlpha = clamp(particle.life / particle.maxLife, 0, 1);
      ctx.fillStyle = particle.color;
      ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
    }
    ctx.globalAlpha = 1;

    if (game.flash > 0) {
      ctx.fillStyle = `rgba(255, 90, 216, ${Math.min(0.32, game.flash * 0.75).toFixed(3)})`;
      ctx.fillRect(-40, -40, W + 80, H + 80);
    }
    ctx.restore();
  }

  function gameLoop(ts) {
    if (!game || !game.running) return;
    const dt = Math.min(0.034, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    updateGame(dt);
    if (game) drawGame();
    if (game && game.running) gameRaf = requestAnimationFrame(gameLoop);
  }

  /* ---------- input ---------- */

  function canvasX(event) {
    const rect = refs.canvas.getBoundingClientRect();
    if (!rect.width) return game ? game.playerX : W / 2;
    return clamp(((event.clientX - rect.left) / rect.width) * W, PLAYER_MIN_X, PLAYER_MAX_X);
  }

  refs.canvas.addEventListener('pointerdown', (event) => {
    if (state !== 'play' || !game) return;
    if (event.button !== undefined && event.button !== 0 && event.pointerType === 'mouse') return;
    pointerActive = true;
    pointerTarget = canvasX(event);
    try { refs.canvas.setPointerCapture(event.pointerId); } catch (error) { /* noop */ }
  });
  refs.canvas.addEventListener('pointermove', (event) => {
    if (state !== 'play' || !pointerActive) return;
    pointerTarget = canvasX(event);
  });
  const endPointer = () => {
    pointerActive = false;
    pointerTarget = null;
  };
  refs.canvas.addEventListener('pointerup', endPointer);
  refs.canvas.addEventListener('pointercancel', endPointer);
  refs.canvas.addEventListener('lostpointercapture', endPointer);

  function handleAction(action) {
    if (action === 'a') {
      if (state === 'menu') startSelected();
      else if (state === 'play') triggerPulse();
      else if (state === 'over') startGame();
      return;
    }
    if (action === 'b') {
      if (state === 'menu') close();
      else showMenu();
      return;
    }
    if (action === 'c') toggleMute();
  }

  root.addEventListener('click', (event) => {
    const closeBtn = event.target.closest('[data-arcade-close]');
    if (closeBtn) {
      close();
      return;
    }
    const menuBtn = event.target.closest('[data-arcade-menu]');
    if (menuBtn) {
      showMenu();
      return;
    }
    const actionBtn = event.target.closest('[data-arcade-action]');
    if (actionBtn) handleAction(actionBtn.dataset.arcadeAction);
  });

  refs.menuBack.addEventListener('click', showMenu);
  refs.replay.addEventListener('click', startGame);

  function visibleFocusable() {
    return Array.from(root.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'))
      .filter((element) => element.getClientRects().length > 0 && !element.closest('[hidden]'));
  }

  function trapFocus(event) {
    const items = visibleFocusable();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    } else if (!root.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  }

  function onKeyDown(event) {
    if (!isOpen) return;
    const key = event.key;
    if (key === 'Tab') {
      trapFocus(event);
      return;
    }

    if (state === 'menu') {
      if (key === 'ArrowDown' || key === 'ArrowRight') {
        event.preventDefault();
        event.stopPropagation();
        moveSelection(1);
      } else if (key === 'ArrowUp' || key === 'ArrowLeft') {
        event.preventDefault();
        event.stopPropagation();
        moveSelection(-1);
      } else if (key === 'Enter' || key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        startSelected();
      } else if (key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        close();
      } else if (key === 'm' || key === 'M') {
        toggleMute();
      }
      return;
    }

    if (state === 'play') {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(key)) {
        event.preventDefault();
        event.stopPropagation();
      }
      if (key === 'ArrowLeft' || key === 'a' || key === 'A') keys.left = true;
      if (key === 'ArrowRight' || key === 'd' || key === 'D') keys.right = true;
      if (key === ' ' || key === 'ArrowUp' || key === 'w' || key === 'W') triggerPulse();
      if (key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        showMenu();
      }
      if (key === 'm' || key === 'M') toggleMute();
      return;
    }

    if (state === 'over') {
      if (key === 'Enter' || key === ' ' || key === 'r' || key === 'R') {
        event.preventDefault();
        event.stopPropagation();
        startGame();
      } else if (key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        showMenu();
      } else if (key === 'm' || key === 'M') {
        toggleMute();
      }
    }
  }

  function onKeyUp(event) {
    if (!isOpen) return;
    const key = event.key;
    if (key === 'ArrowLeft' || key === 'a' || key === 'A') keys.left = false;
    if (key === 'ArrowRight' || key === 'd' || key === 'D') keys.right = false;
  }

  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);

  renderAll();

  return {
    open,
    close,
    isOpen: () => isOpen,
    resetProgress() {
      save = { unlocked: [], highScore: 0, muted: save.muted };
      persist();
      renderAll();
    }
  };
}
