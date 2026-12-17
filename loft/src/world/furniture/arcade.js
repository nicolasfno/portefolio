import * as THREE from 'three';
import { box, rbox, cyl, sphere, plane } from '../builders.js';

export function makeArcade(g, m) {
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
