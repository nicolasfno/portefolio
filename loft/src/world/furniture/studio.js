import * as THREE from 'three';
import { box, rbox, cyl, sphere, plane, tubeBetween } from '../builders.js';
import { torus } from './shared.js';
import { DIM } from '../dims.js';

export function makeDrawingWall(g, m) {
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

export function makeCorkboard(g, m) {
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

export function makeEasel(g, m) {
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

function construireBureauAtelier(g, m, dx, dz) {
  rbox(g, [0.82, 0.05, 1.7], 0.012, [dx, 0.78, dz], m.oak, { name: 'art-desk' });
  for (const x of [-5.38, -4.72]) {
    for (const z of [-3.16, -1.74]) box(g, [0.05, 0.76, 0.05], [x, 0.38, z], m.steel);
  }
  box(g, [0.7, 0.035, 1.52], [dx, 0.32, dz], m.oakDark);
}

function construireTabletteEtOutils(g, m, dz) {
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
}

function construireLampeAtelier(g, m) {
  box(g, [0.1, 0.025, 0.1], [-5.12, 0.82, -3.1], m.steel);
  tubeBetween(g, [-5.12, 0.83, -3.1], [-5.16, 1.3, -3.02], 0.012, m.steel);
  tubeBetween(g, [-5.16, 1.3, -3.02], [-4.86, 1.38, -2.92], 0.012, m.steel);
  const artShade = cyl(g, 0.1, 0.03, 0.14, [-4.83, 1.35, -2.9], m.black,
    { open: true, segments: 20 });
  artShade.rotation.x = -0.5;
  sphere(g, 0.04, [-4.84, 1.3, -2.91], m.warmGlow, { seg: 12, rings: 8, cast: false });
}

function construirePinboard(g, m) {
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
}

function construirePlancheDessin(g, m) {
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
}

function construireTabouretAtelier(g, m, dz) {
  cyl(g, 0.19, 0.19, 0.055, [-4.35, 0.62, dz], m.leatherWarm, { segments: 24 });
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      box(g, [0.032, 0.6, 0.032], [-4.35 + sx * 0.13, 0.31, dz + sy * 0.13],
        m.steel, { brot: [-sy * 0.06, sx * 0.06, 0] });
    }
  }
  torus(g, 0.16, 0.012, [-4.35, 0.24, dz], m.steelLight, [Math.PI / 2, 0, 0]);
}

function construireTapisAtelier(g, m) {
  rbox(g, [1.45, 0.012, 1.3], 0.01, [-4.35, 0.031, -2.2], m.rug, { cast: false });
  plane(g, [1.4, 1.25], [-4.35, 0.038, -2.2], m.rugSurface,
    { rot: [-Math.PI / 2, 0, 0], cast: false, receive: true });
}

function construireRouleauPapier(g, m) {
  cyl(g, 0.09, 0.09, 0.95, [-5.28, 0.48, -1.45], m.paperKraft,
    { brot: [0.06, 0, 0.05], segments: 20 });
  cyl(g, 0.03, 0.03, 0.952, [-5.28, 0.48, -1.45], m.oakDark,
    { brot: [0.06, 0, 0.05], segments: 16 });
  cyl(g, 0.093, 0.093, 0.025, [-5.28, 0.2, -1.45], m.plasterDark,
    { brot: [0.06, 0, 0.05], segments: 20 });
  cyl(g, 0.093, 0.093, 0.025, [-5.28, 0.75, -1.45], m.plasterDark,
    { brot: [0.06, 0, 0.05], segments: 20 });
}

function construireEtagereArt(g, m) {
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

export function makeDrawingCorner(g, m) {
  const dx = -5.05;
  const dz = -2.45;
  construireBureauAtelier(g, m, dx, dz);
  construireTabletteEtOutils(g, m, dz);
  construireLampeAtelier(g, m);
  construirePinboard(g, m);
  construirePlancheDessin(g, m);
  construireTabouretAtelier(g, m, dz);
  construireTapisAtelier(g, m);
  construireRouleauPapier(g, m);
  construireEtagereArt(g, m);
}
