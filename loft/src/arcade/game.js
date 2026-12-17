import { W, H, PLAYER_Y, PLAYER_MIN_X, PLAYER_MAX_X, clamp } from './data.js';

export function generateStars() {
  const stars = [];
  for (let i = 0; i < 90; i++) {
    stars.push({
      x: Math.random() * W,
      y: Math.random() * H,
      z: 0.3 + Math.random() * 0.9,
      size: Math.random() < 0.22 ? 2 : 1
    });
  }
  return stars;
}

export function createGame() {
  return {
    playerX: W / 2,
    bullets: [],
    enemies: [],
    particles: [],
    stars: generateStars(),
    score: 0,
    lives: 3,
    pulse: 1,
    invuln: 0,
    time: 0,
    spawnTimer: 0.45,
    bigTimer: 7.5,
    fireTimer: 0.15,
    shake: 0,
    flash: 0,
    running: true
  };
}

export function burst(game, x, y, color, amount) {
  for (let i = 0; i < amount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 190;
    game.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.35 + Math.random() * 0.45,
      maxLife: 0.8,
      size: 2 + Math.random() * 4,
      color
    });
  }
}

export function spawnSmall(game) {
  const x = 50 + Math.random() * (W - 100);
  game.enemies.push({
    type: 'bug',
    x,
    y: -26,
    vx: (Math.random() - 0.5) * 52,
    vy: 88 + Math.random() * 54 + Math.min(70, game.time * 0.6),
    r: 17,
    hp: 1,
    points: 10,
    phase: Math.random() * Math.PI * 2,
    color: Math.random() < 0.34 ? '#9d7bff' : '#ff5ad8'
  });
}

export function spawnBig(game) {
  const x = 80 + Math.random() * (W - 160);
  game.enemies.push({
    type: 'big',
    x,
    y: -46,
    vx: (Math.random() - 0.5) * 34,
    vy: 52 + Math.min(42, game.time * 0.3),
    r: 29,
    hp: 3,
    maxHp: 3,
    points: 30,
    phase: Math.random() * Math.PI * 2,
    color: '#ffbf76'
  });
}

export function activatePulse(game) {
  if (!game || game.pulse <= 0) {
    return false;
  }
  game.pulse -= 1;
  game.flash = 0.32;
  game.shake = 0.16;
  const targets = game.enemies.slice();
  game.enemies.length = 0;
  for (const enemy of targets) {
    burst(game, enemy.x, enemy.y, enemy.color, 16);
    game.score += enemy.points;
  }
  return true;
}

function updateEnemies(game, dt, actions) {
  for (let i = game.enemies.length - 1; i >= 0; i--) {
    const enemy = game.enemies[i];
    if (!game.running) return;
    enemy.x += enemy.vx * dt;
    enemy.y += enemy.vy * dt;
    enemy.phase += dt * 3.2;
    if (enemy.x < enemy.r + 8) { enemy.x = enemy.r + 8; enemy.vx = Math.abs(enemy.vx); }
    if (enemy.x > W - enemy.r - 8) { enemy.x = W - enemy.r - 8; enemy.vx = -Math.abs(enemy.vx); }

    if (enemy.y > H + 34) {
      game.enemies.splice(i, 1);
      actions.damagePlayer('leak');
      if (!game.running) return;
      continue;
    }

    if (game.invuln <= 0 && Math.hypot(enemy.x - game.playerX, enemy.y - PLAYER_Y) < enemy.r + 15) {
      game.enemies.splice(i, 1);
      burst(game, enemy.x, enemy.y, enemy.color, 14);
      actions.damagePlayer('collision');
      if (!game.running) return;
      continue;
    }

    for (let j = game.bullets.length - 1; j >= 0; j--) {
      const bullet = game.bullets[j];
      if (Math.hypot(bullet.x - enemy.x, bullet.y - enemy.y) >= enemy.r + 4) continue;
      game.bullets.splice(j, 1);
      enemy.hp -= 1;
      if (enemy.hp <= 0) {
        burst(game, enemy.x, enemy.y, enemy.color, 15);
        game.enemies.splice(i, 1);
        actions.addScore(enemy.points);
      } else {
        burst(game, bullet.x, bullet.y, '#f4ecdd', 3);
      }
      break;
    }
  }
}

export function updateGame(game, dt, input, actions) {
  if (!game || !game.running) return;
  game.time += dt;
  game.invuln = Math.max(0, game.invuln - dt);
  game.shake = Math.max(0, game.shake - dt * 2.6);
  game.flash = Math.max(0, game.flash - dt * 2.4);

  const speed = 560;
  let dir = 0;
  if (input.left) dir -= 1;
  if (input.right) dir += 1;
  if (dir !== 0) game.playerX += dir * speed * dt;
  if (input.pointerActive && input.pointerTarget !== null) {
    const diff = input.pointerTarget - game.playerX;
    const step = speed * 1.35 * dt;
    game.playerX += clamp(diff, -step, step);
  }
  game.playerX = clamp(game.playerX, PLAYER_MIN_X, PLAYER_MAX_X);

  game.fireTimer -= dt;
  if (game.fireTimer <= 0) {
    game.bullets.push({ x: game.playerX - 6, y: PLAYER_Y - 22, vy: -820 });
    game.bullets.push({ x: game.playerX + 6, y: PLAYER_Y - 22, vy: -820 });
    game.fireTimer = 0.14;
  }

  for (let i = game.bullets.length - 1; i >= 0; i--) {
    const bullet = game.bullets[i];
    bullet.y += bullet.vy * dt;
    if (bullet.y < -20) game.bullets.splice(i, 1);
  }

  game.spawnTimer -= dt;
  if (game.spawnTimer <= 0) {
    spawnSmall(game);
    game.spawnTimer = Math.max(0.34, 0.86 - game.time * 0.0045);
  }
  game.bigTimer -= dt;
  if (game.time > 6 && game.bigTimer <= 0) {
    spawnBig(game);
    game.bigTimer = 10 + Math.random() * 4;
  }

  updateEnemies(game, dt, actions);

  for (let i = game.particles.length - 1; i >= 0; i--) {
    const particle = game.particles[i];
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.vy += 160 * dt;
    particle.life -= dt;
    if (particle.life <= 0) game.particles.splice(i, 1);
  }

  for (const star of game.stars) {
    star.y += (star.z * 58 + 18) * dt;
    if (star.y > H + 4) {
      star.y = -4;
      star.x = Math.random() * W;
    }
  }
}
