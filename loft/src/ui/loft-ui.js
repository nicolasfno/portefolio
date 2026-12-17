import { createPanel } from './loft-panel.js';
import { createHotspots } from './loft-hotspots.js';
import { createCameraController } from './loft-camera.js';

export function createLoftUI({ scene, camera, controls, anchors, views, overview, content, labels, arcadeAnchor, onArcade }) {
  const app = document.getElementById('app');
  const cameraCtl = createCameraController({ camera, controls, overview });

  let activeId = null;

  const hotspots = createHotspots(app, {
    anchors,
    views,
    content,
    labels,
    arcadeAnchor,
    onSelect: (id) => focusOn(id),
    onArcade
  });
  const panel = createPanel(app);

  const { buttons, order } = hotspots;

  function ecrireHash(id) {
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, '', id ? base + '#' + id : base);
  }

  function idDuHash() {
    const brut = decodeURIComponent((window.location.hash || '').slice(1));
    return order.includes(brut) ? brut : null;
  }

  function voisin(id, pas) {
    const index = order.indexOf(id);
    if (index < 0) return null;
    return order[(index + pas + order.length) % order.length];
  }

  function majNavigation() {
    const precedent = voisin(activeId, -1);
    const suivant = voisin(activeId, 1);
    panel.setNavigation(precedent, suivant, labels);
  }

  function openPanel(id, focusClose = true) {
    const item = content[id];
    if (!item) return;
    panel.open(item);
    majNavigation();
    if (focusClose) panel.focusClose();
  }

  function closePanel(returnToOverview = true) {
    const previous = activeId;
    panel.close();
    hotspots.setHidden(false);
    activeId = null;
    if (previous) ecrireHash('');
    if (returnToOverview) {
      cameraCtl.afficherVueEnsemble(1.15);
    }
    if (previous && buttons[previous]) {
      buttons[previous].focus({ preventScroll: true });
    }
  }

  function focusOn(id, options = {}) {
    const view = views[id];
    if (!view || !content[id]) return;
    activeId = id;
    hotspots.setHidden(true);
    cameraCtl.animateTo(view.position, view.target, 1.15);
    openPanel(id, options.focusClose !== false);
    if (options.syncHash !== false) ecrireHash(id);
  }

  function resetView() {
    if (panel.isOpen() || activeId) {
      closePanel(true);
      return;
    }
    cameraCtl.afficherVueEnsemble(1.0);
    ecrireHash('');
  }

  function goRelative(pas) {
    if (!activeId) return;
    const cible = voisin(activeId, pas);
    if (cible) {
      focusOn(cible, { focusClose: false });
    }
  }

  function update() {
    cameraCtl.update();
    hotspots.update(camera, activeId);
  }

  panel.closeButton.addEventListener('click', () => closePanel(true));
  panel.prevButton.addEventListener('click', () => goRelative(-1));
  panel.nextButton.addEventListener('click', () => goRelative(1));

  const resetButton = document.getElementById('loft-reset');
  if (resetButton) {
    resetButton.addEventListener('click', resetView);
  }

  document.addEventListener('keydown', (event) => {
    if (document.body.classList.contains('arcade-open')) return;
    if (event.key === 'Escape') {
      if (panel.isOpen()) {
        closePanel(true);
      } else if (!activeId) {
        resetView();
      }
      return;
    }
    if (!panel.isOpen()) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.target && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
    event.preventDefault();
    goRelative(event.key === 'ArrowLeft' ? -1 : 1);
  });

  window.addEventListener('hashchange', () => {
    if (document.body.classList.contains('arcade-open')) return;
    const cible = idDuHash();
    if (cible && cible !== activeId) {
      focusOn(cible, { syncHash: false, focusClose: false });
      return;
    }
    if (!cible && activeId) {
      closePanel(true);
    }
  });

  const depart = idDuHash();
  if (depart) {
    focusOn(depart, { syncHash: false, focusClose: false });
  }

  return { update, focusOn, closePanel, resetView };
}
