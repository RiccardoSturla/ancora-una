import type { ComponentChildren } from 'preact';
import { useMemo } from 'preact/hooks';
import { drawArt, type Picture } from './art';

export function Artwork({ picture, seed }: { picture: Picture; seed: string }) {
  const markup = useMemo(() => drawArt(picture, seed), [picture, seed]);
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}

const ICONS = {
  save: 'M6 3.5h12V21l-6-4.5L6 21z',
  ask: 'M4 4.5h16v11.5H11l-5 4v-4H4z',
  listen: 'M4 9.5v5h3.5L13 19V5L7.5 9.5zM16.5 9a4.5 4.5 0 0 1 0 6',
  next: 'M5 9l7 7 7-7',
  back: 'M15 5l-7 7 7 7',
} as const;

export function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

interface ChipProps {
  children: ComponentChildren;
  onClick: () => void;
  /** Set only for chips that switch something on or off. */
  pressed?: boolean;
}

export function Chip({ children, onClick, pressed }: ChipProps) {
  return (
    <button
      type="button"
      class="chip"
      onClick={onClick}
      {...(pressed !== undefined && { 'aria-pressed': pressed })}
    >
      {children}
    </button>
  );
}
