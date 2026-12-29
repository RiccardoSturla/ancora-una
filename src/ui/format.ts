export const formatNumber = (value: number): string => value.toLocaleString('it-IT');

export const formatSeconds = (value: number): string =>
  value.toLocaleString('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const formatDate = (isoDate: string): string =>
  new Date(`${isoDate}T12:00`).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' });

/** "1 giorno", "2 giorni". */
export const count = (value: number, one: string, many: string): string =>
  `${formatNumber(value)} ${value === 1 ? one : many}`;
