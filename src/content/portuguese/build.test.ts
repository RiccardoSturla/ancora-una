import { describe, expect, it } from 'vitest';
import { buildUnit, lesson, order, reading, verbTable } from './build';

const words = `
a casa | la casa | A minha [casa] é pequena. | La mia casa è piccola.
a rua | la via | Moro nesta [rua]. = Nesta rua moro. | Abito in questa via. | Una nota.
a mesa | il tavolo | A [mesa] é nova. | Il tavolo è nuovo.
a porta | la porta | A [porta] está aberta. | La porta è aperta.
o gato | il gatto | O [gato] dorme. | Il gatto dorme.
falar | parlare | [Falar] é fácil. | Parlare è facile.
`;
const grammar = ['l1', 'l2'].map((id) =>
  lesson(id, { title: id, body: id, say: id, hint: id }, [order('a b c', 'a b c', [], 'why')]),
);
const text = reading('text', 'Title', 'Passage', 'hint', [
  { prompt: '1', options: ['a', 'b', 'c'], why: 'why' },
  { prompt: '2', options: ['a', 'b', 'c'], why: 'why' },
]);
const unit = buildUnit({ id: 'u', title: 'U', goal: 'G', lessons: grammar, words, readings: [text] });
const word = (name: string) => {
  const found = unit.concepts.find(({ id }) => id === `pt:${name}`);
  if (!found) throw new Error(name);
  return found;
};

describe('words', () => {
  it('turns a row into a lesson and exercises of growing difficulty', () => {
    const { lesson, exercises } = word('a casa');
    expect(lesson).toMatchObject({
      title: 'A casa',
      body: 'La casa.',
      example: { text: 'A minha casa é pequena.', meaning: 'La mia casa è piccola.' },
    });
    expect(exercises.map(({ type }) => type)).toEqual(['choice', 'choice', 'gap', 'order', 'write']);
    expect(exercises[2]).toMatchObject({ text: 'A minha ___ é pequena.' });
    expect(exercises[4]).toMatchObject({ answer: 'casa' });
  });

  it('takes wrong options from words of the same kind', () => {
    const [recognise] = word('a casa').exercises;
    expect(recognise).toMatchObject({ options: ['la casa', 'la via', 'il tavolo', 'la porta'] });
  });

  it('accepts the other valid orders and shows the note', () => {
    const { lesson, exercises } = word('a rua');
    expect(lesson?.body).toBe('La via. Una nota.');
    expect(exercises[3]).toMatchObject({ type: 'order', accept: ['Nesta rua moro'] });
  });

  it('keeps the capital letter only at the start of a sentence', () => {
    const { exercises } = word('falar');
    const gap = exercises[2];
    if (gap?.type !== 'gap') throw new Error('Not a gap');
    expect(gap.options[0]).toBe('Falar');
    expect(gap.options.every((option) => /^\p{Lu}/u.test(option))).toBe(true);
    expect(exercises.at(-1)).toMatchObject({ type: 'write', answer: 'falar' });
  });

  it('refuses a malformed row', () => {
    const build = (row: string) => () => buildUnit({ id: 'u', title: '', goal: '', lessons: [], words: row });
    expect(build('a casa | la casa | A minha casa. | La mia casa.')).toThrow('Malformed word');
    expect(build('a casa | la casa')).toThrow('Malformed word');
  });
});

describe('units', () => {
  it('starts with a lesson, spreads the others among the words and ends with the readings', () => {
    expect(unit.concepts.map(({ id }) => id.replace('pt:', ''))).toEqual([
      'l1',
      'a casa',
      'a rua',
      'a mesa',
      'l2',
      'a porta',
      'o gato',
      'falar',
      'text',
    ]);
  });
});

describe('verb tables', () => {
  it('asks every person, first to choose and then to write', () => {
    const verb = verbTable('ser', 'essere', 'presente', 'sou és é somos são');
    expect(verb.exercises.map(({ type }) => type)).toEqual([
      ...Array(5).fill('gap'),
      ...Array(5).fill('write'),
    ]);
    expect(verb.rotation).toBe(5);
    expect(verb.exercises[0]).toMatchObject({ text: 'eu ___', options: ['sou', 'és', 'é', 'somos', 'são'] });
  });

  it('does not offer the right form twice when two persons share it', () => {
    const { exercises } = verbTable('ser', 'essere', 'imperfetto', 'era eras era éramos eram');
    expect(exercises[0]).toMatchObject({ options: ['era', 'eras', 'éramos', 'eram'] });
  });
});
