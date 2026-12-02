import type { ReactNode } from 'react';
import { business } from '../content/business';
import { OpenBadge } from './open-badge';
import { SiteLink } from './site-link';
import { ThemePhoto } from './theme-photo';

type ContentProps = { children: ReactNode };

function HeroSection({ children }: ContentProps) {
  return <section className="bg-bg" aria-labelledby="hero-heading">
    <div className="wrap grid items-center lg:grid-cols-12 lg:gap-10 lg:py-10">
      <div className="reveal grid content-center gap-6 pt-8 pb-12 lg:col-span-5 lg:py-8">{children}</div>
      <ThemePhoto scene="home" className="-mx-5 aspect-[16/10] border-b border-line bg-position-[center_48%] sm:mx-0 lg:col-span-7 lg:aspect-[4/3] lg:rounded-sm lg:border lg:shadow-[0_18px_45px_-26px_rgb(0_0_0/.55)] max-lg:order-first" />
    </div>
  </section>;
}

function Kicker({ children }: ContentProps) {
  return <p className="label flex items-center gap-3 !text-primary-ink"><span aria-hidden="true" className="h-px w-8 bg-accent" />{children}</p>;
}

/** One plain string. Its last word is set in italic teal, derived here rather than hand-split. */
function Heading({ children }: { children: string }) {
  const text = children.trim();
  const cut = text.lastIndexOf(' ');
  const [lead, last] = cut > 0 ? [text.slice(0, cut + 1), text.slice(cut + 1)] : ['', text];
  // Longer headlines step down a size so a 3- to 12-word line still sits beside the art.
  const size = text.length > 52 ? 'text-[clamp(2.3rem,3.9vw,3.6rem)]' : text.length > 34 ? 'text-[clamp(2.5rem,4.6vw,4.2rem)]' : 'text-[clamp(2.75rem,5.4vw,4.9rem)]';
  return <h1 id="hero-heading" className={`${size} leading-[1.02] tracking-[-.02em] wrap-anywhere`}>
    {lead}<em className="text-primary-ink">{last}</em>
  </h1>;
}

function Introduction({ children }: { children: string }) {
  return <p className="max-w-[34rem] text-[1.12rem] leading-relaxed text-muted lg:text-[1.2rem]">{children}</p>;
}

function Actions({ children }: ContentProps) {
  return <div className="flex flex-wrap items-center gap-x-7 gap-y-4">{children}</div>;
}

function Primary({ children }: ContentProps) {
  return <SiteLink href="/contact/" className="button text-[1.02rem]">{children}</SiteLink>;
}

function Secondary({ children }: ContentProps) {
  return <SiteLink href="/compare/" className="arrow-link">{children}</SiteLink>;
}

function Status() {
  return business.hours.length ? <div><OpenBadge hours={business.hours} /></div> : null;
}

export const Hero = Object.assign(HeroSection, { Kicker, Heading, Introduction, Actions, Primary, Secondary, Status });
