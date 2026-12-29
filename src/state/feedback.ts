import { signal } from '@preact/signals';
import { progress } from './progress';

export interface Burst {
  id: number;
  text: string;
  pieces: number;
}

export const burst = signal<Burst | undefined>(undefined);
export const toast = signal<string | undefined>(undefined);

const BURST_MS = 950;
const TOAST_MS = 2600;
let burstId = 0;
let burstTimer = 0;
let toastTimer = 0;

export function showBurst(text: string, pieces: number): void {
  burst.value = { id: ++burstId, text, pieces };
  clearTimeout(burstTimer);
  burstTimer = window.setTimeout(() => {
    burst.value = undefined;
  }, BURST_MS);
}

export function showToast(text: string): void {
  toast.value = text;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.value = undefined;
  }, TOAST_MS);
}

let audio: AudioContext | undefined;

/** A short chord that rises with the combo, or a low note for a wrong answer. */
export function playAnswerSound(correct: boolean, combo: number): void {
  if (!progress.value.settings.sound) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') void audio.resume();
  const base = correct ? 392 * 2 ** (Math.min(combo, 12) / 6) : 150;
  const intervals = correct ? [1, 1.26, 1.5] : [1];
  for (const [index, interval] of intervals.entries()) {
    const start = audio.currentTime + index * 0.07;
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = correct ? 'triangle' : 'sine';
    oscillator.frequency.value = base * interval;
    gain.gain.setValueAtTime(0.16, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.24);
  }
}

export const vibrate = (correct: boolean): void => {
  navigator.vibrate?.(correct ? 18 : [40, 40, 40]);
};
