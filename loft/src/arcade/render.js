import { W, H, PLAYER_Y, clamp } from './data.js';

export function drawGrid(ctx) {
  ctx.save();
  ctx.strokeStyle = 'rgba(157, 123, 255, 0.1)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 10; i++) {
    const x = (i / 10) * W;
    ctx.beginPath();
    ctx.moveTo(W / 2 + (x - W / 2) * 0.16, 336);
    ctx.lineTo(x + (i % 2 ? -44 : 44), H + 20);
    ctx.stroke();
  }
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const y = 336 + Math.pow(t, 1.8) * (H - 336);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(111, 243, 255, 0.16)';
  ctx.beginPath();
  ctx.moveTo(0, 336);
  ctx.lineTo(W, 336);
  ctx.stroke();
  ctx.restore();
}

export function drawPlayer(ctx, x) {
  ctx.save();
  ctx.translate(x, PLAYER_Y);
  ctx.shadowColor = '#6ff3ff';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#c9fbff';
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(18, 16);
  ctx.lineTo(6, 12);
  ctx.lineTo(0, 18);
  ctx.lineTo(-6, 12);
  ctx.lineTo(-18, 16);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#0b0615';
  ctx.beginPath();
  ctx.moveTo(0, -12);
  ctx.lineTo(6, 4);
  ctx.lineTo(-6, 4);
  ctx.closePath();
  ctx.fill();
  const flame = 8 + Math.random() * 8;
  ctx.shadowColor = '#ffbf76';
  ctx.shadowBlur = 14;
  ctx.fillStyle = '#ffbf76';
  ctx.beginPath();
  ctx.moveTo(-6, 16);
  ctx.lineTo(0, 16 + flame);
  ctx.lineTo(6, 16);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawEnemy(ctx, enemy) {
  ctx.save();
  ctx.translate(enemy.x, enemy.y);
  ctx.rotate(Math.sin(enemy.phase) * 0.12);
  ctx.shadowColor = enemy.color;
  ctx.shadowBlur = 16;
  ctx.fillStyle = enemy.color;
  if (enemy.type === 'big') {
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const angle = Math.PI / 6 + (k * Math.PI) / 3;
      const px = Math.cos(angle) * enemy.r;
      const py = Math.sin(angle) * enemy.r * 0.82;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#120a20';
    ctx.beginPath();
    ctx.arc(0, 0, enemy.r * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f4ecdd';
    for (const dx of [-10, 0, 10]) {
      ctx.beginPath();
      ctx.arc(dx, -2, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = enemy.color;
    for (let k = 0; k < enemy.maxHp; k++) {
      ctx.globalAlpha = k < enemy.hp ? 1 : 0.22;
      ctx.fillRect(-18 + k * 13, 24, 9, 3);
    }
  } else {
    ctx.beginPath();
    ctx.moveTo(0, -enemy.r);
    ctx.lineTo(enemy.r, 0);
    ctx.lineTo(0, enemy.r);
    ctx.lineTo(-enemy.r, 0);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = enemy.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, -enemy.r + 5);
    ctx.lineTo(-12, -enemy.r - 6);
    ctx.moveTo(6, -enemy.r + 5);
    ctx.lineTo(12, -enemy.r - 6);
    ctx.stroke();
    ctx.fillStyle = '#0b0615';
    ctx.fillRect(-8, -4, 4, 5);
    ctx.fillRect(4, -4, 4, 5);
  }
  ctx.restore();
}

export function drawGame(ctx, game) {
  if (!game) return;
  ctx.save();
  if (game.shake > 0) {
    const amount = game.shake * 15;
    ctx.translate((Math.random() - 0.5) * amount, (Math.random() - 0.5) * amount);
  }
  ctx.fillStyle = '#05030c';
  ctx.fillRect(-40, -40, W + 80, H + 80);
  const gradient = ctx.createLinearGradient(0, 0, 0, H);
  gradient.addColorStop(0, '#080414');
  gradient.addColorStop(0.65, '#05030c');
  gradient.addColorStop(1, '#0c0618');
  ctx.fillStyle = gradient;
  ctx.fillRect(-40, -40, W + 80, H + 80);

  drawGrid(ctx);

  for (const star of game.stars) {
    ctx.globalAlpha = 0.25 + star.z * 0.65;
    ctx.fillStyle = star.z > 0.95 ? '#6ff3ff' : '#f4ecdd';
    ctx.fillRect(star.x, star.y, star.size, star.size);
  }
  ctx.globalAlpha = 1;

  ctx.save();
  ctx.shadowColor = '#6ff3ff';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#aef9ff';
  for (const bullet of game.bullets) {
    ctx.fillRect(bullet.x - 2, bullet.y - 12, 4, 16);
  }
  ctx.restore();

  for (const enemy of game.enemies) drawEnemy(ctx, enemy);

  if (!(game.invuln > 0 && Math.floor(game.invuln * 18) % 2 === 0)) {
    drawPlayer(ctx, game.playerX);
  }

  for (const particle of game.particles) {
    ctx.globalAlpha = clamp(particle.life / particle.maxLife, 0, 1);
    ctx.fillStyle = particle.color;
    ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
  }
  ctx.globalAlpha = 1;

  if (game.flash > 0) {
    ctx.fillStyle = `rgba(255, 90, 216, ${Math.min(0.32, game.flash * 0.75).toFixed(3)})`;
    ctx.fillRect(-40, -40, W + 80, H + 80);
  }
  ctx.restore();
}
