import * as THREE from 'three';
import { box, rbox, cyl, sphere } from '../builders.js';
import { DIM } from '../dims.js';

export function torus(parent, radius, tube, pos, mat, rot = [0, 0, 0]) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 8, 28), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.set(rot[0], rot[1], rot[2]);
  parent.add(mesh);
  return mesh;
}

export function makeChair(g, m, x, z, rotY = 0, accent = 'cyan') {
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

export function makePendant(g, m, x, y, z, drop = DIM.wallH) {
  const cordH = drop - y - 0.2;
  const cordY = (drop + y + 0.2) / 2 - 0.1;
  cyl(g, 0.006, 0.006, cordH, [x, cordY, z], m.black, { cast: false, segments: 8 });
  cyl(g, 0.035, 0.19, 0.2, [x, y + 0.1, z], m.black, { open: true, segments: 24 });
  cyl(g, 0.03, 0.03, 0.025, [x, y + 0.21, z], m.steel, { segments: 16 });
  sphere(g, 0.06, [x, y, z], m.warmGlow, { seg: 18, rings: 12, cast: false });
}
