import { useState } from 'preact/hooks';
import { progress } from '../../state/progress';
import { finishChallenge } from '../../state/session';
import { MathPad } from '../MathPad';

const SECONDS = 120;
const RECENT_RUNS = 6;

export function ChallengeSheet() {
  const [result, setResult] = useState<number>();
  const runs = progress.value.sprintRuns.map(({ solved }) => solved);

  if (result === undefined) {
    return (
      <>
        <h2>Sfida da 120 secondi</h2>
        <MathPad
          seconds={SECONDS}
          onEnd={({ solved }) => {
            finishChallenge(solved);
            setResult(solved);
          }}
        />
      </>
    );
  }
  return (
    <>
      <h2>{result} risolti</h2>
      <p>Il tuo record è {Math.max(0, ...runs)}.</p>
      {runs.length > 1 && <p>Ultimi tentativi: {runs.slice(-RECENT_RUNS).join(', ')}.</p>}
      <button type="button" class="primary" onClick={() => setResult(undefined)}>
        Ancora una
      </button>
    </>
  );
}
