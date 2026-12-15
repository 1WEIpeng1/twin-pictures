// audio.js — tiny WebAudio synth: no asset files. Sounds are created on
// first user gesture; everything degrades silently if audio is blocked.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensure() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch { ctx = null; }
  return ctx;
}

function tone(freq, at, dur, type, gain) {
  const ac = ensure();
  if (!ac || muted) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain || 0.12, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export const sfx = {
  click() { tone(660, 0, 0.07, 'triangle', 0.06); },
  found(combo) {
    const base = 523 * Math.pow(1.059, Math.min(combo || 1, 8));
    tone(base, 0, 0.16, 'sine', 0.14);
    tone(base * 1.5, 0.07, 0.2, 'sine', 0.12);
  },
  wrong() { tone(160, 0, 0.22, 'sawtooth', 0.07); tone(120, 0.05, 0.24, 'sawtooth', 0.06); },
  hint() { tone(880, 0, 0.12, 'sine', 0.1); tone(1175, 0.1, 0.16, 'sine', 0.1); },
  tick() { tone(1050, 0, 0.05, 'square', 0.035); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.34, 'triangle', 0.14)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.34, 'triangle', 0.12)); },
};
