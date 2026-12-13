// Ashfall Ledger bootstrap: canvas scaling, input wiring, animation loop,
// and the ?shot= states the screenshots are rendered from.
import { newCampaign, startChapter } from './core/state.js';
import { render } from './ui/render.js';
import { VW, VH } from './ui/layout.js';
import { handleClick, handleKey } from './input/input.js';
import { SHOTS } from './shots/scenarios.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 1);
const shot = params.get('shot');
let game;
if (shot && SHOTS[shot]) {
  game = SHOTS[shot](seed);
} else {
  game = newCampaign((Math.random() * 1e9) | 0);
  startChapter(game, 0); // board behind the title, so the game shows itself
  game.screen = 'title';
}
function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = VW * dpr;
  canvas.height = VH * dpr;
}
resize();
addEventListener('resize', resize);
function toStage(ev) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / VW, rect.height / VH);
  const ox = (rect.width - VW * scale) / 2;
  const oy = (rect.height - VH * scale) / 2;
  return [(ev.clientX - rect.left - ox) / scale, (ev.clientY - rect.top - oy) / scale];
}
canvas.addEventListener('pointerdown', (ev) => {
  const [x, y] = toStage(ev);
  handleClick(game, x, y);
});
addEventListener('keydown', (ev) => {
  if (['Tab', ' '].includes(ev.key)) ev.preventDefault();
  handleKey(game, ev.key);
});
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / VW, rect.height / VH) * (canvas.width / rect.width);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#0d0a08';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, (canvas.width - VW * scale) / 2, (canvas.height - VH * scale) / 2);
  render(ctx, game, shot ? 0 : dt);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
