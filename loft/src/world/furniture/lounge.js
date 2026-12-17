import * as THREE from 'three';
import { box, rbox, cyl, sphere, plane, tubeBetween } from '../builders.js';
import { torus } from './shared.js';

export function makeLounge(g, m) {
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
