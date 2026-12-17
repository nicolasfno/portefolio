/*
 * textures.js : générateurs de textures procédurales (canvas) du loft.
 */
import * as THREE from 'three';

export function neonLogoTexture() {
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

export function paintingTexture() {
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

export function cityTextureDusk() {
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

export function neonTextTexture(text, color, glow, size = 160) {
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

export function neonShapeTexture(kind) {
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

export function graffitiTexture() {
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
