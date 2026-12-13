// Fixed 1280x720 stage, scaled to the window. Board left, command panel
// right, turn-order strip under the title bar, scale strip along the bottom.
export const VW = 1280;
export const VH = 720;
export const TILE = 56;
export const BOARD_X = 16;
export const BOARD_Y = 100;
export const PANEL_X = 816;
export const PANEL_W = 448;
export function tileCenter(x, y) {
  return [BOARD_X + x * TILE + TILE / 2, BOARD_Y + y * TILE + TILE / 2];
}
export function tileAt(px, py) {
  const x = Math.floor((px - BOARD_X) / TILE);
  const y = Math.floor((py - BOARD_Y) / TILE);
  return x >= 0 && y >= 0 && x < 14 && y < 10 ? { x, y } : null;
}
export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
