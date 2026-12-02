import type { ReactNode } from 'react';

/** 24px line icons: 1.5px stroke, round caps, drawn in currentColor. Decorative unless labelled. */
export type IconName = 'roller' | 'sheer' | 'shutter' | 'sun' | 'eye' | 'moon' | 'thermometer' | 'droplet'
  | 'cleat' | 'tape' | 'swatch' | 'clock' | 'pin' | 'envelope' | 'phone' | 'ruler' | 'calendar' | 'tag';

const paths: Record<IconName, ReactNode> = {
  roller: <><rect x="3.5" y="3" width="17" height="3" rx="1.5" /><path d="M5 6v11h14V6M5 17h14v2H5zM19.5 6v12" /><path d="M8 9.5h8M8 12.5h8" opacity=".5" /></>,
  sheer: <><path d="M3 3.5h18" /><path d="M5 3.5c1 4-1 8 0 12s-1 4 0 5M9 3.5c1 4-1 8 0 12s-1 4 0 5M13 3.5c1 4-1 8 0 12s-1 4 0 5M17 3.5c1 4-1 8 0 12s0 3 1 5" /></>,
  shutter: <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M12 3v18M6 7l4 1.2M6 10.5l4 1.2M6 14l4 1.2M14 7l4 1.2M14 10.5l4 1.2M14 14l4 1.2" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></>,
  eye: <><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  moon: <path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z" />,
  thermometer: <><path d="M10 4.5a2 2 0 0 1 4 0v9.7a4 4 0 1 1-4 0z" /><path d="M12 10v7" /><path d="M16.5 6h2M16.5 9h2" /></>,
  droplet: <path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z" />,
  cleat: <><path d="M5 9h14M5 15h14M9 9v6M15 9v6" /><path d="M12 3v6M12 15v6" /><circle cx="12" cy="21" r=".6" /></>,
  tape: <><rect x="2.5" y="6" width="12" height="12" rx="2" /><circle cx="8.5" cy="12" r="2.5" /><path d="M14.5 15H21.5v3h-1M17 15v1.5M19.5 15v1.5" /></>,
  swatch: <><path d="M6 3h9l3 3v15H6z" /><path d="M6 17l1.5 1.5L9 17l1.5 1.5L12 17l1.5 1.5L15 17l1.5 1.5L18 17" /><circle cx="9" cy="6.5" r="1" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>,
  pin: <><path d="M12 21s-6.5-6.3-6.5-11a6.5 6.5 0 0 1 13 0c0 4.7-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>,
  envelope: <><rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="M3.5 6.5l8.5 7 8.5-7" /></>,
  phone: <path d="M6.5 3.5h3l1.5 4.2-2 1.3a11 11 0 0 0 6 6l1.3-2 4.2 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z" />,
  ruler: <><path d="M3 15.5 15.5 3 21 8.5 8.5 21z" /><path d="M7 11.5l2 2M10 8.5l1.5 1.5M13 5.5l2 2M16 9l1.5 1.5M9.5 14l1.5 1.5" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="1.5" /><path d="M3.5 9.5h17M8 3v4M16 3v4" /></>,
  tag: <><path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5z" /><circle cx="8" cy="8.5" r="1.5" /></>,
};

export function Icon({ name, className = 'size-5', label }: { name: IconName; className?: string; label?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5"
    strokeLinecap="round" strokeLinejoin="round" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
    {paths[name]}
  </svg>;
}

/** The louvred-window mark: a square frame with three tilted louvres (also app/icon.svg). */
export function LouvreMark({ className = 'size-8' }: { className?: string }) {
  return <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <rect x="1.5" y="1.5" width="37" height="37" rx="3" fill="var(--primary)" />
    <rect x="7" y="6.5" width="26" height="27" rx="1" fill="none" stroke="var(--bg)" strokeWidth="2" />
    {[12.5, 20, 27.5].map(y => <path key={y} d={`M10 ${y + 2.6} L30 ${y - 1.6} L30 ${y + .6} L10 ${y + 4.8}z`} fill="var(--bg)" />)}
  </svg>;
}
