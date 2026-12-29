import type { Topic } from '../../content/types';
import { conceptsOf, topicWeight } from '../../core/feed';
import { isRemembered, lastOpenUnit } from '../../core/path';
import { conceptProgress, type TopicSettings, updateTopic } from '../../core/progress';
import { topics } from '../../state/catalog';
import { commit, progress } from '../../state/progress';
import { refreshUpcoming } from '../../state/session';
import { sheet } from '../../state/sheets';
import { Artwork, Chip } from '../primitives';

const WEIGHTS = [
  { label: 'Poco', value: 0.5 },
  { label: 'Normale', value: 1 },
  { label: 'Tanto', value: 2 },
] as const;

function summary(topic: Topic): string {
  const concepts = conceptsOf(topic);
  if (topic.mode === 'path') {
    const remembered = concepts.filter(({ id }) => isRemembered(progress.value, id)).length;
    const unit = lastOpenUnit(progress.value, topic) + 1;
    return `Unità ${unit} di ${topic.units.length}, ${remembered} concetti su ${concepts.length} ricordati`;
  }
  const seen = concepts.filter(({ id }) => conceptProgress(progress.value, id).introducedAt !== undefined);
  return `${seen.length} concetti scoperti su ${concepts.length}${topic.sprint ? ', più i calcoli' : ''}`;
}

function TopicRow({ topic }: { topic: Topic }) {
  const settings = progress.value.topics[topic.id] ?? {};
  const change = (next: TopicSettings) => {
    commit(updateTopic(progress.value, topic.id, next));
    refreshUpcoming();
  };
  return (
    <li class={settings.off ? 'topic topic-off' : 'topic'}>
      <div class="topic-art">
        <Artwork picture={topic.art} seed={topic.id} />
      </div>
      <div>
        <strong>{topic.name}</strong>
        <small>{summary(topic)}</small>
      </div>
      <Chip pressed={!settings.off} onClick={() => change({ off: !settings.off })}>
        {settings.off ? 'Spento' : 'Attivo'}
      </Chip>
      {!settings.off && (
        <div class="row">
          {WEIGHTS.map(({ label, value }) => (
            <Chip
              key={value}
              pressed={topicWeight(topic, progress.value) === value}
              onClick={() => change({ weight: value })}
            >
              {label}
            </Chip>
          ))}
          {topic.mode === 'path' && (
            <Chip
              onClick={() => {
                sheet.value = { name: 'path', topicId: topic.id };
              }}
            >
              Vedi il percorso
            </Chip>
          )}
        </div>
      )}
    </li>
  );
}

export function TopicsSheet() {
  return (
    <>
      <h2>I tuoi temi</h2>
      <p>Finiscono tutti nello stesso feed. Scegli quali e quanto spesso.</p>
      <ul class="topics">
        {topics.value.map((topic) => (
          <TopicRow key={topic.id} topic={topic} />
        ))}
      </ul>
      <button
        type="button"
        class="outline"
        onClick={() => {
          sheet.value = { name: 'saved' };
        }}
      >
        Carte salvate
      </button>
      <button
        type="button"
        class="outline"
        onClick={() => {
          sheet.value = { name: 'settings' };
        }}
      >
        Impostazioni
      </button>
    </>
  );
}
