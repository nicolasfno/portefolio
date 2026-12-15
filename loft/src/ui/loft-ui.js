import * as THREE from 'three';

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function createLoftUI({ scene, camera, controls, anchors, views, overview, content, labels, arcadeAnchor, onArcade }) {
  const app = document.getElementById('app');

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
    '<h2 class="panel__title"></h2>' +
    '<div class="panel__body"></div>';
  app.appendChild(panel);

  const panelTitle = panel.querySelector('.panel__title');
  const panelBody = panel.querySelector('.panel__body');
  const panelClose = panel.querySelector('.panel__close');

  const buttons = {};
  Object.keys(anchors).forEach((id) => {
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

  function animateTo(position, target, duration = 1.15) {
    anim = {
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPos: new THREE.Vector3(position[0], position[1], position[2]),
      toTarget: new THREE.Vector3(target[0], target[1], target[2]),
      start: performance.now(),
      duration: duration * 1000
    };
    controls.enabled = false;
  }

  function openPanel(id) {
    const item = content[id];
    if (!item) return;
    panelTitle.textContent = item.title;
    panelBody.innerHTML = item.html;
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    panel.scrollTop = 0;
    panelClose.focus({ preventScroll: true });
  }

  function closePanel(returnToOverview = true) {
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    hotspotsEl.classList.remove('is-hidden');
    const previous = activeId;
    activeId = null;
    if (returnToOverview) {
      animateTo(overview.position, overview.target, 1.15);
    }
    if (previous && buttons[previous]) {
      buttons[previous].focus({ preventScroll: true });
    }
  }

  function focusOn(id) {
    const view = views[id];
    if (!view) return;
    activeId = id;
    hotspotsEl.classList.add('is-hidden');
    animateTo(view.position, view.target, 1.15);
    openPanel(id);
  }

  function update() {
    if (anim) {
      const t = Math.min(1, (performance.now() - anim.start) / anim.duration);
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
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (document.body.classList.contains('arcade-open')) return;
    if (panel.classList.contains('is-open')) {
      closePanel(true);
    } else if (!activeId) {
      animateTo(overview.position, overview.target, 1.0);
    }
  });

  return { update, focusOn, closePanel };
}
