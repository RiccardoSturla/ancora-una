import type { JSX } from 'preact';
import { useMemo, useState } from 'preact/hooks';
import type {
  ChoiceExercise,
  EstimateExercise,
  Exercise,
  GapExercise,
  MistakeExercise,
  OrderExercise,
} from '../content/types';
import { gradeEstimate, isOrderCorrect } from '../core/grading';
import { shuffle } from '../core/random';
import { formatNumber } from './format';

export interface Outcome {
  correct: boolean;
  exact?: boolean;
}

interface ExerciseProps<T extends Exercise> {
  exercise: T;
  onAnswer: (outcome: Outcome) => void;
}

function Options({ options, onPick }: { options: readonly string[]; onPick: (option: string) => void }) {
  const [picked, setPicked] = useState<string>();
  const shuffled = useMemo(() => shuffle(options), [options]);
  const correct = options[0];
  const state = (option: string) => {
    if (picked === undefined) return '';
    if (option === correct) return 'right';
    return option === picked ? 'wrong' : 'faded';
  };
  return (
    <div class="options">
      {shuffled.map((option) => (
        <button
          key={option}
          type="button"
          class={state(option)}
          disabled={picked !== undefined}
          onClick={() => {
            setPicked(option);
            onPick(option);
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function Choice({ exercise, onAnswer }: ExerciseProps<ChoiceExercise>) {
  return (
    <>
      <h2>{exercise.prompt}</h2>
      <Options
        options={exercise.options}
        onPick={(option) => onAnswer({ correct: option === exercise.options[0] })}
      />
    </>
  );
}

function Gap({ exercise, onAnswer }: ExerciseProps<GapExercise>) {
  const [answered, setAnswered] = useState(false);
  const [before, after] = exercise.text.split('___');
  return (
    <>
      <p class="prompt">{exercise.prompt}</p>
      <h2>
        {before}
        <span class={answered ? 'gap gap-filled' : 'gap'}>{answered ? exercise.options[0] : ''}</span>
        {after}
      </h2>
      <Options
        options={exercise.options}
        onPick={(option) => {
          setAnswered(true);
          onAnswer({ correct: option === exercise.options[0] });
        }}
      />
    </>
  );
}

function Order({ exercise, onAnswer }: ExerciseProps<OrderExercise>) {
  const tiles = useMemo(
    () =>
      shuffle([...exercise.answer.split(' '), ...(exercise.extra ?? [])]).map((word, id) => ({ id, word })),
    [exercise],
  );
  const [placed, setPlaced] = useState<readonly number[]>([]);
  const [outcome, setOutcome] = useState<Outcome>();
  const words = placed.map((id) => tiles[id]?.word ?? '');

  const check = () => {
    const result = { correct: isOrderCorrect(exercise, words) };
    setOutcome(result);
    onAnswer(result);
  };

  return (
    <>
      <h2>{exercise.prompt}</h2>
      <fieldset class="line" disabled={outcome !== undefined}>
        <legend>La tua frase</legend>
        {placed.map((id) => (
          <button
            key={id}
            type="button"
            class="tile"
            onClick={() => setPlaced(placed.filter((other) => other !== id))}
          >
            {tiles[id]?.word}
          </button>
        ))}
      </fieldset>
      {outcome ? (
        <p class="solution">{exercise.answer}</p>
      ) : (
        <>
          <div class="tiles">
            {tiles.map(({ id, word }) => (
              <button
                key={id}
                type="button"
                class="tile"
                disabled={placed.includes(id)}
                onClick={() => setPlaced([...placed, id])}
              >
                {word}
              </button>
            ))}
          </div>
          <button type="button" class="primary" disabled={placed.length === 0} onClick={check}>
            Controlla
          </button>
        </>
      )}
    </>
  );
}

function Mistake({ exercise, onAnswer }: ExerciseProps<MistakeExercise>) {
  const [picked, setPicked] = useState<string>();
  const state = (word: string) => {
    if (picked === undefined) return 'tile';
    if (word === exercise.wrong) return picked === word ? 'tile right' : 'tile wrong';
    return 'tile faded';
  };
  return (
    <>
      <h2>{exercise.prompt}</h2>
      <div class="tiles">
        {exercise.sentence.split(' ').map((word) => (
          <button
            key={word}
            type="button"
            class={state(word)}
            disabled={picked !== undefined}
            onClick={() => {
              setPicked(word);
              onAnswer({ correct: word === exercise.wrong });
            }}
          >
            {word}
          </button>
        ))}
      </div>
      {picked !== undefined && (
        <p class="solution">
          <s>{exercise.wrong}</s> {exercise.fix}
        </p>
      )}
    </>
  );
}

function Estimate({ exercise, onAnswer }: ExerciseProps<EstimateExercise>) {
  const { answer, min, max, step, unit } = exercise;
  const [value, setValue] = useState(min + Math.round((max - min) / 2 / step) * step);
  // The slider starts in the middle, which may be close to the answer: it has to be moved first.
  const [moved, setMoved] = useState(false);
  const [answered, setAnswered] = useState(false);

  const confirm = () => {
    const grade = gradeEstimate(exercise, value);
    setAnswered(true);
    onAnswer({ correct: grade !== 'far', exact: grade === 'exact' });
  };

  return (
    <>
      <h2>{exercise.prompt}</h2>
      <output class="figure">
        {moved ? formatNumber(value) : '?'} {unit}
      </output>
      <input
        type="range"
        aria-label="La tua stima"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={answered}
        onInput={(event) => {
          setValue(event.currentTarget.valueAsNumber);
          setMoved(true);
        }}
      />
      {answered ? (
        <p class="solution">
          La risposta è {formatNumber(answer)} {unit}
        </p>
      ) : (
        <button type="button" class="primary" disabled={!moved} onClick={confirm}>
          Conferma la stima
        </button>
      )}
    </>
  );
}

export function ExerciseView({ exercise, onAnswer }: ExerciseProps<Exercise>): JSX.Element {
  switch (exercise.type) {
    case 'choice':
      return <Choice exercise={exercise} onAnswer={onAnswer} />;
    case 'gap':
      return <Gap exercise={exercise} onAnswer={onAnswer} />;
    case 'order':
      return <Order exercise={exercise} onAnswer={onAnswer} />;
    case 'mistake':
      return <Mistake exercise={exercise} onAnswer={onAnswer} />;
    case 'estimate':
      return <Estimate exercise={exercise} onAnswer={onAnswer} />;
  }
}
