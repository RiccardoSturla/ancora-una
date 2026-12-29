import { useEffect, useRef, useState } from 'preact/hooks';
import { createProblem } from '../core/arithmetic';

interface MathPadProps {
  /** Stops after this many right answers. */
  problems?: number;
  /** Stops after this many seconds. */
  seconds?: number;
  onEnd: (result: { solved: number; seconds: number }) => void;
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Canc', '0'];
const MAX_DIGITS = 5;

export function MathPad({ problems, seconds, onEnd }: MathPadProps) {
  const [problem, setProblem] = useState(() => createProblem());
  const [typed, setTyped] = useState('');
  const [solved, setSolved] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const startedAt = useRef(performance.now());
  const ended = useRef(false);

  const secondsSinceStart = () => (performance.now() - startedAt.current) / 1000;
  const end = (total: number) => {
    if (ended.current) return;
    ended.current = true;
    onEnd({ solved: total, seconds: secondsSinceStart() });
  };

  const press = (key: string) => {
    if (ended.current) return;
    if (key === 'Canc') return setTyped('');
    const next = (typed + key).slice(0, MAX_DIGITS);
    if (Number(next) !== problem.answer) return setTyped(next);
    const total = solved + 1;
    navigator.vibrate?.(10);
    setTyped('');
    setSolved(total);
    setProblem(createProblem());
    if (total === problems) end(total);
  };

  // The timer and the keyboard need the latest state without being set up again at every key.
  const latest = useRef({ press, end, solved });
  latest.current = { press, end, solved };

  useEffect(() => {
    const timer = setInterval(() => {
      const now = secondsSinceStart();
      setElapsed(now);
      if (seconds !== undefined && now >= seconds) latest.current.end(latest.current.solved);
    }, 200);
    const onKeyDown = (event: KeyboardEvent) => {
      if (/^\d$/.test(event.key)) latest.current.press(event.key);
      if (event.key === 'Backspace') latest.current.press('Canc');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearInterval(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [seconds]);

  return (
    <div class="math">
      <div class="math-status">
        <span>{problems ? `${Math.min(solved + 1, problems)} di ${problems}` : `${solved} risolti`}</span>
        <span>{seconds ? Math.max(0, Math.ceil(seconds - elapsed)) : Math.floor(elapsed)} s</span>
      </div>
      <div class="math-problem">{problem.text}</div>
      <output class="math-answer">{typed}</output>
      <div class="math-keys">
        {KEYS.map((key) => (
          <button key={key} type="button" onClick={() => press(key)}>
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}
