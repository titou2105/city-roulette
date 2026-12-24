import { addDays, weekdayOf, type ParisTime } from '@/data/paris-time';
import type { ActivitySchedule } from '@/data/types';

/** « Ce soir » : la séance doit finir après cette heure (heure de Paris). À changer ici seulement. */
export const EVENING_START = '18:00';

const SUNDAY = 0;
const SATURDAY = 6;

type Session = {
  /** Jour où la séance commence : une soirée 22:00-04:00 appartient au jour de ses 22 h. */
  day: string;
  /** Fin, « AAAA-MM-JJ HH:MM ». */
  end: string;
  hasTime: boolean;
};

// Formats possibles : voir ActivitySchedule.sessions.
function parseSession(text: string): Session {
  const [day, hours] = text.split(' ');
  // Sans horaire : la séance vaut pour toute la journée (24:00 est après 23:59).
  if (!hours) return { day, end: `${day} 24:00`, hasTime: false };

  const [start, end] = hours.split('-');
  // Fin inconnue : après le début, rien ne garantit que la séance dure encore.
  if (!end) return { day, end: `${day} ${start}`, hasTime: true };

  // Une fin plus petite que le début tombe le lendemain.
  return { day, end: `${end < start ? addDays(day, 1) : day} ${end}`, hasTime: true };
}

function getRemainingSessions(schedule: ActivitySchedule, now: ParisTime): Session[] {
  return schedule.sessions.map(parseSession).filter(({ end }) => end > now.dateTime);
}

/** Vrai si la sortie n'a plus rien à venir, même si elle ne l'était pas le jour de la collecte. */
export function isOver(schedule: ActivitySchedule, now: ParisTime): boolean {
  if (schedule.sessions.length === 0) return schedule.endDate < now.day;
  return getRemainingSessions(schedule, now).length === 0;
}

/** Une séance d'aujourd'hui, pas terminée, qui finit en soirée. Sans horaire connu : jamais. */
export function matchesTonight(schedule: ActivitySchedule, now: ParisTime): boolean {
  return getRemainingSessions(schedule, now).some(
    ({ day, end, hasTime }) => hasTime && day === now.day && end > `${now.day} ${EVENING_START}`,
  );
}

/** Une séance pas terminée le samedi ou le dimanche ; sans séances détaillées, on lit les dates. */
export function matchesWeekend(schedule: ActivitySchedule, now: ParisTime): boolean {
  const { saturday, sunday } = getWeekend(now.day);

  if (schedule.sessions.length === 0) {
    // Le dimanche, une sortie finie la veille ne compte plus.
    const firstDay = now.day > saturday ? now.day : saturday;
    return schedule.startDate <= sunday && schedule.endDate >= firstDay;
  }
  return getRemainingSessions(schedule, now).some(({ day }) => day === saturday || day === sunday);
}

// Le week-end en cours, sinon le prochain.
function getWeekend(today: string): { saturday: string; sunday: string } {
  const weekday = weekdayOf(today);
  const saturday = weekday === SUNDAY ? addDays(today, -1) : addDays(today, SATURDAY - weekday);
  return { saturday, sunday: addDays(saturday, 1) };
}
