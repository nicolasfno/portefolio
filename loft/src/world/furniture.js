import * as THREE from 'three';
import { box, rbox, cyl, sphere, plane, tubeBetween, atlasPlane } from './builders.js';
import { DIM } from './dims.js';

export const LOFT_LIGHTS = {
  pendants: [[1.9, 2.72, -2.95], [3.25, 2.8, -2.95]],
  deskLamp: [3.55, 1.42, -3.35],
  bedside: [-2.95, 3.22, -3.5],
  floorLamp: [4.95, 1.62, 0.48],
  easel: [-4.05, 2.35, 2.55],
  monitor: [2.55, 1.4, -3.45],
  gamingMonitor: [-4.95, 1.15, -2.45],
  pc: [4.6, 0.5, -3.3],
  gamingPc: [-4.35, 0.55, -3.3],
  drawingLight: [-5.1, 3.35, 2.35]
};

function torus(parent, radius, tube, pos, mat, rot = [0, 0, 0]) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 28), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.set(rot[0], rot[1], rot[2]);
  parent.add(mesh);
  return mesh;
}

function makePlant(g, m, x, z, scale = 1, potRadius = 0.17, potHeight = 0.34, height = 1.7) {
  const p = new THREE.Group();
  p.position.set(x, 0, z);
  p.scale.setScalar(scale);
  g.add(p);

  cyl(p, potRadius * 0.9, potRadius * 0.72, potHeight, [0, potHeight / 2, 0], m.terracotta, { segments: 24 });
  cyl(p, potRadius * 0.84, potRadius * 0.84, 0.025, [0, potHeight + 0.012, 0], m.oakDark, { segments: 24 });

  const leafCount = 11;
  for (let i = 0; i < leafCount; i++) {
    const a = (i / leafCount) * Math.PI * 2 + (i % 2) * 0.4;
    const r = 0.28 + (i % 3) * 0.12;
    const h = potHeight + height * (0.45 + ((i * 7) % 10) / 18);
    const end = [Math.cos(a) * r, h, Math.sin(a) * r];
    tubeBetween(p, [0, potHeight, 0], end, 0.008, m.plant, { cast: false });
    sphere(p, 0.2, end, i % 3 === 0 ? m.plantLight : m.plant, {
      scale: [1.0, 0.07, 0.52],
      rot: [0.2 + (i % 4) * 0.15, -a, 0.35 + (i % 3) * 0.25],
      seg: 12,
      rings: 8
    });
  }
  return p;
}

function makeChair(g, m, x, z, rotY = 0, accent = 'cyan') {
  const c = new THREE.Group();
  c.position.set(x, 0, z);
  c.rotation.y = rotY;
  g.add(c);

  // base étoile
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const len = 0.3;
    box(c, [0.05, 0.045, len], [Math.sin(a) * len * 0.5, 0.09, Math.cos(a) * len * 0.5], m.black, { rot: [0, a, 0] });
    sphere(c, 0.045, [Math.sin(a) * len, 0.06, Math.cos(a) * len], m.black, { seg: 12, rings: 8 });
  }
  cyl(c, 0.045, 0.05, 0.34, [0, 0.3, 0], m.steelLight, { segments: 16 });

  // assise
  rbox(c, [0.62, 0.13, 0.6], 0.05, [0, 0.57, 0], m.fabricDark);
  rbox(c, [0.56, 0.08, 0.55], 0.04, [0, 0.65, 0.01], m.fabricDark);
  // dossier (côté +Z, la chaise regarde vers -Z)
  const back = rbox(c, [0.6, 0.74, 0.12], 0.05, [0, 1.04, 0.305], m.fabricDark);
  back.rotation.x = -0.12;
  rbox(c, [0.36, 0.17, 0.09], 0.04, [0, 1.47, 0.37], m.fabricDark);
  // accoudoirs
  for (const sx of [-1, 1]) {
    box(c, [0.055, 0.06, 0.42], [sx * 0.36, 0.85, 0.06], m.black);
    box(c, [0.045, 0.28, 0.045], [sx * 0.36, 0.71, 0.16], m.black);
    box(c, [0.045, 0.22, 0.045], [sx * 0.36, 0.66, -0.08], m.black);
  }
  // accents néon
  const accentMat = accent === 'violet' ? m.neonViolet : m.neonCyan;
  box(c, [0.44, 0.022, 0.022], [0, 1.33, 0.44], accentMat, { cast: false });
  box(c, [0.012, 0.52, 0.012], [-0.31, 1.02, 0.355], accentMat, { cast: false });
  box(c, [0.012, 0.52, 0.012], [0.31, 1.02, 0.355], accentMat, { cast: false });
  return c;
}

function makePendant(g, m, x, y, z, drop = DIM.wallH) {
  const top = drop - y;
  cyl(g, 0.006, 0.006, top, [x, y + top / 2 + 0.12, z], m.black, { cast: false, segments: 8 });
  cyl(g, 0.035, 0.19, 0.2, [x, y + 0.1, z], m.black, { open: true, segments: 24 });
  cyl(g, 0.03, 0.03, 0.025, [x, y + 0.21, z], m.steel, { segments: 16 });
  sphere(g, 0.06, [x, y, z], m.warmGlow, { seg: 18, rings: 12, cast: false });
}

function makeBed(g, m) {
  const y0 = DIM.mezz.y;
  const bedX = -4.15;
  const bedZ = -2.95;
  rbox(g, [1.68, 0.26, 1.94], 0.03, [bedX, y0 + 0.13, bedZ], m.oakDark);
  rbox(g, [1.72, 0.95, 0.1], 0.04, [bedX, y0 + 0.55, -3.96], m.fabric, { name: 'headboard' });
  rbox(g, [1.56, 0.24, 1.82], 0.08, [bedX, y0 + 0.38, bedZ], m.fabricPale);
  rbox(g, [1.56, 0.15, 1.25], 0.06, [bedX, y0 + 0.53, bedZ + 0.3], m.fabric, { name: 'duvet' });
  rbox(g, [1.6, 0.1, 0.3], 0.04, [bedX, y0 + 0.49, bedZ - 0.7], m.fabricPale);
  // oreillers
  rbox(g, [0.58, 0.14, 0.36], 0.06, [bedX - 0.36, y0 + 0.58, -3.55], m.fabricPale, { rot: [0.1, 0.08, 0] });
  rbox(g, [0.58, 0.14, 0.36], 0.06, [bedX + 0.36, y0 + 0.58, -3.55], m.fabricPale, { rot: [0.1, -0.08, 0] });
  rbox(g, [0.42, 0.16, 0.32], 0.06, [bedX, y0 + 0.6, -3.2], m.fabric, { rot: [0.12, 0.3, 0] });
  // plaid
  rbox(g, [1.5, 0.06, 0.34], 0.03, [bedX, y0 + 0.605, bedZ + 0.42], m.fabricDark);

  // table de nuit
  rbox(g, [0.48, 0.46, 0.42], 0.025, [-3.05, y0 + 0.23, -3.62], m.oakDark);
  rbox(g, [0.38, 0.08, 0.02], 0.01, [-3.05, y0 + 0.31, -3.405], m.oak, { cast: false });
  sphere(g, 0.012, [-3.05, y0 + 0.31, -3.39], m.brass, { seg: 8, rings: 6 });
  // lampe de chevet
  cyl(g, 0.06, 0.08, 0.03, [-3.05, y0 + 0.475, -3.65], m.brass, { segments: 20 });
  cyl(g, 0.015, 0.02, 0.22, [-3.05, y0 + 0.6, -3.65], m.brass, { segments: 12 });
  cyl(g, 0.11, 0.17, 0.19, [-3.05, y0 + 0.8, -3.65], m.warmGlow, { open: true, segments: 24, cast: false });
  // livres
  box(g, [0.24, 0.035, 0.17], [-3.05, y0 + 0.48, -3.48], m.fabricDark);
  box(g, [0.21, 0.03, 0.15], [-3.03, y0 + 0.51, -3.48], m.paperKraft, { rot: [0, 0.2, 0] });
}

function makeDrawingWall(g, m) {
  const wallX = DIM.xMin + 0.03;
  const root = new THREE.Group();
  root.position.set(wallX, 2.35, 2.35);
  root.rotation.y = Math.PI / 2;
  g.add(root);

  // graff mural sur la brique, derrière les feuilles punaisées
  plane(root, [3.15, 2.65], [0, 0.05, -0.02], m.graffiti, { cast: false, receive: false, name: 'graffiti-mural' });

  // enseignes néon sur le mur gauche
  plane(g, [1.42, 0.56], [-5.405, 4.08, 2.35], m.neonPlay, { rot: [0, Math.PI / 2, 0], receive: false, name: 'neon-play' });
  plane(g, [0.88, 0.88], [-5.405, 3.42, 0.18], m.neonDiamond, { rot: [0, Math.PI / 2, 0], receive: false, name: 'neon-diamond' });

  // néon cloud peint sur le sol devant l'atelier
  plane(g, [2.55, 1.72], [-1.85, 0.045, 3.02], m.floorCloud, { rot: [-Math.PI / 2, 0, 0.12], receive: false, name: 'floor-cloud' });

  const cols = 4;
  const rows = 4;
  const cells = Array.from({ length: cols * rows }, (_, i) => i);
  const positions = [
    [-0.68, 0.62, 0.46, 0.58, -0.10], [-0.30, 0.78, 0.42, 0.54, 0.08], [0.04, 0.6, 0.5, 0.64, 0.05],
    [0.48, 0.7, 0.4, 0.52, -0.08], [0.84, 0.38, 0.38, 0.5, 0.12], [-0.82, 0.16, 0.42, 0.54, 0.06],
    [-0.42, 0.28, 0.48, 0.6, -0.05], [-0.02, 0.16, 0.36, 0.46, 0.11], [0.38, 0.18, 0.44, 0.56, -0.09],
    [0.8, -0.12, 0.4, 0.52, 0.07], [-0.72, -0.34, 0.46, 0.58, -0.12], [-0.3, -0.38, 0.38, 0.48, 0.04],
    [0.12, -0.3, 0.5, 0.64, -0.06], [0.58, -0.46, 0.4, 0.52, 0.1], [-0.84, -0.76, 0.38, 0.48, 0.08],
    [-0.38, -0.82, 0.44, 0.56, -0.06], [0.02, -0.74, 0.42, 0.54, 0.09], [0.44, -0.86, 0.36, 0.48, -0.1],
    [0.82, -0.72, 0.38, 0.5, 0.05], [-0.06, 0.98, 0.36, 0.46, -0.04], [0.4, 0.98, 0.4, 0.5, 0.09],
    [-0.74, 0.92, 0.34, 0.44, 0.1]
  ];

  positions.forEach((p, i) => {
    const cell = cells[(i * 5 + 3) % cells.length];
    const card = atlasPlane(root, p[2], p[3], cell, [p[0], p[1], 0.004 + i * 0.0012], [0, 0, p[4]], m.drawings, { cols, rows });
    card.castShadow = false;
    // punaise
    sphere(root, 0.014, [p[0], p[1] + p[3] / 2 - 0.035, 0.02 + i * 0.0012], i % 3 === 0 ? m.brass : m.neonViolet, { seg: 8, rings: 6, cast: false });
  });

  // réglette d'éclairage au-dessus du mur
  box(g, [0.06, 0.06, 2.0], [DIM.xMin + 0.26, 3.52, 2.35], m.brass, { name: 'picture-light' });
  box(g, [0.025, 0.015, 1.9], [DIM.xMin + 0.29, 3.48, 2.35], m.warmGlow, { cast: false });
}

function makeCorkboard(g, m) {
  const z = DIM.zMin + 0.06;
  rbox(g, [2.45, 0.95, 0.05], 0.015, [-3.7, 3.72, z], m.cork);
  // cadre
  for (const x of [-4.95, -2.45]) box(g, [0.045, 1.02, 0.065], [x, 3.72, z], m.oak);
  for (const y of [3.24, 4.2]) box(g, [2.54, 0.045, 0.065], [-3.7, y, z], m.oak);
  // notes
  const notes = [
    [-4.55, 3.95, 0.24, 0.18, 0.06, m.paper], [-4.15, 3.85, 0.2, 0.26, -0.08, m.paperKraft],
    [-3.72, 4.0, 0.26, 0.18, 0.04, m.paper], [-3.35, 3.8, 0.2, 0.24, -0.05, m.paperKraft],
    [-3.0, 3.95, 0.25, 0.18, 0.08, m.paper], [-2.8, 3.55, 0.2, 0.24, -0.07, m.paper],
    [-4.5, 3.5, 0.2, 0.22, -0.04, m.paperKraft], [-3.95, 3.48, 0.3, 0.16, 0.06, m.paper],
    [-3.25, 3.45, 0.24, 0.18, 0.03, m.paperKraft]
  ];
  notes.forEach((n, i) => {
    box(g, [n[2], n[3], 0.012], [n[0], n[1], z + 0.035], n[5], { rot: [0, 0, n[4]], cast: false });
    sphere(g, 0.012, [n[0], n[1] + n[3] / 2 - 0.025, z + 0.05], i % 2 ? m.brass : m.neonViolet, { seg: 8, rings: 6, cast: false });
  });
  // néon NF.
  plane(g, [1.15, 0.58], [-1.9, 4.15, DIM.zMin + 0.09], m.neonLogo, { name: 'neon-logo', receive: false });
}

function makeEasel(g, m) {
  const e = new THREE.Group();
  e.position.set(-3.85, 0, 2.75);
  e.rotation.y = 0.55;
  g.add(e);

  const wood = m.oak;
  // jambes avant
  box(e, [0.045, 1.85, 0.045], [-0.38, 0.925, 0], wood, { rot: [0, 0, 0.12] });
  box(e, [0.045, 1.85, 0.045], [0.38, 0.925, 0], wood, { rot: [0, 0, -0.12] });
  // jambe arrière
  box(e, [0.045, 1.8, 0.045], [0, 0.9, -0.42], wood, { rot: [-0.28, 0, 0] });
  // traverse
  box(e, [1.05, 0.07, 0.09], [0, 0.92, 0.04], wood);
  box(e, [1.02, 0.05, 0.06], [0, 1.62, 0.04], wood);
  // toile
  rbox(e, [0.86, 0.98, 0.035], 0.01, [0, 1.38, 0.09], m.oakDark, { rot: [-0.06, 0, 0] });
  plane(e, [0.78, 0.9], [0, 1.38, 0.112], m.painting, { rot: [-0.06, 0, 0], cast: false });
  // pot de pinceaux au sol
  cyl(e, 0.08, 0.07, 0.24, [0.55, 0.12, 0.22], m.terracotta, { segments: 20 });
  for (let i = 0; i < 5; i++) {
    cyl(e, 0.01, 0.012, 0.34 + i * 0.025, [0.5 + i * 0.025, 0.34, 0.2 + (i % 2) * 0.05], m.oak, { segments: 8, rot: [0.12 * (i - 2), 0, 0.1 * (i - 2)] });
  }
}

function makeLounge(g, m) {
  // tapis
  rbox(g, [3.9, 0.022, 2.7], 0.05, [0.9, 0.014, 1.65], m.rug, { cast: false, name: 'rug' });
  box(g, [3.4, 0.006, 2.2], [0.9, 0.03, 1.65], m.plasterDark, { cast: false });

  // canapé cuir côté droit, tourné vers le centre
  rbox(g, [1.0, 0.36, 2.3], 0.06, [4.72, 0.29, 1.9], m.leather, { name: 'sofa-base' });
  const back = rbox(g, [0.24, 0.64, 2.3], 0.07, [5.14, 0.68, 1.9], m.leather, { name: 'sofa-back' });
  back.rotation.z = 0.09;
  for (const z of [0.82, 2.98]) {
    rbox(g, [1.0, 0.48, 0.22], 0.07, [4.72, 0.47, z], m.leather);
  }
  for (const z of [1.2, 1.9, 2.6]) {
    rbox(g, [0.86, 0.15, 0.66], 0.06, [4.64, 0.54, z], m.leather);
    const bc = rbox(g, [0.18, 0.42, 0.64], 0.06, [4.94, 0.83, z], m.leather);
    bc.rotation.z = 0.12;
  }
  for (const z of [1.2, 2.6]) {
    rbox(g, [0.36, 0.36, 0.1], 0.06, [4.74, 0.72, z + (z < 2 ? 0.05 : -0.05)], z < 2 ? m.fabricPale : m.fabric, { rot: [0.1, 0, 0.15] });
  }
  for (const z of [0.92, 2.88]) {
    for (const x of [4.55, 4.95]) cyl(g, 0.025, 0.02, 0.08, [x, 0.04, z], m.brass, { segments: 12 });
  }

  // table basse ronde en pierre sombre
  cyl(g, 0.66, 0.66, 0.065, [3.08, 0.4, 1.82], m.oakDark, { segments: 44, name: 'coffee-table' });
  cyl(g, 0.07, 0.07, 0.37, [3.08, 0.2, 1.82], m.steel, { segments: 16 });
  cyl(g, 0.34, 0.38, 0.035, [3.08, 0.018, 1.82], m.steel, { segments: 36 });
  // livres + tasse + bougie
  box(g, [0.34, 0.045, 0.26], [2.86, 0.46, 1.72], m.fabricDark, { rot: [0, 0.25, 0] });
  box(g, [0.29, 0.04, 0.22], [2.87, 0.5, 1.72], m.paperKraft, { rot: [0, -0.05, 0] });
  cyl(g, 0.045, 0.04, 0.09, [3.4, 0.48, 1.64], m.paper, { segments: 20 });
  cyl(g, 0.05, 0.05, 0.1, [3.12, 0.485, 2.06], m.paper, { segments: 20 });
  sphere(g, 0.026, [3.12, 0.56, 2.06], m.warmGlow, { seg: 12, rings: 8, cast: false });

  // lampe sur pied près du canapé
  cyl(g, 0.16, 0.18, 0.035, [4.95, 0.02, 0.48], m.steel, { segments: 24 });
  cyl(g, 0.022, 0.022, 1.55, [4.95, 0.8, 0.48], m.steel, { segments: 16 });
  cyl(g, 0.16, 0.26, 0.3, [4.95, 1.68, 0.48], m.black, { open: true, segments: 24 });
  sphere(g, 0.07, [4.95, 1.6, 0.48], m.warmGlow, { seg: 18, rings: 12, cast: false });

  // lustre anneau néon au-dessus du salon
  torus(g, 0.42, 0.026, [3.08, 2.92, 1.82], m.neonWarmWhite, [Math.PI / 2, 0, 0]);
  torus(g, 0.42, 0.07, [3.08, 2.92, 1.82], new THREE.MeshBasicMaterial({ color: 0xffe6bf, transparent: true, opacity: 0.10, toneMapped: false }), [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    tubeBetween(g, [3.08 + Math.cos(a) * 0.4, 2.92, 1.82 + Math.sin(a) * 0.4], [3.08 + Math.cos(a) * 0.12, 4.9, 1.82 + Math.sin(a) * 0.12], 0.006, m.black, { cast: false });
  }
}

function makeDesk(g, m) {
  // bureau principal près de la verrière
  rbox(g, [2.9, 0.07, 0.9], 0.02, [2.55, 0.78, -3.42], m.oak, { name: 'desk-top' });
  for (const x of [1.18, 3.92]) {
    for (const z of [-3.82, -3.02]) box(g, [0.06, 0.78, 0.06], [x, 0.39, z], m.steel);
  }
  box(g, [2.8, 0.05, 0.05], [2.55, 0.13, -3.82], m.steel);
  // caisson
  rbox(g, [0.56, 0.56, 0.78], 0.02, [3.72, 0.32, -3.44], m.oakDark);
  for (let i = 0; i < 3; i++) {
    const y = 0.15 + i * 0.17;
    rbox(g, [0.5, 0.145, 0.025], 0.01, [3.72, y, -3.04], m.oak, { cast: false });
    box(g, [0.16, 0.018, 0.018], [3.72, y + 0.02, -3.015], m.brass, { cast: false });
  }

  // écran
  rbox(g, [0.4, 0.03, 0.24], 0.01, [2.55, 0.83, -3.64], m.black);
  box(g, [0.055, 0.34, 0.06], [2.55, 1.01, -3.71], m.black);
  rbox(g, [1.24, 0.72, 0.045], 0.015, [2.55, 1.4, -3.7], m.black, { name: 'monitor' });
  plane(g, [1.15, 0.63], [2.55, 1.4, -3.673], m.screen, { name: 'monitor-screen', receive: false });
  // barre de lumière au-dessus de l'écran
  box(g, [0.6, 0.025, 0.03], [2.55, 1.79, -3.66], m.steelLight);

  // clavier + souris
  rbox(g, [0.8, 0.026, 0.26], 0.012, [2.38, 0.83, -3.08], m.plastic, { name: 'keyboard' });
  box(g, [0.72, 0.008, 0.018], [2.38, 0.818, -2.94], m.neonCyan, { cast: false });
  for (let i = 0; i < 4; i++) box(g, [0.72, 0.006, 0.012], [2.38, 0.845, -3.16 + i * 0.055], m.steelLight, { cast: false });
  sphere(g, 0.075, [3.0, 0.845, -3.08], m.black, { scale: [0.78, 0.42, 1.15], seg: 16, rings: 10 });

  // tablette graphique + stylet
  rbox(g, [0.48, 0.022, 0.31], 0.01, [1.48, 0.83, -3.12], m.black, { rot: [0, 0.1, 0] });
  const tScreen = plane(g, [0.4, 0.24], [1.475, 0.843, -3.115], m.screenCreation, { rot: [-Math.PI / 2, 0, 0.1], receive: false });
  tScreen.castShadow = false;
  cyl(g, 0.008, 0.007, 0.17, [1.83, 0.842, -3.05], m.steelLight, { rot: [0, 0, Math.PI / 2], segments: 10 });
  // carnet ouvert
  rbox(g, [0.24, 0.022, 0.32], 0.01, [1.96, 0.825, -2.92], m.paper, { rot: [0, 0.08, 0] });
  rbox(g, [0.24, 0.022, 0.32], 0.01, [2.2, 0.825, -2.92], m.paper, { rot: [0, -0.08, 0] });
  box(g, [0.018, 0.026, 0.32], [2.08, 0.826, -2.92], m.oakDark);
  cyl(g, 0.006, 0.006, 0.16, [2.32, 0.845, -2.83], m.brass, { rot: [0, 0, Math.PI / 2 + 0.3], segments: 8 });

  // lampe de bureau
  cyl(g, 0.09, 0.11, 0.035, [3.82, 0.833, -3.64], m.steel, { segments: 24 });
  tubeBetween(g, [3.82, 0.85, -3.64], [3.86, 1.24, -3.6], 0.014, m.steel);
  tubeBetween(g, [3.86, 1.24, -3.6], [3.56, 1.42, -3.36], 0.014, m.steel);
  const shade = cyl(g, 0.045, 0.13, 0.16, [3.52, 1.42, -3.31], m.black, { open: true, segments: 24 });
  shade.rotation.x = 0.9;
  sphere(g, 0.05, [3.53, 1.37, -3.29], m.warmGlow, { seg: 16, rings: 10, cast: false });
  // mug + pot à crayons
  cyl(g, 0.05, 0.045, 0.1, [3.36, 0.865, -3.02], m.paper, { segments: 20 });
  cyl(g, 0.07, 0.06, 0.2, [1.15, 0.915, -3.62], m.terracotta, { segments: 20 });
  for (let i = 0; i < 4; i++) {
    cyl(g, 0.007, 0.009, 0.3 + i * 0.02, [1.11 + i * 0.025, 1.09, -3.6 + (i % 2) * 0.03], i % 2 ? m.steelLight : m.oak, { segments: 8, rot: [0.08 * (i - 2), 0, 0.1 * (i - 1)] });
  }

  // tour PC vitrée à droite
  rbox(g, [0.28, 0.66, 0.5], 0.02, [4.46, 0.36, -3.35], m.black, { name: 'pc-tower' });
  rbox(g, [0.02, 0.54, 0.42], 0.005, [4.605, 0.37, -3.35], m.plastic, { cast: false });
  torus(g, 0.075, 0.012, [4.62, 0.5, -3.24], m.neonCyan, [0, Math.PI / 2, 0]);
  torus(g, 0.075, 0.012, [4.62, 0.5, -3.46], m.neonViolet, [0, Math.PI / 2, 0]);
  torus(g, 0.055, 0.01, [4.62, 0.27, -3.35], m.neonCyan, [0, Math.PI / 2, 0]);
  box(g, [0.012, 0.26, 0.05], [4.62, 0.38, -3.35], m.pcGlow, { cast: false });
  // chaise gaming principale
  makeChair(g, m, 2.0, -2.42, 0, 'cyan');
}

function makeGamingCorner(g, m) {
  // sous la mezzanine, bureau contre le mur gauche
  rbox(g, [0.7, 0.06, 1.75], 0.02, [-5.08, 0.76, -2.4], m.oakDark, { name: 'gaming-desk' });
  for (const x of [-5.38, -4.78]) for (const z of [-3.18, -1.62]) box(g, [0.05, 0.76, 0.05], [x, 0.38, z], m.steel);
  // écran face +X
  rbox(g, [0.05, 0.5, 0.9], 0.015, [-5.3, 1.12, -2.42], m.black);
  plane(g, [0.8, 0.42], [-5.27, 1.12, -2.42], m.screenGaming, { rot: [0, Math.PI / 2, 0], receive: false, name: 'gaming-screen' });
  box(g, [0.05, 0.28, 0.05], [-5.33, 0.93, -2.42], m.black);
  rbox(g, [0.18, 0.025, 0.3], 0.01, [-5.33, 0.795, -2.42], m.black);

  // clavier + souris + casque + manette
  rbox(g, [0.24, 0.025, 0.76], 0.012, [-5.0, 0.8, -2.28], m.plastic);
  box(g, [0.018, 0.008, 0.68], [-5.13, 0.79, -2.28], m.neonViolet, { cast: false });
  sphere(g, 0.065, [-5.0, 0.805, -1.78], m.black, { scale: [1.1, 0.42, 0.8], seg: 16, rings: 10 });
  // casque sur pied
  cyl(g, 0.055, 0.06, 0.025, [-5.35, 0.795, -1.5], m.black, { segments: 20 });
  cyl(g, 0.015, 0.015, 0.3, [-5.35, 0.95, -1.5], m.black, { segments: 12 });
  torus(g, 0.11, 0.018, [-5.35, 1.22, -1.5], m.black, [0, 0, Math.PI]);
  for (const dz of [-0.11, 0.11]) {
    cyl(g, 0.065, 0.065, 0.055, [-5.35, 1.12, -1.5 + dz], m.plastic, { rot: [Math.PI / 2, 0, 0], segments: 20 });
  }
  // manette
  rbox(g, [0.16, 0.045, 0.11], 0.03, [-4.96, 0.81, -1.55], m.black);
  sphere(g, 0.035, [-5.03, 0.805, -1.5], m.black, { seg: 12, rings: 8 });
  sphere(g, 0.035, [-4.89, 0.805, -1.5], m.black, { seg: 12, rings: 8 });

  // tour PC sous le bureau
  rbox(g, [0.27, 0.6, 0.48], 0.02, [-4.5, 0.32, -3.5], m.black);
  rbox(g, [0.02, 0.5, 0.4], 0.005, [-4.355, 0.33, -3.5], m.plastic, { cast: false });
  torus(g, 0.07, 0.012, [-4.34, 0.45, -3.4], m.neonViolet, [0, Math.PI / 2, 0]);
  torus(g, 0.07, 0.012, [-4.34, 0.45, -3.6], m.neonViolet, [0, Math.PI / 2, 0]);
  torus(g, 0.05, 0.01, [-4.34, 0.22, -3.5], m.neonCyan, [0, Math.PI / 2, 0]);
  box(g, [0.012, 0.22, 0.045], [-4.34, 0.34, -3.5], m.pcGlow, { cast: false });

  // chaise gaming secondaire, tournée vers -X
  makeChair(g, m, -4.16, -2.55, Math.PI / 2, 'violet');

  // bandeau néon sous le bureau et sur la tranche de mezzanine
  box(g, [0.025, 0.025, 1.6], [-4.72, 0.7, -2.4], m.neonViolet, { cast: false });
  box(g, [0.02, 0.5, 0.025], [-5.36, 1.45, -1.45], m.neonCyan, { cast: false });

  // petite étagère à livres sous la mezzanine
  const sx = -2.98;
  const sz = -3.28;
  box(g, [0.56, 1.75, 0.06], [sx, 0.875, -3.86], m.oakDark);
  for (const x of [sx - 0.28, sx + 0.28]) box(g, [0.05, 1.75, 1.05], [x, 0.875, -3.34], m.oakDark);
  for (const y of [0.04, 0.6, 1.16, 1.74]) box(g, [0.58, 0.045, 1.05], [sx, y, -3.34], m.oak);
  const bookCols = [m.fabricDark, m.paperKraft, m.plaster, m.oak, m.terracotta, m.plant, m.fabric];
  for (let s = 0; s < 3; s++) {
    const shelfY = [0.065, 0.625, 1.185][s];
    for (let i = 0; i < 6; i++) {
      const h = 0.24 + ((i * 7 + s * 3) % 5) * 0.03;
      const x = sx - 0.2 + (i % 3) * 0.14;
      box(g, [0.08 + (i % 2) * 0.02, h, 0.24], [x, shelfY + h / 2, -3.42 + (i % 2) * 0.18], bookCols[(i + s * 2) % bookCols.length], { rot: [0, 0, i === 2 ? 0.08 : 0] });
    }
  }
}

function makeShelfDecor(g, m) {
  // quelques livres et boîtes sur l'étagère basse près du bureau
  box(g, [0.34, 0.05, 0.24], [3.3, 0.845, -3.6], m.fabricDark, { rot: [0, 0.15, 0] });
  box(g, [0.3, 0.045, 0.22], [3.31, 0.885, -3.6], m.paperKraft, { rot: [0, -0.1, 0] });
  box(g, [0.3, 0.045, 0.22], [3.32, 0.925, -3.6], m.fabric, { rot: [0, 0.06, 0] });
}

function makeKitchen(g, m) {
  // bar / kitchenette sur le bord avant droit
  rbox(g, [2.75, 0.88, 0.62], 0.02, [3.82, 0.44, 3.68], m.oakDark, { name: 'bar-base' });
  rbox(g, [2.86, 0.065, 0.7], 0.018, [3.82, 0.925, 3.68], m.concreteColumn, { name: 'bar-top' });

  // façades de placards côté caméra
  for (let i = 0; i < 4; i++) {
    const x = 2.76 + i * 0.66;
    rbox(g, [0.58, 0.68, 0.03], 0.015, [x + 0.33, 0.44, 3.995], m.plasterDark, { cast: false });
    box(g, [0.02, 0.2, 0.025], [x + 0.55, 0.5, 4.02], m.brass, { cast: false });
  }

  // évier + robinet
  rbox(g, [0.5, 0.018, 0.36], 0.02, [2.95, 0.962, 3.62], m.steel, { cast: false });
  tubeBetween(g, [2.95, 0.95, 3.78], [2.95, 1.14, 3.78], 0.014, m.steel);
  tubeBetween(g, [2.95, 1.14, 3.78], [2.95, 1.14, 3.62], 0.014, m.steel);

  // machine à café
  rbox(g, [0.34, 0.38, 0.34], 0.02, [4.15, 1.17, 3.66], m.steel);
  box(g, [0.26, 0.09, 0.2], [4.15, 1.39, 3.66], m.black, { cast: false });
  box(g, [0.24, 0.018, 0.02], [4.15, 1.04, 3.84], m.neonCyan, { cast: false });
  cyl(g, 0.035, 0.03, 0.08, [4.15, 1.01, 3.55], m.paper, { segments: 16 });

  // planche, bocaux, bouteilles, tasse
  box(g, [0.36, 0.028, 0.24], [3.55, 0.972, 3.66], m.oak, { cast: false });
  cyl(g, 0.055, 0.06, 0.2, [3.52, 1.08, 3.68], m.plant, { segments: 16 });
  cyl(g, 0.045, 0.05, 0.24, [3.72, 1.1, 3.72], m.terracotta, { segments: 16 });
  cyl(g, 0.032, 0.032, 0.26, [4.58, 1.1, 3.74], m.plant, { segments: 12 });
  cyl(g, 0.032, 0.032, 0.22, [4.68, 1.08, 3.64], m.terracotta, { segments: 12 });
  cyl(g, 0.045, 0.04, 0.09, [3.0, 1.01, 3.5], m.paper, { segments: 16 });

  // placard bas / frigo à droite du bar
  rbox(g, [0.6, 1.42, 0.64], 0.025, [5.12, 0.71, 3.7], m.oakDark, { name: 'bar-cabinet' });
  rbox(g, [0.5, 0.56, 0.02], 0.012, [5.12, 1.02, 4.025], m.plasterDark, { cast: false });
  rbox(g, [0.5, 0.56, 0.02], 0.012, [5.12, 0.4, 4.025], m.plasterDark, { cast: false });
  box(g, [0.02, 0.2, 0.025], [4.9, 1.07, 4.05], m.brass, { cast: false });
  box(g, [0.02, 0.2, 0.025], [4.9, 0.45, 4.05], m.brass, { cast: false });
  box(g, [0.56, 0.022, 0.022], [5.12, 1.43, 4.0], m.neonCyan, { cast: false });
  const magnets = [[5.12, 1.22, 0.1, 0.08, m.neonPink], [5.25, 1.06, 0.07, 0.1, m.neonCyan], [5.08, 0.92, 0.09, 0.06, m.paperKraft], [5.26, 0.34, 0.08, 0.08, m.plant]];
  magnets.forEach((mm) => box(g, [mm[2], mm[3], 0.01], [mm[0], mm[1], 4.045], mm[4], { cast: false }));

  // tabourets de bar
  for (const x of [2.55, 3.25, 3.95]) {
    cyl(g, 0.2, 0.2, 0.075, [x, 0.72, 3.08], m.leather, { segments: 28 });
    cyl(g, 0.035, 0.04, 0.68, [x, 0.37, 3.08], m.steel, { segments: 16 });
    cyl(g, 0.18, 0.2, 0.03, [x, 0.018, 3.08], m.steel, { segments: 24 });
    torus(g, 0.16, 0.014, [x, 0.24, 3.08], m.steelLight, [Math.PI / 2, 0, 0]);
  }

  // suspension au-dessus du bar
  makePendant(g, m, 3.42, 2.68, 3.45);
}

function makeArcade(g, m) {
  const a = new THREE.Group();
  a.position.set(-3.3, 0, -1.72);
  a.rotation.y = 0.28;
  g.add(a);

  rbox(a, [0.68, 1.5, 0.64], 0.03, [0, 0.77, 0], m.plasterDark, { name: 'arcade-body' });
  // flancs et liserés néon
  box(a, [0.025, 1.08, 0.035], [-0.335, 0.86, 0.325], m.neonPink, { cast: false });
  box(a, [0.025, 1.08, 0.035], [0.335, 0.86, 0.325], m.neonCyan, { cast: false });
  // écran
  rbox(a, [0.58, 0.46, 0.05], 0.02, [0, 1.2, 0.32], m.black);
  plane(a, [0.5, 0.38], [0, 1.2, 0.35], m.screenGaming, { receive: false, name: 'arcade-screen' });
  // marquee
  rbox(a, [0.58, 0.22, 0.06], 0.02, [0, 1.62, 0.31], m.black);
  plane(a, [0.5, 0.25], [0, 1.62, 0.345], m.neonPlay, { receive: false });
  // panneau de contrôle
  const cp = rbox(a, [0.64, 0.075, 0.34], 0.02, [0, 0.98, 0.46], m.black);
  cp.rotation.x = 0.22;
  cyl(a, 0.013, 0.013, 0.13, [-0.12, 1.07, 0.48], m.steel, { segments: 8, rot: [0.15, 0, 0] });
  sphere(a, 0.036, [-0.12, 1.15, 0.46], m.neonPink, { seg: 14, rings: 10 });
  for (let i = 0; i < 4; i++) {
    sphere(a, 0.03, [0.0 + i * 0.075, 1.045, 0.5], i % 2 ? m.neonCyan : m.neonPink, { seg: 12, rings: 8 });
  }
  // monnayeur
  rbox(a, [0.25, 0.26, 0.025], 0.015, [0, 0.42, 0.33], m.steel, { cast: false });
  box(a, [0.12, 0.025, 0.02], [0, 0.47, 0.345], m.neonCyan, { cast: false });
  box(a, [0.04, 0.06, 0.02], [0.07, 0.37, 0.345], m.black, { cast: false });
}

export function createFurniture(scene, m) {
  const g = new THREE.Group();
  g.name = 'furniture';
  scene.add(g);

  makeDesk(g, m);
  makeGamingCorner(g, m);
  makeBed(g, m);
  makeDrawingWall(g, m);
  makeCorkboard(g, m);
  makeEasel(g, m);
  makeLounge(g, m);
  makeKitchen(g, m);
  makeArcade(g, m);
  makeShelfDecor(g, m);

  // suspensions Edison au-dessus du bureau
  LOFT_LIGHTS.pendants.forEach((p) => makePendant(g, m, p[0], p[1], p[2]));

  // plantes
  makePlant(g, m, -0.72, -3.28, 1.05, 0.2, 0.4, 2.0);
  makePlant(g, m, -2.28, -0.35, 0.92, 0.18, 0.36, 1.7);
  makePlant(g, m, 5.12, 3.25, 0.8, 0.15, 0.3, 1.35);
  // petite plante sur la table basse
  makePlant(g, m, 3.3, 2.0, 0.34, 0.12, 0.24, 0.45);

  const anchors = {
    bureau: [2.15, 1.1, -3.0],
    ecran: [2.55, 1.4, -3.55],
    tiroir: [3.72, 0.42, -3.1],
    liege: [-3.7, 3.72, -3.8],
    apropos: [-4.15, 3.1, -3.0],
    tanaverse: [-3.05, 3.2, -3.52],
    contact: [3.1, 2.4, -4.0],
    dessins: [-5.3, 2.35, 2.35],
    gaming: [-4.5, 1.05, -2.45]
  };

  return { group: g, anchors };
}
