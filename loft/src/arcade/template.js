export const TEMPLATE = `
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

export function queryRefs(root) {
  return {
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
}
