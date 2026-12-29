# Writing content

Cards live in `src/content`, one file per topic, or one per unit for a path. The types in `src/content/types.ts` describe the format, and `npm test` checks the rules marked with ✓.

## Rules

- Write cards in plain Italian. Use typographic apostrophes (`’`) and «guillemets» ✓.
- State only facts you can verify. News needs a primary source and the date of the event ✓, never a blog that reports it.
- Never change or reuse a concept `id`: saved progress refers to it.
- The first option is always the right one. The app shuffles them.
- Wrong options must be plausible, and clearly wrong to someone who knows the answer.
- Every exercise must be solvable without audio. `say` is an extra.
- No "what does this code print" exercises.
- `why` explains the answer. `hint` explains the concept from another angle, and appears after a mistake.

## Length ✓

Texts must fit a 360 px wide phone.

| Field        | Characters |
| ------------ | ---------- |
| Lesson title | 60         |
| Lesson body  | 340        |
| Question     | 130        |
| Option       | 60         |
| `why`        | 200        |

## Adding a concept

```ts
{
  id: 'pt-coffee',
  lesson: { title: 'Un caffè, tanti nomi', body: '…', say: 'Queria uma bica.' },
  hint: 'La «bica» è il beccuccio da cui esce il caffè.',
  exercises: [
    // From the easiest to the hardest.
    { type: 'choice', prompt: '…', options: ['right', 'wrong', 'wrong'], why: '…' },
    { type: 'order', prompt: 'Un caffè, per favore', answer: 'Um café por favor', extra: ['uma'], why: '…' },
  ],
}
```

Concepts of a path need a lesson, a hint and at least two exercises ✓.

For `order` exercises, list every other valid sentence that the tiles allow in `accept`.

## Adding a topic

Create the file, then add the topic to the list in `src/content/index.ts`. Choose the `mode`:

- `path`: units in order, for skills that build on each other.
- `mix`: independent concepts, in any order.
- `news`: dated concepts, newest first. They stop appearing after 120 days.
