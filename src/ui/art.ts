import type { ArtName } from '../content/types';
import { type Rng, seededRng } from '../core/random';

/** Generative pictures. Each returns the inside of a 400×300 SVG. */
type Artist = (rng: Rng) => string;

const background = (fill: string): string => `<rect width="400" height="300" fill="${fill}"/>`;
const range = (length: number): number[] => Array.from({ length }, (_, index) => index);
const oneOf = (colors: readonly string[], rng: Rng): string =>
  colors[Math.floor(rng() * colors.length)] ?? '';

/** Azulejos: one of three tile designs, repeated. */
const tiles: Artist = (rng) => {
  const [blue, light, yellow, white] = ['#1b4fc4', '#8fb5ff', '#ffcf33', '#f6f8ff'];
  const designs = [
    `<path d="M0 0h50A50 50 0 0 1 0 50zM100 100H50a50 50 0 0 1 50-50z" fill="${blue}"/>
     <path d="M100 0v50A50 50 0 0 1 50 0zM0 100V50a50 50 0 0 1 50 50z" fill="${light}"/>
     <circle cx="50" cy="50" r="13" fill="${yellow}"/>`,
    `<path d="M50 4Q62 38 96 50 62 62 50 96 38 62 4 50 38 38 50 4z" fill="${blue}"/>
     <circle cx="50" cy="50" r="11" fill="${yellow}"/>
     <path d="M0 0h26L0 26zM100 0v26L74 0zM100 100H74l26-26zM0 100V74l26 26z" fill="${light}"/>`,
    `<path d="M0 0h100L50 50zM0 100h100L50 50z" fill="${blue}"/>
     <circle cx="50" cy="50" r="30" fill="${white}"/>
     <path d="M50 24 58 42 76 50 58 58 50 76 42 58 24 50 42 42z" fill="${yellow}"/>
     <circle cx="0" cy="50" r="16" fill="${light}"/><circle cx="100" cy="50" r="16" fill="${light}"/>`,
  ];
  const design = oneOf(designs, rng);
  const grid = range(12).map((index) => {
    const [x, y] = [(index % 4) * 100, Math.floor(index / 4) * 100];
    // Slightly larger than the cell, so that no seams show between tiles.
    return `<g transform="translate(${x - 0.5} ${y - 0.5}) scale(1.01)">${design}</g>`;
  });
  return background(white) + grid.join('');
};

const network: Artist = (rng) => {
  const layers = [3, 5, 5, 2 + Math.floor(rng() * 3)].map((size, layer) =>
    range(size).map((node) => ({ x: 50 + layer * 100, y: 90 + ((node + 0.5) * 200) / size })),
  );
  const edges = layers.slice(1).flatMap((layer, index) =>
    (layers[index] ?? []).flatMap((from) =>
      layer.map((to) => {
        const style =
          rng() > 0.82
            ? 'stroke="#ff7a5c" stroke-width="5"'
            : 'stroke="#b9a7ff" stroke-width="1.4" opacity=".55"';
        return `<path d="M${from.x} ${from.y}C${from.x + 50} ${from.y} ${to.x - 50} ${to.y} ${to.x} ${to.y}" fill="none" ${style}/>`;
      }),
    ),
  );
  const nodes = layers
    .flat()
    .map(({ x, y }) => `<circle cx="${x}" cy="${y}" r="13" fill="${rng() > 0.65 ? '#ff7a5c' : '#efeaff'}"/>`);
  return background('#2b1a5e') + edges.join('') + nodes.join('');
};

/** A sort in progress: ordered on the left, still random on the right. */
const bars: Artist = (rng) => {
  const count = 14;
  const cursor = Math.floor(rng() * count);
  return (
    background('#ffd9bd') +
    range(count)
      .map((index) => {
        const height = index < cursor ? 40 + index * 13 : 40 + rng() * 180;
        const fill = index === cursor ? '#17140f' : index < cursor ? '#ff7f33' : '#d9531a';
        return `<rect x="${8 + index * 27.6}" y="${300 - height}" width="22" height="${height}" rx="4" fill="${fill}"/>`;
      })
      .join('')
  );
};

const digits: Artist = (rng) =>
  background('#7a1244') +
  range(15)
    .map((index) => {
      const [column, row] = [index % 5, Math.floor(index / 5)];
      const rotation = `rotate(${rng() * 40 - 20} ${column * 82 + 40} ${row * 92 + 70})`;
      return `<text x="${column * 82 + 8 + rng() * 20}" y="${row * 92 + 100}" font-size="${60 + rng() * 60}" font-weight="800" fill="${oneOf(['#ff9fcb', '#fff', '#ffcf33', '#c93f7f'], rng)}" transform="${rotation}">${oneOf([...'0123456789+−×÷='], rng)}</text>`;
    })
    .join('');

const curves: Artist = (rng) =>
  background('#dff1ec') +
  ['#8fcabf', '#3d978f', '#0a5a60']
    .map((fill, layer) => {
      let y = 120 + layer * 45;
      let line = `M0 ${y}`;
      for (let x = 40; x <= 400; x += 40) {
        y = Math.max(80, Math.min(270, y + (rng() - 0.52) * 46));
        line += `L${x} ${y}`;
      }
      const highlight = `<path d="${line}" fill="none" stroke="#ffcf33" stroke-width="6" stroke-linejoin="round"/>`;
      return `<path d="${line}V300H0z" fill="${fill}"/>${layer === 1 ? highlight : ''}`;
    })
    .join('');

const pulse: Artist = (rng) => {
  const beats = range(4).map((beat) => {
    const height = 60 + rng() * 55;
    return `H${beat * 105 + 25}q8 -18 16 0h10l7 14 12 -${height} 12 ${height + 34} 8 -48h12q12 -26 22 0V190`;
  });
  return `${background('#14401f')}<circle cx="${100 + rng() * 200}" cy="170" r="${90 + rng() * 30}" fill="#1f5f2f"/>
    <path d="M-10 190${beats.join('')}H410" fill="none" stroke="#a5e08a" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`;
};

/** A signal spreading from a random point. */
const waves: Artist = (rng) => {
  const [x, y] = [90 + rng() * 220, 130 + rng() * 90];
  const rings = [340, 280, 220, 165, 115, 70].map(
    (radius, index) =>
      `<circle cx="${x}" cy="${y}" r="${radius}" fill="${['#ff8a73', '#8f1d10', '#ffcf33', '#c62828', '#fff', '#8f1d10'][index]}"/>`,
  );
  return `${background('#8f1d10')}${rings.join('')}<circle cx="${x}" cy="${y}" r="26" fill="#ffcf33"/>`;
};

const star: Artist = () => {
  const rays = range(12).map((index) => {
    const point = (angle: number) => `${200 + 420 * Math.cos(angle)} ${190 + 420 * Math.sin(angle)}`;
    return `<path d="M200 190L${point((index * Math.PI) / 6)} ${point((index * Math.PI) / 6 + Math.PI / 12)}z" fill="#ffe680"/>`;
  });
  return `${background('#ffb000')}${rays.join('')}<path d="M200 112l22 50 54 5-41 36 12 53-47-28-47 28 12-53-41-36 54-5z" fill="#fff" stroke="#2b1d00" stroke-width="7" stroke-linejoin="round"/>`;
};

const shapes: Artist = (rng) =>
  background('#17140f') +
  range(12)
    .map((index) => {
      const [x, y] = [(index % 4) * 100, Math.floor(index / 4) * 100];
      const fill = oneOf(['#ffcf33', '#fff', '#ff7f33', '#66c7f4'], rng);
      return oneOf(
        [
          `<circle cx="${x + 50}" cy="${y + 50}" r="42" fill="${fill}"/>`,
          `<path d="M${x} ${y}a100 100 0 0 0 100 100V${y}z" fill="${fill}"/>`,
          `<path d="M${x} ${y + 100}l50-86 50 86z" fill="${fill}"/>`,
          `<path d="M${x} ${y + 50}a50 50 0 0 1 100 0z" fill="${fill}"/>`,
        ],
        rng,
      );
    })
    .join('');

const artists = { tiles, network, bars, digits, curves, pulse, waves, star, shapes };

export type Picture = ArtName | 'star' | 'shapes';

/** The same seed always gives the same picture. */
export const drawArt = (picture: Picture, seed: string): string => artists[picture](seededRng(seed));
