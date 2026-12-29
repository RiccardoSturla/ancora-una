import { signal } from '@preact/signals';

/** Chrome fires this non-standard event when the app can be installed. */
interface InstallPromptEvent extends Event {
  prompt(): Promise<unknown>;
}

const promptEvent = signal<InstallPromptEvent | undefined>(undefined);

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  promptEvent.value = event as InstallPromptEvent;
});
window.addEventListener('appinstalled', () => {
  promptEvent.value = undefined;
});

export const canInstall = (): boolean => promptEvent.value !== undefined;

export async function install(): Promise<void> {
  await promptEvent.value?.prompt();
  promptEvent.value = undefined;
}
