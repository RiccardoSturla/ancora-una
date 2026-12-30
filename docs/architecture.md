# Architecture

## Data flow

1. `core/feed.ts` picks the next card from the topics, the saved progress and the cards already shown. It is a pure function: time and randomness are passed in.
2. `state/session.ts` appends that card to the feed and records what happens to it: read, answered or scrolled past.
3. `core/progress.ts` returns a new progress object, which `state/progress.ts` publishes as a signal and saves.
4. The components in `ui` re-render from the signals.

Only one card is prepared ahead of the visible one, so each choice takes the latest answers into account.

## The memory model

The unit of memory is the **concept**, not the card. A concept has an optional lesson and one or more exercises, from the easiest to the hardest, and FSRS schedules the concept as a whole. The number of right answers in a row decides which exercise comes up.

A concept goes through these steps:

1. **New.** The lesson is shown. Scrolling past it within 3.5 seconds leaves it new, and it rests for half an hour.
2. **Read.** In a path its first exercise appears about three cards later, elsewhere from the next day.
3. **In review.** After a right answer FSRS brings it back after days, then after months. In a path a wrong answer comes back after ten minutes.
4. **Done.** Outside the paths, a concept is no longer asked after two right answers in a row, and a news item after one.

«Lo so già» skips a lesson: the concept counts as remembered, and FSRS checks it after some days.

In a path, a concept counts as remembered when its last answer was right. A unit opens when 80% of the previous one is remembered.

## The rhythm of the feed

Reading comes first: two new cards for each question, calculations included, as long as there is something new. When only a path has new cards left, the questions waiting in it decide how many come in a row: none extra below 10, two below 40, then four. Never checked and wrong ones come first, because they keep the next unit closed.

## Choices

- **Words as data, exercises derived.** A row of the Portuguese vocabulary becomes a lesson and up to five exercises when the app starts. Thousands of exercises take a few hundred kilobytes, work offline and need no generation at run time.
- **News and new lessons in data files.** The app loads `news.json` and `lessons.json` when it opens, when it comes back to the foreground and when unread cards run out, at most every ten minutes. New cards reach the phone without a new version of the app. The last files are kept for offline use, and cards that an older app cannot show are left out.
- **Automatic cards are data, never code.** A scheduled task proposes news and lessons twice a week, and a workflow merges them without a review. It accepts only additions to one of the two files, so a mistake can be a wrong card but not a broken app.
- **Preact and signals.** A component model for a dozen interactive cards, at a fraction of the size of React.
- **FSRS instead of fixed intervals.** It adapts to each concept and needs fewer reviews for the same retention.
- **localStorage instead of IndexedDB.** Progress is one small document, and a synchronous write survives Android killing the app right after an answer. Data that cannot be read is set aside, never overwritten.
- **No server.** Cards ship with the app, and what is added later is a static file, so it is free to run, private, and works offline. The cost is that new cards need a release, and moving to another device needs an export.
- **Native `<dialog>`.** Escape and the Android back gesture close it without any extra code.
- **Optional audio.** Sentences use the voices of the device. The button appears only after an exercise is answered, and only when a voice exists.
