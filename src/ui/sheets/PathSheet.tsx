import { Fragment } from 'preact';
import { isPassed, lastOpenUnit, rememberedCount } from '../../core/path';
import { updateTopic } from '../../core/progress';
import { getTopic } from '../../state/catalog';
import { commit, progress } from '../../state/progress';
import { refreshUpcoming } from '../../state/session';
import { Chip } from '../primitives';

export function PathSheet({ topicId }: { topicId: string }) {
  const topic = getTopic(topicId);
  if (topic.mode !== 'path') return null;
  const start = progress.value.topics[topic.id]?.startUnit ?? 0;
  const open = lastOpenUnit(progress.value, topic);

  const startFrom = (index: number) => {
    commit(updateTopic(progress.value, topic.id, { startUnit: index }));
    refreshUpcoming();
  };

  return (
    <>
      <h2>{topic.name}</h2>
      <p>
        Un’unità si apre quando ricordi quasi tutta la precedente. Se qualcosa lo sai già, parti da più
        avanti.
      </p>
      <ol class="path" style={{ '--card': topic.color }}>
        {topic.units.map((unit, index) => {
          const remembered = rememberedCount(progress.value, unit);
          const reachable = index >= start && index <= open;
          const status = isPassed(progress.value, unit) ? 'done' : reachable ? 'open' : 'locked';
          return (
            <Fragment key={unit.id}>
              {unit.level && <li class="level">{unit.level}</li>}
              <li class={`unit unit-${status}`} aria-current={index === open ? 'step' : undefined}>
                <span class="unit-number">{index + 1}</span>
                <div>
                  <strong>{unit.title}</strong>
                  <p>{unit.goal}</p>
                  <progress value={remembered} max={unit.concepts.length} aria-label="Concetti ricordati" />
                  <small>
                    {remembered} su {unit.concepts.length}
                  </small>
                  {!reachable && status !== 'done' && (
                    <Chip onClick={() => startFrom(index)}>Inizia da qui</Chip>
                  )}
                </div>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </>
  );
}
