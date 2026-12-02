import type { ReactNode } from 'react';
import { business, phoneHref } from '../content/business';
import { mapDirectionsUrl } from '../lib/maps';
import { site } from '../lib/site';
import { ShowroomElevation } from './art/scenes';
import { Icon } from './art/icons';
import { HoursTable } from './hours-table';
import { OpenBadge } from './open-badge';

/** The shopfront art with the live business name overlaid on its blank fascia board. */
export function ShowroomFront({ className = '' }: { className?: string }) {
  return <div className={`relative [container-type:inline-size] ${className}`}>
    <ShowroomElevation className="block h-auto w-full" />
    <div className="absolute top-[11%] left-[13.5%] flex h-[13.2%] w-[73%] items-center justify-center px-[3%] text-center" aria-hidden="true">
      <span className={`line-clamp-2 font-display leading-[1.05] text-ink ${site.name.length > 26 ? 'text-[3.3cqi]' : site.name.length > 16 ? 'text-[4.4cqi]' : 'text-[5.6cqi]'}`}>{site.name}</span>
    </div>
  </div>;
}

/** A carbon-copy docket: ruled paper with a perforated top. */
export function Docket({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`docket relative bg-surface pt-7 shadow-[0_20px_40px_-28px_rgb(0_0_0/.55)] ${className}`}>
    <div aria-hidden="true" className="absolute inset-x-0 top-0 h-3 bg-[radial-gradient(circle_at_6px_0,var(--bg)_4px,transparent_4.5px)] bg-[length:12px_12px]" />
    <div aria-hidden="true" className="absolute inset-x-4 top-4 border-t border-dashed border-line" />
    <div className="relative px-6 pb-7 sm:px-8">{children}</div>
  </div>;
}

/** Address, hours and directions, each hidden when blank. Children are the section's own copy. */
export function ShowroomDetails({ children, directions }: { children?: ReactNode; directions: string }) {
  return <div className="grid gap-5">
    <OpenBadge hours={business.hours} />
    {business.address ? <p className="flex gap-3 text-[1.05rem]"><Icon name="pin" className="mt-1 size-5 shrink-0 text-primary-ink" /><span className="wrap-break-word">{business.address}</span></p> : null}
    <p className="flex gap-3"><Icon name="envelope" className="mt-1 size-5 shrink-0 text-primary-ink" /><a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>{business.email}</a></p>
    {business.phone ? <p className="flex gap-3"><Icon name="phone" className="mt-1 size-5 shrink-0 text-primary-ink" /><a className="text-link" href={phoneHref(business.phone)}>{business.phone}</a></p> : null}
    <HoursTable hours={business.hours} />
    {business.address && business.findUs ? <p className="border-l-2 border-accent pl-4 text-muted">{business.findUs}</p> : null}
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {children}
      {business.address ? <a className="arrow-link" href={mapDirectionsUrl(business.address)} rel="noopener" target="_blank">{directions}</a> : null}
    </div>
  </div>;
}
