import { box, rbox, cyl, tubeBetween } from '../builders.js';
import { makePendant, torus } from './shared.js';

function construireBar(g, m) {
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
}

function construirePlacardBar(g, m) {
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
}

function construireTabouretsBar(g, m) {
  for (const x of [2.7, 3.5, 4.3]) {
    cyl(g, 0.2, 0.2, 0.075, [x, 0.75, 2.9], m.leatherWarm, { segments: 28 });
    cyl(g, 0.035, 0.035, 0.7, [x, 0.38, 2.9], m.steel, { segments: 16 });
    cyl(g, 0.2, 0.2, 0.03, [x, 0.018, 2.9], m.steel, { segments: 24 });
    torus(g, 0.16, 0.014, [x, 0.24, 2.9], m.steelLight, [Math.PI / 2, 0, 0]);
  }
}

export function makeKitchen(g, m) {
  construireBar(g, m);
  construirePlacardBar(g, m);
  construireTabouretsBar(g, m);
  makePendant(g, m, 3.42, 2.68, 3.45);
}
