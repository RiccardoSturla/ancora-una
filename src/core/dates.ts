export const MINUTE = 60_000;
export const HOUR = 60 * MINUTE;
export const DAY = 24 * 60 * MINUTE;

/** Local calendar day as YYYY-MM-DD. */
export function dayKey(time: number): string {
  const date = new Date(time);
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Noon of the day `days` before `time`. Noon keeps the result right across daylight saving changes. */
export function daysBefore(time: number, days: number): number {
  const date = new Date(time);
  date.setDate(date.getDate() - days);
  return date.setHours(12, 0, 0, 0);
}

export function endOfDay(time: number): number {
  return new Date(time).setHours(23, 59, 59, 999);
}
