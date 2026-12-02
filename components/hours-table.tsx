'use client';
import { useEffect, useState } from 'react';
import { DAYS, type Day, type OpeningHours } from '../lib/hours';
import { shortDay } from '../lib/hours-format';
import { site } from '../lib/site';
import { closedLabel } from '../content/business';

/** Showroom hours as a schedule grid. Today is highlighted only in the browser. */
export function HoursTable({ hours, className = '' }: { hours: readonly OpeningHours[]; className?: string }) {
  const [today, setToday] = useState<Day | null>(null);
  useEffect(() => {
    const update = () => {
      try {
        const name = new Intl.DateTimeFormat('en-US', { weekday: 'long', ...(site.timeZone ? { timeZone: site.timeZone } : {}) }).format(new Date());
        setToday(DAYS.includes(name as Day) ? name as Day : null);
      } catch { setToday(null); }
    };
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);
  if (!hours.length) return null;
  return <table className={`w-full border-collapse font-mono text-[.82rem] tracking-[.04em] ${className}`}>
    <caption className="sr-only">Showroom hours</caption>
    <tbody>
      {DAYS.map(day => {
        const entry = hours.find(h => h.day === day);
        const isToday = day === today;
        return <tr key={day} className={`border-b border-line last:border-b-0 ${isToday ? 'bg-seaglass' : ''}`}>
          <th scope="row" className="py-2 pr-4 pl-2 text-left font-medium uppercase">
            <abbr title={day} className="no-underline">{shortDay(day)}</abbr>
            {isToday ? <span className="ml-2 text-[.68rem] text-primary-ink">Today</span> : null}
          </th>
          <td className="py-2 pr-2 text-right">{entry?.opens ? `${entry.opens}–${entry.closes}` : <span className="text-muted">{closedLabel}</span>}</td>
        </tr>;
      })}
    </tbody>
  </table>;
}
