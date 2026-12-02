"use client";
import { useEffect, useState } from 'react';
import { openingLabel, type OpeningHours } from '../lib/hours';
import { site } from '../lib/site';

/**
 * Open-now chip for the showroom. Static output says "See showroom hours"; the browser computes
 * the status in the configured time zone and refreshes it every minute. Renders nothing without hours.
 */
const STATIC_LABEL = 'See showroom hours';

export function OpenBadge({ hours, className = '' }: { hours: readonly OpeningHours[]; className?: string }) {
  const [label, setLabel] = useState(STATIC_LABEL);
  useEffect(() => {
    if (!hours.length) return;
    const update = () => setLabel(openingLabel(hours, site.timeZone).replace('See opening hours', STATIC_LABEL));
    update();
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours]);
  if (!hours.length) return null;
  const state = label.startsWith('Open') ? 'open' : label.startsWith('Closed') ? 'closed' : 'neutral';
  return <span className={`inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[.74rem] font-medium uppercase tracking-[.08em] max-sm:text-[.68rem] max-sm:tracking-[.05em] ${className}`}>
    <span aria-hidden="true" className={`size-2.5 rounded-full ${state === 'open' ? 'bg-primary-ink shadow-[0_0_0_3px_color-mix(in_oklab,var(--primary-ink)_25%,transparent)]' : state === 'closed' ? 'bg-accent' : 'bg-muted'}`} />
    <span role="status" aria-live="polite">{label}</span>
  </span>;
}
