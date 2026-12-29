import { memo } from 'preact/compat';
import { useEffect, useRef } from 'preact/hooks';
import { activate, activeIndex, type FeedItem, items } from '../state/session';
import { sheet } from '../state/sheets';
import { ExerciseCard } from './ExerciseCard';
import { CheckpointCard, UnitOpenedCard } from './InterludeCards';
import { LessonCard } from './LessonCard';
import { SprintCard } from './SprintCard';
import { attachFeed, scrollToNext, scrollToPrevious } from './scroll';

const Card = memo(({ item, active }: { item: FeedItem; active: boolean }) => {
  switch (item.kind) {
    case 'lesson':
      return <LessonCard item={item} active={active} />;
    case 'exercise':
      return <ExerciseCard item={item} />;
    case 'sprint':
      return <SprintCard item={item} active={active} />;
    case 'unit-opened':
      return <UnitOpenedCard item={item} />;
    case 'checkpoint':
      return <CheckpointCard item={item} />;
  }
});

function onKeyDown(event: KeyboardEvent): void {
  if (sheet.value || event.target instanceof HTMLInputElement) return;
  if (event.key === 'ArrowDown' || event.key === 'PageDown') scrollToNext();
  else if (event.key === 'ArrowUp' || event.key === 'PageUp') scrollToPrevious();
  else return;
  event.preventDefault();
}

export function Feed() {
  const feed = useRef<HTMLElement>(null);

  useEffect(() => (feed.current ? attachFeed(feed.current) : undefined), []);

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <main
      id="feed"
      ref={feed}
      onScroll={({ currentTarget }) =>
        activate(Math.round(currentTarget.scrollTop / currentTarget.clientHeight))
      }
    >
      {items.value.map((item, index) => (
        <Card key={item.key} item={item} active={index === activeIndex.value} />
      ))}
    </main>
  );
}
