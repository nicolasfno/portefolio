import * as THREE from 'three';
import { box, cyl, sphere, tubeBetween } from './builders.js';
import { DIM } from './dims.js';

export function createMezzanine(scene, m) {
  const g = new THREE.Group();
  g.name = 'mezzanine';
  scene.add(g);

  const M = DIM.mezz;
  const cx = (M.xMin + M.xMax) / 2;
  const cz = (M.zMin + M.zMax) / 2;
  const w = M.xMax - M.xMin;
  const d = M.zMax - M.zMin;

  // deck + structure acier
  box(g, [w, 0.12, d], [cx, M.y - 0.06, cz], m.floorTiled, { name: 'mezz-deck' });
  box(g, [w + 0.08, 0.18, 0.12], [cx, M.y - 0.2, M.zMax - 0.06], m.steel);
  box(g, [w + 0.08, 0.18, 0.12], [cx, M.y - 0.2, M.zMin + 0.06], m.steel);
  for (const x of [M.xMin + 0.07, M.xMax - 0.07, -4.02]) {
    box(g, [0.12, 0.18, d], [x, M.y - 0.2, cz], m.steel);
  }

  // poteaux
  box(g, [0.17, M.y, 0.17], [M.xMax - 0.08, M.y / 2, M.zMax - 0.08], m.steel, { name: 'mezz-post' });
  box(g, [0.17, M.y, 0.17], [M.xMax - 0.08, M.y / 2, M.zMin + 0.08], m.steel);

  // garde-corps avant (ouverture pour l'escalier à gauche)
  const railX0 = DIM.stair.xMax + 0.05;
  const railX1 = M.xMax - 0.06;
  const railY = M.y + 1.0;
  const railZ = M.zMax - 0.06;
  for (let i = 0; i <= 4; i++) {
    const x = railX0 + ((railX1 - railX0) * i) / 4;
    box(g, [0.045, 1.0, 0.045], [x, M.y + 0.5, railZ], m.steel);
  }
  box(g, [railX1 - railX0, 0.055, 0.055], [(railX0 + railX1) / 2, railY, railZ], m.steel, { name: 'rail-top' });
  for (const yy of [0.3, 0.62]) {
    box(g, [railX1 - railX0, 0.018, 0.018], [(railX0 + railX1) / 2, M.y + yy, railZ], m.steelLight);
  }

  // garde-corps côté droit (x = M.xMax)
  const railX = M.xMax - 0.06;
  for (let i = 0; i <= 3; i++) {
    const z = M.zMax - 0.06 + ((M.zMin + 0.08 - (M.zMax - 0.06)) * i) / 3;
    box(g, [0.045, 1.0, 0.045], [railX, M.y + 0.5, z], m.steel);
  }
  box(g, [0.055, 0.055, d - 0.1], [railX, railY, cz], m.steel);
  for (const yy of [0.3, 0.62]) {
    box(g, [0.018, 0.018, d - 0.1], [railX, M.y + yy, cz], m.steelLight);
  }

  // barres ajoutées au garde-corps de mezzanine dans le .blend v5
  box(g, [0.055, 0.055, 1.84], [-2.5846, 3.55, -2.2263], m.steel, { name: 'rail-top-001' });
  box(g, [0.055, 0.055, 1.84], [-2.5846, 3.55, -3.1832], m.steel, { name: 'rail-top-002' });

  // guirlande de petites ampoules chaudes sur la rambarde avant
  let prevBulb = null;
  const bulbs = 11;
  for (let i = 0; i < bulbs; i++) {
    const t = i / (bulbs - 1);
    const x = railX0 + (railX1 - railX0) * t;
    const sag = 0.05 + Math.sin(Math.PI * t) * 0.13;
    const p = [x, railY - 0.035 - sag, railZ - 0.045];
    sphere(g, 0.03, p, m.warmGlow, { seg: 10, rings: 8, cast: false });
    if (prevBulb) tubeBetween(g, prevBulb, p, 0.006, m.black, { cast: false });
    prevBulb = p;
  }

  // escalier droit le long du mur gauche
  const S = DIM.stair;
  const steps = S.steps;
  const rise = M.y / steps;
  const run = (S.zBottom - M.zMax) / steps;
  const sx = -4.975;
  const sw = 0.92;
  for (let i = 0; i < steps; i++) {
    const topY = (i + 1) * rise;
    const zc = S.zBottom - (i + 0.5) * run;
    box(g, [sw, 0.05, Math.abs(run) + 0.04], [sx, topY - 0.025, zc], m.oak, { name: 'stair-step-' + i });
    box(g, [sw - 0.035, rise - 0.015, 0.022], [sx, (i + 0.5) * rise, S.zBottom - i * run - 0.012],
      m.oakDark, { name: 'stair-riser-' + i });
  }

  // deux limons acier fins, dans l'axe des marches
  const spanZ = S.zBottom - M.zMax;
  const length = Math.hypot(M.y, spanZ) + 0.06;
  const angle = Math.atan2(M.y, spanZ);
  for (const x of [-5.42, -4.53]) {
    box(g, [0.04, 0.14, length], [x, 1.185, -0.1], m.steelLight,
      { rot: [angle, 0, 0], name: 'stair-stringer' });
  }

  // garde-corps : main courante, poteaux d'about et balustres
  const handX = -4.51;
  tubeBetween(g, [handX, 0.9, S.zBottom], [handX, M.y + 0.9, M.zMax],
    0.022, m.steelLight, { segments: 10 });
  box(g, [0.05, 1.0, 0.05], [handX, 0.5, S.zBottom], m.steel);
  box(g, [0.05, 1.0, 0.05], [handX, M.y + 0.5, M.zMax], m.steel);
  box(g, [0.09, 0.03, 0.09], [handX, 1.0, S.zBottom], m.brass);
  box(g, [0.09, 0.03, 0.09], [handX, M.y + 1.0, M.zMax], m.brass);
  box(g, [0.2, 0.015, 0.2], [handX, 0.008, S.zBottom], m.steel);
  for (const i of [1, 3, 5, 7, 9, 11]) {
    const stepTop = (i + 1) * rise;
    const z = S.zBottom - (i + 0.5) * run;
    const railY = 0.9 + ((S.zBottom - z) / spanZ) * M.y;
    const h = Math.max(0.15, railY - stepTop);
    box(g, [0.018, h, 0.018], [handX, stepTop + h / 2, z], m.steel);
  }

  // liseré néon sous la mezzanine
  box(g, [w - 0.5, 0.025, 0.025], [cx, M.y - 0.32, M.zMax + 0.02], m.neonViolet, { cast: false, name: 'mezz-neon' });

  return g;
}
