import { useEffect, useRef, useState } from 'preact/hooks';
import type { Reason } from '../core/feed';
import { getConcept, getTopic } from '../state/catalog';
import { answer, type FeedItem } from '../state/session';
import { CardFrame } from './CardFrame';
import { ConceptActions } from './ConceptActions';
import { ExerciseView, type Outcome } from './exercises';

const REASONS: Record<Reason, string | undefined> = {
  new: undefined,
  check: 'Ti ricordi?',
  review: 'Ripasso',
  practice: 'Allenamento',
};

export function ExerciseCard({ item }: { item: FeedItem & { kind: 'exercise' } }) {
  const topic = getTopic(item.topicId);
  const concept = getConcept(item.conceptId);
  const exercise = concept.exercises[item.exercise] ?? concept.exercises[0];
  const [outcome, setOutcome] = useState<Outcome>();
  const explanation = useRef<HTMLDivElement>(null);
  const reason = REASONS[item.reason];

  useEffect(() => {
    if (outcome) explanation.current?.scrollIntoView({ block: 'nearest' });
  }, [outcome]);

  const handleAnswer = (result: Outcome) => {
    setOutcome(result);
    answer(item, result.correct, result.exact);
  };

  return (
    <CardFrame
      color={item.golden ? '#ffd21f' : topic.color}
      ink={item.golden ? '#2b1d00' : topic.ink}
      picture={item.golden ? 'star' : topic.art}
      seed={concept.id}
      label={exercise.prompt}
      exercise
      collapsed={outcome !== undefined}
      dense={exercise.type === 'choice' && exercise.passage !== undefined}
      done={outcome !== undefined}
      actions={
        <ConceptActions
          topic={topic}
          concept={concept}
          say={outcome && exercise.say}
          canAsk={outcome !== undefined}
        />
      }
    >
      <p class="card-topic">
        {topic.name}
        {item.golden && <em>Carta d’oro, vale triplo</em>}
        {!item.golden && reason && <em>{reason}</em>}
      </p>
      <ExerciseView exercise={exercise} onAnswer={handleAnswer} />
      {outcome && (
        <div class="explanation" role="status" ref={explanation}>
          <strong>{outcome.correct ? 'Giusto' : 'Non questa volta'}</strong>
          <p>{exercise.why}</p>
          {!outcome.correct && concept.hint && <p class="hint">In altre parole: {concept.hint}</p>}
        </div>
      )}
    </CardFrame>
  );
}
