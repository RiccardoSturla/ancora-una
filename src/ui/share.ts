import type { Concept } from '../content/types';
import { showToast } from '../state/feedback';

function questionAbout({ lesson, exercises: [exercise] }: Concept): string {
  const card = lesson
    ? `${lesson.title}\n${lesson.body}\n${lesson.example?.text ?? ''}`.trim()
    : `${exercise.prompt}\n${exercise.why}`;
  return `Spiegami meglio questa cosa, con un esempio concreto:\n\n${card}`;
}

/** Hands the card to another app, such as an AI assistant. On desktop it falls back to the clipboard. */
export async function askAbout(concept: Concept): Promise<void> {
  const text = questionAbout(concept);
  try {
    if (navigator.share) {
      await navigator.share({ text });
    } else {
      await navigator.clipboard.writeText(text);
      showToast('Domanda copiata: incollala dove vuoi');
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return;
    showToast('Non riesco a condividere questa carta');
  }
}
