import { box, rbox, cyl, sphere, plane } from '../builders.js';
import { DIM } from '../dims.js';

export function makeBed(g, m) {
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
