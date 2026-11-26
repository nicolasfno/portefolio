/*
 * camera-controller.js : responsabilite unique = deplacer la camera.
 * Glisser tourne autour de la piece, la molette zoome, le double-clic
 * recentre. Un clic sur un objet amene la camera dessus en douceur.
 */
const CameraController = (function () {
  const camera = Scene.camera;
  const canvas = Scene.canvas;

  const ACCUEIL = {
    position: new THREE.Vector3(9, 9, 9),
    target: new THREE.Vector3(0, 1, 0),
    fov: 35
  };
  const DISTANCE_MIN = 7;
  const DISTANCE_MAX = 22;
  const SEUIL_GLISSEMENT = 4;
  const ELEVATION_MIN = 0.15;
  const ELEVATION_MAX = 1.3;
  const LENTEUR = 3;

  const cible = ACCUEIL.target.clone();
  const positionCible = ACCUEIL.position.clone();
  let distance = ACCUEIL.position.distanceTo(ACCUEIL.target);
  let azimut = Math.atan2(ACCUEIL.position.x, ACCUEIL.position.z);
  let elevation = Math.asin(
    (ACCUEIL.position.y - ACCUEIL.target.y) / distance
  );
  let fov = ACCUEIL.fov;
  let fovCible = ACCUEIL.fov;
  let presse = false;
  let enGlissement = false;
  let dernierX = 0;
  let dernierY = 0;

  function ecrirePositionCible() {
    positionCible.set(
      cible.x + distance * Math.cos(elevation) * Math.sin(azimut),
      cible.y + distance * Math.sin(elevation),
      cible.z + distance * Math.cos(elevation) * Math.cos(azimut)
    );
  }

  function reglerOrbite(position, target, fovVoulu) {
    const direction = new THREE.Vector3().subVectors(position, target);
    distance = direction.length();
    azimut = Math.atan2(direction.x, direction.z);
    elevation = Math.asin(direction.y / distance);
    fovCible = fovVoulu;
    ecrirePositionCible();
  }

  function volerVers(vue) {
    cible.copy(vue.target);
    reglerOrbite(vue.position, vue.target, vue.fov || ACCUEIL.fov);
    enGlissement = false;
  }

  function reset() {
    cible.copy(ACCUEIL.target);
    reglerOrbite(ACCUEIL.position, ACCUEIL.target, ACCUEIL.fov);
  }

  function aGlisse() {
    return enGlissement;
  }

  function surAppui(e) {
    presse = true;
    enGlissement = false;
    dernierX = e.clientX;
    dernierY = e.clientY;
  }

  function appliquerRotation(dx, dy) {
    enGlissement = true;
    azimut -= dx * 0.005;
    elevation = Math.min(
      ELEVATION_MAX, Math.max(ELEVATION_MIN, elevation + dy * 0.004)
    );
    ecrirePositionCible();
  }

  function surMouvement(e) {
    if (!presse) {
      return;
    }
    const dx = e.clientX - dernierX;
    const dy = e.clientY - dernierY;
    dernierX = e.clientX;
    dernierY = e.clientY;
    if (Math.abs(dx) + Math.abs(dy) < SEUIL_GLISSEMENT) {
      return;
    }
    appliquerRotation(dx, dy);
  }

  function surRelache() {
    presse = false;
  }

  function surMolette(e) {
    distance = Math.min(
      DISTANCE_MAX, Math.max(DISTANCE_MIN, distance + e.deltaY * 0.01)
    );
    ecrirePositionCible();
  }

  Scene.onFrame(function (dt) {
    const k = Math.min(dt * LENTEUR, 1);
    camera.position.lerp(positionCible, k);
    fov += (fovCible - fov) * k;
    camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.lookAt(cible);
  });

  canvas.addEventListener('pointerdown', surAppui);
  window.addEventListener('pointermove', surMouvement);
  window.addEventListener('pointerup', surRelache);
  canvas.addEventListener('dblclick', reset);
  canvas.addEventListener('wheel', surMolette);

  return { volerVers: volerVers, reset: reset, aGlisse: aGlisse };
})();
