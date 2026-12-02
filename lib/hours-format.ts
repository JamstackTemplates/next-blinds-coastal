import { DAYS, type Day, type OpeningHours } from './hours.ts';

const SHORT: Record<Day, string> = { Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed', Thursday: 'Thu', Friday: 'Fri', Saturday: 'Sat', Sunday: 'Sun' };
export const shortDay = (day: Day) => SHORT[day];

/** Groups consecutive days with the same hours: [{ days: 'Tue–Fri', opens, closes }]. Closed days have no times. */
export function summariseHours(hours: readonly OpeningHours[]) {
  const groups: { from: Day; to: Day; opens?: string; closes?: string }[] = [];
  for (const day of DAYS) {
    const entry = hours.find(h => h.day === day);
    if (!entry) continue;
    const last = groups.at(-1);
    if (last && last.opens === entry.opens && last.closes === entry.closes && DAYS.indexOf(last.to) === DAYS.indexOf(day) - 1) last.to = day;
    else groups.push({ from: day, to: day, opens: entry.opens, closes: entry.closes });
  }
  return groups.map(g => ({ days: g.from === g.to ? SHORT[g.from] : `${SHORT[g.from]}–${SHORT[g.to]}`, opens: g.opens, closes: g.closes }));
}
