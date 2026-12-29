import { useMemo } from 'preact/hooks';
import { type Burst, burst, toast } from '../state/feedback';
import { saveFailed } from '../state/progress';

const COLORS = ['#ffd21f', '#fff', '#ff7f33', '#1b4fc4', '#a5e08a', '#ff9fcb'];
const spread = (size: number) => `${Math.round((Math.random() - 0.5) * size)}px`;

function Confetti({ text, pieces }: Burst) {
  const styles = useMemo(
    () =>
      Array.from({ length: pieces }, (_, index) => ({
        background: COLORS[index % COLORS.length],
        '--x': spread(420),
        '--y': spread(520),
        '--turn': `${Math.round(Math.random() * 700)}deg`,
      })),
    [pieces],
  );
  return (
    <div class="burst" aria-hidden="true">
      <strong>{text}</strong>
      {styles.map((style) => (
        <i key={`${style['--x']}${style['--y']}${style['--turn']}`} style={style} />
      ))}
    </div>
  );
}

export function Effects() {
  return (
    <>
      {burst.value && <Confetti key={burst.value.id} {...burst.value} />}
      <div class={toast.value ? 'toast toast-on' : 'toast'} role="status">
        {toast.value}
      </div>
      {saveFailed.value && (
        <div class="save-warning" role="alert">
          Non riesco a salvare i progressi: la memoria del browser è piena o bloccata.
        </div>
      )}
    </>
  );
}
