import * as THREE from 'three';
import samouraiUrl from '../../../assets/classic/dessins/samourai.png';
import masqueOniUrl from '../../../assets/classic/dessins/masque-oni.png';
import lapinUrl from '../../../assets/classic/dessins/lapin.png';
import dragonUrl from '../../../assets/classic/dessins/dragon.png';
import chienDemonUrl from '../../../assets/classic/dessins/chien-demon.png';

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

function cityTextureDusk() {
  const c = document.createElement('canvas');
  c.width = 1536;
  c.height = 1024;
  const g = c.getContext('2d');

  const sky = g.createLinearGradient(0, 0, 0, 1024);
  sky.addColorStop(0, '#070a1a');
  sky.addColorStop(0.32, '#151330');
  sky.addColorStop(0.58, '#3a1f47');
  sky.addColorStop(0.78, '#8a3f4c');
  sky.addColorStop(0.95, '#e58a55');
  sky.addColorStop(1, '#ffb36b');
  g.fillStyle = sky;
  g.fillRect(0, 0, 1536, 1024);

  const sun = g.createRadialGradient(1040, 760, 10, 1040, 760, 520);
  sun.addColorStop(0, 'rgba(255, 196, 130, 0.65)');
  sun.addColorStop(0.35, 'rgba(255, 120, 100, 0.25)');
  sun.addColorStop(1, 'rgba(0, 0, 0, 0)');
  g.fillStyle = sun;
  g.fillRect(0, 0, 1536, 1024);

  let seed = 90210;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const layers = [
    { color: '#1a1838', minH: 130, maxH: 360, minW: 70, maxW: 160, lit: 0.32, alpha: 0.72 },
    { color: '#11112a', minH: 230, maxH: 540, minW: 90, maxW: 210, lit: 0.4, alpha: 0.88 },
    { color: '#080914', minH: 380, maxH: 760, minW: 130, maxW: 300, lit: 0.42, alpha: 1 }
  ];

  layers.forEach((layer, li) => {
    let x = -60;
    while (x < 1600) {
      const w = layer.minW + rnd() * (layer.maxW - layer.minW);
      const h = layer.minH + rnd() * (layer.maxH - layer.minH);
      const y = 1024 - h;
      g.globalAlpha = layer.alpha;
      g.fillStyle = layer.color;
      g.fillRect(x, y, w, h);
      // toit / antenne / château d'eau
      if (rnd() < 0.35) {
        g.fillRect(x + w * 0.45, y - 24 - rnd() * 55, 4, 80);
      }
      if (li === 1 && rnd() < 0.2) {
        g.fillRect(x + w * 0.68, y - 32, 26, 24);
        g.fillRect(x + w * 0.68 + 4, y - 8, 3, 12);
        g.fillRect(x + w * 0.68 + 19, y - 8, 3, 12);
      }
      g.globalAlpha = 1;

      const cols = Math.floor(w / 16);
      const rows = Math.floor(h / 22);
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          if (rnd() > layer.lit) continue;
          const warm = rnd() < 0.68;
          const a = 0.25 + rnd() * 0.65;
          g.fillStyle = warm
            ? `rgba(255, 196, 120, ${a})`
            : (rnd() < 0.55 ? `rgba(130, 220, 255, ${a})` : `rgba(220, 140, 255, ${a})`);
          g.fillRect(x + 6 + col * 16, y + 8 + r * 22, 7, 10);
        }
      }

      if (li > 0 && rnd() < 0.3) {
        const colors = ['rgba(255, 90, 210, 0.9)', 'rgba(90, 225, 255, 0.9)', 'rgba(255, 190, 90, 0.9)'];
        g.fillStyle = colors[Math.floor(rnd() * colors.length)];
        g.fillRect(x + w * 0.18, y + 30 + rnd() * 70, w * 0.3, 7);
      }

      x += w + (rnd() < 0.3 ? 10 + rnd() * 35 : -3);
    }
  });

  // brume chaude au-dessus des toits
  const haze = g.createLinearGradient(0, 700, 0, 980);
  haze.addColorStop(0, 'rgba(255, 130, 100, 0)');
  haze.addColorStop(0.7, 'rgba(255, 140, 100, 0.14)');
  haze.addColorStop(1, 'rgba(255, 170, 110, 0.05)');
  g.fillStyle = haze;
  g.fillRect(0, 680, 1536, 344);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

function neonTextTexture(text, color, glow, size = 160) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 256);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '700 ' + size + 'px "Sora", system-ui, sans-serif';
  g.shadowColor = glow;
  g.shadowBlur = 42;
  g.lineWidth = 9;
  g.strokeStyle = glow;
  g.strokeText(text, 256, 132);
  g.shadowBlur = 16;
  g.strokeStyle = color;
  g.lineWidth = 4;
  g.strokeText(text, 256, 132);
  g.fillStyle = 'rgba(255,255,255,0.22)';
  g.fillText(text, 256, 132);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function neonShapeTexture(kind) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 512, 512);
  g.lineJoin = 'round';
  g.lineCap = 'round';
  g.shadowColor = kind === 'cloud' ? '#67e8f9' : '#ff5ad8';
  g.shadowBlur = 30;
  g.lineWidth = 14;

  if (kind === 'cloud') {
    g.strokeStyle = '#a5f3fc';
    g.beginPath();
    g.moveTo(120, 330);
    g.bezierCurveTo(60, 330, 50, 250, 120, 240);
    g.bezierCurveTo(120, 175, 220, 165, 250, 220);
    g.bezierCurveTo(300, 150, 420, 175, 415, 250);
    g.bezierCurveTo(480, 255, 480, 345, 410, 345);
    g.lineTo(130, 345);
    g.closePath();
    g.stroke();
    g.shadowColor = '#ff5ad8';
    g.strokeStyle = '#ffb8f0';
    g.beginPath();
    g.moveTo(270, 345);
    g.lineTo(220, 420);
    g.lineTo(285, 408);
    g.lineTo(240, 490);
    g.stroke();
    g.fillStyle = 'rgba(103, 232, 249, 0.12)';
    g.fill();
  } else if (kind === 'diamond') {
    g.strokeStyle = '#ff9bea';
    g.beginPath();
    g.moveTo(256, 70);
    g.lineTo(420, 256);
    g.lineTo(256, 442);
    g.lineTo(92, 256);
    g.closePath();
    g.stroke();
    g.strokeStyle = '#a5f3fc';
    g.beginPath();
    g.moveTo(256, 135);
    g.lineTo(365, 256);
    g.lineTo(256, 377);
    g.lineTo(147, 256);
    g.closePath();
    g.stroke();
  } else {
    // éclair
    g.strokeStyle = '#ffe08a';
    g.shadowColor = '#ffb36b';
    g.beginPath();
    g.moveTo(300, 60);
    g.lineTo(180, 270);
    g.lineTo(270, 270);
    g.lineTo(200, 460);
    g.lineTo(370, 210);
    g.lineTo(275, 210);
    g.closePath();
    g.stroke();
    g.fillStyle = 'rgba(255, 190, 100, 0.16)';
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function graffitiTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 768;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 1024, 768);

  let seed = 777;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const palette = ['#ff4fd8', '#67e8f9', '#ffc857', '#8b5cf6', '#ff7a45', '#3ddc97', '#f5f2ff'];

  // grandes formes de fond
  for (let i = 0; i < 14; i++) {
    g.globalAlpha = 0.22 + rnd() * 0.3;
    g.fillStyle = palette[i % palette.length];
    g.beginPath();
    const x = rnd() * 1024;
    const y = rnd() * 768;
    const r = 60 + rnd() * 150;
    const sides = 3 + Math.floor(rnd() * 5);
    for (let k = 0; k < sides; k++) {
      const a = (k / sides) * Math.PI * 2 + rnd() * 0.3;
      const rr = r * (0.6 + rnd() * 0.5);
      if (k === 0) g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      else g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    g.closePath();
    g.fill();
    g.globalAlpha = 0.85;
    g.lineWidth = 5 + rnd() * 8;
    g.strokeStyle = i % 2 ? '#140d1c' : palette[(i + 2) % palette.length];
    g.stroke();
  }
  g.globalAlpha = 1;

  // lettres / tags stylés
  const words = ['ART', 'NF', 'LOFT'];
  words.forEach((word, wi) => {
    g.save();
    g.translate(120 + (wi * 190) % 780, 170 + (wi * 137) % 480);
    g.rotate((rnd() - 0.5) * 0.35);
    g.font = '900 ' + (86 + (wi % 3) * 24) + 'px "Sora", system-ui, sans-serif';
    g.textAlign = 'center';
    g.lineWidth = 16;
    g.lineJoin = 'round';
    g.strokeStyle = '#0f0a17';
    g.strokeText(word, 0, 0);
    g.lineWidth = 6;
    g.strokeStyle = palette[(wi + 1) % palette.length];
    g.strokeText(word, 0, 0);
    g.fillStyle = palette[(wi + 3) % palette.length];
    g.globalAlpha = 0.78;
    g.fillText(word, 0, 0);
    g.globalAlpha = 1;
    g.restore();
  });

  // étoiles, flèches, yeux, éclairs
  for (let i = 0; i < 16; i++) {
    g.save();
    g.translate(rnd() * 1024, rnd() * 768);
    g.rotate(rnd() * Math.PI * 2);
    g.strokeStyle = palette[Math.floor(rnd() * palette.length)];
    g.lineWidth = 5 + rnd() * 6;
    g.beginPath();
    const r = 18 + rnd() * 34;
    if (i % 3 === 0) {
      // étoile
      for (let k = 0; k < 8; k++) {
        const rr = k % 2 ? r * 0.42 : r;
        const a = (k / 8) * Math.PI * 2;
        if (k === 0) g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      g.closePath();
    } else if (i % 3 === 1) {
      g.arc(0, 0, r * 0.7, 0, Math.PI * 2);
    } else {
      g.moveTo(-r, -r); g.lineTo(0, 0); g.lineTo(-r * 0.4, r * 0.2); g.lineTo(r, r);
    }
    g.stroke();
    g.restore();
  }

  // coulures
  for (let i = 0; i < 12; i++) {
    const x = rnd() * 1024;
    const y = rnd() * 520;
    g.strokeStyle = palette[Math.floor(rnd() * palette.length)];
    g.globalAlpha = 0.55;
    g.lineWidth = 4 + rnd() * 4;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rnd() - 0.5) * 10, y + 60 + rnd() * 130);
    g.stroke();
  }
  g.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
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
  const [screenCodeTex, screenGameVTex, screenGameTex, screenDrawingTex, sketchWipTex, rugTex] = await Promise.all([
    load('screen_code.png', true), load('screen_game_v.png', true), load('screen_game.png', true),
    load('screen_drawing.png', true), load('sketch_wip.png', true), load('rug.png', true)
  ]);

  const m = {};

  m.brick = pbr({ map: brickMap, nor: brickNor, rough: brickRough }, { color: 0x78645c, roughness: 1 });
  m.brickLeft = retile(m.brick, 4.2, 2.6);
  m.brickBack = retile(m.brick, 2.2, 2.6);
  m.brickSmall = retile(m.brick, 1.4, 1.2);

  m.floor = pbr({ map: floorMap, nor: floorNor, rough: floorRough }, { color: 0x5f4b3f, roughness: 1 });
  m.floorTiled = retile(m.floor, 3.2, 2.4, Math.PI / 2);

  m.concrete = pbr({ map: concMap, nor: concNor, rough: concRough }, { color: 0x393842, roughness: 1 });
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
  m.fabricPale = new THREE.MeshStandardMaterial({ color: 0xb9aed2, roughness: 0.95 });
  m.fabricDark = new THREE.MeshStandardMaterial({ color: 0x1d1a2a, roughness: 0.95 });
  m.plant = new THREE.MeshStandardMaterial({ color: 0x2e6a43, roughness: 0.8, side: THREE.DoubleSide });
  m.plantLight = new THREE.MeshStandardMaterial({ color: 0x4c8a5a, roughness: 0.8, side: THREE.DoubleSide });
  m.leafDark = new THREE.MeshStandardMaterial({ color: 0x103d1d, roughness: 0.55, side: THREE.DoubleSide });
  m.leafMid = new THREE.MeshStandardMaterial({ color: 0x1f6330, roughness: 0.55, side: THREE.DoubleSide });
  m.leafLight = new THREE.MeshStandardMaterial({ color: 0x3e8b4a, roughness: 0.6, side: THREE.DoubleSide });
  m.stemGreen = new THREE.MeshStandardMaterial({ color: 0x1b4b25, roughness: 0.65 });
  m.soil = new THREE.MeshStandardMaterial({ color: 0x1a120d, roughness: 1 });
  m.ceramicCream = new THREE.MeshStandardMaterial({ color: 0xb8a98e, roughness: 0.42 });
  m.ceramicDark = new THREE.MeshStandardMaterial({ color: 0x1a1e22, roughness: 0.34 });
  m.ceramicSage = new THREE.MeshStandardMaterial({ color: 0x52654f, roughness: 0.45 });
  m.basket = new THREE.MeshStandardMaterial({ color: 0x5e3d24, roughness: 0.95 });
  m.leatherWarm = m.leather.clone();
  m.leatherWarm.color.set(0xd28d5a);
  m.throwMagenta = new THREE.MeshStandardMaterial({ color: 0x6b1736, roughness: 0.92 });
  m.throwMustard = new THREE.MeshStandardMaterial({ color: 0x9a6415, roughness: 0.9 });
  m.terracotta = new THREE.MeshStandardMaterial({ color: 0x7a3f26, roughness: 0.85 });
  m.rug = new THREE.MeshStandardMaterial({ color: 0x2a2238, roughness: 1 });
  m.rugSurface = new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1 });

  m.neonViolet = new THREE.MeshBasicMaterial({ color: 0x9b6bff, toneMapped: false });
  m.neonCyan = new THREE.MeshBasicMaterial({ color: 0x6fe9ff, toneMapped: false });
  m.warmGlow = new THREE.MeshBasicMaterial({ color: 0xffc27a, toneMapped: false });
  m.screenCreation = new THREE.MeshBasicMaterial({ map: screenTexture('creation'), toneMapped: false });
  m.screenGaming = new THREE.MeshBasicMaterial({ map: screenTexture('gaming'), toneMapped: false });
  m.screenCode = new THREE.MeshBasicMaterial({ map: screenCodeTex, toneMapped: false });
  m.screenGameV = new THREE.MeshBasicMaterial({ map: screenGameVTex, toneMapped: false });
  m.screenGame = new THREE.MeshBasicMaterial({ map: screenGameTex, toneMapped: false });
  m.screenDrawing = new THREE.MeshBasicMaterial({ map: screenDrawingTex, toneMapped: false });
  m.sketchWip = new THREE.MeshStandardMaterial({ map: sketchWipTex, roughness: 0.92 });
  m.screen = m.screenCode;
  m.pcGlow = new THREE.MeshBasicMaterial({ color: 0x7b4dff, toneMapped: false });
  m.concreteColumn = new THREE.MeshStandardMaterial({ color: 0x2c2b33, roughness: 0.88 });
m.neonPink = new THREE.MeshBasicMaterial({ color: 0xff5ad8, toneMapped: false });
m.neonWarmWhite = new THREE.MeshBasicMaterial({ color: 0xfff1d6, toneMapped: false });
m.graffiti = new THREE.MeshStandardMaterial({ map: graffitiTexture(), transparent: true, opacity: 0.72, color: 0x9a96a0, roughness: 0.9, depthWrite: false });
m.neonPlay = new THREE.MeshBasicMaterial({ map: neonTextTexture('PLAY', '#ffe4fb', '#ff4fd8', 150), transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
m.neonCreate = new THREE.MeshBasicMaterial({ map: neonTextTexture('CREATE', '#e6fbff', '#67e8f9', 110), transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
m.neonDiamond = new THREE.MeshBasicMaterial({ map: neonShapeTexture('diamond'), transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
m.neonCloud = new THREE.MeshBasicMaterial({ map: neonShapeTexture('cloud'), transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
m.floorCloud = new THREE.MeshBasicMaterial({ map: neonShapeTexture('cloud'), transparent: true, toneMapped: false, depthWrite: false, opacity: 0.82 });
m.cityTex = cityTextureDusk();
  m.neonLogo = new THREE.MeshBasicMaterial({ map: neonLogoTexture(), transparent: true, toneMapped: false, depthWrite: false, side: THREE.DoubleSide });
  m.painting = new THREE.MeshStandardMaterial({ map: paintingTexture(), roughness: 0.9 });

  // Illustrations tablette affichées sur le mur du loft et le panneau sous la mezzanine.
  const artLoader = new THREE.TextureLoader();
  const loadArt = async (url) => {
    const tex = await artLoader.loadAsync(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    return tex;
  };
  const [samouraiTex, masqueOniTex, lapinTex, dragonTex, chienDemonTex] = await Promise.all([
    loadArt(samouraiUrl),
    loadArt(masqueOniUrl),
    loadArt(lapinUrl),
    loadArt(dragonUrl),
    loadArt(chienDemonUrl)
  ]);
  const artMat = (map) => new THREE.MeshStandardMaterial({
    map,
    roughness: 0.86,
    metalness: 0,
    side: THREE.DoubleSide
  });
  m.artworks = {
    samourai: artMat(samouraiTex),
    masqueOni: artMat(masqueOniTex),
    lapin: artMat(lapinTex),
    dragon: artMat(dragonTex),
    chienDemon: artMat(chienDemonTex)
  };
  const printMat = (map) => new THREE.MeshBasicMaterial({ map, color: 0xcccccc, side: THREE.DoubleSide });
  m.artworksPanel = {
    samourai: printMat(samouraiTex),
    masqueOni: printMat(masqueOniTex),
    lapin: printMat(lapinTex),
    dragon: printMat(dragonTex),
    chienDemon: printMat(chienDemonTex)
  };

  return m;
}
