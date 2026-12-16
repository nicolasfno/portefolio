import * as THREE from 'three';
import { LOFT_LIGHTS } from './furniture.js';

export function createLighting(scene) {
  const hemi = new THREE.HemisphereLight(0x3a4c82, 0x1b0f0c, 0.8);
  scene.add(hemi);

  const cityDir = new THREE.DirectionalLight(0x7f9bff, 2.1);
  cityDir.position.set(3.5, 7.5, -7);
  cityDir.target.position.set(0.8, 1.0, 0.2);
  cityDir.castShadow = true;
  cityDir.shadow.mapSize.set(2048, 2048);
  cityDir.shadow.camera.left = -8;
  cityDir.shadow.camera.right = 8;
  cityDir.shadow.camera.top = 8;
  cityDir.shadow.camera.bottom = -8;
  cityDir.shadow.camera.near = 0.5;
  cityDir.shadow.camera.far = 30;
  cityDir.shadow.bias = -0.0006;
  cityDir.shadow.normalBias = 0.03;
  scene.add(cityDir);
  scene.add(cityDir.target);

  const fill = new THREE.DirectionalLight(0x6f5deb, 0.5);
  fill.position.set(-5, 4, 6);
  scene.add(fill);

  function point(pos, color, intensity, distance = 5.5) {
    const l = new THREE.PointLight(color, intensity, distance, 2);
    l.position.set(pos[0], pos[1], pos[2]);
    scene.add(l);
    return l;
  }

  const pendants = LOFT_LIGHTS.pendants.map((p) => point(p, 0xffb36b, 17, 6));
  const deskLamp = point(LOFT_LIGHTS.deskLamp, 0xffb36b, 9, 4.5);
  const bedside = point(LOFT_LIGHTS.bedside, 0xffb36b, 0.8, 4);
  const floorLamp = point(LOFT_LIGHTS.floorLamp, 0xffb36b, 10, 5.5);
  const easelLight = point(LOFT_LIGHTS.easel, 0xffb36b, 0.8, 4);

  const neonViolet = point([-3.9, 2.15, -1.15], 0x8b5cf6, 6, 5.5);
  const neonCyan = point([2.4, 1.15, -2.7], 0x67e8f9, 5, 4.2);
  const monitorLight = point([2.55, 1.4, -3.35], 0x9fb4ff, 4, 2.8);
  const verticalMonitor = point([1.45, 1.3, -3.2], 0x67e8f9, 2.5, 2.2);
  const pcLight = point([4.55, 0.6, -3.25], 0x8b5cf6, 6, 2.8);
  const neonLogoLight = point([-1.9, 4.15, -3.55], 0x9b6bff, 1.2, 3.2);
  const ringLight = point([3.08, 2.78, 1.82], 0xffe2b8, 8, 5);
  const barLight = point([3.42, 2.62, 3.42], 0xffb36b, 11, 5);
  const playLight = point([-5.15, 4.05, 2.35], 0xff6fe0, 6, 4.5);
  const diamondLight = point([-5.15, 3.42, 0.18], 0xff5ad8, 5, 4);
  const artFill = point([-4.2, 2.25, -2.4], 0xffb36b, 0.8, 5);
  const artDesk = point([-4.84, 1.28, -2.91], 0xffb36b, 1.4, 3.2);
  const artTablet = point([-4.7, 1.15, -2.2], 0xc4b5fd, 1.0, 2.4);
  const artBoard = point([-3.2, 1.8, -0.9], 0xffb36b, 2.5, 3.2);
  const arcadeLight = point([-0.35, 1.2, -2.75], 0xff5ad8, 4, 3.2);

  const drawingSpot = new THREE.SpotLight(0xffc48a, 5.5, 7, 0.9, 0.95, 1.6);
  drawingSpot.position.set(-4.25, 3.45, 2.35);
  drawingSpot.target.position.set(-5.45, 2.2, 2.35);
  drawingSpot.castShadow = false;
  scene.add(drawingSpot);
  scene.add(drawingSpot.target);

  return {
    hemi, cityDir, fill, pendants, deskLamp, bedside, floorLamp, easelLight,
    neonViolet, neonCyan, monitorLight, verticalMonitor,
    pcLight, neonLogoLight, drawingSpot, artFill, artDesk, artTablet, artBoard, arcadeLight
  };
}
