import { readFileSync } from 'node:fs';
import { expect, type Page, test } from '@playwright/test';
import { portuguese } from '../src/content/portuguese';
import { science } from '../src/content/science';
import { emptyProgress, type Progress, recordAnswer } from '../src/core/progress';

const STORAGE_KEY = 'ancora-una.progress';
const NEWS_KEY = 'ancora-una.news';
const TOPICS = [
  'portuguese',
  'news',
  'ai',
  'science',
  'mind',
  'finance',
  'health',
  'algorithms',
  'mental-math',
];

/**
 * Opens the app with some saved progress and the news of an earlier visit. Only the first load is
 * seeded, so that reloads are real.
 */
async function open(
  page: Page,
  change: Partial<Progress> = {},
  news = readFileSync('public/news.json', 'utf8'),
): Promise<void> {
  const progress = JSON.stringify({ ...emptyProgress(), ...change });
  await page.addInitScript(
    (entries) => {
      for (const [key, value] of Object.entries(entries)) {
        if (localStorage.getItem(key) === null) localStorage.setItem(key, value);
      }
    },
    { [STORAGE_KEY]: progress, [NEWS_KEY]: news },
  );
  await page.goto('/');
  await expect(card(page)).toBeVisible();
}

const only = (topic: string): Partial<Progress> => ({
  topics: Object.fromEntries(TOPICS.filter((id) => id !== topic).map((id) => [id, { off: true }])),
});

/** Saved state of concepts whose lesson was read but not checked yet: their exercise comes first. */
const read = (...ids: string[]): Partial<Progress> => ({
  concepts: Object.fromEntries(ids.map((id) => [id, { streak: 0, introducedAt: 1 }])),
});

const saved = (page: Page): Promise<Progress> =>
  page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? '{}'), STORAGE_KEY);

const card = (page: Page, index = 0) => page.getByRole('article').nth(index);
const nextCard = async (page: Page, index: number) => {
  // The arrow of a finished card bounces forever, so a normal click would wait for it to stop.
  await card(page, index).getByRole('button', { name: 'Prossima carta' }).dispatchEvent('click');
  await expect(card(page, index + 1)).toBeInViewport({ ratio: 0.99 });
};

test('reads a lesson, then finds its question a few cards later', async ({ page }) => {
  await open(page, only('portuguese'));
  await expect(card(page).getByRole('heading')).toHaveText('Il saluto segue la luce');
  await expect.poll(async () => (await saved(page)).concepts['pt-greetings']?.introducedAt).toBeTruthy();
  for (const index of [0, 1, 2]) await nextCard(page, index);
  // One card in ten is golden, and has another label.
  await expect(card(page, 3)).toContainText(/Ti ricordi\?|Carta d’oro/);
  await expect(card(page, 3)).toContainText('Sono le quattro del pomeriggio');
});

test('a card scrolled past is not counted as learned', async ({ page }) => {
  await open(page, only('portuguese'));
  await nextCard(page, 0);
  const { concepts } = await saved(page);
  expect(concepts['pt-greetings']?.skippedAt).toBeTruthy();
  expect(concepts['pt-greetings']?.introducedAt).toBeUndefined();
});

test('keeps the progress after a reload', async ({ page }) => {
  await open(page, { ...only('portuguese'), ...read('pt-greetings') });
  await card(page).getByRole('button', { name: 'Boa tarde' }).click();
  await expect(card(page).getByRole('status')).toContainText('Giusto');
  await expect(page.getByText('1/15 oggi')).toBeVisible();
  await page.reload();
  await expect(page.getByText('1/15 oggi')).toBeVisible();
});

test('explains a wrong answer in other words', async ({ page }) => {
  await open(page, { ...only('portuguese'), ...read('pt-greetings') });
  await card(page).getByRole('button', { name: 'Bom dia' }).click();
  await expect(card(page).getByRole('status')).toContainText('Non questa volta');
  await expect(card(page).getByRole('status')).toContainText('In altre parole');
  expect((await saved(page)).concepts['pt-greetings']?.streak).toBe(0);
});

test('rebuilds a sentence by tapping words, without any audio', async ({ page }) => {
  await open(page, { ...only('portuguese'), ...read('pt-price') });
  await page.evaluate((key) => {
    const progress = JSON.parse(localStorage.getItem(key) ?? '{}');
    progress.topics.portuguese = { startUnit: 4 };
    localStorage.setItem(key, JSON.stringify(progress));
  }, STORAGE_KEY);
  await page.reload();
  await expect(card(page).getByRole('button', { name: /Ascolta/ })).toBeHidden();
  for (const word of ['quando', 'custa', 'isto'])
    await card(page).getByRole('button', { name: word, exact: true }).click();
  // Change of mind: a placed word can be taken back.
  await card(page).getByRole('group').getByRole('button').first().click();
  await expect(card(page).getByRole('group').getByRole('button')).toHaveText(['custa', 'isto']);
  for (const word of ['custa', 'isto']) {
    await card(page).getByRole('group').getByRole('button', { name: word }).click();
  }
  for (const word of ['Quanto', 'custa', 'isto']) {
    await card(page).getByRole('button', { name: word, exact: true }).click();
  }
  await card(page).getByRole('button', { name: 'Controlla' }).click();
  await expect(card(page).getByRole('status')).toContainText('Giusto');
});

test('writes a missing word, forgiving the accents', async ({ page }) => {
  await open(page, {
    ...only('portuguese'),
    concepts: { 'pt:também': { streak: 4, introducedAt: 1 } },
  });
  const field = card(page).getByRole('textbox', { name: 'La parola che manca' });
  await expect(card(page).getByRole('button', { name: 'Controlla' })).toBeDisabled();
  await field.fill('Tambem');
  await field.press('Enter');
  await expect(card(page).getByRole('status')).toContainText('Giusto');
  await expect(card(page).getByRole('heading')).toContainText('também');
  expect((await saved(page)).concepts['pt:também']?.streak).toBe(5);
});

test('gives the answer when a word does not come to mind', async ({ page }) => {
  await open(page, {
    ...only('portuguese'),
    concepts: { 'pt:também': { streak: 4, introducedAt: 1 } },
  });
  await card(page).getByRole('button', { name: 'Non lo so' }).click();
  await expect(card(page).getByRole('status')).toContainText('Non questa volta');
  await expect(card(page).getByRole('heading')).toContainText('também');
});

test('skips the lessons of what is already known', async ({ page }) => {
  await open(page, only('portuguese'));
  await card(page).getByRole('button', { name: 'Lo so già' }).click();
  await expect(card(page, 1)).toBeInViewport({ ratio: 0.99 });
  await expect(card(page, 1)).not.toContainText('Il saluto segue la luce');
  const known = (await saved(page)).concepts['pt-greetings'];
  expect(known?.streak).toBe(2);
  expect(known?.card?.dueAt).toBeGreaterThan(Date.now() + 86_400_000);
});

test('asks to move the slider before confirming an estimate', async ({ page }) => {
  await open(page, { ...only('ai'), concepts: { 'ai-tokens': { streak: 1, introducedAt: 1 } } });
  const confirm = card(page).getByRole('button', { name: 'Conferma la stima' });
  await expect(confirm).toBeDisabled();
  await card(page).getByRole('slider').fill('1300');
  await confirm.click();
  await expect(card(page)).toContainText('La risposta è 1330 token');
  await expect(card(page).locator('.explanation')).toContainText('Giusto');
});

test('solves five calculations against the clock', async ({ page }) => {
  await open(page, only('mental-math'));
  for (let index = 0; !(await card(page, index).getByRole('button', { name: 'Via' }).isVisible()); index++) {
    await nextCard(page, index);
  }
  await page.getByRole('button', { name: 'Via' }).last().click();
  for (let solved = 0; solved < 5; solved++) {
    const text = (await page.locator('.math-problem').textContent()) ?? '';
    const [a = 0, b = 0] = text.split(/[^\d]+/).map(Number);
    const answer = text.includes('+')
      ? a + b
      : text.includes('−')
        ? a - b
        : text.includes('×')
          ? a * b
          : a / b;
    for (const digit of String(answer)) {
      await page.locator('.math-keys').getByRole('button', { name: digit, exact: true }).click();
    }
  }
  await expect(page.getByText('nuovo record sui cinque calcoli')).toBeVisible();
  expect((await saved(page)).fastestSprint).toBeGreaterThan(0);
});

test('changes topics and starts a path from a later unit', async ({ page }) => {
  await open(page);
  await page.getByRole('button', { name: 'Temi' }).click();
  const topics = page.getByRole('dialog');
  const active = topics.getByRole('button', { name: 'Attivo' });
  for (let left = TOPICS.length - 1; left > 0; left--) {
    await active.last().click();
    await expect(active).toHaveCount(left);
  }
  await topics.getByRole('button', { name: 'Vedi il percorso' }).click();
  await topics.getByRole('listitem').filter({ hasText: 'In giro' }).getByRole('button').click();
  await topics.getByRole('button', { name: 'Chiudi' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
  await nextCard(page, 0);
  await expect(card(page, 1).getByRole('heading')).toHaveText('Per i luoghi si usa «ficar»');
});

test('opens the next unit when the current one is remembered', async ({ page }) => {
  const others = portuguese.units[0].concepts.map(({ id }) => id).filter((id) => id !== 'pt-goodbye');
  // One concept short of the 80% that opens the next unit.
  const remembered = others.slice(0, Math.ceil(portuguese.units[0].concepts.length * 0.8) - 1);
  const { concepts } = remembered.reduce(
    (progress, id) => recordAnswer(progress, id, { correct: true, points: 0 }, Date.now()),
    emptyProgress(),
  );
  await open(page, {
    ...only('portuguese'),
    concepts: { ...concepts, 'pt-goodbye': { streak: 0, introducedAt: 1 } },
  });
  await card(page).getByRole('button', { name: 'Até amanhã' }).click();
  await nextCard(page, 0);
  await nextCard(page, 1);
  await expect(card(page, 2)).toContainText('Unità 2: Come si legge');
});

test('keeps cards aligned when the screen rotates, even while scrolling', async ({ page }) => {
  await open(page);
  await nextCard(page, 0);
  await page.setViewportSize({ width: 640, height: 360 });
  await expect(card(page, 1)).toBeInViewport({ ratio: 0.99 });
  await card(page, 1).getByRole('button', { name: 'Prossima carta' }).dispatchEvent('click');
  await page.setViewportSize({ width: 360, height: 640 });
  await expect(card(page, 2)).toBeInViewport({ ratio: 0.99 });
});

test('a late end of the previous scroll does not cancel the next one', async ({ page }) => {
  await open(page);
  await nextCard(page, 0);
  await card(page, 1).getByRole('button', { name: 'Prossima carta' }).dispatchEvent('click');
  await page.locator('#feed').dispatchEvent('scrollend');
  await page.setViewportSize({ width: 640, height: 360 });
  await expect(card(page, 2)).toBeInViewport({ ratio: 0.99 });
});

test('finds saved cards again', async ({ page }) => {
  await open(page, only('portuguese'));
  await card(page).getByRole('button', { name: 'Salva' }).click();
  await page.getByRole('button', { name: 'Temi' }).click();
  await page.getByRole('button', { name: 'Carte salvate' }).click();
  await expect(page.getByRole('dialog')).toContainText('Il saluto segue la luce');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('suggests a pause when the session time is over', async ({ page }) => {
  await page.clock.install();
  await open(page, only('ai'));
  await page.clock.runFor('05:05');
  await nextCard(page, 0);
  await nextCard(page, 1);
  await expect(card(page, 2)).toContainText('5 minuti spesi bene');
  const stop = card(page, 2).getByRole('button', { name: 'Per oggi basta' });
  await expect(stop).toBeInViewport({ ratio: 1 });
  await stop.click();
  await expect(card(page, 2)).toContainText('A domani');
});

test('works offline once opened', async ({ page, context }) => {
  await open(page);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  await expect(card(page).getByRole('heading')).toBeVisible();
});

const newsItem = (id: string) => ({
  id: `news-${id}`,
  date: new Date().toISOString().slice(0, 10),
  lesson: { title: `Notizia ${id}`, body: 'Testo.', source: 'https://example.com' },
  exercises: [{ type: 'choice', prompt: `Domanda ${id}?`, options: ['Sì', 'No', 'Forse'], why: 'Perché.' }],
});

test('looks for more news when they run out', async ({ page }) => {
  let published = [newsItem('uno')];
  await page.route('**/news.json', (route) => route.fulfill({ json: published }));
  await page.clock.install();
  await open(page, { ...only('news'), ...read('news-uno') }, JSON.stringify(published));
  await expect(card(page)).toContainText('Domanda uno?');

  published = [newsItem('uno'), newsItem('due')];
  await page.clock.runFor('10:30');
  await nextCard(page, 0);
  await expect(page.getByText('Una notizia nuova')).toBeVisible();
  for (let index = 1; index < 4; index++) await nextCard(page, index);
  await expect(page.locator('#feed')).toContainText('Notizia due');
});

test('keeps the news for offline use, and ignores a broken file', async ({ page, context }) => {
  await page.route('**/news.json', (route) => route.fulfill({ json: [newsItem('uno')] }));
  await open(page, only('news'), '[]');
  await expect
    .poll(() => page.evaluate((key) => localStorage.getItem(key), NEWS_KEY))
    .toContain('Notizia uno');
  await page.evaluate(() => navigator.serviceWorker.ready);

  await page.unroute('**/news.json');
  await page.route('**/news.json', (route) => route.fulfill({ body: '<!doctype html>' }));
  await page.reload();
  await expect(card(page)).toContainText('Notizia uno');

  await page.unroute('**/news.json');
  await context.setOffline(true);
  await page.reload();
  await expect(card(page)).toContainText('Notizia uno');
});

test('goes on with the lessons added after the app was built, also offline', async ({ page, context }) => {
  const { date, ...lesson } = newsItem('due');
  await page.route('**/lessons.json', (route) =>
    route.fulfill({ json: [{ ...lesson, id: 'lesson-due', topic: 'science' }] }),
  );
  await open(page, {
    ...only('science'),
    concepts: Object.fromEntries(science.concepts.map(({ id }) => [id, { streak: 2, introducedAt: 1 }])),
  });
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem('ancora-una.lessons')))
    .toContain('Notizia due');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.unroute('**/lessons.json');
  await context.setOffline(true);
  await page.reload();
  await expect(card(page).getByRole('heading')).toHaveText('Notizia due');
});

test('every exercise fits a small phone, and answers stay reachable', async ({ page }) => {
  // The longest questions and options.
  const ids = ['health-hazard-ratio', 'news-opus-5-6', 'fin-value-at-risk', 'health-p-value'];
  await open(page, read(...ids));
  for (let index = 0; index < 4; index++) {
    const overflow = await card(page, index).evaluate((element) => element.scrollWidth - element.clientWidth);
    expect(overflow).toBe(0);
    await expect(card(page, index).getByRole('button', { name: 'Prossima carta' })).toBeInViewport();
    await nextCard(page, index);
  }
});

test('a Portuguese text and its answers fit a small phone', async ({ page }) => {
  const unit = portuguese.units.findIndex(({ concepts }) =>
    concepts.some(({ id }) => id === 'pt-read-cooking'),
  );
  await open(page, {
    topics: { ...only('portuguese').topics, portuguese: { startUnit: unit } },
    ...read('pt-read-cooking'),
  });
  const overflow = await card(page).evaluate((element) => element.scrollWidth - element.clientWidth);
  expect(overflow).toBe(0);
  await expect(card(page).locator('.passage')).toBeVisible();
  const answers = card(page).locator('.options button');
  await answers.last().scrollIntoViewIfNeeded();
  await answers.last().click();
  await expect(card(page).getByRole('status')).toBeInViewport();
});

test('respects reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, { ...only('portuguese'), ...read('pt-greetings') });
  await card(page).getByRole('button', { name: 'Boa tarde' }).click();
  await expect(page.locator('.burst')).toBeHidden();
  const animation = await card(page)
    .getByRole('button', { name: 'Prossima carta' })
    .evaluate((element) => getComputedStyle(element).animationName);
  expect(animation).toBe('none');
});
