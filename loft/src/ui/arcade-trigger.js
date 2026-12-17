import * as THREE from 'three';

export function brancherDeclencheursArcade({ canvas, scene, camera, arcade, fermerPanneau }) {
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-arcade-open]');
    if (!trigger) return;
    fermerPanneau();
    arcade.open();
  });

  const arcadeCabinet = scene.getObjectByName('arcade-cabinet');
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pressX = 0;
  let pressY = 0;
  let pressTime = 0;

  canvas.addEventListener('pointerdown', (event) => {
    pressX = event.clientX;
    pressY = event.clientY;
    pressTime = performance.now();
  });

  canvas.addEventListener('pointerup', (event) => {
    if (!arcadeCabinet || arcade.isOpen()) return;
    if (performance.now() - pressTime > 450) return;
    if (Math.hypot(event.clientX - pressX, event.clientY - pressY) > 6) return;
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(arcadeCabinet.children, true);
    if (!hits.length) return;
    fermerPanneau();
    arcade.open();
  });
}
