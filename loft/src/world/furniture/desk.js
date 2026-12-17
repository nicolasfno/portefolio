import { box, rbox, cyl, sphere, plane, tubeBetween } from '../builders.js';
import * as plants from '../plants.js';
import { makeChair, torus } from './shared.js';

function construireStructureBureau(g, m) {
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
}

function construireEcrans(g, m) {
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
}

function construireClavierSouris(g, m) {
  box(g, [1.05, 0.008, 0.44], [2.49064, 0.823, -3.25363], m.fabricDark, { cast: false });
  box(g, [1.05, 0.009, 0.012], [2.49079, 0.824, -3.2], m.neonViolet, { cast: false });
  rbox(g, [0.8, 0.026, 0.26], 0.012, [2.4, 0.83, -3.24066], m.plastic, { name: 'keyboard' });
  box(g, [0.72, 0.008, 0.018], [2.4, 0.818, -3.10066], m.neonCyan, { cast: false });
  for (let i = 0; i < 4; i++) {
    box(g, [0.72, 0.006, 0.012], [2.4, 0.845, -3.32066 + i * 0.055], m.steelLight, { cast: false });
  }
  sphere(g, 0.075, [2.93479, 0.845, -3.26131], m.black, { scale: [0.78, 0.42, 1.15], seg: 16, rings: 10 });
}

function construireCasqueManetteMicro(g, m) {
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
}

function construireLampeBureau(g, m) {
  cyl(g, 0.09, 0.09, 0.035, [3.82, 0.833, -3.64], m.steel, { segments: 24 });
  tubeBetween(g, [3.82, 0.85, -3.64], [3.86, 1.24, -3.6], 0.014, m.steel);
  tubeBetween(g, [3.86, 1.24, -3.6], [3.56, 1.42, -3.36], 0.014, m.steel);
  const shade = cyl(g, 0.13, 0.045, 0.16, [3.52, 1.42, -3.31], m.black, { open: true, segments: 24 });
  shade.rotation.x = -0.9;
  sphere(g, 0.05, [3.53, 1.37, -3.33], m.warmGlow, { seg: 16, rings: 10, cast: false });
  cyl(g, 0.05, 0.05, 0.1, [3.02213, 0.865, -3.47722], m.ceramicCream, { segments: 20 });
}

function construireTourPc(g, m) {
  rbox(g, [0.28, 0.66, 0.5], 0.02, [4.46, 0.36, -3.35], m.black, { name: 'pc-tower' });
  rbox(g, [0.02, 0.54, 0.42], 0.005, [4.605, 0.37, -3.35], m.plastic, { cast: false });
  torus(g, 0.075, 0.012, [4.62, 0.5, -3.24], m.neonCyan, [0, Math.PI / 2, 0]);
  torus(g, 0.075, 0.012, [4.62, 0.5, -3.46], m.neonViolet, [0, Math.PI / 2, 0]);
  torus(g, 0.055, 0.01, [4.62, 0.27, -3.35], m.neonCyan, [0, Math.PI / 2, 0]);
  box(g, [0.012, 0.26, 0.05], [4.62, 0.38, -3.35], m.pcGlow, { cast: false });
}

export function makeDesk(g, m) {
  construireStructureBureau(g, m);
  construireEcrans(g, m);
  construireClavierSouris(g, m);
  construireCasqueManetteMicro(g, m);
  construireLampeBureau(g, m);
  construireTourPc(g, m);
  box(g, [2.5, 0.018, 0.018], [2.55, 0.14, -3.86], m.neonViolet, { cast: false });
  makeChair(g, m, 2.5633, -2.45, 0, 'cyan');
  plants.makeSucculent(g, m, 3.65, -3.45725, { scale: 0.9, y0: 0.825, seed: 31 });
}
