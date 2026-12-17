import * as THREE from 'three';
import * as plants from './plants.js';
import { makePendant } from './furniture/shared.js';
import { makeBed } from './furniture/bedroom.js';
import { makeDesk } from './furniture/desk.js';
import {
  makeDrawingWall,
  makeCorkboard,
  makeEasel,
  makeDrawingCorner
} from './furniture/studio.js';
import { makeLounge } from './furniture/lounge.js';
import { makeKitchen } from './furniture/kitchen.js';
import { makeArcade } from './furniture/arcade.js';

export const LOFT_LIGHTS = {
  pendants: [[1.9, 2.72, -2.95], [3.25, 2.8, -2.95], [-4.15, 3.6, -2.15]],
  deskLamp: [3.52, 1.42, -3.31],
  bedside: [-3.05, 3.35, -3.65],
  floorLamp: [4.95, 1.68, 0.48],
  easel: [-3.95, 2.4, 3.05],
  monitor: [2.55, 1.4, -3.55],
  verticalMonitor: [1.45, 1.35, -3.55],
  pc: [4.6, 0.5, -3.35],
  drawingLight: [-5.1, 3.35, 2.35],
  artDesk: [-4.84, 1.28, -2.91],
  artBoard: [-3.55, 1.2, -1.55],
  arcade: [-0.35, 1.2, -2.75]
};

export function createFurniture(scene, m) {
  const g = new THREE.Group();
  g.name = 'furniture';
  scene.add(g);

  makeDesk(g, m);
  makeDrawingCorner(g, m);
  makeBed(g, m);
  makeDrawingWall(g, m);
  makeCorkboard(g, m);
  makeEasel(g, m);
  makeLounge(g, m);
  makeKitchen(g, m);
  makeArcade(g, m);

  // suspensions Edison (bureau, mezzanine, bar)
  LOFT_LIGHTS.pendants.forEach((p) => makePendant(g, m, p[0], p[1], p[2]));

  // plantes
  plants.makeMonstera(g, m, 0.55, 2.8, { scale: 0.95, potR: 0.24, potH: 0.44, seed: 11, y0: 0.03 });
  plants.makeSnake(g, m, 5.12, -3.3, { scale: 1.0, potR: 0.17, potH: 0.34, seed: 12 });
  plants.makeHanging(g, m, -2.75, -1.02, { scale: 0.95, potY: 1.85, seed: 13 });
  plants.makeSucculent(g, m, 3.35, 2.05, { scale: 1.0, y0: 0.435, seed: 14 });

  const anchors = {
    bureau: [2.5633, 1.1, -3.0],
    ecran: [2.55, 1.4, -3.55],
    tiroir: [3.72, 0.42, -3.1],
    liege: [-3.7, 3.93, -3.8],
    apropos: [-4.15, 3.1, -3.0],
    tanaverse: [-3.05, 3.2, -3.52],
    contact: [3.1, 2.4, -4.0],
    dessins: [-5.3, 2.35, 2.35],
    gaming: [-0.35, 1.15, -3.15]
  };

  return { group: g, anchors };
}
