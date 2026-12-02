import type { ReactNode } from 'react';
import { TapeMeasure } from './art/technical';

/**
 * Steps strung along a tape measure: horizontal from 1024px, vertical down the left edge below.
 * Each step's numeral is HTML sitting on a tick.
 */
function Steps({ children }: { children: ReactNode }) {
  return <div className="relative">
    <TapeMeasure className="absolute top-0 left-0 hidden h-auto w-full lg:block" />
    <TapeMeasure vertical className="absolute top-0 -left-1 h-full w-14 lg:hidden" />
    <ol className="relative grid gap-10 pl-20 lg:grid-cols-4 lg:gap-8 lg:pt-[clamp(6rem,10vw,9rem)] lg:pl-[10%]">{children}</ol>
  </div>;
}

function Step({ number, title, children }: { number: string; title: ReactNode; children: ReactNode }) {
  return <li className="relative">
    <span aria-hidden="true" className="absolute -top-[clamp(2.2rem,3vw,3rem)] left-0 hidden h-[clamp(2.2rem,3vw,3rem)] w-px bg-accent lg:block" />
    <span className="block font-mono text-[clamp(3rem,5.5vw,4.6rem)] leading-none font-medium tracking-[-.04em] text-primary-ink">{number}</span>
    <h3 className="mt-3 text-[1.5rem]">{title}</h3>
    <p className="mt-2 text-muted">{children}</p>
  </li>;
}

export const MeasureSteps = Object.assign(Steps, { Step });
