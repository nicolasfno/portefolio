import * as THREE from 'three';

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function createLoftUI({ scene, camera, controls, anchors, views, overview, content, labels, arcadeAnchor, onArcade }) {
  const app = document.getElementById('app');
  const reduceMotion = () => window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hotspotsEl = document.createElement('div');
  hotspotsEl.className = 'hotspots';
  app.appendChild(hotspotsEl);

  const panel = document.createElement('aside');
  panel.className = 'panel';
  panel.id = 'loft-panel';
  panel.setAttribute('aria-hidden', 'true');
  panel.innerHTML =
    '<button class="panel__close" type="button" aria-label="Fermer le panneau">&times;</button>' +
    '<p class="panel__kicker">Loft · Nicolas Fino</p>' +
    '<h2 class="panel__title" id="loft-panel-title" aria-live="polite"></h2>' +
    '<div class="panel__body"></div>' +
    '<div class="panel__nav" aria-label="Visiter les autres lieux du loft">' +
      '<button class="panel__nav-btn" type="button" data-panel-prev aria-label="Lieu précédent">' +
        '<span class="panel__nav-dir">← Précédent</span>' +
        '<strong class="panel__nav-place"></strong>' +
      '</button>' +
      '<button class="panel__nav-btn" type="button" data-panel-next aria-label="Lieu suivant">' +
        '<span class="panel__nav-dir">Suivant →</span>' +
        '<strong class="panel__nav-place"></strong>' +
      '</button>' +
    '</div>';
  app.appendChild(panel);

  const panelTitle = panel.querySelector('.panel__title');
  const panelBody = panel.querySelector('.panel__body');
  const panelClose = panel.querySelector('.panel__close');
  const navPrev = panel.querySelector('[data-panel-prev]');
  const navNext = panel.querySelector('[data-panel-next]');
  const placePrev = navPrev.querySelector('.panel__nav-place');
  const placeNext = navNext.querySelector('.panel__nav-place');

  const buttons = {};
  const order = [];
  Object.keys(anchors).forEach((id) => {
    if (!views[id] || !content[id] || !labels[id]) return;
    order.push(id);
    const btn = document.createElement('button');
    btn.className = 'hotspot';
    btn.type = 'button';
    btn.setAttribute('aria-label', labels[id] || id);
    btn.innerHTML = '<span class="hotspot__label">' + (labels[id] || id) + '</span>';
    btn.addEventListener('click', () => focusOn(id));
    hotspotsEl.appendChild(btn);
    buttons[id] = btn;
  });

  let arcadeButton = null;
  if (arcadeAnchor) {
    arcadeButton = document.createElement('button');
    arcadeButton.className = 'hotspot hotspot--arcade';
    arcadeButton.type = 'button';
    arcadeButton.setAttribute('aria-label', "Jouer sur la borne d'arcade");
    arcadeButton.innerHTML = '<span class="hotspot__icon">▶</span><span class="hotspot__label">Jouer sur la borne</span>';
    arcadeButton.addEventListener('click', () => {
      if (onArcade) onArcade();
    });
    hotspotsEl.appendChild(arcadeButton);
  }

  const tmp = new THREE.Vector3();
  let activeId = null;
  let anim = null;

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

  function animateTo(position, target, duration = 1.15) {
    anim = {
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPos: new THREE.Vector3(position[0], position[1], position[2]),
      toTarget: new THREE.Vector3(target[0], target[1], target[2]),
      start: performance.now(),
      duration: reduceMotion() ? 0 : duration * 1000
    };
    controls.enabled = false;
  }

  function majNavigation() {
    const precedent = voisin(activeId, -1);
    const suivant = voisin(activeId, 1);
    placePrev.textContent = precedent ? labels[precedent] : '';
    placeNext.textContent = suivant ? labels[suivant] : '';
    navPrev.disabled = !precedent;
    navNext.disabled = !suivant;
  }

  function openPanel(id, focusClose = true) {
    const item = content[id];
    if (!item) return;
    panelTitle.textContent = item.title;
    panelBody.innerHTML = item.html;
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    panelBody.scrollTop = 0;
    majNavigation();
    if (focusClose) panelClose.focus({ preventScroll: true });
  }

  function closePanel(returnToOverview = true) {
    const previous = activeId;
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    hotspotsEl.classList.remove('is-hidden');
    activeId = null;
    if (previous) ecrireHash('');
    if (returnToOverview) {
      animateTo(overview.position, overview.target, 1.15);
    }
    if (previous && buttons[previous]) {
      buttons[previous].focus({ preventScroll: true });
    }
  }

  function focusOn(id, options = {}) {
    const view = views[id];
    if (!view || !content[id]) return;
    activeId = id;
    hotspotsEl.classList.add('is-hidden');
    animateTo(view.position, view.target, 1.15);
    openPanel(id, options.focusClose !== false);
    if (options.syncHash !== false) ecrireHash(id);
  }

  function resetView() {
    if (panel.classList.contains('is-open') || activeId) {
      closePanel(true);
      return;
    }
    animateTo(overview.position, overview.target, 1.0);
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
    if (anim) {
      const t = anim.duration <= 0 ? 1 : Math.min(1, (performance.now() - anim.start) / anim.duration);
      const e = easeInOut(t);
      camera.position.lerpVectors(anim.fromPos, anim.toPos, e);
      controls.target.lerpVectors(anim.fromTarget, anim.toTarget, e);
      camera.lookAt(controls.target);
      if (t >= 1) {
        anim = null;
        controls.enabled = true;
        controls.update();
      }
    }

    const w = window.innerWidth;
    const h = window.innerHeight;
    Object.keys(buttons).forEach((id) => {
      const btn = buttons[id];
      const a = anchors[id];
      tmp.set(a[0], a[1], a[2]).project(camera);
      const visible = tmp.z < 1 && tmp.z > -1 && Math.abs(tmp.x) < 1.06 && Math.abs(tmp.y) < 1.06;
      if (!visible || activeId) {
        btn.style.display = 'none';
        return;
      }
      btn.style.display = 'block';
      btn.style.left = ((tmp.x * 0.5 + 0.5) * w).toFixed(1) + 'px';
      btn.style.top = ((-tmp.y * 0.5 + 0.5) * h).toFixed(1) + 'px';
    });

    if (arcadeButton) {
      if (activeId) {
        arcadeButton.style.display = 'none';
      } else {
        tmp.set(arcadeAnchor[0], arcadeAnchor[1], arcadeAnchor[2]).project(camera);
        const visible = tmp.z < 1 && tmp.z > -1 && Math.abs(tmp.x) < 1.06 && Math.abs(tmp.y) < 1.06;
        arcadeButton.style.display = visible ? 'flex' : 'none';
        if (visible) {
          arcadeButton.style.left = ((tmp.x * 0.5 + 0.5) * w).toFixed(1) + 'px';
          arcadeButton.style.top = ((-tmp.y * 0.5 + 0.5) * h).toFixed(1) + 'px';
        }
      }
    }
  }

  panelClose.addEventListener('click', () => closePanel(true));
  navPrev.addEventListener('click', () => goRelative(-1));
  navNext.addEventListener('click', () => goRelative(1));

  const resetButton = document.getElementById('loft-reset');
  if (resetButton) {
    resetButton.addEventListener('click', resetView);
  }

  document.addEventListener('keydown', (event) => {
    if (document.body.classList.contains('arcade-open')) return;
    if (event.key === 'Escape') {
      if (panel.classList.contains('is-open')) {
        closePanel(true);
      } else if (!activeId) {
        resetView();
      }
      return;
    }
    if (!panel.classList.contains('is-open')) return;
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
