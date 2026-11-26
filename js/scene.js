/*
 * scene.js : responsabilite unique = moteur de rendu Three.js
 * (renderer, camera perspective, lumieres, ombres, boucle).
 * Ne contient aucun objet de la piece.
 */
const Scene = (function () {
  const canvas = document.getElementById('scene-canvas');
  const FOV_ACCUEIL = 35;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0d0820);

  const camera = new THREE.PerspectiveCamera(FOV_ACCUEIL, 1, 0.1, 100);
  camera.position.set(9, 9, 9);
  camera.lookAt(0, 1, 0);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas, antialias: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Ciel violet au-dessus, sol chaud dessous : lumiere d'ambiance
  const hemi = new THREE.HemisphereLight(0xc9b8ff, 0x3a2418, 0.5);
  scene.add(hemi);

  // Soleil chaud : ombres portees douces
  const soleil = new THREE.DirectionalLight(0xffe2b8, 0.95);
  soleil.position.set(6, 10, 4);
  soleil.castShadow = true;
  soleil.shadow.mapSize.width = 2048;
  soleil.shadow.mapSize.height = 2048;
  soleil.shadow.bias = -0.0008;
  soleil.shadow.normalBias = 0.02;
  soleil.shadow.camera.left = -8;
  soleil.shadow.camera.right = 8;
  soleil.shadow.camera.top = 8;
  soleil.shadow.camera.bottom = -8;
  soleil.shadow.camera.near = 1;
  soleil.shadow.camera.far = 40;
  soleil.shadow.camera.updateProjectionMatrix();
  scene.add(soleil);

  // Lune froide cote fenetre : eclairage d'appoint
  const lune = new THREE.DirectionalLight(0xa8b6ff, 0.35);
  lune.position.set(-4, 6, -6);
  scene.add(lune);

  // Lampes locales : intensite reglable par la scene
  const lamps = [];
  function registerLamp(lamp) {
    lamps.push(lamp);
  }

  const frameCallbacks = [];

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  let last = performance.now();
  function loop(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    frameCallbacks.forEach(function (fn) { fn(dt); });
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  return {
    scene: scene,
    camera: camera,
    canvas: canvas,
    hemi: hemi,
    soleil: soleil,
    lune: lune,
    lamps: lamps,
    registerLamp: registerLamp,
    onFrame: function (fn) { frameCallbacks.push(fn); }
  };
})();
