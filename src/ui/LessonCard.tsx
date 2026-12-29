import { useEffect, useState } from 'preact/hooks';
import { getConcept, getTopic } from '../content';
import { type FeedItem, markRead } from '../state/session';
import { CardFrame } from './CardFrame';
import { ConceptActions } from './ConceptActions';
import { formatDate } from './format';

/** Shorter stays count as scrolling past. */
const READ_MS = 3500;

export function LessonCard({ item, active }: { item: FeedItem & { kind: 'lesson' }; active: boolean }) {
  const topic = getTopic(item.topicId);
  const concept = getConcept(item.conceptId);
  const [read, setRead] = useState(false);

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
      <p>{lesson.body}</p>
      {lesson.source && (
        <a href={lesson.source} target="_blank" rel="noopener noreferrer">
          Leggi la fonte
        </a>
      )}
    </CardFrame>
  );
}
