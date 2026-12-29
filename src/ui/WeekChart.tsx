import { daysBefore } from '../core/dates';
import { today } from '../core/progress';
import { progress } from '../state/progress';

export function WeekChart() {
  const now = Date.now();
  const days = [6, 5, 4, 3, 2, 1, 0].map((daysAgo) => {
    const time = daysBefore(now, daysAgo);
    return { time, correct: today(progress.value, time).correct };
  });
  const highest = Math.max(progress.value.settings.dailyGoal, ...days.map(({ correct }) => correct));
  return (
    <figure class="week">
      <figcaption>Risposte giuste negli ultimi 7 giorni</figcaption>
      <ol>
        {days.map(({ time, correct }) => (
          <li key={time}>
            <span>{correct}</span>
            <i style={{ height: `${(correct / highest) * 72}%` }} />
            {new Date(time).toLocaleDateString('it-IT', { weekday: 'short' })}
          </li>
        ))}
      </ol>
    </figure>
  );
}
