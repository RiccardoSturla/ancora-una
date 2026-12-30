# Ancora una

[![CI](https://github.com/RiccardoSturla/ancora-una/actions/workflows/ci.yml/badge.svg)](https://github.com/RiccardoSturla/ancora-una/actions/workflows/ci.yml)

A full-screen feed you scroll like short videos, except that you remember what you saw. **[Open the app](https://riccardosturla.github.io/ancora-una/)**

_Ancora una_ is Italian for "just one more". Each screen is a card: a short lesson, a question, a sentence to rebuild, a mistake to spot, an estimate, or five calculations against the clock. The app is in Italian, works offline and installs on a phone from the browser.

## How it works

- **One feed, every topic.** European Portuguese, news, AI, science, psychology, finance, health data, algorithms and mental arithmetic, mixed by how much you want of each.
- **A full Portuguese course.** 32 units from zero to A2: over 1,500 words, 57 verb tables, grammar and short texts, for more than 8,500 exercises. A unit opens when you remember the previous one. The other topics come in any order.
- **Reviews at the right moment.** [FSRS](https://github.com/open-spaced-repetition/ts-fsrs) schedules each concept for when you are about to forget it.
- **Exercises that adapt.** Right answers bring harder exercises, from recognising a word to writing it. Wrong ones bring a different explanation and an easier start.
- **News and lessons that arrive by themselves.** They load while you scroll and link to their source. News disappears after four months.
- **An end to every session.** After a few minutes the feed suggests a pause.
- **Private by design.** No account, no server, no tracking. Progress stays on the device and can be exported to a file.

## Development

Requires Node.js 24 or later.

```sh
npm install
npm run dev
```

| Command                        | What it does                                                     |
| ------------------------------ | ---------------------------------------------------------------- |
| `npm run lint` / `npm run fix` | Check or fix formatting and lint rules                           |
| `npm run typecheck`            | Check the types                                                  |
| `npm test`                     | Unit tests, content checks and a simulated month of use          |
| `npm run test:e2e`             | Browser tests on a 360 px wide phone, using the installed Chrome |
| `npm run build`                | Production build in `dist/`                                      |

### Conventions

- The interface and the cards are in Italian. Code, comments, docs and commit messages are in English.
- Everything works on a 360 px wide screen, offline, and with `prefers-reduced-motion`.
- `src/core` stays pure: no DOM, no storage, time and randomness passed as arguments.
- A change to the shape of `Progress` comes with a migration in `parseProgress`: saved progress is never lost.
- The app stays free to run: no paid APIs and no server.
- Lint, types, unit tests and browser tests pass before every commit.

## Structure

| Folder        | Role                                                                             |
| ------------- | -------------------------------------------------------------------------------- |
| `src/content` | Topics and cards. See [Writing content](docs/writing-content.md)                 |
| `src/core`    | Pure logic: what comes next, scheduling, paths, grading. No DOM, no global state |
| `src/state`   | Signals that connect the logic to the browser: storage, session, sound, speech   |
| `src/ui`      | Preact components                                                                |

The reasons behind the main choices are in [Architecture](docs/architecture.md).

## License

[MIT](LICENSE)
