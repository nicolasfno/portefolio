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

  const neonViolet = point([-3.9, 2.15, -1.15], 0x8b5cf6, 10, 5.5);
  const neonCyan = point([2.4, 1.15, -2.7], 0x67e8f9, 5, 4.2);
  const gamingViolet = point([-4.5, 1.25, -2.55], 0x8b5cf6, 12, 4.8);
  const gamingCyan = point([-4.95, 1.0, -1.85], 0x67e8f9, 4, 3.2);
  const monitorLight = point([2.55, 1.4, -3.35], 0x9fb4ff, 4, 2.8);
  const gamingMonitorLight = point([-5.0, 1.15, -2.42], 0x7fa6ff, 4, 2.6);
  const pcLight = point([4.55, 0.6, -3.25], 0x8b5cf6, 6, 2.8);
  const neonLogoLight = point([-1.9, 4.15, -3.55], 0x9b6bff, 1.2, 3.2);
  const ringLight = point([3.08, 2.78, 1.82], 0xffe2b8, 8, 5);
  const barLight = point([3.42, 2.62, 3.42], 0xffb36b, 11, 5);
  const playLight = point([-5.15, 4.05, 2.35], 0xff6fe0, 6, 4.5);
  const diamondLight = point([-5.15, 3.42, 0.18], 0xff5ad8, 5, 4);
  const floorCloudLight = point([-1.85, 0.35, 3.02], 0x67e8f9, 4, 3.4);
  const arcadeLight = point([-3.3, 1.2, -1.15], 0xff5ad8, 5, 3.2);

  const drawingSpot = new THREE.SpotLight(0xffc48a, 5.5, 7, 0.9, 0.95, 1.6);
  drawingSpot.position.set(-4.25, 3.45, 2.35);
  drawingSpot.target.position.set(-5.45, 2.2, 2.35);
  drawingSpot.castShadow = false;
  scene.add(drawingSpot);
  scene.add(drawingSpot.target);

  const base = {
    hemi: hemi.intensity,
    city: cityDir.intensity,
    fill: fill.intensity,
    pendants: pendants.map((l) => l.intensity),
    deskLamp: deskLamp.intensity,
    bedside: bedside.intensity,
    floorLamp: floorLamp.intensity,
    easel: easelLight.intensity,
    neonViolet: neonViolet.intensity,
    neonCyan: neonCyan.intensity,
    gamingViolet: gamingViolet.intensity,
    gamingCyan: gamingCyan.intensity,
    monitor: monitorLight.intensity,
    gamingMonitor: gamingMonitorLight.intensity,
    pc: pcLight.intensity,
    logo: neonLogoLight.intensity,
    drawing: drawingSpot.intensity,
    ring: ringLight.intensity,
    bar: barLight.intensity,
    play: playLight.intensity,
    diamond: diamondLight.intensity,
    cloud: floorCloudLight.intensity,
    arcade: arcadeLight.intensity
  };

  function setMode(mode, progress) {
    // progress : 0 = Création, 1 = Gaming
    const p = Math.max(0, Math.min(1, progress));
    const gam = p;
    const cre = 1 - p;

    cityDir.intensity = base.city * (1 - 0.28 * gam);
    hemi.intensity = base.hemi * (1 - 0.2 * gam);
    fill.intensity = base.fill * (1 - 0.3 * gam);

    pendants.forEach((l, i) => {
      l.intensity = base.pendants[i] * (0.42 * gam + 1.0 * cre);
      l.color.setRGB(1.0 - 0.08 * gam, 0.7 - 0.18 * gam, 0.42 + 0.18 * gam);
    });
    deskLamp.intensity = base.deskLamp * (0.45 * gam + cre);
    bedside.intensity = base.bedside * (0.55 * gam + cre);
    floorLamp.intensity = base.floorLamp * (0.5 * gam + cre);
    easelLight.intensity = base.easel * (0.4 * gam + cre);
    drawingSpot.intensity = base.drawing * (0.35 * gam + cre);

    neonViolet.intensity = base.neonViolet * (0.55 * cre + 1.7 * gam);
    neonCyan.intensity = base.neonCyan * (0.55 * cre + 2.4 * gam);
    gamingViolet.intensity = base.gamingViolet * (0.6 * cre + 1.8 * gam);
    gamingCyan.intensity = base.gamingCyan * (0.6 * cre + 2.4 * gam);
    pcLight.intensity = base.pc * (0.55 * cre + 1.8 * gam);
    neonLogoLight.intensity = base.logo * (0.55 * cre + 1.6 * gam);
    ringLight.intensity = base.ring * (0.58 * gam + cre);
    barLight.intensity = base.bar * (0.42 * gam + cre);
    playLight.intensity = base.play * (0.65 * cre + 1.7 * gam);
    diamondLight.intensity = base.diamond * (0.7 * cre + 1.6 * gam);
    floorCloudLight.intensity = base.cloud * (0.55 * cre + 1.9 * gam);
    arcadeLight.intensity = base.arcade * (0.55 * cre + 1.8 * gam);
    monitorLight.intensity = base.monitor * (0.8 * cre + 1.2 * gam);
    gamingMonitorLight.intensity = base.gamingMonitor * (0.75 * cre + 1.4 * gam);
  }

  setMode('creation', 0);

  return {
    hemi, cityDir, fill, pendants, deskLamp, bedside, floorLamp, easelLight,
    neonViolet, neonCyan, gamingViolet, gamingCyan, monitorLight, gamingMonitorLight,
    pcLight, neonLogoLight, drawingSpot, setMode
  };
}
