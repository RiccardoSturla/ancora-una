import { dayStreak, today } from '../core/progress';
import { progress } from '../state/progress';
import { combo } from '../state/session';
import { sheet } from '../state/sheets';

export function TopBar() {
  const now = Date.now();
  const streak = dayStreak(progress.value, now);
  const { correct } = today(progress.value, now);
  const { dailyGoal } = progress.value.settings;
  return (
    <header class="top-bar">
      <button
        type="button"
        class="streak"
        aria-label="I tuoi progressi"
        onClick={() => {
          sheet.value = { name: 'progress' };
        }}
      >
        <strong>{streak}</strong> {streak === 1 ? 'giorno' : 'giorni'}
      </button>
      <div
        class="goal"
        role="img"
        aria-label={`Obiettivo di oggi: ${correct} risposte giuste su ${dailyGoal}`}
      >
        <i style={{ width: `${Math.min(100, (correct / dailyGoal) * 100)}%` }} />
        <span>
          {correct}/{dailyGoal} oggi
        </span>
      </div>
      {combo.value > 1 && <strong class="combo">×{combo.value}</strong>}
      <button
        type="button"
        class="topics-button"
        onClick={() => {
          sheet.value = { name: 'topics' };
        }}
      >
        Temi
      </button>
    </header>
  );
}
