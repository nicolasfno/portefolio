import { createMaterials } from './world/materials.js';
import { createShell } from './world/shell.js';
import { createMezzanine } from './world/mezzanine.js';
import { createFurniture } from './world/furniture.js';
import { createLighting } from './world/lighting.js';
import { createLoftUI } from './ui/loft-ui.js';
import { createArcade } from './ui/arcade.js';
import { brancherDeclencheursArcade } from './ui/arcade-trigger.js';
import {
  createRenderer,
  createScene,
  createCameraAndControls,
  createPostProcessing
} from './renderer.js';
import { Content } from './ui/panel-content.js';
import { HOTSPOT_LABELS, HOTSPOT_VIEWS, OVERVIEW } from './data/content.js';

const canvas = document.getElementById('scene');
const loader = document.getElementById('loader');
const hint = document.querySelector('.hint');

const renderer = createRenderer(canvas);
const scene = createScene(renderer);
const { camera, controls } = createCameraAndControls(canvas);

let composer = null;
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

function afficherErreur(error) {
  window.__loftError = error && error.stack ? error.stack : String(error);
  if (loader) {
    const texte = loader.querySelector('.loader__text');
    if (texte) {
      texte.textContent = 'Erreur : ' + (error && error.message ? error.message : error);
    }
  }
}

function creerInterface(arcade, furniture) {
  const closePanelIfOpen = () => {
    const panelEl = document.getElementById('loft-panel');
    if (panelEl && panelEl.classList.contains('is-open')) ui.closePanel(false);
  };

  const ui = createLoftUI({
    scene,
    camera,
    controls,
    anchors: furniture.anchors,
    views: HOTSPOT_VIEWS,
    overview: OVERVIEW,
    content: Content,
    labels: HOTSPOT_LABELS,
    arcadeAnchor: [-0.35, 1.95, -3.15],
    onArcade: () => {
      closePanelIfOpen();
      arcade.open();
    }
  });

  brancherDeclencheursArcade({
    canvas,
    scene,
    camera,
    arcade,
    fermerPanneau: closePanelIfOpen
  });

  return ui;
}

async function init() {
  const materials = await createMaterials(renderer);
  createShell(scene, materials);
  createMezzanine(scene, materials);
  const furniture = createFurniture(scene, materials);
  const lighting = createLighting(scene);

  composer = createPostProcessing(renderer, scene, camera);
  window.addEventListener('resize', onResize);

  if (hint) {
    canvas.addEventListener('pointerdown', () => hint.classList.add('is-hidden'), { once: true });
  }

  const arcade = createArcade();
  const ui = creerInterface(arcade, furniture);

  window.__loft = {
    scene,
    camera,
    renderer,
    controls,
    materials,
    lighting,
    ui,
    arcade,
    get info() {
      return renderer.info;
    }
  };

  // première image puis retrait du loader
  renderer.compile(scene, camera);
  composer.render();
  requestAnimationFrame(() => {
    loader.classList.add('is-hidden');
  });

  function frame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if (!arcade.isOpen()) {
      controls.update();
      ui.update();
      composer.render(dt);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

init().catch((error) => {
  console.error(error);
  afficherErreur(error);
});
