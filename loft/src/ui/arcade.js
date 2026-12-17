import './arcade.css';
import {
  CARTRIDGES,
  MISSIONS,
  W,
  PLAYER_MIN_X,
  PLAYER_MAX_X,
  clamp,
  escapeHtml,
  formatScore
} from '../arcade/data.js';
import {
  save,
  isUnlocked,
  unlockedCount,
  nextMission,
  missionTitle,
  unlockMission,
  recordHighScore,
  toggleMuted,
  resetProgress as resetStoredProgress
} from '../arcade/storage.js';
import { ArcadeAudio } from '../arcade/audio.js';
import { createGame, activatePulse, updateGame } from '../arcade/game.js';
import { drawGame } from '../arcade/render.js';
import { TEMPLATE, queryRefs } from '../arcade/template.js';
import { renderCartsHtml, renderDetailHtml } from '../arcade/menu-view.js';

const audio = new ArcadeAudio(save.muted);

export function createArcade({ onClose } = {}) {
  const root = document.createElement('div');
  root.className = 'arcade';
  root.id = 'arcade';
  root.setAttribute('aria-hidden', 'true');
  root.setAttribute('inert', '');
  root.innerHTML = TEMPLATE;
  document.body.appendChild(root);

  const refs = queryRefs(root);

  let isOpen = false;
  let state = 'menu';
  let selectedId = 'shipit';
  let lastFocus = null;
  let toastTimer = 0;
  let game = null;
  let gameRaf = 0;
  let lastTs = 0;
  const input = { left: false, right: false, pointerActive: false, pointerTarget: null };

  /* ---------- menu rendering ---------- */

  function updateCount() {
    refs.count.textContent = `${unlockedCount()} / ${MISSIONS.length} PROJETS DÉBLOQUÉS`;
  }

  function updateMute() {
    refs.btnC.classList.toggle('is-off', save.muted);
    refs.btnC.setAttribute('aria-pressed', String(save.muted));
  }

  function renderCarts() {
    refs.carts.innerHTML = renderCartsHtml(selectedId);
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
    refs.detail.innerHTML = renderDetailHtml(cart, {
      unlocked,
      allDone,
      highScore: save.highScore,
      isUnlocked,
      missionTitle
    });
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
    const muted = toggleMuted();
    audio.setMuted(muted);
    updateMute();
    if (!muted) audio.select();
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

  function startGame() {
    const cart = CARTRIDGES.find((item) => item.id === selectedId);
    if (!cart || !cart.available) return;
    cancelAnimationFrame(gameRaf);
    state = 'play';
    refs.menu.hidden = true;
    refs.play.hidden = false;
    refs.gameover.hidden = true;
    hideToast();
    input.left = false;
    input.right = false;
    input.pointerActive = false;
    input.pointerTarget = null;
    game = createGame();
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
    input.left = false;
    input.right = false;
    input.pointerActive = false;
    input.pointerTarget = null;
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
        unlockMission(next.idx);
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
    recordHighScore(game.score);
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
    if (!activatePulse(game)) {
      audio.deny();
      return;
    }
    audio.pulse();
    updateHud();
    checkUnlocks();
  }

  function gameLoop(ts) {
    if (!game || !game.running) return;
    const dt = Math.min(0.034, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;
    updateGame(game, dt, input, { damagePlayer, addScore });
    if (game) drawGame(refs.ctx, game);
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
    input.pointerActive = true;
    input.pointerTarget = canvasX(event);
    try { refs.canvas.setPointerCapture(event.pointerId); } catch (error) { /* noop */ }
  });
  refs.canvas.addEventListener('pointermove', (event) => {
    if (state !== 'play' || !input.pointerActive) return;
    input.pointerTarget = canvasX(event);
  });
  const endPointer = () => {
    input.pointerActive = false;
    input.pointerTarget = null;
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

  function handleMenuKey(event, key) {
    if (key === 'ArrowDown' || key === 'ArrowRight') {
      event.preventDefault();
      event.stopPropagation();
      moveSelection(1);
      return;
    }
    if (key === 'ArrowUp' || key === 'ArrowLeft') {
      event.preventDefault();
      event.stopPropagation();
      moveSelection(-1);
      return;
    }
    if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      startSelected();
      return;
    }
    if (key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
      return;
    }
    if (key === 'm' || key === 'M') toggleMute();
  }

  function handlePlayKey(event, key) {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(key)) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (key === 'ArrowLeft' || key === 'a' || key === 'A') input.left = true;
    if (key === 'ArrowRight' || key === 'd' || key === 'D') input.right = true;
    if (key === ' ' || key === 'ArrowUp' || key === 'w' || key === 'W') triggerPulse();
    if (key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      showMenu();
    }
    if (key === 'm' || key === 'M') toggleMute();
  }

  function handleOverKey(event, key) {
    if (key === 'Enter' || key === ' ' || key === 'r' || key === 'R') {
      event.preventDefault();
      event.stopPropagation();
      startGame();
      return;
    }
    if (key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      showMenu();
      return;
    }
    if (key === 'm' || key === 'M') toggleMute();
  }

  function onKeyDown(event) {
    if (!isOpen) return;
    const key = event.key;
    if (key === 'Tab') {
      trapFocus(event);
      return;
    }
    if (state === 'menu') {
      handleMenuKey(event, key);
      return;
    }
    if (state === 'play') {
      handlePlayKey(event, key);
      return;
    }
    if (state === 'over') {
      handleOverKey(event, key);
    }
  }

  function onKeyUp(event) {
    if (!isOpen) return;
    const key = event.key;
    if (key === 'ArrowLeft' || key === 'a' || key === 'A') input.left = false;
    if (key === 'ArrowRight' || key === 'd' || key === 'D') input.right = false;
  }

  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);

  renderAll();

  return {
    open,
    close,
    isOpen: () => isOpen,
    resetProgress() {
      resetStoredProgress();
      renderAll();
    }
  };
}
