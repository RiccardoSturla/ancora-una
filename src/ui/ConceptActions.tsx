import type { Concept, Topic } from '../content/types';
import { progress } from '../state/progress';
import { toggleSaved } from '../state/session';
import { findVoice, speak } from '../state/speech';
import { Icon } from './primitives';
import { askAbout } from './share';

interface ConceptActionsProps {
  topic: Topic;
  concept: Concept;
  /** Sentence to listen to, once it no longer gives the answer away. */
  say?: string | undefined;
  /** Hidden until an exercise is answered, because the question contains the solution. */
  canAsk: boolean;
}

export function ConceptActions({ topic, concept, say, canAsk }: ConceptActionsProps) {
  const saved = progress.value.concepts[concept.id]?.savedAt !== undefined;
  const voice = topic.speech && say ? findVoice(topic.speech) : undefined;
  return (
    <>
      <button
        type="button"
        class={saved ? 'on' : ''}
        aria-pressed={saved}
        aria-label="Salva"
        onClick={() => toggleSaved(concept.id)}
      >
        <Icon name="save" />
      </button>
      {canAsk && (
        <button type="button" onClick={() => askAbout(concept)}>
          <Icon name="ask" />
          Chiedi
        </button>
      )}
      {voice && say && (
        <button type="button" onClick={() => speak(say, voice)}>
          <Icon name="listen" />
          {voice.lang.toLowerCase().endsWith('br') ? 'Ascolta (voce brasiliana)' : 'Ascolta'}
        </button>
      )}
    </>
  );
}
