import { useState } from 'preact/hooks';
import { getTopic } from '../state/catalog';
import { progress } from '../state/progress';
import { type FeedItem, finishSprint } from '../state/session';
import { sheet } from '../state/sheets';
import { CardFrame } from './CardFrame';
import { formatSeconds } from './format';
import { MathPad } from './MathPad';

const PROBLEMS = 5;

export function SprintCard({ item, active }: { item: FeedItem & { kind: 'sprint' }; active: boolean }) {
  const topic = getTopic(item.topicId);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{ seconds: number; isRecord: boolean }>();
  const playing = running && active;

  const openChallenge = () => {
    sheet.value = { name: 'challenge' };
  };

  return (
    <CardFrame
      color={topic.color}
      ink={topic.ink}
      picture={topic.art}
      seed={String(item.key)}
      label="Cinque calcoli a tempo"
      exercise
      collapsed={playing}
      done={result !== undefined}
    >
      <p class="card-topic">{topic.name}</p>
      {playing ? (
        <MathPad
          problems={PROBLEMS}
          onEnd={({ seconds }) => {
            setRunning(false);
            setResult({ seconds, isRecord: finishSprint(seconds) });
          }}
        />
      ) : result ? (
        <>
          <h2>{formatSeconds(result.seconds)} secondi</h2>
          <p>
            {result.isRecord
              ? 'È il tuo nuovo record sui cinque calcoli.'
              : `Il tuo record sui cinque calcoli è ${formatSeconds(progress.value.fastestSprint ?? 0)}.`}
          </p>
          <button type="button" class="primary" onClick={openChallenge}>
            Sfida da 120 secondi
          </button>
        </>
      ) : (
        <>
          <h2>Cinque calcoli, più veloce che puoi</h2>
          <button type="button" class="primary" onClick={() => setRunning(true)}>
            Via
          </button>
          <button type="button" class="secondary" onClick={openChallenge}>
            Sfida da 120 secondi
          </button>
        </>
      )}
    </CardFrame>
  );
}
