import * as THREE from 'three';
import { cyl, tubeBetween } from './builders.js';

function rng(seed) {
  let a = seed >>> 0;
  return function random() {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function leafGeometry(length, width, opts = {}) {
  const cols = opts.cols || 9;
  const rows = opts.rows || 16;
  const fold = opts.fold ?? 0.08;
  const droop = opts.droop ?? 0.15;
  const notches = opts.notches || [];
  const positions = [];

  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    let profile = Math.pow(Math.sin(Math.PI * Math.pow(v, 0.76)), 0.58);
    let w = Math.max(width * 0.5 * profile, 0.003);
    for (const cut of notches) {
      const d = Math.abs(v - cut);
      if (d < 0.05) w *= 0.26 + 0.74 * (d / 0.05);
    }
    for (let c = 0; c < cols; c++) {
      const u = (c / (cols - 1)) * 2 - 1;
      const x = u * w;
      const y = v * length;
      const z = -droop * length * v * v +
        fold * length * (1 - Math.abs(u)) * (0.35 + 0.65 * Math.sin(Math.PI * v));
      positions.push(x, y, z);
    }
  }

  const indices = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c;
      const b = a + 1;
      const cc = a + cols;
      const d = cc + 1;
      indices.push(a, b, d, a, d, cc);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function leaf(parent, mat, length, width, pos, dir, opts = {}) {
  const mesh = new THREE.Mesh(leafGeometry(length, width, opts), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  const q = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    dir.clone().normalize()
  );
  mesh.quaternion.copy(q);
  mesh.rotateY(opts.roll || 0);
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  parent.add(mesh);
  return mesh;
}

function pot(parent, m, x, z, r, h, mat, y0 = 0, saucer = true) {
  cyl(parent, r, r * 0.78, h, [x, y0 + h / 2, z], mat, { segments: 30 });
  cyl(parent, r * 1.04, r * 1.04, 0.03, [x, y0 + h - 0.015, z], mat, { segments: 32 });
  cyl(parent, r * 0.9, r * 0.9, 0.014, [x, y0 + h - 0.007, z], m.soil, { segments: 24 });
  if (saucer) cyl(parent, r * 1.12, r * 1.12, 0.022, [x, y0 + 0.011, z], mat, { segments: 32 });
}

function stem(parent, m, a, b, radius) {
  tubeBetween(parent, a, b, radius, m.stemGreen, { segments: 7 });
}

export function makeMonstera(parent, m, x, z, opts = {}) {
  const scale = opts.scale || 1;
  const potR = opts.potR || 0.24;
  const potH = opts.potH || 0.44;
  const y0 = opts.y0 || 0;
  const rand = rng(opts.seed || 11);
  pot(parent, m, x, z, potR, potH, m.ceramicCream, y0);

  const count = 14;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.5;
    const spread = (0.14 + rand() * 0.3) * scale;
    const height = (0.28 + rand() * 0.8) * scale;
    const base = [x, y0 + potH - 0.01, z];
    const end = [x + Math.cos(a) * spread, y0 + potH + height, z + Math.sin(a) * spread];
    const mid = [x + Math.cos(a) * spread * 0.5, y0 + potH + height * 0.62, z + Math.sin(a) * spread * 0.5];
    stem(parent, m, base, mid, 0.012 * scale);
    stem(parent, m, mid, end, 0.01 * scale);
    const len = (0.4 + rand() * 0.22) * scale;
    const width = (0.28 + rand() * 0.1) * scale;
    const dir = new THREE.Vector3(
      Math.cos(a) * (0.55 + rand() * 0.45),
      -0.12 + rand() * 1.02,
      Math.sin(a) * (0.55 + rand() * 0.45)
    );
    const mat = [m.leafMid, m.leafDark, m.leafLight][i % 3];
    leaf(parent, mat, len, width, end, dir, {
      fold: 0.1, droop: 0.18, notches: [0.2, 0.36, 0.52, 0.68, 0.8],
      cols: 9, rows: 18, roll: (rand() - 0.5) * 1.6
    });
  }
}

export function makeSnake(parent, m, x, z, opts = {}) {
  const scale = opts.scale || 1;
  const potR = opts.potR || 0.17;
  const potH = opts.potH || 0.34;
  const y0 = opts.y0 || 0;
  const rand = rng(opts.seed || 12);
  pot(parent, m, x, z, potR, potH, m.ceramicCream, y0);

  const count = 17;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.3;
    const h = (0.55 + rand() * 0.7) * scale;
    const lean = 0.02 + rand() * 0.22;
    const base = [
      x + Math.cos(a) * potR * 0.22,
      y0 + potH - 0.015,
      z + Math.sin(a) * potR * 0.22
    ];
    const dir = new THREE.Vector3(Math.cos(a) * lean, 1, Math.sin(a) * lean);
    leaf(parent, i % 3 ? m.leafMid : m.leafLight, h, (0.075 + rand() * 0.035) * scale, base, dir, {
      fold: 0.035, droop: 0.04, cols: 5, rows: 14, roll: (rand() - 0.5) * 0.4
    });
  }
}

export function makeSucculent(parent, m, x, z, opts = {}) {
  const scale = opts.scale || 1;
  const y0 = opts.y0 || 0;
  const rand = rng(opts.seed || 14);
  pot(parent, m, x, z, 0.1 * scale, 0.12 * scale, m.ceramicSage, y0);

  const count = 13;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.2;
    const len = (0.1 + rand() * 0.035) * scale;
    const base = [
      x + Math.cos(a) * 0.022 * scale,
      y0 + 0.115 * scale,
      z + Math.sin(a) * 0.022 * scale
    ];
    const dir = new THREE.Vector3(
      Math.cos(a) * (0.55 + rand() * 0.45),
      0.35 + rand() * 0.45,
      Math.sin(a) * (0.55 + rand() * 0.45)
    );
    leaf(parent, i % 2 ? m.leafLight : m.leafMid, len, 0.055 * scale, base, dir, {
      fold: 0.12, droop: 0.03, cols: 5, rows: 8, roll: (rand() - 0.5) * 0.4
    });
  }
}

export function makeHanging(parent, m, x, z, opts = {}) {
  const scale = opts.scale || 0.95;
  const potY = opts.potY ?? 1.85;
  const rand = rng(opts.seed || 13);
  pot(parent, m, x, z, 0.13 * scale, 0.17 * scale, m.ceramicCream, potY, false);

  const top = [x, potY + 0.62 * scale, z];
  for (const [sx, sz] of [[-0.09, -0.09], [0.09, -0.09], [0.09, 0.09], [-0.09, 0.09]]) {
    tubeBetween(parent, [x + sx * scale, potY + 0.16 * scale, z + sz * scale], top, 0.004, m.black, { segments: 6 });
  }
  tubeBetween(parent, [x, potY + 0.3, z], top, 0.008, m.black, { segments: 8 });
  cyl(parent, 0.025, 0.025, 0.09, [x, potY + 0.66 * scale, z], m.steel, { segments: 12 });

  const vines = 6;
  for (let i = 0; i < vines; i++) {
    const a = (i / vines) * Math.PI * 2 + (rand() - 0.5) * 0.4;
    const p0 = [x + Math.cos(a) * 0.1 * scale, potY + 0.12 * scale, z + Math.sin(a) * 0.1 * scale];
    const p1 = [x + Math.cos(a) * 0.28 * scale, potY - 0.08 * scale, z + Math.sin(a) * 0.28 * scale];
    const p2 = [x + Math.cos(a) * 0.34 * scale, potY - 0.38 * scale, z + Math.sin(a) * 0.34 * scale];
    const p3 = [x + Math.cos(a) * 0.27 * scale, potY - (0.58 + rand() * 0.25) * scale, z + Math.sin(a) * 0.27 * scale];
    stem(parent, m, p0, p1, 0.007);
    stem(parent, m, p1, p2, 0.006);
    stem(parent, m, p2, p3, 0.005);
    for (const t of [0.22, 0.38, 0.54, 0.7, 0.86]) {
      const pos = [
        p1[0] + (p3[0] - p1[0]) * t,
        p1[1] + (p3[1] - p1[1]) * t,
        p1[2] + (p3[2] - p1[2]) * t
      ];
      const dir = new THREE.Vector3(
        Math.cos(a) * (0.5 + rand() * 0.5),
        -0.35 + rand() * 0.5,
        Math.sin(a) * (0.5 + rand() * 0.5)
      );
      leaf(
        parent,
        Math.floor(t * 10) % 2 ? m.leafMid : m.leafLight,
        (0.1 + rand() * 0.04) * scale,
        0.085 * scale,
        pos,
        dir,
        { fold: 0.06, droop: 0, cols: 7, rows: 10, roll: (rand() - 0.5) * 0.8 }
      );
    }
  }
}
