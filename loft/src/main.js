import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createMaterials } from './world/materials.js';
import { createShell } from './world/shell.js';
import { createMezzanine } from './world/mezzanine.js';
import { createFurniture } from './world/furniture.js';
import { createLighting } from './world/lighting.js';
import { createLoftUI } from './ui/loft-ui.js';
import { Content, HOTSPOT_LABELS, HOTSPOT_VIEWS, OVERVIEW } from './data/content.js';

const canvas = document.getElementById('scene');
const loader = document.getElementById('loader');
const hint = document.querySelector('.hint');
const modeToggle = document.getElementById('mode-toggle');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x08050c);
scene.fog = new THREE.FogExp2(0x08050c, 0.008);

const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 90);
camera.position.set(12.1, 10.8, 14.8);

const controls = new OrbitControls(camera, canvas);
controls.target.set(0.1, 1.55, -0.4);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = false;
controls.minDistance = 4;
controls.maxDistance = 32;
controls.minPolarAngle = 0.55;
controls.maxPolarAngle = 1.42;
controls.minAzimuthAngle = 0.28;
controls.maxAzimuthAngle = 1.2;
controls.update();

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.28;
pmrem.dispose();

let materials;
let lighting;
let furniture;
let composer;
let bloomPass;
let modeTarget = 0;
let modeProgress = 0;
let lastTime = performance.now();

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(w, h, false);
  if (composer) {
    composer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    composer.setSize(w, h);
  }
}

async function init() {
  materials = await createMaterials(renderer);
  createShell(scene, materials);
  createMezzanine(scene, materials);
  furniture = createFurniture(scene, materials);
  lighting = createLighting(scene);

  const w = window.innerWidth;
  const h = window.innerHeight;
  composer = new EffectComposer(renderer);
  composer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  composer.setSize(w, h);
  composer.addPass(new RenderPass(scene, camera));
  bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.36, 0.62, 0.82);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  window.addEventListener('resize', onResize);
  window.addEventListener('keydown', (event) => {
    if (event.key === 'g' || event.key === 'G') {
      setMode(modeTarget > 0.5 ? 'creation' : 'gaming');
    }
  });

  canvas.addEventListener('pointerdown', () => {
    if (hint) hint.classList.add('is-hidden');
  }, { once: true });

  function applyMode(progress) {
    if (!lighting || !materials) return;
    lighting.setMode('creation', progress);
    const screen = scene.getObjectByName('monitor-screen');
    if (screen) {
      screen.material = progress > 0.5 ? materials.screenGaming : materials.screenCreation;
    }
    if (bloomPass) {
      bloomPass.strength = 0.34 + progress * 0.2;
    }
  }

  function setMode(mode) {
    modeTarget = mode === 'gaming' ? 1 : 0;
    if (modeToggle) {
      modeToggle.textContent = mode === 'gaming' ? 'Mode Création' : 'Mode Gaming';
    }
  }

  if (modeToggle) {
    modeToggle.addEventListener('click', () => {
      setMode(modeTarget > 0.5 ? 'creation' : 'gaming');
    });
  }

  const ui = createLoftUI({
    scene,
    camera,
    controls,
    anchors: furniture.anchors,
    views: HOTSPOT_VIEWS,
    overview: OVERVIEW,
    content: Content,
    labels: HOTSPOT_LABELS
  });

  window.__loft = {
    scene,
    camera,
    renderer,
    controls,
    materials,
    lighting,
    ui,
    setMode,
    get info() {
      return renderer.info;
    }
  };

  applyMode(0);

  // premiere image puis retrait du loader
  renderer.compile(scene, camera);
  composer.render();
  requestAnimationFrame(() => {
    loader.classList.add('is-hidden');
  });

  function frame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (Math.abs(modeProgress - modeTarget) > 0.001) {
      const step = dt / 1.2;
      modeProgress += Math.sign(modeTarget - modeProgress) * Math.min(step, Math.abs(modeTarget - modeProgress));
      applyMode(modeProgress);
    }

    controls.update();
    ui.update();
    composer.render(dt);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

init().catch((error) => {
  console.error(error);
  window.__loftError = error && error.stack ? error.stack : String(error);
  if (loader) {
    loader.querySelector('.loader__text').textContent = 'Erreur : ' + (error && error.message ? error.message : error);
  }
});
