// Ambient ember drone: two detuned oscillators through a slow filter,
// started on first gesture, toggled with M. No files, no network.
let nodes = null;
export function toggleMusic() {
  if (nodes) {
    nodes.gain.gain.linearRampToValueAtTime(0, nodes.ac.currentTime + 0.4);
    const old = nodes; nodes = null;
    setTimeout(() => old.ac.close(), 500);
    return false;
  }
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const gain = ac.createGain(); gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.035, ac.currentTime + 1.2);
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 420;
    for (const f of [110, 164.8, 220]) {
      const o = ac.createOscillator();
      o.type = 'triangle'; o.frequency.value = f;
      o.connect(filter); o.start();
    }
    const lfo = ac.createOscillator(); lfo.frequency.value = 0.07;
    const lfoGain = ac.createGain(); lfoGain.gain.value = 160;
    lfo.connect(lfoGain).connect(filter.frequency); lfo.start();
    filter.connect(gain).connect(ac.destination);
    nodes = { ac, gain };
    return true;
  } catch { return false; }
}
