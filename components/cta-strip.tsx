import type { ReactNode } from 'react';
import { SiteLink } from './site-link';

/** A narrow linen strip: a ticked dimension line spans the sentence and the primary button. */
export function CtaStrip({ children, button, href = '/contact/' }: { children: ReactNode; button: ReactNode; href?: string }) {
  return <section aria-label="Next step" className="border-y border-line bg-bg">
    <div className="wrap py-12 sm:py-14">
      <div className="dim-line !text-accent" aria-hidden="true" />
      <div className="flex flex-wrap items-center justify-between gap-6 py-6">
        <p className="max-w-[30ch] font-display text-[clamp(1.5rem,2.8vw,2.2rem)] leading-tight">{children}</p>
        <SiteLink href={href} className="button">{button}</SiteLink>
      </div>
      <div className="dim-line !text-accent" aria-hidden="true" />
    </div>
  </section>;
}
