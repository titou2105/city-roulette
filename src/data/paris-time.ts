// Les séances sont écrites en heure de Paris, en texte : « 2027-01-16 20:30 ». On écrit donc
// l'heure actuelle de la même façon. Dans ce format, l'ordre alphabétique est l'ordre du temps :
// on compare des textes, sans convertir les séances ni se soucier du changement d'heure.

export type ParisTime = {
  /** « AAAA-MM-JJ » */
  day: string;
  /** « AAAA-MM-JJ HH:MM » */
  dateTime: string;
};

// Le fuseau est fixé : le téléphone peut être réglé sur celui d'un autre pays.
const parisFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Paris',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

export function toParisTime(date: Date): ParisTime {
  // Lire chaque morceau par son nom évite de dépendre de l'ordre d'affichage du format.
  const parts = parisFormat.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';

  const day = `${get('year')}-${get('month')}-${get('day')}`;
  return { day, dateTime: `${day} ${get('hour')}:${get('minute')}` };
}

// Calculs sur des jours seuls : faits en UTC, où chaque jour dure 24 h.
export function addDays(day: string, count: number): string {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
}

/** 0 = dimanche, 6 = samedi. */
export function weekdayOf(day: string): number {
  return new Date(`${day}T00:00:00Z`).getUTCDay();
}
