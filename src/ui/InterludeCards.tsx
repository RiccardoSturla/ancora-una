import { useState } from 'preact/hooks';
import { dueTomorrow } from '../core/feed';
import { dayStreak, today } from '../core/progress';
import { getTopic, topics } from '../state/catalog';
import { progress } from '../state/progress';
import { activeSeconds, type FeedItem, learned } from '../state/session';
import { CardFrame } from './CardFrame';
import { count } from './format';
import { scrollToNext } from './scroll';

export function UnitOpenedCard({ item }: { item: FeedItem & { kind: 'unit-opened' } }) {
  const topic = getTopic(item.topicId);
  if (topic.mode !== 'path') return null;
  const unit = topic.units[item.unitIndex];
  const previous = topic.units[item.unitIndex - 1];
  if (!unit || !previous) return null;
  return (
    <CardFrame color="#ffd21f" ink="#2b1d00" picture="star" seed={unit.id} label="Nuova unità" done>
      <p class="card-topic">{topic.name}</p>
      <h2>
        Unità {item.unitIndex + 1}: {unit.title}
      </h2>
      <p>
        Ti ricordi «{previous.title}», quindi si va avanti. Adesso impari a: {unit.goal.toLowerCase()}.
      </p>
    </CardFrame>
  );
}

export function CheckpointCard({ item }: { item: FeedItem & { kind: 'checkpoint' } }) {
  const [closing, setClosing] = useState(false);
  const now = Date.now();
  const day = today(progress.value, now);
  const minutes = Math.max(1, Math.round(activeSeconds.value / 60));
  const tomorrow = dueTomorrow(topics.value, progress.value, now);
  const streak = dayStreak(progress.value, now);

  return (
    <CardFrame
      color="#17140f"
      ink="#ffffff"
      picture="shapes"
      seed={String(item.key)}
      label="Pausa"
      done={!closing}
    >
      {closing ? (
        <>
          <h2>A domani</h2>
          <p>
            {tomorrow > 0
              ? `Domani, tra una novità e l’altra, ${count(tomorrow, 'domanda', 'domande')} su ciò che hai letto.`
              : 'I progressi sono salvati su questo dispositivo.'}
          </p>
          <p>Puoi chiudere l’app.</p>
        </>
      ) : (
        <>
          <h2>{count(minutes, 'minuto speso', 'minuti spesi')} bene</h2>
          {day.answered > 0 && (
            <p>
              Oggi {count(day.correct, 'risposta giusta', 'risposte giuste')} su {day.answered}
              {streak > 1 && `, ${streak} giorni di fila`}.
            </p>
          )}
          {learned.value.length > 0 && (
            <ul class="learned">
              {learned.value.slice(-4).map((title) => (
                <li key={title}>{title}</li>
              ))}
            </ul>
          )}
          <button type="button" class="secondary" onClick={scrollToNext}>
            Ancora {count(progress.value.settings.sessionMinutes, 'minuto', 'minuti')}
          </button>
          <button type="button" class="outline" onClick={() => setClosing(true)}>
            Per oggi basta
          </button>
        </>
      )}
    </CardFrame>
  );
}
