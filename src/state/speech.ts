import { signal } from '@preact/signals';

const voices = signal<readonly SpeechSynthesisVoice[]>([]);

const synthesis = 'speechSynthesis' in window ? window.speechSynthesis : undefined;
const loadVoices = () => {
  voices.value = synthesis?.getVoices() ?? [];
};
loadVoices();
synthesis?.addEventListener?.('voiceschanged', loadVoices);

/** Exact regional voice first, then any voice of the same language. Android writes pt_PT. */
export function findVoice(language: string): SpeechSynthesisVoice | undefined {
  const tag = (voice: SpeechSynthesisVoice) => voice.lang.replace('_', '-').toLowerCase();
  const wanted = language.toLowerCase();
  const base = wanted.split('-')[0] ?? wanted;
  return (
    voices.value.find((voice) => tag(voice) === wanted) ??
    voices.value.find((voice) => tag(voice).split('-')[0] === base)
  );
}

export function speak(text: string, voice: SpeechSynthesisVoice): void {
  if (!synthesis) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.rate = 0.9;
  synthesis.cancel();
  synthesis.speak(utterance);
}
