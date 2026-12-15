// Tiny WebAudio synth: every sound is generated, no audio files, no network.
let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16, slideTo = null) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

// A bright two-note chime; pitch climbs with the streak so combos feel earned.
export function playFound(streak) {
  const base = 660 * Math.pow(1.059, Math.min(streak, 8));
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
  tone(base * 2, 0.14, 0.18, 'triangle', 0.08);
}

export function playWrong() {
  tone(220, 0, 0.2, 'square', 0.07, 140);
  tone(147, 0.02, 0.24, 'triangle', 0.12, 98);
}

export function playHint() {
  tone(1180, 0, 0.14, 'sine', 0.1, 1560);
  tone(1560, 0.12, 0.2, 'sine', 0.09);
}

export function playClick() { tone(520, 0, 0.07, 'triangle', 0.08); }

export function playLevelClear() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle', 0.15));
  tone(1319, 0.46, 0.45, 'sine', 0.12);
}

export function playTimeUp() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, 'triangle', 0.13));
}

export function playTick() { tone(980, 0, 0.05, 'square', 0.035); }
