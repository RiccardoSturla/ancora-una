import type { ComponentChildren } from 'preact';
import type { Picture } from './art';
import { Artwork, Icon } from './primitives';
import { scrollToNext } from './scroll';

interface CardFrameProps {
  color: string;
  ink: string;
  picture: Picture;
  seed: string;
  label: string;
  /** Compact titles and room for the controls. */
  exercise?: boolean;
  /** Hides the picture to leave room for the explanation. */
  collapsed?: boolean;
  /** Leaves almost no picture: there is a text to read. */
  dense?: boolean;
  /** The card is done: the arrow invites to go on. */
  done?: boolean;
  actions?: ComponentChildren;
  children: ComponentChildren;
}

export function CardFrame(props: CardFrameProps) {
  const { color, ink, picture, seed, label, exercise, collapsed, dense, done, actions, children } = props;
  const classes = [
    'card',
    exercise && 'card-exercise',
    collapsed && 'card-collapsed',
    dense && 'card-dense',
    done && 'card-done',
  ];
  return (
    <article
      class={classes.filter(Boolean).join(' ')}
      style={{ '--card': color, '--ink': ink }}
      aria-label={label}
    >
      <div class="card-art">
        <Artwork picture={picture} seed={seed} />
      </div>
      <div class="card-body">{children}</div>
      <footer class="card-actions">
        {actions}
        <button type="button" class="next" aria-label="Prossima carta" onClick={scrollToNext}>
          <Icon name="next" />
        </button>
      </footer>
    </article>
  );
}
