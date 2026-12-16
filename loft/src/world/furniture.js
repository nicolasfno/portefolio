import * as THREE from 'three';
import { box, rbox, cyl, sphere, plane, tubeBetween, applyBlenderRotation } from './builders.js';
import { DIM } from './dims.js';
import * as plants from './plants.js';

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

function torus(parent, radius, tube, pos, mat, rot = [0, 0, 0]) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 28), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.set(rot[0], rot[1], rot[2]);
  parent.add(mesh);
  return mesh;
}

function makeChair(g, m, x, z, rotY = 0, accent = 'cyan') {
  const c = new THREE.Group();
  c.position.set(x, 0, z);
  c.rotation.y = -rotY;
  g.add(c);

  // base étoile
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const len = 0.3;
    box(c, [0.05, 0.045, len], [Math.sin(a) * len * 0.5, 0.09, Math.cos(a) * len * 0.5], m.black, { rot: [0, a, 0] });
    sphere(c, 0.045, [Math.sin(a) * len, 0.06, Math.cos(a) * len], m.black, { seg: 12, rings: 8 });
  }
  cyl(c, 0.045, 0.045, 0.34, [0, 0.3, 0], m.steelLight, { segments: 16 });

  // assise
  rbox(c, [0.62, 0.13, 0.6], 0.05, [0, 0.57, 0], m.fabricDark);
  rbox(c, [0.56, 0.08, 0.55], 0.04, [0, 0.65, 0.01], m.fabricDark);
  // dossier (côté +Z, la chaise regarde vers -Z)
  const back = rbox(c, [0.6, 0.74, 0.12], 0.05, [0, 1.04, 0.305], m.fabricDark);
  back.rotation.x = 0.12;
  const head = rbox(c, [0.36, 0.17, 0.09], 0.04, [0, 1.47, 0.37], m.fabricDark);
  head.rotation.x = 0.12;
  // accoudoirs
  for (const sx of [-1, 1]) {
    box(c, [0.055, 0.06, 0.42], [sx * 0.36, 0.85, 0.06], m.black);
    box(c, [0.045, 0.28, 0.045], [sx * 0.36, 0.71, 0.16], m.black);
  }
  box(c, [0.045, 0.22, 0.045], [-0.34236, 0.72682, -0.08], m.black);
  box(c, [0.045, 0.22, 0.045], [0.36, 0.74135, -0.08], m.black);
  // accents néon
  const accentMat = accent === 'violet' ? m.neonViolet : m.neonCyan;
  box(c, [0.44, 0.022, 0.022], [0, 1.33, 0.44], accentMat, { cast: false });
  box(c, [0.012, 0.52, 0.012], [-0.31, 1.02, 0.355], accentMat, { cast: false });
  box(c, [0.012, 0.52, 0.012], [0.31, 1.02, 0.355], accentMat, { cast: false });
  return c;
}

function makePendant(g, m, x, y, z, drop = DIM.wallH) {
  const cordH = drop - y - 0.2;
  const cordY = (drop + y + 0.2) / 2 - 0.1;
  cyl(g, 0.006, 0.006, cordH, [x, cordY, z], m.black, { cast: false, segments: 8 });
  cyl(g, 0.035, 0.19, 0.2, [x, y + 0.1, z], m.black, { open: true, segments: 24 });
  cyl(g, 0.03, 0.03, 0.025, [x, y + 0.21, z], m.steel, { segments: 16 });
  sphere(g, 0.06, [x, y, z], m.warmGlow, { seg: 18, rings: 12, cast: false });
}

function makeBed(g, m) {
  const y0 = DIM.mezz.y;
  const bedX = -4.15;
  const bedZ = -2.95;
  rbox(g, [1.68, 0.26, 1.94], 0.03, [bedX, y0 + 0.13, bedZ], m.oakDark);
  rbox(g, [1.72, 0.8, 0.1], 0.04, [bedX, y0 + 0.42, -3.96], m.fabric, { name: 'headboard' });
  rbox(g, [1.56, 0.24, 1.82], 0.08, [bedX, y0 + 0.38, bedZ], m.fabricPale);
  rbox(g, [1.56, 0.15, 1.25], 0.06, [bedX, y0 + 0.53, bedZ + 0.3], m.fabric, { name: 'duvet' });
  rbox(g, [1.5, 0.06, 0.34], 0.03, [bedX, y0 + 0.605, bedZ + 0.42], m.fabricDark);
  rbox(g, [1.52, 0.045, 0.44], 0.02, [bedX, y0 + 0.625, bedZ + 0.62], m.throwMagenta);
  rbox(g, [1.6, 0.1, 0.3], 0.04, [bedX, y0 + 0.49, bedZ - 0.7], m.fabricPale);
  // oreillers
  rbox(g, [0.58, 0.14, 0.36], 0.06, [bedX - 0.36, y0 + 0.58, -3.55], m.fabricPale, { brot: [0.1, 0, -0.08] });
  rbox(g, [0.58, 0.14, 0.36], 0.06, [bedX + 0.36, y0 + 0.58, -3.55], m.fabricPale, { brot: [0.1, 0, 0.08] });
  rbox(g, [0.42, 0.16, 0.32], 0.06, [bedX, y0 + 0.6, -3.2], m.fabric, { brot: [0.12, 0, 0.3] });
  rbox(g, [0.34, 0.14, 0.26], 0.06, [bedX + 0.44, y0 + 0.63, -3.32], m.throwMustard, { brot: [0.2, 0, -0.25] });

  // table de nuit
  rbox(g, [0.48, 0.46, 0.42], 0.025, [-3.05, y0 + 0.23, -3.62], m.oakDark);
  rbox(g, [0.38, 0.08, 0.02], 0.01, [-3.05, y0 + 0.31, -3.405], m.oak, { cast: false });
  sphere(g, 0.012, [-3.05, y0 + 0.31, -3.385], m.brass, { seg: 8, rings: 6 });
  // lampe de chevet
  cyl(g, 0.06, 0.06, 0.03, [-3.05, y0 + 0.475, -3.65], m.brass, { segments: 20 });
  cyl(g, 0.015, 0.015, 0.22, [-3.05, y0 + 0.6, -3.65], m.brass, { segments: 12 });
  cyl(g, 0.11, 0.17, 0.19, [-3.05, y0 + 0.8, -3.65], m.warmGlow, { open: true, segments: 24, cast: false });
  // livres
  box(g, [0.24, 0.035, 0.17], [-3.05, y0 + 0.48, -3.48], m.fabricDark);
  box(g, [0.21, 0.03, 0.15], [-3.03, y0 + 0.51, -3.48], m.paperKraft, { rot: [0, -0.2, 0] });

  // petit tapis sur le passage de la mezzanine
  rbox(g, [1.2, 0.012, 0.55], 0.01, [-3.15, 2.558, -1.6], m.rug, { cast: false, name: 'bedroom-rug' });
  plane(g, [1.15, 0.5], [-3.15, 2.566, -1.6], m.rugSurface,
    { rot: [-Math.PI / 2, 0, 0], cast: false, receive: true });
}

function makeDrawingWall(g, m) {
  const wallX = DIM.xMin + 0.03;
  const root = new THREE.Group();
  root.position.set(wallX, 2.35, 2.35);
  root.rotation.y = Math.PI / 2;
  g.add(root);

  // graff mural sur la brique, derrière les feuilles punaisées
  plane(root, [3.15, 2.65], [0, 0.05, -0.015], m.graffiti, { cast: false, receive: false, name: 'graffiti-mural' });

  // enseignes néon sur le mur gauche
  plane(g, [1.42, 0.56], [-5.46, 4.08, 2.35], m.neonPlay, { rot: [0, Math.PI / 2, 0], receive: false, name: 'neon-play' });
  plane(g, [0.88, 0.88], [-5.46, 3.42, 0.18], m.neonDiamond, { rot: [0, Math.PI / 2, 0], receive: false, name: 'neon-diamond' });

  // cinq illustrations faites sur tablette, épinglées sur le mur de briques
  const posters = [
    { mat: m.artworks.samourai, w: 0.58, h: 1.117, worldZ: 3.06, worldY: 2.62, rot: -0.035 },
    { mat: m.artworks.masqueOni, w: 0.54, h: 1.058, worldZ: 2.40, worldY: 2.8, rot: 0.028 },
    { mat: m.artworks.lapin, w: 0.54, h: 1.049, worldZ: 1.71, worldY: 2.51, rot: 0.022 },
    { mat: m.artworks.dragon, w: 0.44, h: 0.673, worldZ: 3.44, worldY: 1.57, rot: -0.04 },
    { mat: m.artworks.chienDemon, w: 0.5, h: 0.979, worldZ: 1.09, worldY: 1.8, rot: 0.035 }
  ];

  posters.forEach((p, i) => {
    const frame = new THREE.Group();
    frame.position.set(2.35 - p.worldZ, p.worldY - 2.35, 0.032 + i * 0.003);
    frame.rotation.z = p.rot;
    root.add(frame);
    rbox(frame, [p.w + 0.07, p.h + 0.07, 0.016], 0.006, [0, 0, 0], m.paper);
    plane(frame, [p.w, p.h], [0, 0, 0.011], p.mat, { cast: false, receive: false });
    for (const sx of [-1, 1]) {
      sphere(frame, 0.012, [sx * (p.w / 2 - 0.07), p.h / 2 + 0.018, 0.018], sx < 0 ? m.brass : m.neonViolet,
        { seg: 8, rings: 6, cast: false });
    }
  });

  // réglette d'éclairage au-dessus du mur
  box(g, [0.06, 0.06, 2.0], [DIM.xMin + 0.26, 3.52, 2.35], m.brass, { name: 'picture-light' });
  box(g, [0.025, 0.015, 1.9], [DIM.xMin + 0.29, 3.48, 2.35], m.warmGlow, { cast: false });

  // toiles posées contre le mur gauche
  for (let i = 0; i < 3; i++) {
    box(g, [0.06, 0.72, 0.9], [-4.45838 + i * 0.075, 0.37 + i * 0.01, 0.47489 + i * 0.04],
      i === 1 ? m.paper : m.paperKraft, { rot: [0, -(0.05 - i * 0.03), 0] });
  }

  // bombes de peinture
  const sprays = [[-5.05, 1.55], [-4.92, 1.66], [-5.16, 1.75], [-5.0, 1.85]];
  sprays.forEach(([sx, sz], i) => {
    cyl(g, 0.032, 0.032, 0.17, [sx, 0.085, sz], i % 2 === 0 ? m.neonPink : m.neonCyan, { segments: 16 });
    cyl(g, 0.012, 0.012, 0.02, [sx, 0.18, sz], m.black, { segments: 10 });
  });

  // guitare posée contre la brique
  const gx = -5.14;
  const gz = -0.55;
  sphere(g, 0.26, [gx, 0.52, gz], m.oakDark, { scale: [0.14, 1.0, 0.82], brot: [0, 0, 0.16], seg: 24, rings: 16 });
  sphere(g, 0.09, [gx - 0.032, 0.58, gz + 0.03], m.black, { scale: [0.1, 1.0, 1.0], brot: [0, 0, 0.16], seg: 16, rings: 10 });
  box(g, [0.04, 0.85, 0.08], [gx, 1.08, gz + 0.24], m.oak, { brot: [0, 0, 0.16] });
  box(g, [0.035, 0.18, 0.14], [gx, 1.52, gz + 0.31], m.black, { brot: [0, 0, 0.16] });
  for (let i = 0; i < 3; i++) {
    box(g, [0.025, 0.03, 0.22], [gx + 0.03, 0.6 + i * 0.12, gz], m.steel, { brot: [0, 0, 0.16] });
  }
}

function makeCorkboard(g, m) {
  rbox(g, [2.0, 0.85, 0.05], 0.012, [-3.7, 3.93, -3.955], m.cork);
  // cadre
  for (const x of [-4.72, -2.68]) box(g, [0.045, 0.9, 0.065], [x, 3.93, -3.94], m.oak);
  for (const y of [3.48, 4.38]) box(g, [2.05, 0.045, 0.065], [-3.7, y, -3.94], m.oak);
  // notes
  const notes = [
    [-4.55, 4.12, 0.24, 0.18, 0.06, m.paper], [-4.15, 4.02, 0.2, 0.26, -0.08, m.paperKraft],
    [-3.72, 4.17, 0.26, 0.18, 0.04, m.paper], [-3.35, 3.97, 0.2, 0.24, -0.05, m.paperKraft],
    [-3.0, 4.12, 0.25, 0.18, 0.08, m.paper], [-2.85, 3.72, 0.2, 0.24, -0.07, m.paper],
    [-4.5, 3.67, 0.2, 0.22, -0.04, m.paperKraft], [-3.95, 3.65, 0.3, 0.16, 0.06, m.paper],
    [-3.25, 3.62, 0.24, 0.18, 0.03, m.paperKraft]
  ];
  notes.forEach((n, i) => {
    box(g, [n[2], n[3], 0.012], [n[0], n[1], -3.92], n[5], { rot: [0, 0, -n[4]], cast: false });
    sphere(g, 0.012, [n[0], n[1] + n[3] / 2 - 0.025, -3.905], i % 2 ? m.brass : m.neonViolet, { seg: 8, rings: 6, cast: false });
  });
  // néon NF.
  plane(g, [1.15, 0.58], [-1.9, 4.15, -3.9], m.neonLogo, { name: 'neon-logo', receive: false });
}

function makeEasel(g, m) {
  const e = new THREE.Group();
  e.name = 'easel';
  g.add(e);

  const wood = m.oak;
  // chevalet et toile rapprochés du mur de dessins et pivotés dans le .blend v5
  box(e, [0.045, 1.85, 0.045], [-4.2183, 0.925, 3.69261], wood, { brot: [0, 0, -2.1881] });
  box(e, [0.045, 1.85, 0.045], [-4.58089, 0.925, 3.02468], wood, { brot: [0, 0, -1.9481] });
  box(e, [0.045, 1.8, 0.045], [-4.67649, 0.9, 3.55903], wood, { brot: [-0.3553, 0, -2.0681] });
  box(e, [1.05, 0.07, 0.09], [-4.36445, 0.92, 3.33956], wood, { brot: [0, 0, -2.0681] });
  box(e, [1.02, 0.05, 0.06], [-4.36445, 1.62, 3.33956], wood, { brot: [0, 0, -2.0681] });
  // toile
  rbox(e, [0.86, 0.98, 0.035], 0.01, [-4.3205, 1.38, 3.31571], m.oakDark, { brot: [-0.06, 0, -2.0681] });
  plane(e, [0.78, 0.9], [-4.29853, 1.38, 3.30378], m.painting, { brot: [-0.0743, -0.0725, -2.0633], cast: false });
  // pot de pinceaux au sol
  cyl(e, 0.08, 0.08, 0.24, [-3.86986, 0.12, 3.55447], m.terracotta, { segments: 20 });
  const brushes = [
    [-3.91986, 0.34, 3.53447, 0.34, [-0.24, 0, -0.2]],
    [-3.89486, 0.34, 3.58447, 0.365, [-0.12, 0, -0.1]],
    [-3.86986, 0.34, 3.53447, 0.39, [0, 0, 0]],
    [-3.84486, 0.34, 3.58447, 0.415, [0.12, 0, 0.1]],
    [-3.81986, 0.34, 3.53447, 0.44, [0.24, 0, 0.2]]
  ];
  brushes.forEach(([x, y, z, h, rot], i) => {
    cyl(e, 0.01, 0.01, h, [x, y, z], i % 2 ? m.oak : m.steelLight, { segments: 8, brot: rot });
  });
}

function makeLounge(g, m) {
  // tapis
  rbox(g, [3.9, 0.022, 2.7], 0.05, [0.9, 0.014, 1.65], m.rug, { cast: false, name: 'rug' });
  plane(g, [3.8, 2.6], [0.9, 0.027, 1.65], m.rugSurface,
    { rot: [-Math.PI / 2, 0, 0], cast: false, receive: true, name: 'rug-surface' });

  // canapé cuir côté droit, tourné vers le centre
  rbox(g, [1.0, 0.36, 2.3], 0.06, [4.72, 0.29, 1.9], m.leather, { name: 'sofa-base' });
  const back = rbox(g, [0.24, 0.64, 2.3], 0.07, [5.14, 0.68, 1.9], m.leather, { name: 'sofa-back' });
  back.rotation.z = -0.09;
  for (const z of [0.82, 2.98]) {
    rbox(g, [1.0, 0.48, 0.22], 0.07, [4.72, 0.47, z], m.leather);
  }
  for (const z of [1.2, 1.9, 2.6]) {
    rbox(g, [0.86, 0.15, 0.66], 0.06, [4.64, 0.54, z], m.leather);
    const bc = rbox(g, [0.18, 0.42, 0.64], 0.06, [4.94, 0.83, z], m.leather);
    bc.rotation.z = -0.12;
  }
  rbox(g, [0.36, 0.36, 0.1], 0.06, [4.74, 0.72, 1.25], m.fabricPale, { brot: [0.15, 0.1, 0] });
  rbox(g, [0.36, 0.36, 0.1], 0.06, [4.74, 0.72, 2.55], m.fabric, { brot: [0.15, 0.1, 0] });
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 2; j++) {
      sphere(g, 0.02, [5.265, 0.55 + j * 0.24, 1.35 + i * 0.55], m.oakDark, { seg: 8, rings: 6 });
    }
  }
  rbox(g, [0.62, 0.055, 0.5], 0.025, [4.66, 0.745, 2.9], m.throwMagenta);
  rbox(g, [0.55, 0.05, 0.42], 0.025, [4.63, 0.792, 2.88], m.throwMustard);
  for (const z of [0.92, 2.88]) {
    for (const x of [4.55, 4.95]) cyl(g, 0.025, 0.025, 0.08, [x, 0.04, z], m.brass, { segments: 12 });
  }

  // table basse ronde en pierre sombre
  cyl(g, 0.66, 0.66, 0.065, [3.08, 0.4, 1.82], m.oakDark, { segments: 44, name: 'coffee-table' });
  cyl(g, 0.07, 0.07, 0.37, [3.08, 0.2, 1.82], m.steel, { segments: 16 });
  cyl(g, 0.34, 0.34, 0.035, [3.08, 0.018, 1.82], m.steel, { segments: 36 });
  // livres + tasse + bougie
  box(g, [0.34, 0.045, 0.26], [2.86, 0.455, 1.72], m.fabricDark, { rot: [0, -0.25, 0] });
  box(g, [0.29, 0.04, 0.22], [2.87, 0.5, 1.72], m.paperKraft, { rot: [0, 0.05, 0] });
  cyl(g, 0.045, 0.045, 0.09, [3.4, 0.48, 1.64], m.paper, { segments: 20 });
  cyl(g, 0.05, 0.05, 0.1, [3.12, 0.485, 2.06], m.paper, { segments: 20 });
  sphere(g, 0.026, [3.12, 0.56, 2.06], m.warmGlow, { seg: 12, rings: 8, cast: false });

  // lampe sur pied près du canapé
  cyl(g, 0.16, 0.16, 0.035, [4.95, 0.02, 0.48], m.steel, { segments: 24 });
  cyl(g, 0.022, 0.022, 1.55, [4.95, 0.8, 0.48], m.steel, { segments: 16 });
  cyl(g, 0.16, 0.26, 0.3, [4.95, 1.68, 0.48], m.black, { open: true, segments: 24 });
  sphere(g, 0.07, [4.95, 1.6, 0.48], m.warmGlow, { seg: 18, rings: 12, cast: false });

  // guéridon près du canapé
  cyl(g, 0.26, 0.26, 0.04, [4.9, 0.62, 0.15], m.oakDark, { segments: 28 });
  cyl(g, 0.025, 0.025, 0.6, [4.9, 0.31, 0.15], m.steel, { segments: 12 });
  cyl(g, 0.16, 0.16, 0.02, [4.9, 0.01, 0.15], m.steel, { segments: 24 });
  cyl(g, 0.04, 0.04, 0.1, [4.92, 0.69, 0.13], m.ceramicCream, { segments: 16 });

  // lustre anneau néon au-dessus du salon
  torus(g, 0.42, 0.035, [3.08, 2.92, 1.82], m.neonWarmWhite, [Math.PI / 2, 0, 0]);
  torus(g, 0.42, 0.07, [3.08, 2.92, 1.82], new THREE.MeshBasicMaterial({ color: 0xffe6bf, transparent: true, opacity: 0.10, toneMapped: false }), [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    tubeBetween(g, [3.08 + Math.cos(a) * 0.4, 2.92, 1.82 + Math.sin(a) * 0.4], [3.08 + Math.cos(a) * 0.12, 4.88, 1.82 + Math.sin(a) * 0.12], 0.006, m.black, { cast: false });
  }
}

function makeDesk(g, m) {
  // bureau codeur/gaming face à la verrière
  rbox(g, [2.9, 0.07, 0.9], 0.02, [2.55, 0.78, -3.42], m.oak, { name: 'desk-top' });
  for (const x of [1.18, 3.92]) {
    for (const z of [-3.82, -3.02]) box(g, [0.06, 0.78, 0.06], [x, 0.39, z], m.steel);
  }
  box(g, [2.8, 0.05, 0.05], [2.55, 0.13, -3.82], m.steel);
  rbox(g, [0.56, 0.56, 0.78], 0.02, [3.72, 0.32, -3.44], m.oakDark);
  for (let i = 0; i < 3; i++) {
    const y = 0.15 + i * 0.17;
    rbox(g, [0.5, 0.145, 0.025], 0.01, [3.72, y, -3.04], m.oak, { cast: false });
    box(g, [0.16, 0.018, 0.018], [3.72, y + 0.02, -3.015], m.brass, { cast: false });
  }

  // moniteur principal : code
  rbox(g, [0.4, 0.03, 0.24], 0.01, [2.55, 0.83, -3.64], m.black);
  box(g, [0.055, 0.34, 0.06], [2.55, 1.01, -3.71], m.black);
  rbox(g, [1.24, 0.72, 0.045], 0.015, [2.55, 1.4, -3.7], m.black, { name: 'monitor' });
  plane(g, [1.15, 0.63], [2.55, 1.4, -3.673], m.screenCode, { name: 'monitor-screen', receive: false });
  box(g, [0.6, 0.025, 0.03], [2.55, 1.79, -3.66], m.steelLight);

  // moniteur vertical : jeu
  box(g, [0.3, 0.025, 0.22], [1.45, 0.83, -3.62], m.black);
  box(g, [0.05, 0.26, 0.05], [1.45, 0.95, -3.69], m.black);
  rbox(g, [0.45, 0.8, 0.04], 0.012, [1.45, 1.35, -3.7], m.black);
  plane(g, [0.39, 0.72], [1.45, 1.35, -3.678], m.screenGameV,
    { name: 'vertical-monitor-screen', receive: false });

  // desk mat + clavier + souris
  box(g, [1.05, 0.008, 0.44], [2.49064, 0.823, -3.25363], m.fabricDark, { cast: false });
  box(g, [1.05, 0.009, 0.012], [2.49079, 0.824, -3.2], m.neonViolet, { cast: false });
  rbox(g, [0.8, 0.026, 0.26], 0.012, [2.4, 0.83, -3.24066], m.plastic, { name: 'keyboard' });
  box(g, [0.72, 0.008, 0.018], [2.4, 0.818, -3.10066], m.neonCyan, { cast: false });
  for (let i = 0; i < 4; i++) box(g, [0.72, 0.006, 0.012], [2.4, 0.845, -3.32066 + i * 0.055], m.steelLight, { cast: false });
  sphere(g, 0.075, [2.93479, 0.845, -3.26131], m.black, { scale: [0.78, 0.42, 1.15], seg: 16, rings: 10 });

  // casque + manette + micro
  cyl(g, 0.055, 0.06, 0.025, [3.85, 0.795, -2.98], m.black, { segments: 20 });
  cyl(g, 0.015, 0.015, 0.3, [3.85, 0.95, -2.98], m.black, { segments: 12 });
  torus(g, 0.11, 0.018, [3.85, 1.22, -2.98], m.black, [0, Math.PI / 2, 0]);
  for (const dz of [-0.11, 0.11]) {
    cyl(g, 0.065, 0.065, 0.055, [3.85, 1.12, -2.98 + dz], m.plastic,
      { rot: [Math.PI / 2, 0, 0], segments: 20 });
  }
  rbox(g, [0.16, 0.045, 0.11], 0.03, [3.4, 0.84, -3.25819], m.black);
  sphere(g, 0.035, [3.33, 0.835, -3.20819], m.black, { seg: 12, rings: 8 });
  sphere(g, 0.035, [3.47, 0.835, -3.20819], m.black, { seg: 12, rings: 8 });
  cyl(g, 0.075, 0.075, 0.02, [1.3749, 0.82, -3.18496], m.steel, { segments: 24 });
  cyl(g, 0.011, 0.011, 0.27, [1.3749, 0.955, -3.18496], m.steel, { segments: 12 });
  cyl(g, 0.035, 0.035, 0.12, [1.3749, 1.13, -3.16496], m.black, { brot: [0.35, 0, 0], segments: 16 });
  sphere(g, 0.05, [1.3749, 1.19, -3.14496], m.steelLight, { seg: 16, rings: 10 });

  // lampe de bureau
  cyl(g, 0.09, 0.09, 0.035, [3.82, 0.833, -3.64], m.steel, { segments: 24 });
  tubeBetween(g, [3.82, 0.85, -3.64], [3.86, 1.24, -3.6], 0.014, m.steel);
  tubeBetween(g, [3.86, 1.24, -3.6], [3.56, 1.42, -3.36], 0.014, m.steel);
  const shade = cyl(g, 0.13, 0.045, 0.16, [3.52, 1.42, -3.31], m.black, { open: true, segments: 24 });
  shade.rotation.x = -0.9;
  sphere(g, 0.05, [3.53, 1.37, -3.33], m.warmGlow, { seg: 16, rings: 10, cast: false });
  cyl(g, 0.05, 0.05, 0.1, [3.02213, 0.865, -3.47722], m.ceramicCream, { segments: 20 });

  // tour PC vitrée
  rbox(g, [0.28, 0.66, 0.5], 0.02, [4.46, 0.36, -3.35], m.black, { name: 'pc-tower' });
  rbox(g, [0.02, 0.54, 0.42], 0.005, [4.605, 0.37, -3.35], m.plastic, { cast: false });
  torus(g, 0.075, 0.012, [4.62, 0.5, -3.24], m.neonCyan, [0, Math.PI / 2, 0]);
  torus(g, 0.075, 0.012, [4.62, 0.5, -3.46], m.neonViolet, [0, Math.PI / 2, 0]);
  torus(g, 0.055, 0.01, [4.62, 0.27, -3.35], m.neonCyan, [0, Math.PI / 2, 0]);
  box(g, [0.012, 0.26, 0.05], [4.62, 0.38, -3.35], m.pcGlow, { cast: false });

  box(g, [2.5, 0.018, 0.018], [2.55, 0.14, -3.86], m.neonViolet, { cast: false });
  makeChair(g, m, 2.5633, -2.45, 0, 'cyan');
  plants.makeSucculent(g, m, 3.65, -3.45725, { scale: 0.9, y0: 0.825, seed: 31 });
}

function makeDrawingCorner(g, m) {
  // coin dessin sous la mezzanine, bureau contre le mur gauche
  const dx = -5.05;
  const dz = -2.45;
  rbox(g, [0.82, 0.05, 1.7], 0.012, [dx, 0.78, dz], m.oak, { name: 'art-desk' });
  for (const x of [-5.38, -4.72]) {
    for (const z of [-3.16, -1.74]) box(g, [0.05, 0.76, 0.05], [x, 0.38, z], m.steel);
  }
  box(g, [0.7, 0.035, 1.52], [dx, 0.32, dz], m.oakDark);

  // grande tablette graphique debout, face +X
  box(g, [0.3, 0.03, 0.5], [-5.2756, 0.82, dz], m.steel);
  rbox(g, [0.055, 0.64, 1.02], 0.02, [-5.2256, 1.15, dz], m.black);
  plane(g, [0.92, 0.54], [-5.1906, 1.15, dz], m.screenDrawing,
    { rot: [0, Math.PI / 2, 0], receive: false, name: 'art-tablet-screen' });

  rbox(g, [0.18, 0.022, 0.6], 0.008, [-4.84569, 0.828, dz], m.plastic);
  box(g, [0.012, 0.006, 0.52], [-4.75569, 0.822, dz], m.warmGlow, { cast: false });
  cyl(g, 0.007, 0.007, 0.17, [-4.9856, 0.842, -1.98], m.steelLight,
    { rot: [Math.PI / 2, 0, 0], segments: 8 });
  cyl(g, 0.045, 0.045, 0.1, [-4.75, 0.865, -3.04], m.ceramicCream, { segments: 20 });
  box(g, [0.28, 0.012, 0.38], [-4.9704, 0.822, -1.9], m.paper, { rot: [0, -0.15, 0] });
  const blobCols = [m.throwMagenta, m.neonCyan, m.throwMustard, m.neonViolet];
  blobCols.forEach((mat, i) => {
    sphere(g, 0.022, [-5.0304 + (i % 2) * 0.1, 0.833, -1.84 - Math.floor(i / 2) * 0.1], mat,
      { scale: [1, 0.25, 1], seg: 10, rings: 6, cast: false });
  });
  cyl(g, 0.065, 0.065, 0.18, [-4.95, 0.9, -3.02], m.ceramicDark, { segments: 20 });
  for (let i = 0; i < 5; i++) {
    cyl(g, 0.006, 0.006, 0.3 + i * 0.02,
      [-4.97 + (i % 2) * 0.04, 1.04, -3.04 + Math.floor(i / 2) * 0.035],
      i % 2 ? m.oak : m.steelLight, { segments: 6, brot: [0.08 * (i - 2), 0, 0.12 * (i - 2)] });
  }

  // lampe d'atelier
  box(g, [0.1, 0.025, 0.1], [-5.12, 0.82, -3.1], m.steel);
  tubeBetween(g, [-5.12, 0.83, -3.1], [-5.16, 1.3, -3.02], 0.012, m.steel);
  tubeBetween(g, [-5.16, 1.3, -3.02], [-4.86, 1.38, -2.92], 0.012, m.steel);
  const artShade = cyl(g, 0.1, 0.03, 0.14, [-4.83, 1.35, -2.9], m.black,
    { open: true, segments: 20 });
  artShade.rotation.x = -0.5;
  sphere(g, 0.04, [-4.84, 1.3, -2.91], m.warmGlow, { seg: 12, rings: 8, cast: false });

  // pinboard au-dessus du bureau
  rbox(g, [0.05, 0.72, 1.35], 0.01, [-5.43, 1.9, -2.35], m.cork);
  for (const z of [-3.0, -1.7]) box(g, [0.065, 0.76, 0.04], [-5.42, 1.9, z], m.oak);
  for (const y of [1.52, 2.28]) box(g, [0.065, 0.04, 1.4], [-5.42, y, -2.35], m.oak);
  const pinRoot = new THREE.Group();
  pinRoot.position.set(-5.4, 1.9, -2.35);
  pinRoot.rotation.y = Math.PI / 2;
  g.add(pinRoot);
  const pinCards = [
    [-2.7, 1.92, m.artworksPanel.samourai, 0.215, 0.414, -0.02],
    [-2.43, 1.93, m.artworksPanel.masqueOni, 0.215, 0.421, 0.015],
    [-2.16, 1.91, m.artworksPanel.lapin, 0.215, 0.417, -0.012],
    [-1.89, 1.92, m.artworksPanel.chienDemon, 0.215, 0.421, 0.02]
  ];
  pinCards.forEach(([worldZ, worldY, mat, pw, ph, rot], i) => {
    const lx = -(worldZ + 2.35);
    const ly = worldY - 1.9;
    rbox(pinRoot, [pw + 0.024, ph + 0.024, 0.006], 0.003, [lx, ly, 0.004 + i * 0.001], m.paperKraft, { rot: [0, 0, rot] });
    plane(pinRoot, [pw, ph], [lx, ly, 0.009 + i * 0.001], mat, { rot: [0, 0, rot], cast: false, receive: false });
    sphere(pinRoot, 0.012, [lx, ly + ph / 2 + 0.004, 0.014 + i * 0.001], i % 2 ? m.brass : m.neonViolet,
      { seg: 8, rings: 6, cast: false });
  });
  box(g, [0.035, 0.025, 1.25], [-5.38, 2.33, -2.35], m.warmGlow, { cast: false });

  // planche à dessin sur chevalet
  const ex = -3.55;
  const ez = -1.55;
  for (const sx of [-1, 1]) {
    box(g, [0.045, 1.85, 0.045], [ex + sx * 0.4, 0.925, ez], m.oak,
      { rot: [0, -sx * 0.1, 0] });
  }
  box(g, [0.045, 1.8, 0.045], [ex, 0.9, ez - 0.42], m.oak, { rot: [-0.3, 0, 0] });
  box(g, [1.02, 0.06, 0.08], [ex, 0.7, ez + 0.06], m.oak);
  box(g, [1.0, 0.05, 0.06], [ex, 1.6, ez + 0.06], m.oak);
  box(g, [0.78, 0.88, 0.035], [ex, 1.15, ez + 0.1], m.paperKraft, { rot: [0.05, 0, 0] });
  plane(g, [0.7, 0.8], [ex, 1.15, ez + 0.128], m.sketchWip, { rot: [0.03876, 0, 0], cast: false });
  cyl(g, 0.055, 0.055, 0.13, [ex + 0.45, 0.79197, ez + 0.1], m.ceramicCream, { segments: 16 });
  for (let i = 0; i < 3; i++) {
    cyl(g, 0.006, 0.006, 0.25, [ex + 0.43 + i * 0.025, 0.88, ez + 0.1],
      i % 2 ? m.oak : m.steelLight, { segments: 6, brot: [0.1 * (i - 1), 0, 0.1] });
  }

  // tabouret
  cyl(g, 0.19, 0.19, 0.055, [-4.35, 0.62, dz], m.leatherWarm, { segments: 24 });
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      box(g, [0.032, 0.6, 0.032], [-4.35 + sx * 0.13, 0.31, dz + sy * 0.13],
        m.steel, { brot: [-sy * 0.06, sx * 0.06, 0] });
    }
  }
  torus(g, 0.16, 0.012, [-4.35, 0.24, dz], m.steelLight, [Math.PI / 2, 0, 0]);

  // tapis d'atelier
  rbox(g, [1.45, 0.012, 1.3], 0.01, [-4.35, 0.031, -2.2], m.rug, { cast: false });
  plane(g, [1.4, 1.25], [-4.35, 0.038, -2.2], m.rugSurface,
    { rot: [-Math.PI / 2, 0, 0], cast: false, receive: true });

  // rouleau de papier
  cyl(g, 0.09, 0.09, 0.95, [-5.28, 0.48, -1.45], m.paperKraft,
    { brot: [0.06, 0, 0.05], segments: 20 });
  cyl(g, 0.03, 0.03, 0.952, [-5.28, 0.48, -1.45], m.oakDark,
    { brot: [0.06, 0, 0.05], segments: 16 });
  cyl(g, 0.093, 0.093, 0.025, [-5.28, 0.2, -1.45], m.plasterDark,
    { brot: [0.06, 0, 0.05], segments: 20 });
  cyl(g, 0.093, 0.093, 0.025, [-5.28, 0.75, -1.45], m.plasterDark,
    { brot: [0.06, 0, 0.05], segments: 20 });

  // étagère à livres d'art
  const sx = -2.98;
  const sz = -3.34;
  box(g, [0.56, 1.75, 0.06], [sx, 0.875, -3.86], m.oakDark);
  for (const x of [sx - 0.28, sx + 0.28]) box(g, [0.05, 1.75, 1.05], [x, 0.875, sz], m.oakDark);
  for (const y of [0.04, 0.6, 1.16, 1.74]) box(g, [0.58, 0.045, 1.05], [sx, y, sz], m.oak);
  const bookCols = [m.fabricDark, m.paperKraft, m.plaster, m.oak, m.terracotta, m.leafMid, m.fabric];
  for (let s = 0; s < 3; s++) {
    const shelfY = [0.065, 0.625, 1.185][s];
    for (let i = 0; i < 6; i++) {
      const h = 0.24 + ((i * 7 + s * 3) % 5) * 0.03;
      const x = sx - 0.2 + (i % 3) * 0.14;
      box(g, [0.08 + (i % 2) * 0.02, h, 0.24],
        [x, shelfY + h / 2, -3.42 + (i % 2) * 0.18],
        bookCols[(i + s * 2) % bookCols.length], { rot: [0, i === 2 ? -0.08 : 0, 0] });
    }
  }
  box(g, [0.42, 0.16, 0.3], [sx + 0.1, 1.85, -3.32], m.paperKraft);
  box(g, [0.54, 0.44, 0.04], [sx, 2.0, -3.6], m.paper, { rot: [0.12, 0, 0] });
}

function makeKitchen(g, m) {
  // bar / kitchenette sur le bord avant droit
  rbox(g, [2.75, 0.88, 0.62], 0.02, [3.82, 0.44, 3.68], m.oakDark, { name: 'bar-base' });
  rbox(g, [2.86, 0.065, 0.7], 0.018, [3.82, 0.925, 3.68], m.concreteColumn, { name: 'bar-top' });

  // façade à tasseaux côté caméra
  for (let i = 0; i < 12; i++) {
    box(g, [0.17, 0.68, 0.028], [2.5 + i * 0.225, 0.44, 3.995], m.oak, { name: 'bar-slat' });
  }
  box(g, [2.62, 0.014, 0.018], [3.83954, 0.862, 4.00489], m.warmGlow, { cast: false });

  // évier + robinet
  rbox(g, [0.5, 0.018, 0.36], 0.02, [2.95, 0.962, 3.62], m.steel, { cast: false });
  tubeBetween(g, [2.95, 0.95, 3.78], [2.95, 1.14, 3.78], 0.014, m.steel);
  tubeBetween(g, [2.95, 1.14, 3.78], [2.95, 1.14, 3.62], 0.014, m.steel);

  // machine à café
  rbox(g, [0.34, 0.38, 0.34], 0.02, [4.15, 1.17, 3.66], m.steel);
  box(g, [0.26, 0.09, 0.2], [4.15, 1.39, 3.66], m.black, { cast: false });
  box(g, [0.24, 0.018, 0.02], [4.15, 1.04, 3.84], m.neonCyan, { cast: false });
  cyl(g, 0.035, 0.035, 0.08, [4.15, 1.01, 3.55], m.paper, { segments: 16 });

  // planche, bocaux, bouteilles, tasse
  box(g, [0.36, 0.028, 0.24], [3.55, 0.972, 3.66], m.oak, { cast: false });
  cyl(g, 0.055, 0.055, 0.2, [3.52, 1.08, 3.68], m.plant, { segments: 16 });
  cyl(g, 0.045, 0.045, 0.24, [3.72, 1.1, 3.72], m.terracotta, { segments: 16 });
  cyl(g, 0.032, 0.032, 0.26, [4.58, 1.1, 3.74], m.plant, { segments: 12 });
  cyl(g, 0.032, 0.032, 0.22, [4.68, 1.08, 3.64], m.terracotta, { segments: 12 });
  cyl(g, 0.045, 0.045, 0.09, [3.0, 1.01, 3.5], m.ceramicCream, { segments: 16 });

  // placard bas / frigo à droite du bar, pivoté dans le .blend
  const cabRot = [0, 0, 3.127913];
  rbox(g, [0.6, 1.42, 0.64], 0.025, [4.84961, 0.71, 3.59027], m.oakDark, { brot: cabRot, name: 'bar-cabinet' });
  rbox(g, [0.5, 0.56, 0.02], 0.012, [4.84516, 1.02, 3.2653], m.plasterDark, { brot: cabRot, cast: false });
  rbox(g, [0.5, 0.56, 0.02], 0.012, [4.84516, 0.4, 3.2653], m.plasterDark, { brot: cabRot, cast: false });
  box(g, [0.02, 0.2, 0.025], [5.0648, 1.07, 3.23729], m.brass, { brot: cabRot, cast: false });
  box(g, [0.02, 0.2, 0.025], [5.0648, 0.45, 3.23729], m.brass, { brot: cabRot, cast: false });
  box(g, [0.56, 0.022, 0.022], [4.8455, 1.43, 3.2903], m.neonCyan, { brot: cabRot, cast: false });
  const magnets = [
    [4.84489, 1.22, 0.1, 0.08, m.neonPink, 3.2453],
    [4.7149, 1.06, 0.07, 0.1, m.neonCyan, 3.24708],
    [4.88488, 0.92, 0.09, 0.06, m.paperKraft, 3.24476],
    [4.7049, 0.34, 0.08, 0.08, m.plant, 3.24722]
  ];
  magnets.forEach(([mx, my, mw, mh, mm, mz]) => {
    box(g, [mw, mh, 0.01], [mx, my, mz], mm, { brot: cabRot, cast: false });
  });

  // tabourets de bar
  for (const x of [2.7, 3.5, 4.3]) {
    cyl(g, 0.2, 0.2, 0.075, [x, 0.75, 2.9], m.leatherWarm, { segments: 28 });
    cyl(g, 0.035, 0.035, 0.7, [x, 0.38, 2.9], m.steel, { segments: 16 });
    cyl(g, 0.2, 0.2, 0.03, [x, 0.018, 2.9], m.steel, { segments: 24 });
    torus(g, 0.16, 0.014, [x, 0.24, 2.9], m.steelLight, [Math.PI / 2, 0, 0]);
  }

  // suspension au-dessus du bar
  makePendant(g, m, 3.42, 2.68, 3.45);
}

function makeArcade(g, m) {
  const a = new THREE.Group();
  a.name = 'arcade-cabinet';
  a.position.set(-0.35, 0, -3.45);
  g.add(a);

  rbox(a, [0.68, 1.5, 0.64], 0.03, [0, 0.77, 0], m.plasterDark, { name: 'arcade-body' });
  // flancs et liserés néon
  box(a, [0.025, 1.08, 0.035], [-0.335, 0.86, 0.325], m.neonPink, { cast: false });
  box(a, [0.025, 1.08, 0.035], [0.335, 0.86, 0.325], m.neonCyan, { cast: false });
  // écran
  rbox(a, [0.58, 0.46, 0.05], 0.02, [0, 1.2, 0.32], m.black);
  plane(a, [0.5, 0.38], [0, 1.2, 0.35], m.screenGame, { receive: false, name: 'arcade-screen' });
  // marquee
  rbox(a, [0.58, 0.26, 0.06], 0.02, [0, 1.62, 0.31], m.black);
  plane(a, [0.5, 0.22], [0, 1.62, 0.345], m.neonPlay, { receive: false });
  // panneau de contrôle
  const cp = rbox(a, [0.64, 0.075, 0.34], 0.02, [0, 0.98, 0.46], m.black);
  cp.rotation.x = -0.05309;
  cyl(a, 0.013, 0.013, 0.13, [-0.12, 1.07, 0.48], m.steel, { segments: 8, brot: [0.15, 0, 0] });
  sphere(a, 0.036, [-0.12, 1.15, 0.46], m.neonPink, { seg: 14, rings: 10 });
  for (let i = 0; i < 4; i++) {
    sphere(a, 0.03, [i * 0.075, 1.045, 0.5], i % 2 ? m.neonCyan : m.neonPink, { seg: 12, rings: 8 });
  }
  // monnayeur
  rbox(a, [0.25, 0.26, 0.025], 0.015, [0, 0.42, 0.33], m.steel, { cast: false });
  box(a, [0.12, 0.025, 0.02], [0, 0.47, 0.345], m.neonCyan, { cast: false });
  box(a, [0.04, 0.06, 0.02], [0.07, 0.37, 0.345], m.black, { cast: false });
  box(a, [0.6, 0.06, 0.5], [0, 1.5, 0.02], m.black);
}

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
