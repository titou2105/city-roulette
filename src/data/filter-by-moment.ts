import { toParisTime } from '@/data/paris-time';
import type { Activity, ActivityMoment } from '@/data/types';
import { isOver, matchesTonight, matchesWeekend } from '@/data/schedule-rules';

// Garde les activités faisables au moment choisi (US-1.3). Sans choix : toutes celles qui ne sont
// pas terminées.
// Une vraie sortie est jugée sur ses dates (US-5.4). Une activité fictive n'en a pas : on lit ses
// `moments`.
// `now` est l'heure du tirage ; les tests la fixent.
export function filterByMoment(
  activities: Activity[],
  moment?: ActivityMoment,
  now: Date = new Date(),
): Activity[] {
  const parisNow = toParisTime(now);

  return activities.filter(({ schedule, moments }) => {
    if (!schedule) return !moment || moments.includes(moment);
    if (moment === 'tonight') return matchesTonight(schedule, parisNow);
    if (moment === 'weekend') return matchesWeekend(schedule, parisNow);
    return !isOver(schedule, parisNow);
  });
}
