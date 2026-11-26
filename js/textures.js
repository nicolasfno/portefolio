/*
 * textures.js : responsabilite unique = fabriquer les textures de la piece
 * (bois, parquet, papier peint, tapis, ecran, liege, ville de nuit)
 * a partir de canvas 2D. Aucun fichier image a charger.
 */
const Textures = (function () {
  function canvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function texture(c, repeat) {
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    if (repeat) {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(repeat[0], repeat[1]);
    }
    return t;
  }

  function rnd(a, b) {
    return a + Math.random() * (b - a);
  }

  // Bois avec veines horizontales
  function wood(base) {
    const c = canvas(256, 256);
    const g = c.getContext('2d');
    g.fillStyle = base;
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 60; i++) {
      const y = rnd(0, 256);
      g.strokeStyle = Math.random() < 0.5 ? 'rgba(0,0,0,0.12)' : 'rgba(255,235,200,0.07)';
      g.lineWidth = rnd(0.6, 2.2);
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= 256; x += 32) {
        g.lineTo(x, y + Math.sin(x * 0.03 + i) * rnd(1, 4));
      }
      g.stroke();
    }
    return texture(c);
  }

  // Parquet : lames de tailles et teintes variees
  function floor() {
    const c = canvas(512, 512);
    const g = c.getContext('2d');
    const shades = ['#b98552', '#a8734a', '#c2925f', '#b07a4c'];
    for (let i = 0; i < 4; i++) {
      g.fillStyle = shades[i];
      g.fillRect(i * 128, 0, 128, 512);
      for (let k = 0; k < 14; k++) {
        g.strokeStyle = 'rgba(60,30,10,0.12)';
        g.lineWidth = 1;
        const x = i * 128 + rnd(4, 124);
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x + rnd(-3, 3), 512);
        g.stroke();
      }
      g.strokeStyle = 'rgba(40,20,8,0.5)';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(i * 128, 0);
      g.lineTo(i * 128, 512);
      g.stroke();
    }
    return texture(c);
  }

  // Papier peint violet nuit avec motif losange discret
  function wallpaper() {
    const c = canvas(256, 256);
    const g = c.getContext('2d');
    g.fillStyle = '#2a1d47';
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = 'rgba(196,181,253,0.07)';
    for (let x = 0; x < 256; x += 64) {
      for (let y = 0; y < 256; y += 64) {
        const cx = x + ((y / 64) % 2 === 0 ? 0 : 32);
        g.beginPath();
        g.moveTo(cx, y - 14);
        g.lineTo(cx + 14, y);
        g.lineTo(cx, y + 14);
        g.lineTo(cx - 14, y);
        g.closePath();
        g.fill();
      }
    }
    return texture(c, [3, 2]);
  }

  // Tapis : bordures et centre en losange
  function rug() {
    const c = canvas(512, 384);
    const g = c.getContext('2d');
    g.fillStyle = '#3b2a5c';
    g.fillRect(0, 0, 512, 384);
    g.strokeStyle = '#8b5cf6';
    g.lineWidth = 10;
    g.strokeRect(22, 22, 468, 340);
    g.strokeStyle = 'rgba(196,181,253,0.45)';
    g.lineWidth = 3;
    g.strokeRect(52, 52, 408, 280);
    g.fillStyle = '#5b3f8c';
    g.beginPath();
    g.moveTo(256, 90);
    g.lineTo(380, 192);
    g.lineTo(256, 294);
    g.lineTo(132, 192);
    g.closePath();
    g.fill();
    return texture(c);
  }

  // Ecran d'ordinateur : interface de bilan (le futur Wrapped)
  function screen() {
    const c = canvas(512, 320);
    const g = c.getContext('2d');
    g.fillStyle = '#120d22';
    g.fillRect(0, 0, 512, 320);
    g.fillStyle = '#1b1433';
    g.fillRect(0, 0, 90, 320);
    g.fillStyle = '#f2eef9';
    g.font = 'bold 26px system-ui, sans-serif';
    g.fillText('Bilan 2026', 116, 56);
    g.fillStyle = '#9b93b3';
    g.font = '16px system-ui, sans-serif';
    g.fillText('Projets et heures de code', 116, 84);
    const grad = g.createLinearGradient(0, 300, 0, 120);
    grad.addColorStop(0, '#8b5cf6');
    grad.addColorStop(1, '#c4b5fd');
    g.fillStyle = grad;
    const heights = [70, 120, 90, 160, 110, 180, 140];
    heights.forEach(function (h, i) {
      g.fillRect(122 + i * 54, 300 - h, 30, h);
    });
    return texture(c);
  }

  // Liege pour le tableau de collection
  function cork() {
    const c = canvas(256, 256);
    const g = c.getContext('2d');
    g.fillStyle = '#b07a48';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = Math.random() < 0.5 ? 'rgba(60,30,10,0.25)' : 'rgba(255,220,170,0.18)';
      g.beginPath();
      g.arc(rnd(0, 256), rnd(0, 256), rnd(0.8, 2.4), 0, Math.PI * 2);
      g.fill();
    }
    return texture(c);
  }

  // Vue de nuit sur la ville, par la fenetre
  function city() {
    const c = canvas(512, 384);
    const g = c.getContext('2d');
    const ciel = g.createLinearGradient(0, 0, 0, 384);
    ciel.addColorStop(0, '#141033');
    ciel.addColorStop(0.6, '#2c1a5c');
    ciel.addColorStop(1, '#5a3a96');
    g.fillStyle = ciel;
    g.fillRect(0, 0, 512, 384);
    for (let i = 0; i < 70; i++) {
      g.fillStyle = 'rgba(255,255,255,' + rnd(0.25, 0.9) + ')';
      g.fillRect(rnd(0, 512), rnd(0, 210), 2, 2);
    }
    g.fillStyle = '#f0e6ff';
    g.beginPath();
    g.arc(400, 86, 27, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#2c1a5c';
    g.beginPath();
    g.arc(412, 78, 23, 0, Math.PI * 2);
    g.fill();
    for (let x = -30; x < 512; x += 36) {
      const h = rnd(110, 200);
      g.fillStyle = '#0d0820';
      g.fillRect(x, 384 - h, 34, h);
      for (let wy = 384 - h + 12; wy < 370; wy += 15) {
        for (let wx = x + 7; wx < x + 29; wx += 9) {
          if (Math.random() < 0.4) {
            g.fillStyle = '#ffd27a';
            g.fillRect(wx, wy, 4, 6);
          }
        }
      }
    }
    for (let x = 0; x < 512; x += 22) {
      g.fillStyle = '#0a0620';
      g.fillRect(x, 384 - rnd(50, 100), 20, 110);
    }
    return texture(c);
  }

  // Couette matelassée avec points de couture
  function duvet() {
    const c = canvas(256, 256);
    const g = c.getContext('2d');
    g.fillStyle = '#9b7fe0';
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = 'rgba(255,255,255,0.13)';
    g.lineWidth = 2;
    for (let x = 0; x <= 256; x += 64) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, 256);
      g.stroke();
    }
    for (let y = 0; y <= 256; y += 64) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(256, y);
      g.stroke();
    }
    g.fillStyle = 'rgba(255,255,255,0.22)';
    for (let i = 0; i < 40; i++) {
      g.fillRect(rnd(0, 250), rnd(0, 250), 3, 3);
    }
    return texture(c, [2, 2]);
  }

  // Affiche murale : trois variantes geometriques
  function poster(variante) {
    const c = canvas(256, 320);
    const g = c.getContext('2d');
    const fonds = [
      ['#f4b9a6', '#8b5cf6'],
      ['#1b1140', '#4a2c86'],
      ['#f0e6ff', '#8b5cf6']
    ];
    const degrade = g.createLinearGradient(0, 0, 0, 320);
    degrade.addColorStop(0, fonds[variante][0]);
    degrade.addColorStop(1, fonds[variante][1]);
    g.fillStyle = degrade;
    g.fillRect(0, 0, 256, 320);
    g.fillStyle = variante === 2 ? '#1a1230' : '#ffe9c9';
    g.beginPath();
    g.arc(128, 118 + variante * 18, 44, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(15,8,30,0.85)';
    g.beginPath();
    g.moveTo(0, 320);
    g.lineTo(66, 150 + variante * 30);
    g.lineTo(140, 262);
    g.lineTo(210, 122 + variante * 40);
    g.lineTo(256, 232);
    g.lineTo(256, 320);
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.font = 'bold 26px system-ui, sans-serif';
    g.fillText(['SOIR', 'NUIT', 'TANA'][variante], 22, 52);
    return texture(c);
  }

  // Cadran d'horloge : fond clair, points pour les heures
  function clockFace() {
    const c = canvas(256, 256);
    const g = c.getContext('2d');
    g.fillStyle = '#f5f0ff';
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#1a1230';
    g.lineWidth = 10;
    g.beginPath();
    g.arc(128, 128, 108, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#1a1230';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const x = 128 + Math.sin(a) * 82;
      const y = 128 - Math.cos(a) * 82;
      g.beginPath();
      g.arc(x, y, i % 3 === 0 ? 7 : 5, 0, Math.PI * 2);
      g.fill();
    }
    return texture(c);
  }

  return {
    wood: wood,
    floor: floor,
    wallpaper: wallpaper,
    rug: rug,
    screen: screen,
    cork: cork,
    city: city,
    duvet: duvet,
    poster: poster,
    clockFace: clockFace
  };
})();
