// AnatoGrok - Sonidos sutiles generados con Web Audio API (sin assets externos)

let ctx: AudioContext | null = null;
let enabled = true;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch {
      return null;
    }
  }
  return ctx;
}

export function setSoundEnabled(v: boolean) {
  enabled = v;
}

export function isSoundEnabled() {
  return enabled;
}

function tone(freq: number, duration: number, type: OscillatorType = "sine", gain = 0.08, when = 0) {
  if (!enabled) return;
  const audio = getCtx();
  if (!audio) return;
  if (audio.state === "suspended") audio.resume();
  const start = audio.currentTime + when;
  const osc = audio.createOscillator();
  const g = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(gain, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(g);
  g.connect(audio.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export const sounds = {
  tick: () => tone(880, 0.06, "square", 0.04),
  tickUrgent: () => tone(1200, 0.08, "square", 0.06),
  countdown: (n: number) => tone(440 + (5 - n) * 80, 0.15, "sine", 0.09),
  go: () => {
    tone(523, 0.12, "sine", 0.1);
    tone(784, 0.2, "sine", 0.1, 0.12);
  },
  correct: () => {
    tone(659, 0.12, "sine", 0.09);
    tone(988, 0.18, "sine", 0.09, 0.1);
  },
  partial: () => {
    tone(523, 0.1, "triangle", 0.08);
    tone(659, 0.12, "triangle", 0.07, 0.1);
  },
  incorrect: () => {
    tone(330, 0.16, "sawtooth", 0.07);
    tone(220, 0.22, "sawtooth", 0.06, 0.12);
  },
  click: () => tone(660, 0.04, "square", 0.035),
  next: () => tone(740, 0.07, "sine", 0.05),
  finish: () => {
    tone(523, 0.14, "sine", 0.1);
    tone(659, 0.14, "sine", 0.1, 0.12);
    tone(784, 0.14, "sine", 0.1, 0.24);
    tone(1047, 0.28, "sine", 0.1, 0.36);
  },
};
