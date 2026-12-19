/**
 * Subtle, optional music-box Web Audio chimes triggered only after user interaction.
 */

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  frequency: number,
  duration: number,
  volume: number,
  delay = 0,
  type: OscillatorType = 'sine'
): void {
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playSoftChime(enabled: boolean, variant: 'page' | 'star' | 'heart' | 'unlock' | 'celebrate' | 'card'): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    switch (variant) {
      case 'page':
        playTone(ctx, 392, 0.28, 0.035, 0, 'sine');
        playTone(ctx, 493.88, 0.34, 0.022, 0.06, 'sine');
        break;
      case 'card':
        playTone(ctx, 523.25, 0.3, 0.032, 0, 'triangle');
        playTone(ctx, 659.25, 0.36, 0.024, 0.05, 'sine');
        break;
      case 'star':
        playTone(ctx, 783.99, 0.55, 0.04, 0, 'sine');
        playTone(ctx, 1046.5, 0.65, 0.026, 0.06, 'sine');
        break;
      case 'heart':
        playTone(ctx, 587.33, 0.32, 0.04, 0, 'sine');
        playTone(ctx, 880, 0.42, 0.028, 0.07, 'sine');
        break;
      case 'unlock':
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          playTone(ctx, freq, 0.72, 0.038, i * 0.09, 'sine');
        });
        break;
      case 'celebrate':
        [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5].forEach((freq, i) => {
          playTone(ctx, freq, 0.9, 0.032, i * 0.08, 'sine');
        });
        break;
    }
  } catch {
    // Ignore autoplay or Web Audio errors silently.
  }
}
