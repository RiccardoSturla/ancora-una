import { dayKey } from '../../core/dates';
import { parseProgress, type Settings } from '../../core/progress';
import { showToast } from '../../state/feedback';
import { canInstall, install } from '../../state/install';
import { commit, progress } from '../../state/progress';
import { refreshUpcoming } from '../../state/session';
import { Chip } from '../primitives';

const DAILY_GOALS = [10, 15, 30, 50];
const SESSION_MINUTES = [3, 5, 10, 20];

function exportProgress(): void {
  const url = URL.createObjectURL(new Blob([JSON.stringify(progress.value)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `ancora-una-${dayKey(Date.now())}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

async function importProgress(file: File): Promise<void> {
  const imported = parseProgress(await file.text());
  if (!imported) return showToast('Questo file non contiene i progressi di Ancora una');
  if (!window.confirm('Sostituire i progressi di questo dispositivo con quelli del file?')) return;
  commit(imported);
  refreshUpcoming();
  showToast('Progressi ripristinati');
}

export function SettingsSheet() {
  const { settings } = progress.value;
  const change = (next: Partial<Settings>) =>
    commit({ ...progress.value, settings: { ...progress.value.settings, ...next } });

  return (
    <>
      <h2>Impostazioni</h2>
      {canInstall() && (
        <button type="button" class="primary" onClick={install}>
          Installa l’app
        </button>
      )}
      <h3>Risposte giuste al giorno</h3>
      <div class="row">
        {DAILY_GOALS.map((goal) => (
          <Chip key={goal} pressed={settings.dailyGoal === goal} onClick={() => change({ dailyGoal: goal })}>
            {goal}
          </Chip>
        ))}
      </div>
      <h3>Minuti prima della pausa</h3>
      <div class="row">
        {SESSION_MINUTES.map((minutes) => (
          <Chip
            key={minutes}
            pressed={settings.sessionMinutes === minutes}
            onClick={() => change({ sessionMinutes: minutes })}
          >
            {minutes}
          </Chip>
        ))}
      </div>
      <label class="check">
        <input
          type="checkbox"
          checked={settings.sound}
          onChange={(event) => change({ sound: event.currentTarget.checked })}
        />
        Suoni
      </label>
      <h3>Copia dei progressi</h3>
      <p>I progressi restano su questo dispositivo. Con un file puoi conservarli o portarli su un altro.</p>
      <button type="button" class="outline" onClick={exportProgress}>
        Scarica una copia
      </button>
      <label class="outline">
        Ripristina da un file
        <input
          type="file"
          accept="application/json"
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            event.currentTarget.value = '';
            if (file) void importProgress(file);
          }}
        />
      </label>
    </>
  );
}
