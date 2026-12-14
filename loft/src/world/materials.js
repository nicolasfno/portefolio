import * as THREE from 'three';

const BASE = import.meta.env.BASE_URL;

function tile(tex, rx, ry, rot = 0) {
  const t = tex.clone();
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.rotation = rot;
  t.needsUpdate = true;
  return t;
}

function pbr(base, opts = {}) {
  const mat = new THREE.MeshStandardMaterial({
    map: base.map,
    normalMap: base.nor,
    roughnessMap: base.rough,
    roughness: 1,
    metalness: 0,
    ...opts
  });
  if (opts.color) mat.color.set(opts.color);
  return mat;
}

function retile(mat, rx, ry, rot = 0) {
  const c = mat.clone();
  c.map = tile(mat.map, rx, ry, rot);
  c.normalMap = tile(mat.normalMap, rx, ry, rot);
  c.roughnessMap = tile(mat.roughnessMap, rx, ry, rot);
  c.needsUpdate = true;
  return c;
}

export function cityTexture() {
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = 1024;
  const g = c.getContext('2d');

  const sky = g.createLinearGradient(0, 0, 0, 1024);
  sky.addColorStop(0, '#070a18');
  sky.addColorStop(0.42, '#101632');
  sky.addColorStop(0.72, '#231b3d');
  sky.addColorStop(1, '#3a2238');
  g.fillStyle = sky;
  g.fillRect(0, 0, 2048, 1024);

  // halo urbain
  const halo = g.createRadialGradient(1260, 760, 20, 1260, 760, 640);
  halo.addColorStop(0, 'rgba(255, 140, 90, 0.22)');
  halo.addColorStop(0.5, 'rgba(139, 92, 246, 0.10)');
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  g.fillStyle = halo;
  g.fillRect(0, 0, 2048, 1024);

  let seed = 314159;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const layers = [
    { color: '#131a36', minH: 200, maxH: 430, minW: 55, maxW: 120, lit: 0.35, alpha: 0.7 },
    { color: '#0d1228', minH: 280, maxH: 600, minW: 70, maxW: 160, lit: 0.45, alpha: 0.85 },
    { color: '#070a16', minH: 420, maxH: 820, minW: 100, maxW: 230, lit: 0.4, alpha: 1 }
  ];

  layers.forEach((layer, li) => {
    let x = -40;
    while (x < 2100) {
      const w = layer.minW + rnd() * (layer.maxW - layer.minW);
      const h = layer.minH + rnd() * (layer.maxH - layer.minH);
      const y = 1024 - h;
      g.globalAlpha = layer.alpha;
      g.fillStyle = layer.color;
      g.fillRect(x, y, w, h);
      g.globalAlpha = 1;

      // toit / antenne
      if (rnd() < 0.25) {
        g.fillStyle = layer.color;
        g.fillRect(x + w * 0.45, y - 25 - rnd() * 45, 3, 70);
      }

      const cols = Math.floor(w / 11);
      const rows = Math.floor(h / 15);
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          if (rnd() > layer.lit) continue;
          const warm = rnd() < 0.62;
          const a = 0.25 + rnd() * 0.65;
          g.fillStyle = warm
            ? `rgba(255, 190, 110, ${a})`
            : (rnd() < 0.6 ? `rgba(120, 215, 255, ${a})` : `rgba(185, 150, 255, ${a})`);
          g.fillRect(x + 4 + col * 11, y + 6 + r * 15, 4 + (rnd() < 0.2 ? 3 : 0), 6);
        }
      }

      // enseignes néon rares
      if (li > 0 && rnd() < 0.16) {
        const neon = rnd() < 0.5 ? 'rgba(255, 90, 200, 0.8)' : 'rgba(90, 220, 255, 0.8)';
        g.fillStyle = neon;
        g.fillRect(x + w * 0.2, y + 30 + rnd() * 60, w * 0.24, 5);
      }

      x += w + (rnd() < 0.35 ? 8 + rnd() * 26 : -2);
    }
  });

  // lumières de rue / reflets bas
  for (let i = 0; i < 120; i++) {
    const x = rnd() * 2048;
    const y = 880 + rnd() * 130;
    g.fillStyle = rnd() < 0.5 ? 'rgba(255, 185, 110, 0.5)' : 'rgba(120, 215, 255, 0.4)';
    g.beginPath();
    g.arc(x, y, 1 + rnd() * 2.5, 0, Math.PI * 2);
    g.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

export function drawingAtlas() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const g = c.getContext('2d');
  const cols = 4;
  const rows = 4;
  const cw = 256;
  const ch = 256;
  const papers = ['#e7dac2', '#dcccb0', '#cdb897', '#efe5d2', '#bba684'];

  let seed = 2718;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = col * cw;
      const y = r * ch;
      g.fillStyle = papers[(r * cols + col) % papers.length];
      g.fillRect(x, y, cw, ch);

      // texture papier
      for (let i = 0; i < 90; i++) {
        g.fillStyle = `rgba(60, 40, 20, ${0.02 + rnd() * 0.03})`;
        g.fillRect(x + rnd() * cw, y + rnd() * ch, 1 + rnd() * 2, 1 + rnd() * 2);
      }

      // cadre / zone de dessin
      const m = 18;
      const type = (r * cols + col) % 6;
      g.lineWidth = 3.2;
      g.strokeStyle = 'rgba(28, 19, 16, 0.88)';
      g.lineCap = 'round';

      if (type === 0) {
        // portrait abstrait
        g.beginPath();
        g.ellipse(x + 128, y + 112, 46, 58, 0, 0, Math.PI * 2);
        g.stroke();
        g.beginPath();
        g.arc(x + 112, y + 102, 5, 0, Math.PI * 2);
        g.arc(x + 146, y + 102, 5, 0, Math.PI * 2);
        g.stroke();
        g.beginPath();
        g.arc(x + 128, y + 132, 16, 0.2, Math.PI - 0.2);
        g.stroke();
        g.beginPath();
        g.moveTo(x + 80, y + 190);
        g.quadraticCurveTo(x + 128, y + 150, x + 176, y + 195);
        g.stroke();
      } else if (type === 1) {
        // plante / feuilles
        g.beginPath();
        g.moveTo(x + 128, y + 220);
        g.quadraticCurveTo(x + 120, y + 150, x + 130, y + 70);
        g.stroke();
        for (let k = 0; k < 6; k++) {
          const yy = y + 80 + k * 22;
          const dir = k % 2 ? 1 : -1;
          g.beginPath();
          g.moveTo(x + 128, yy);
          g.quadraticCurveTo(x + 128 + dir * 38, yy - 26, x + 128 + dir * 58, yy + 4);
          g.quadraticCurveTo(x + 128 + dir * 30, yy + 14, x + 128, yy);
          g.stroke();
        }
      } else if (type === 2) {
        // ville / architecture
        for (let k = 0; k < 5; k++) {
          const bw = 26 + rnd() * 20;
          const bh = 60 + rnd() * 110;
          const bx = x + 26 + k * 40;
          const by = y + 216 - bh;
          g.strokeRect(bx, by, bw, bh);
          for (let w = 0; w < 3; w++) {
            g.beginPath();
            g.moveTo(bx + 6, by + 12 + w * 16);
            g.lineTo(bx + bw - 6, by + 12 + w * 16);
            g.stroke();
          }
        }
      } else if (type === 3) {
        // essais couleur
        const palette = ['#8b5cf6', '#67e8f9', '#ffb36b', '#e879f9', '#f1e7d3', '#3f8f5a'];
        for (let k = 0; k < 10; k++) {
          g.fillStyle = palette[k % palette.length];
          g.globalAlpha = 0.8;
          g.fillRect(x + 30 + (k % 5) * 40, y + 60 + Math.floor(k / 5) * 64, 30, 42);
        }
        g.globalAlpha = 1;
        g.strokeStyle = 'rgba(35, 24, 20, 0.6)';
        g.strokeRect(x + 26, y + 56, 204, 140);
      } else if (type === 4) {
        // personnage / mascotte
        g.beginPath();
        g.arc(x + 128, y + 120, 48, 0, Math.PI * 2);
        g.stroke();
        g.beginPath();
        g.moveTo(x + 96, y + 100);
        g.lineTo(x + 112, y + 108);
        g.moveTo(x + 160, y + 100);
        g.lineTo(x + 144, y + 108);
        g.stroke();
        g.beginPath();
        g.arc(x + 128, y + 130, 20, 0, Math.PI);
        g.stroke();
        g.beginPath();
        g.moveTo(x + 86, y + 168);
        g.lineTo(x + 170, y + 168);
        g.lineTo(x + 155, y + 216);
        g.lineTo(x + 101, y + 216);
        g.closePath();
        g.stroke();
      } else {
        // croquis divers / notes
        for (let k = 0; k < 7; k++) {
          g.beginPath();
          g.moveTo(x + 30 + rnd() * 40, y + 50 + k * 24);
          g.bezierCurveTo(
            x + 70 + rnd() * 60, y + 30 + k * 24,
            x + 140 + rnd() * 40, y + 70 + k * 22,
            x + 190 + rnd() * 30, y + 52 + k * 24
          );
          g.stroke();
        }
        g.fillStyle = 'rgba(35, 24, 20, 0.75)';
        g.font = 'italic 22px Georgia';
        g.fillText('idée !', x + 150, y + 224);
      }

      // bords du papier
      g.strokeStyle = 'rgba(50, 35, 25, 0.25)';
      g.lineWidth = 1;
      g.strokeRect(x + 1, y + 1, cw - 2, ch - 2);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function screenTexture(kind = 'creation') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const g = c.getContext('2d');
  if (kind === 'creation') {
    const gr = g.createLinearGradient(0, 0, 512, 320);
    gr.addColorStop(0, '#3a2a5e');
    gr.addColorStop(0.5, '#a05a7a');
    gr.addColorStop(1, '#ffb36b');
    g.fillStyle = gr;
    g.fillRect(0, 0, 512, 320);
    g.fillStyle = 'rgba(241, 231, 211, 0.92)';
    g.fillRect(36, 34, 210, 252);
    g.strokeStyle = 'rgba(35, 24, 20, 0.75)';
    g.lineWidth = 3;
    g.beginPath();
    g.ellipse(140, 128, 42, 52, 0, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.moveTo(84, 238);
    g.quadraticCurveTo(140, 174, 198, 238);
    g.stroke();
    g.fillStyle = '#231a38';
    g.fillRect(270, 46, 200, 26);
    g.fillStyle = '#8b5cf6';
    g.fillRect(270, 90, 128, 12);
    g.fillStyle = 'rgba(241, 231, 211, 0.5)';
    for (let i = 0; i < 5; i++) g.fillRect(270, 126 + i * 22, 160 - i * 16, 8);
  } else {
    const gr = g.createLinearGradient(0, 0, 512, 320);
    gr.addColorStop(0, '#160e30');
    gr.addColorStop(0.55, '#3d1d86');
    gr.addColorStop(1, '#1b93a8');
    g.fillStyle = gr;
    g.fillRect(0, 0, 512, 320);
    for (let i = 0; i < 12; i++) {
      g.fillStyle = i % 2 ? 'rgba(103,232,249,0.55)' : 'rgba(139,92,246,0.55)';
      g.fillRect(20 + i * 40, 260 - (i % 5) * 26, 22, 30 + (i % 4) * 22);
    }
    g.strokeStyle = 'rgba(196,181,253,0.6)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(40, 150);
    g.lineTo(160, 90);
    g.lineTo(260, 130);
    g.lineTo(390, 70);
    g.lineTo(470, 120);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function neonLogoTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 256);
  g.font = 'italic 700 150px Georgia';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.shadowColor = '#8b5cf6';
  g.shadowBlur = 46;
  g.lineWidth = 10;
  g.strokeStyle = '#b58cff';
  g.strokeText('NF.', 256, 132);
  g.shadowBlur = 18;
  g.strokeStyle = '#f3eaff';
  g.lineWidth = 4;
  g.strokeText('NF.', 256, 132);
  g.fillStyle = 'rgba(196, 181, 253, 0.28)';
  g.fillText('NF.', 256, 132);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function paintingTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 640;
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 512, 640);
  bg.addColorStop(0, '#1a1230');
  bg.addColorStop(0.55, '#4a2c5a');
  bg.addColorStop(1, '#c46a3a');
  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 640);
  const cols = ['#8b5cf6', '#67e8f9', '#ffb36b', '#f1e7d3', '#e879f9', '#231a38'];
  let seed = 4242;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  for (let i = 0; i < 18; i++) {
    g.fillStyle = cols[i % cols.length];
    g.globalAlpha = 0.22 + rnd() * 0.5;
    g.beginPath();
    g.ellipse(100 + rnd() * 320, 100 + rnd() * 440, 30 + rnd() * 90, 60 + rnd() * 130, rnd() * 3, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
  g.strokeStyle = 'rgba(241, 231, 211, 0.65)';
  g.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    g.beginPath();
    g.moveTo(40 + rnd() * 430, 80 + rnd() * 500);
    g.bezierCurveTo(60 + rnd() * 400, 60 + rnd() * 520, 80 + rnd() * 380, 80 + rnd() * 500, 40 + rnd() * 440, 80 + rnd() * 520);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export async function createMaterials(renderer) {
  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const load = async (file, srgb) => {
    const t = await loader.loadAsync(BASE + 'textures/' + file);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = maxAniso;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    return t;
  };

  const [brickMap, brickNor, brickRough] = await Promise.all([
    load('brick_diff.jpg', true), load('brick_nor.jpg', false), load('brick_rough.jpg', false)
  ]);
  const [floorMap, floorNor, floorRough] = await Promise.all([
    load('floor_diff.jpg', true), load('floor_nor.jpg', false), load('floor_rough.jpg', false)
  ]);
  const [concMap, concNor, concRough] = await Promise.all([
    load('concrete_diff.jpg', true), load('concrete_nor.jpg', false), load('concrete_rough.jpg', false)
  ]);
  const [leatherMap, leatherNor, leatherRough] = await Promise.all([
    load('leather_diff.jpg', true), load('leather_nor.jpg', false), load('leather_rough.jpg', false)
  ]);

  const m = {};

  m.brick = pbr({ map: brickMap, nor: brickNor, rough: brickRough }, { color: 0x8f7b74, roughness: 1 });
  m.brickLeft = retile(m.brick, 4.2, 2.6);
  m.brickBack = retile(m.brick, 2.2, 2.6);
  m.brickSmall = retile(m.brick, 1.4, 1.2);

  m.floor = pbr({ map: floorMap, nor: floorNor, rough: floorRough }, { color: 0x8d6f58, roughness: 1 });
  m.floorTiled = retile(m.floor, 3.2, 2.4, Math.PI / 2);

  m.concrete = pbr({ map: concMap, nor: concNor, rough: concRough }, { color: 0x4a4754, roughness: 1 });
  m.concreteTiled = retile(m.concrete, 1.6, 1.4);

  m.leather = pbr({ map: leatherMap, nor: leatherNor, rough: leatherRough }, { color: 0xb87345, roughness: 0.7 });

  m.steel = new THREE.MeshStandardMaterial({ color: 0x15151a, metalness: 0.85, roughness: 0.36 });
  m.steelLight = new THREE.MeshStandardMaterial({ color: 0x2c2c34, metalness: 0.8, roughness: 0.4 });
  m.brass = new THREE.MeshStandardMaterial({ color: 0xb8873a, metalness: 1, roughness: 0.28 });
  m.oak = new THREE.MeshStandardMaterial({ color: 0x5a3822, roughness: 0.55 });
  m.oakDark = new THREE.MeshStandardMaterial({ color: 0x332016, roughness: 0.62 });
  m.beamWood = new THREE.MeshStandardMaterial({ color: 0x4a2c19, roughness: 0.72 });
  m.plaster = new THREE.MeshStandardMaterial({ color: 0x241a38, roughness: 0.92 });
  m.plasterDark = new THREE.MeshStandardMaterial({ color: 0x181126, roughness: 0.95 });
  m.black = new THREE.MeshStandardMaterial({ color: 0x0b0b0f, roughness: 0.45, metalness: 0.3 });
  m.plastic = new THREE.MeshStandardMaterial({ color: 0x14141b, roughness: 0.5, metalness: 0.15 });
  m.paper = new THREE.MeshStandardMaterial({ color: 0xf1e7d3, roughness: 0.92, side: THREE.DoubleSide });
  m.paperKraft = new THREE.MeshStandardMaterial({ color: 0xc9ad84, roughness: 0.95, side: THREE.DoubleSide });
  m.cork = new THREE.MeshStandardMaterial({ color: 0xa8794a, roughness: 0.95 });
  m.fabric = new THREE.MeshStandardMaterial({ color: 0x4b3d72, roughness: 0.95 });
  m.fabricPale = new THREE.MeshStandardMaterial({ color: 0xd9d0ea, roughness: 0.95 });
  m.fabricDark = new THREE.MeshStandardMaterial({ color: 0x1d1a2a, roughness: 0.95 });
  m.plant = new THREE.MeshStandardMaterial({ color: 0x2e6a43, roughness: 0.8, side: THREE.DoubleSide });
  m.plantLight = new THREE.MeshStandardMaterial({ color: 0x4c8a5a, roughness: 0.8, side: THREE.DoubleSide });
  m.terracotta = new THREE.MeshStandardMaterial({ color: 0x7a3f26, roughness: 0.85 });
  m.rug = new THREE.MeshStandardMaterial({ color: 0x2a2238, roughness: 1 });

  m.neonViolet = new THREE.MeshBasicMaterial({ color: 0x9b6bff, toneMapped: false });
  m.neonCyan = new THREE.MeshBasicMaterial({ color: 0x6fe9ff, toneMapped: false });
  m.warmGlow = new THREE.MeshBasicMaterial({ color: 0xffc27a, toneMapped: false });
  m.screenCreation = new THREE.MeshBasicMaterial({ map: screenTexture('creation'), toneMapped: false });
  m.screenGaming = new THREE.MeshBasicMaterial({ map: screenTexture('gaming'), toneMapped: false });
  m.screen = m.screenCreation;
  m.pcGlow = new THREE.MeshBasicMaterial({ color: 0x7b4dff, toneMapped: false });
  m.cityTex = cityTexture();
  m.drawingsTex = drawingAtlas();
  m.drawings = new THREE.MeshStandardMaterial({ map: m.drawingsTex, roughness: 0.92, side: THREE.DoubleSide });
  m.neonLogo = new THREE.MeshBasicMaterial({ map: neonLogoTexture(), transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
  m.painting = new THREE.MeshStandardMaterial({ map: paintingTexture(), roughness: 0.9 });

  return m;
}
