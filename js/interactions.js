/*
 * interactions.js : responsabilite unique = detecter le survol et le clic
 * sur les objets de la piece (raycasting), signaler l'identifiant choisi,
 * et montrer quel objet est cliquable (halo pulsant sur TOUTES ses pieces).
 */
const Interactions = (function () {
  const canvas = Scene.canvas;
  const label = document.getElementById('label');
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const GLOW_COLOR = new THREE.Color(0x8b5cf6);
  const BLACK = new THREE.Color(0x000000);
  const BOOST = 1.25;      // eclaircissement de l'objet survole
  const PULSE_SPEED = 4;   // vitesse du pulse (rad/s)

  let hotspots = [];
  let allMeshes = [];
  const owner = new Map(); // mesh -> hotspot
  let hovered = null;
  let time = 0;

  // Chaque mesh recoit son propre materiau, pour que le halo ne touche
  // que l'objet survole et pas les meubles qui partagent un meme bois.
  function prepare(list) {
    list.forEach(function (spot) {
      spot.meshes.forEach(function (m) {
        m.material = m.material.clone();
        m.material.userData.baseColor = m.material.color.clone();
        owner.set(m, spot);
        allMeshes.push(m);
      });
    });
  }

  function setHighlight(spot, on, intensity) {
    if (!spot) return;
    spot.meshes.forEach(function (m) {
      const mat = m.material;
      const base = mat.userData.baseColor;
      mat.color.copy(base);
      if (on) mat.color.multiplyScalar(BOOST);
      if (mat.emissive) {
        mat.emissive.copy(on ? GLOW_COLOR : BLACK);
        mat.emissiveIntensity = on ? intensity : 0;
      }
    });
  }

  function updatePointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function pick() {
    raycaster.setFromCamera(pointer, Scene.camera);
    const hit = raycaster.intersectObjects(allMeshes, false)[0];
    return hit ? owner.get(hit.object) : null;
  }

  function setHovered(spot) {
    if (spot === hovered) return;
    setHighlight(hovered, false, 0);
    hovered = spot;
    setHighlight(hovered, true, 0.3);
    canvas.style.cursor = spot ? 'pointer' : 'default';
  }

  function onMove(event) {
    updatePointer(event);
    const spot = pick();
    setHovered(spot);
    if (spot) {
      label.textContent = spot.label;
      label.style.left = event.clientX + 'px';
      label.style.top = event.clientY + 'px';
      label.hidden = false;
    } else {
      label.hidden = true;
    }
  }

  function onLeave() {
    setHovered(null);
    label.hidden = true;
  }

  // Pulse doux du halo sur l'objet survole
  Scene.onFrame(function (dt) {
    time += dt;
    if (!hovered) return;
    const intensity = 0.22 + 0.12 * Math.sin(time * PULSE_SPEED);
    hovered.meshes.forEach(function (m) {
      if (m.material.emissive) m.material.emissiveIntensity = intensity;
    });
  });

  function init(list, onSelect) {
    hotspots = list;
    prepare(hotspots);
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);
    canvas.addEventListener('click', function (event) {
      if (CameraController.aGlisse()) {
        return;
      }
      updatePointer(event);
      const spot = pick();
      if (spot) onSelect(spot.id);
    });
  }

  return { init: init };
})();
