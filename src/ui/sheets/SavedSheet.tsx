import { findConcept } from '../../state/catalog';
import { progress } from '../../state/progress';

export function SavedSheet() {
  const saved = Object.entries(progress.value.concepts)
    .flatMap(([id, { savedAt }]) => {
      const concept = findConcept(id);
      return concept && savedAt !== undefined ? [{ concept, savedAt }] : [];
    })
    .sort((a, b) => b.savedAt - a.savedAt);
  return (
    <>
      <h2>Carte salvate</h2>
      {saved.length === 0 && <p>Tocca il segnalibro su una carta per ritrovarla qui.</p>}
      {saved.map(({ concept: { id, lesson, exercises } }) => (
        <details key={id}>
          <summary>{lesson?.title ?? exercises[0].prompt}</summary>
          <p>{lesson?.body ?? exercises[0].why}</p>
          {lesson?.source && (
            <a href={lesson.source} target="_blank" rel="noopener noreferrer">
              Leggi la fonte
            </a>
          )}
        </details>
      ))}
    </>
  );
}
