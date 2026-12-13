// Floating damage numbers and ember particles: the feel layer. Numbers rise
// and fade; embers drift up from the vents and the city beyond the walls.
import { font } from '../data/palette.js';
import { tileCenter, VW, VH } from './layout.js';
export function drawFx(ctx, game, dt) {
  // Ambient embers.
  if (game.particles.length < 70 && Math.random() < 0.5) {
    game.particles.push({ x: Math.random() * VW, y: VH - 30, vx: (Math.random() - 0.5) * 12, vy: -18 - Math.random() * 26, t: 0, life: 3 + Math.random() * 3 });
  }
  game.particles = game.particles.filter((p) => (p.t += dt) < p.life);
  for (const p of game.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt;
    ctx.fillStyle = `rgba(255,${140 + Math.floor(Math.random() * 60)},60,${0.55 * (1 - p.t / p.life)})`;
    ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, 7); ctx.fill();
  }
  game.floaters = game.floaters.filter((f) => (f.t += dt) < 1.4);
  for (const f of game.floaters) {
    const [cx, cy] = tileCenter(f.x, f.y);
    ctx.font = font(24, 900); ctx.textAlign = 'center';
    ctx.globalAlpha = Math.max(0, 1 - f.t / 1.4);
    ctx.fillStyle = '#000'; ctx.fillText(f.text, cx + 2, cy - 26 - f.t * 34 + 2);
    ctx.fillStyle = f.color; ctx.fillText(f.text, cx, cy - 26 - f.t * 34);
    ctx.globalAlpha = 1;
  }
}
