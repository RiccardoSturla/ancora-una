import { useEffect, useState } from 'preact/hooks';
import { getConcept, getTopic } from '../state/catalog';
import { type FeedItem, markRead, skipKnown } from '../state/session';
import { CardFrame } from './CardFrame';
import { ConceptActions } from './ConceptActions';
import { formatDate } from './format';
import { scrollToNext } from './scroll';

/** Shorter stays count as scrolling past. */
const READ_MS = 3500;

export function LessonCard({ item, active }: { item: FeedItem & { kind: 'lesson' }; active: boolean }) {
  const topic = getTopic(item.topicId);
  const concept = getConcept(item.conceptId);
  const [read, setRead] = useState(false);
  const [known, setKnown] = useState(false);

  useEffect(() => {
    if (!active || read) return;
    const timer = setTimeout(() => {
      setRead(true);
      markRead(item);
    }, READ_MS);
    return () => clearTimeout(timer);
  }, [active, read, item]);

  const { lesson, date } = concept;
  if (!lesson) return null;
  return (
    <CardFrame
      color={topic.color}
      ink={topic.ink}
      picture={topic.art}
      seed={concept.id}
      label={lesson.title}
      done={read}
      actions={<ConceptActions topic={topic} concept={concept} say={lesson.say} canAsk />}
    >
      <p class="card-topic">
        {topic.name}
        {date && <time dateTime={date}>{formatDate(date)}</time>}
      </p>
      <h2>{lesson.title}</h2>
      <p class="lesson-body">{lesson.body}</p>
      {lesson.example && (
        <p class="example">
          <strong>{lesson.example.text}</strong>
          {lesson.example.meaning}
        </p>
      )}
      {lesson.table && (
        <dl class="forms">
          {lesson.table.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {topic.mode === 'path' && !known && (
        <button
          type="button"
          class="outline"
          onClick={() => {
            setRead(true);
            setKnown(true);
            skipKnown(item);
            scrollToNext();
          }}
        >
          Lo so già
        </button>
      )}
      {lesson.source && (
        <a href={lesson.source} target="_blank" rel="noopener noreferrer">
          Leggi la fonte
        </a>
      )}
    </CardFrame>
  );
}
