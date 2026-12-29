# Ancora una

Installable web app for learning by scrolling, used mostly on an Android phone. Read `README.md` first, then `docs/architecture.md` for the design and `docs/writing-content.md` before touching any card.

## Rules

- The app's interface and cards are in Italian. Everything else is in English: code, comments, docs and commit messages.
- No attribution to AI tools in commits, pull requests or files.
- No personal details about the author in the repository.
- The app must stay free to run: no paid APIs and no server.
- It must work at 360 px, offline, and with `prefers-reduced-motion`.
- `src/core` stays pure: no DOM, no storage, time and randomness passed as arguments.
- A change to the shape of `Progress` needs a migration in `parseProgress`. Never lose saved progress.

## Before committing

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run test:e2e`.
