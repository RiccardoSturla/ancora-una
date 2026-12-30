# Writing content

Cards live in `src/content`, one file per topic, or one per unit for Portuguese. The types in `src/content/types.ts` describe the format, and `npm test` checks the rules marked with ✓.

## Rules

- Write cards in plain Italian. Use typographic apostrophes (`’`) and «guillemets» ✓.
- State only facts you can verify. News needs a source and the date of the event ✓: see [Adding news](#adding-news).
- Never change or reuse a concept `id`: saved progress refers to it.
- The first option is always the right one. The app shuffles them.
- Wrong options must be plausible, and clearly wrong to someone who knows the answer.
- Every question must make sense on its own ✓. It comes back days after its lesson, so name the subject: «Quanta memoria extra usa Boyer-Moore?», not «Quanta memoria extra usa?». Avoid «questo studio», «quella regola», «uno studio così». The test only catches the most common cases, so reread each question without its lesson.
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

The feed shows two new cards for each question, so lessons run out sooner than questions: give every concept a lesson ✓. Outside the paths one exercise is enough.

Concepts of a path need a lesson, a hint and at least two exercises ✓.

For `order` exercises, list every other valid sentence that the tiles allow in `accept`.

## Adding Portuguese

Units live in `src/content/portuguese` and are assembled by `build.ts`. The syllabus is in [Portuguese](portuguese.md).

**Words** are one row each. The app derives the lesson and up to five exercises from it: recognise, recall, fill the gap, rebuild the sentence, write.

```
word | meaning | sentence with the [word] | its meaning | optional note
o queijo | il formaggio | Gosto muito de [queijo]. | Mi piace molto il formaggio.
```

- Use European Portuguese with the 1990 spelling: «autocarro», «estou a ler», «receção».
- Nouns carry the article in both languages. The app uses it to pick wrong options of the same gender.
- Mark the word as it appears in the sentence, inflected or not: `[Falo] com a Ana.`
- Three to eight words make the best sentence. If another order is also correct, add it after `=`.
- The word is also the `id` of the concept, so changing it loses its progress. The meaning must be unique in the path ✓.

**Verbs** use `verbTable(verb, meaning, tense, forms)`, with the forms of eu, tu, ele, nós, eles. **Grammar** uses `lesson(…)` with the shorthands `gap`, `choice`, `order` and `mistake`. **Texts** use `reading(…)` with at least two questions.

Check new rows against a pt-PT Hunspell dictionary: it finds misspellings and Brazilian forms, and lists the gender of nouns.

## Adding news

News live in `public/news.json`, newest first. The app loads the file while it runs, so an item reaches the phones as soon as the site is deployed.

```json
{
  "id": "news-react-19-3",
  "date": "2026-09-09",
  "lesson": { "title": "…", "body": "…", "source": "https://react.dev/blog/2026/09/09/react-19-3" },
  "exercises": [{ "type": "choice", "prompt": "…", "options": ["right", "wrong", "wrong"], "why": "…" }]
}
```

News cover five areas:

| Area                 | What belongs there                                                       |
| -------------------- | ------------------------------------------------------------------------ |
| AI                   | New models, techniques, papers that change what is possible              |
| Development          | Widely used frameworks and languages, features of Claude and its skills  |
| Longevity and health | Studies on ageing, new treatments, decisions of health authorities       |
| Economy              | Central banks, laws, data and company news that explain where things go  |
| Science and world    | Discoveries, energy, space, and events that people will still talk about |

- Choose what will still matter in three months. Leave out rumours, funding rounds, minor versions, market moves of the day and opinions.
- `source` is a page anyone can read ✓. Use the announcement for companies and institutions, the paper or its abstract for studies, and a newspaper that reported the event for everything else.
- For a study, say what kind it is: in people, animals or cells, how many took part, and whether it is a preprint not reviewed yet. A link between two things is not a cause. Never give medical or financial advice.
- `date` is the day of the event, or of publication for a study.
- The `id` starts with `news-` ✓, and exercises are of type `choice` ✓.
- Say what changes for the reader, and ask about that rather than about names or numbers.
- A pull request from a `claude/news-…` branch is merged without a review when the checks pass and all it does is add items to this file.
- Items stop appearing 120 days after their date. Keep them in the file: saved cards refer to them.

## Adding lessons between versions

`public/lessons.json` holds lessons for the topics of mode `mix`, loaded while the app runs like the news. They are for what stays true: ideas, methods, famous results. What happened this week is news.

```json
{
  "id": "lesson-sci-aurora",
  "topic": "science",
  "lesson": { "title": "…", "body": "…", "source": "https://www.nasa.gov/…" },
  "exercises": [{ "type": "choice", "prompt": "…", "options": ["right", "wrong", "wrong"], "why": "…" }]
}
```

- The `id` starts with `lesson-` ✓, and `topic` is the `id` of a topic of mode `mix` ✓.
- `source` is a page anyone can read ✓, and every number, name and date of the lesson is on it. If a claim is popular but disputed, say so in the lesson.
- One idea per lesson, one that is worth telling a friend: a surprising fact and its reason, or a tool for thinking. Not a definition.
- Before writing, search the titles and the ids of `src/content` and of this file: the same idea must not come back in other words.
- Exercises are of type `choice` ✓, and one is enough. Ask to use the idea rather than to repeat it.
- New lessons go at the end of the file. Never remove one: saved cards refer to it.
- A pull request from a `claude/lessons-…` branch is merged without a review when the checks pass and all it does is add lessons to this file.

## Adding a topic

Create the file, then add the topic to the list in `src/content/index.ts`. Choose the `mode`:

- `path`: units in order, for skills that build on each other.
- `mix`: independent concepts, in any order.
- `news`: dated concepts, newest first. They stop appearing after 120 days.
