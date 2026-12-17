import * as THREE from 'three';

const tmp = new THREE.Vector3();

function projeter(point, camera) {
  tmp.set(point[0], point[1], point[2]).project(camera);
  const visible = tmp.z < 1 && tmp.z > -1 && Math.abs(tmp.x) < 1.06 && Math.abs(tmp.y) < 1.06;
  return {
    visible,
    left: ((tmp.x * 0.5 + 0.5) * window.innerWidth).toFixed(1) + 'px',
    top: ((-tmp.y * 0.5 + 0.5) * window.innerHeight).toFixed(1) + 'px'
  };
}

export function createHotspots(app, {
  anchors,
  views,
  content,
  labels,
  arcadeAnchor,
  onSelect,
  onArcade
}) {
  const element = document.createElement('div');
  element.className = 'hotspots';
  app.appendChild(element);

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
    btn.addEventListener('click', () => onSelect(id));
    element.appendChild(btn);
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
    element.appendChild(arcadeButton);
  }

  function setHidden(hidden) {
    element.classList.toggle('is-hidden', hidden);
  }

  function placerBouton(btn, point, camera, display) {
    const pos = projeter(point, camera);
    if (!pos.visible) {
      btn.style.display = 'none';
      return;
    }
    btn.style.display = display;
    btn.style.left = pos.left;
    btn.style.top = pos.top;
  }

  function update(camera, activeId) {
    Object.keys(buttons).forEach((id) => {
      const btn = buttons[id];
      if (activeId) {
        btn.style.display = 'none';
        return;
      }
      placerBouton(btn, anchors[id], camera, 'block');
    });

    if (!arcadeButton) return;
    if (activeId) {
      arcadeButton.style.display = 'none';
      return;
    }
    placerBouton(arcadeButton, arcadeAnchor, camera, 'flex');
  }

  return { element, buttons, order, setHidden, update };
}
