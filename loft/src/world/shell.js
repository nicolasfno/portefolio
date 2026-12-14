import * as THREE from 'three';
import { box, plane } from './builders.js';
import { DIM } from './dims.js';

export function createShell(scene, m) {
  const g = new THREE.Group();
  g.name = 'shell';
  scene.add(g);

  // socle / dalle
  box(g, [11.45, 0.38, 8.45], [0, -0.44, 0], m.concreteTiled, { cast: false, name: 'plinth' });
  box(g, [11, 0.25, 8], [0, -0.125, 0], m.floorTiled, { cast: false, name: 'floor' });

  // zone béton sous la mezzanine
  box(g, [2.95, 0.02, 2.75], [-4.02, 0.011, -2.62], m.concreteTiled, { cast: false, name: 'concrete-zone' });

  // mur gauche en brique
  box(g, [0.25, DIM.wallH, 8.25], [DIM.xMin - 0.125, DIM.wallH / 2, 0], m.brickLeft, { name: 'wall-left' });

  // fond brique à gauche de la verrière
  const backW = DIM.winX0 - DIM.xMin;
  box(g, [backW, DIM.wallH, 0.25], [(DIM.xMin + DIM.winX0) / 2, DIM.wallH / 2, DIM.zMin - 0.125], m.brickBack, { name: 'wall-back' });

  // cadre acier de la verrière
  const x0 = DIM.winX0;
  const x1 = DIM.winX1;
  const z = DIM.zMin - 0.06;
  const H = DIM.wallH;
  box(g, [0.14, H, 0.2], [x0, H / 2, z], m.steel, { name: 'win-frame-l' });
  box(g, [0.14, H, 0.2], [x1, H / 2, z], m.steel, { name: 'win-frame-r' });
  box(g, [x1 - x0, 0.16, 0.2], [(x0 + x1) / 2, H - 0.08, z], m.steel, { name: 'win-frame-top' });
  box(g, [x1 - x0, 0.12, 0.24], [(x0 + x1) / 2, 0.06, z], m.steel, { name: 'win-frame-bottom' });

  const panes = 6;
  for (let i = 1; i < panes; i++) {
    const x = x0 + ((x1 - x0) * i) / panes;
    box(g, [0.07, H - 0.12, 0.1], [x, H / 2, z + 0.02], m.steel);
  }
  for (const y of [1.55, 3.2]) {
    box(g, [x1 - x0, 0.07, 0.1], [(x0 + x1) / 2, y, z + 0.02], m.steel);
  }

  // ville derrière la verrière
  const cityMat = new THREE.MeshBasicMaterial({ map: m.cityTex, toneMapped: false, color: 0xc4c6e2, fog: false });
  plane(g, [6.72, 4.92], [2.15, 2.46, DIM.zMin - 3.4], cityMat, { receive: false, name: 'city' });

  // poutres de rive
  box(g, [11.25, 0.3, 0.34], [0, H + 0.12, DIM.zMin - 0.12], m.steel, { name: 'beam-back' });
  box(g, [0.34, 0.3, 8.3], [DIM.xMin - 0.1, H + 0.12, 0], m.steel, { name: 'beam-left' });

  // traverses acier + solives bois près du fond
  for (const x of [-2.85, 2.4]) {
    box(g, [0.24, 0.26, 2.8], [x, H + 0.08, DIM.zMin + 1.35], m.steel);
  }
  for (const zz of [-3.38, -2.55]) {
    box(g, [4.1, 0.18, 0.15], [-3.25, H - 0.04, zz], m.beamWood);
  }

  // tranche de dalle / coupe visible
  box(g, [0.34, 0.46, 0.34], [x1 + 0.12, 0.23, DIM.zMin - 0.1], m.concreteTiled, { cast: false });
  box(g, [0.34, 0.46, 0.34], [DIM.xMin - 0.12, 0.23, DIM.zMax - 0.1], m.concreteTiled, { cast: false });

  return g;
}
