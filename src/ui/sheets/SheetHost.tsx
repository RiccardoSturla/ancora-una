import { useEffect, useRef } from 'preact/hooks';
import { type Sheet, sheet } from '../../state/sheets';
import { Icon } from '../primitives';
import { ChallengeSheet } from './ChallengeSheet';
import { PathSheet } from './PathSheet';
import { ProgressSheet } from './ProgressSheet';
import { SavedSheet } from './SavedSheet';
import { SettingsSheet } from './SettingsSheet';
import { TopicsSheet } from './TopicsSheet';

function Content({ sheet }: { sheet: Sheet }) {
  switch (sheet.name) {
    case 'topics':
      return <TopicsSheet />;
    case 'path':
      return <PathSheet topicId={sheet.topicId} />;
    case 'saved':
      return <SavedSheet />;
    case 'settings':
      return <SettingsSheet />;
    case 'progress':
      return <ProgressSheet />;
    case 'challenge':
      return <ChallengeSheet />;
  }
}

const NESTED: readonly Sheet['name'][] = ['path', 'saved', 'settings'];

/** A modal dialog, so that Escape and the Android back gesture close it natively. */
export function SheetHost() {
  const dialog = useRef<HTMLDialogElement>(null);
  const current = sheet.value;

  useEffect(() => {
    if (current) dialog.current?.showModal();
    else dialog.current?.close();
  }, [current === undefined]);

  useEffect(() => {
    dialog.current?.scrollTo({ top: 0 });
  }, [current?.name]);

  return (
    <dialog
      ref={dialog}
      class={`sheet sheet-${current?.name ?? 'closed'}`}
      closedby="any"
      onClose={() => {
        sheet.value = undefined;
      }}
    >
      {current && (
        <>
          <div class="sheet-bar">
            {NESTED.includes(current.name) && (
              <button
                type="button"
                class="sheet-back"
                onClick={() => {
                  sheet.value = { name: 'topics' };
                }}
              >
                <Icon name="back" />
                Temi
              </button>
            )}
            <button type="button" class="sheet-close" onClick={() => dialog.current?.close()}>
              Chiudi
            </button>
          </div>
          <div class="sheet-body">
            <Content sheet={current} />
          </div>
        </>
      )}
    </dialog>
  );
}
