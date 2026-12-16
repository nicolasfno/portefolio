import * as THREE from 'three';
import { box, plane, cyl } from './builders.js';
import { DIM } from './dims.js';

export function createShell(scene, m) {
  const g = new THREE.Group();
  g.name = 'shell';
  scene.add(g);

  // socle / dalle
  box(g, [11.7, 0.38, 8.7], [0, -0.44, 0], m.concreteTiled, { cast: false, name: 'plinth' });
  box(g, [11, 0.25, 8], [0, -0.125, 0], m.floorTiled, { cast: false, name: 'floor' });

  // zone béton sous la mezzanine
  box(g, [2.95, 0.025, 2.75], [-4.02, 0.013, -2.62], m.concreteTiled, { cast: false, name: 'concrete-zone' });

  // mur gauche en brique
  box(g, [0.24, DIM.wallH, 8.25], [-5.62, DIM.wallH / 2, 0], m.brickLeft, { name: 'wall-left' });

  // fond brique à gauche de la verrière
  box(g, [4.3, DIM.wallH, 0.24], [-3.35, DIM.wallH / 2, -4.12], m.brickBack, { name: 'wall-back' });

  // cadre acier de la verrière (repère Blender : x, profondeur y -> z three, hauteur z -> y three)
  const x0 = DIM.winX0;
  const x1 = DIM.winX1;
  const z = -4.06;
  const H = DIM.wallH;
  box(g, [6.72, 0.16, 0.2], [2.15, 4.84, z], m.steel, { name: 'win-frame-top' });
  box(g, [6.72, 0.12, 0.24], [2.15, 0.06, z], m.steel, { name: 'win-frame-bottom' });
  for (let i = 0; i <= 6; i++) {
    const x = x0 + ((x1 - x0) * i) / 6;
    box(g, [0.07, 4.78, 0.1], [x, 2.45, z], m.steel, { name: 'win-mullion-v-' + i });
  }
  for (const y of [1.55, 3.2]) {
    box(g, [6.72, 0.07, 0.1], [2.15, y, z], m.steel);
  }

  // ville derrière la verrière : quad projeté depuis la caméra Blender sur le plan y = -7
  const totalW = 7.7445;
  const totalH = 5.5945;
  const cityMat = new THREE.MeshBasicMaterial({ map: m.cityTex, toneMapped: false, fog: false });
  const city = plane(g, [totalW, totalH], [0.59895, 1.11365, -7.0], cityMat, {
    receive: false,
    name: 'city'
  });
  const cityUv = city.geometry.attributes.uv;
  for (let i = 0; i < cityUv.count; i++) {
    cityUv.setX(i, 1 - cityUv.getX(i));
  }
  cityUv.needsUpdate = true;

  // poteaux acier imposants aux extrémités de la verrière
  for (const x of [x0, x1]) {
    box(g, [0.26, H, 0.3], [x, H / 2, z], m.steel, { name: 'steel-column' });
    box(g, [0.4, H, 0.045], [x, H / 2, z + 0.17], m.steel);
    box(g, [0.4, H, 0.045], [x, H / 2, z - 0.17], m.steel);
    box(g, [0.46, 0.09, 0.46], [x, 0.045, z], m.steel);
  }

  // cap de béton sur les murs coupés (effet maquette / épaisseur)
  box(g, [0.32, 0.13, 8.3], [-5.62, 4.96, 0], m.concreteColumn);
  box(g, [4.34, 0.13, 0.32], [-3.35, 4.96, -4.12], m.concreteColumn);

  // gaine de ventilation le long du mur du fond au-dessus de la mezzanine
  cyl(g, 0.2, 0.2, 4.1, [-3.35, 4.42, -3.72], m.steelLight, {
    rot: [0, 0, Math.PI / 2], segments: 24, name: 'duct-back'
  });
  for (const x of [-5.25, -4.35, -3.45, -2.55, -1.65]) {
    cyl(g, 0.225, 0.225, 0.055, [x, 4.42, -3.72], m.steel, {
      rot: [0, 0, Math.PI / 2], segments: 24
    });
  }
  // coude / descente de gaine
  cyl(g, 0.17, 0.17, 1.5, [-5.28, 3.67, -3.72], m.steelLight, { segments: 20 });
  box(g, [0.44, 0.52, 0.3], [-5.28, 2.9, -3.72], m.steel, { name: 'duct-vent' });
  for (let i = 0; i < 5; i++) {
    box(g, [0.34, 0.03, 0.02], [-5.28, 2.82 + i * 0.04, -3.58], m.steelLight);
  }

  // tuyauteries / goulottes industrielles
  cyl(g, 0.065, 0.065, 8.1, [-5.3, 4.65, 0], m.steel, { rot: [Math.PI / 2, 0, 0], segments: 16 });
  cyl(g, 0.04, 0.04, 8.1, [-5.2, 4.45, 0], m.steelLight, { rot: [Math.PI / 2, 0, 0], segments: 12 });
  box(g, [0.12, 0.08, 8.2], [-5.36, 4.28, 0], m.steel, { name: 'cable-tray' });
  // conduite verticale le long du mur brique
  cyl(g, 0.055, 0.055, 4.5, [-5.32, 2.45, -0.2], m.steel, { segments: 14 });

  // poutres de rive
  box(g, [11.25, 0.34, 0.3], [0, 4.96, -4.02], m.steel, { name: 'beam-back' });
  box(g, [0.34, 0.3, 8.3], [-5.55, 4.96, 0], m.steel, { name: 'beam-left' });

  // traverses acier + solives bois près du fond
  for (const x of [-2.85, 2.4]) {
    box(g, [0.24, 0.26, 2.8], [x, 4.88, -2.65], m.steel);
  }
  for (const zz of [-3.38, -2.55]) {
    box(g, [4.1, 0.18, 0.15], [-3.25, 4.86, zz], m.beamWood);
  }

  return g;
}
