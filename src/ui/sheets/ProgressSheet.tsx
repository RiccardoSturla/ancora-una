import { dueTomorrow } from '../../core/feed';
import { dayStreak } from '../../core/progress';
import { topics } from '../../state/catalog';
import { progress } from '../../state/progress';
import { count, formatNumber } from '../format';
import { WeekChart } from '../WeekChart';

export function ProgressSheet() {
  const now = Date.now();
  const days = Object.values(progress.value.days);
  const total = (key: 'correct' | 'answered' | 'points' | 'seconds') =>
    days.reduce((sum, day) => sum + day[key], 0);
  const answered = total('answered');
  const minutes = Math.round(total('seconds') / 60);
  const streak = dayStreak(progress.value, now);
  const inReview = Object.values(progress.value.concepts).filter(({ card }) => card).length;
  const challenge = Math.max(0, ...progress.value.sprintRuns.map(({ solved }) => solved));

  const figures: [value: string, label: string][] = [
    [formatNumber(streak), streak === 1 ? 'giorno di fila' : 'giorni di fila'],
    [formatNumber(total('points')), 'punti'],
    [formatNumber(progress.value.bestCombo), 'combo migliore'],
    [formatNumber(minutes), minutes === 1 ? 'minuto nel feed' : 'minuti nel feed'],
  ];
  if (answered > 0) figures.push([`${Math.round((total('correct') / answered) * 100)}%`, 'risposte giuste']);
  if (challenge > 0) figures.push([formatNumber(challenge), 'record in 120 secondi']);

  return (
    <>
      <h2>I tuoi progressi</h2>
      <dl class="figures">
        {figures.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <WeekChart />
      <p>
        {count(inReview, 'concetto', 'concetti')} in ripasso, {dueTomorrow(topics.value, progress.value, now)}{' '}
        entro domani. Ognuno torna quando staresti per dimenticarlo: più lo ricordi, più si allontana.
      </p>
    </>
  );
}
