import * as THREE from 'three';

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function mouvementReduit() {
  return window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function createCameraController({ camera, controls, overview }) {
  let anim = null;

  function animateTo(position, target, duration = 1.15) {
    anim = {
      fromPos: camera.position.clone(),
      fromTarget: controls.target.clone(),
      toPos: new THREE.Vector3(position[0], position[1], position[2]),
      toTarget: new THREE.Vector3(target[0], target[1], target[2]),
      start: performance.now(),
      duration: mouvementReduit() ? 0 : duration * 1000
    };
    controls.enabled = false;
  }

  function afficherVueEnsemble(duration = 1.15) {
    animateTo(overview.position, overview.target, duration);
  }

  function update() {
    if (!anim) {
      return;
    }
    const t = anim.duration <= 0
      ? 1
      : Math.min(1, (performance.now() - anim.start) / anim.duration);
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

  return { animateTo, afficherVueEnsemble, update };
}
