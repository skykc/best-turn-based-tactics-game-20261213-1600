// Procedural WebAudio: no files, no network. Short synthesized blips for
// select / move / hit / crit / heal / turn, created on first user gesture.
let ac = null;
function ctx() {
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { ac = null; } }
  if (ac && ac.state === 'suspended') ac.resume();
  return ac;
}
function tone(freq, dur, type = 'sine', gain = 0.08, slide = 0) {
  const a = ctx(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.value = freq;
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), a.currentTime + dur);
  g.gain.setValueAtTime(gain, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
  o.connect(g).connect(a.destination);
  o.start(); o.stop(a.currentTime + dur);
}
export const sfx = {
  select() { tone(660, 0.07, 'triangle', 0.05); },
  move() { tone(330, 0.12, 'sine', 0.05, 120); },
  shoot() { tone(880, 0.16, 'sawtooth', 0.06, -620); },
  hit() { tone(160, 0.18, 'square', 0.07, -80); },
  crit() { tone(1180, 0.22, 'sawtooth', 0.08, -500); tone(590, 0.3, 'triangle', 0.06); },
  heal() { tone(523, 0.25, 'sine', 0.06, 260); },
  turn() { tone(440, 0.14, 'triangle', 0.06); tone(587, 0.18, 'triangle', 0.05); },
  win() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.3, 'triangle', 0.07), i * 130)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => setTimeout(() => tone(f, 0.35, 'sine', 0.07), i * 160)); },
};
