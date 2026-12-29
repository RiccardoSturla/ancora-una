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
  // The end of an earlier scroll may arrive late, so only reaching the target counts.
  const onScrollEnd = () => {
    if (target !== undefined && Math.abs(element.scrollTop - target * element.clientHeight) < 2) {
      target = undefined;
    }
  };
  const onUserScroll = () => {
    target = undefined;
  };
  const observer = new ResizeObserver(() => {
    if (element.clientHeight === height) return;
    height = element.clientHeight;
    scrollTo(target ?? activeIndex.value, 'instant');
  });
  observer.observe(element);
  element.addEventListener('scrollend', onScrollEnd);
  element.addEventListener('touchmove', onUserScroll, { passive: true });
  element.addEventListener('wheel', onUserScroll, { passive: true });
  return () => {
    observer.disconnect();
    element.removeEventListener('scrollend', onScrollEnd);
    element.removeEventListener('touchmove', onUserScroll);
    element.removeEventListener('wheel', onUserScroll);
    feed = undefined;
  };
}
