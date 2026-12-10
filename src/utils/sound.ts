let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', delay = 0, gainPeak = 0.08) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playRevealSound(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0.12, 'triangle', 0, 0.07);
  playTone(659.25, 0.16, 'triangle', 0.06, 0.07);
}

export function playHintSound(muted: boolean) {
  if (muted) return;
  playTone(587.33, 0.12, 'sine', 0, 0.06);
}

export function playCorrectSound(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0.14, 'triangle', 0, 0.08);
  playTone(659.25, 0.14, 'triangle', 0.08, 0.08);
  playTone(783.99, 0.24, 'triangle', 0.16, 0.09);
}

export function playWrongSound(muted: boolean) {
  if (muted) return;
  playTone(311.13, 0.16, 'sawtooth', 0, 0.045);
  playTone(261.63, 0.22, 'sawtooth', 0.11, 0.045);
}

export function playFinishSound(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0.14, 'triangle', 0, 0.08);
  playTone(659.25, 0.14, 'triangle', 0.09, 0.08);
  playTone(783.99, 0.16, 'triangle', 0.18, 0.08);
  playTone(1046.5, 0.34, 'triangle', 0.27, 0.09);
}

export function playCountdownTick(muted: boolean) {
  if (muted) return;
  playTone(440, 0.1, 'sine', 0, 0.06);
}

export function playCountdownGo(muted: boolean) {
  if (muted) return;
  playTone(659.25, 0.12, 'triangle', 0, 0.08);
  playTone(880, 0.22, 'triangle', 0.08, 0.09);
}
