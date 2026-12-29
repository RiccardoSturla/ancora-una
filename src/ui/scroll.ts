import { activeIndex } from '../state/session';

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let feed: HTMLElement | undefined;
/** Card that a running scroll is heading to. */
let target: number | undefined;

function scrollTo(index: number, behavior: ScrollBehavior): void {
  feed?.scrollTo({ top: index * feed.clientHeight, behavior });
}

function scrollBy(cards: number): void {
  target = activeIndex.value + cards;
  scrollTo(target, reducedMotion.matches ? 'instant' : 'smooth');
}

export const scrollToNext = (): void => scrollBy(1);
export const scrollToPrevious = (): void => scrollBy(-1);

/**
 * Keeps the feed aligned to a card when its size changes. A smooth scroll has a fixed
 * destination in pixels, so a rotation halfway would leave it between two cards.
 */
export function attachFeed(element: HTMLElement): () => void {
  feed = element;
  let height = element.clientHeight;
  const onScrollEnd = () => {
    target = undefined;
  };
  const observer = new ResizeObserver(() => {
    if (element.clientHeight === height) return;
    height = element.clientHeight;
    scrollTo(target ?? activeIndex.value, 'instant');
  });
  observer.observe(element);
  element.addEventListener('scrollend', onScrollEnd);
  return () => {
    observer.disconnect();
    element.removeEventListener('scrollend', onScrollEnd);
    feed = undefined;
  };
}
