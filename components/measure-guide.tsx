import type { ReactNode } from 'react';
import { products } from '../content/products';
import { MountingDiagram, mountingGeometry } from './art/technical';

/** Vertical timeline on a paper sheet: oversized numerals in the margin joined by a dimension line. */
function List({ children }: { children: ReactNode }) {
  return <ol className="relative grid gap-12">{children}</ol>;
}

function Step({ number, title, children }: { number: string; title: ReactNode; children: ReactNode }) {
  return <li className="relative grid grid-cols-[3.6rem_1fr] gap-5 sm:grid-cols-[5.2rem_1fr] sm:gap-8 [&:last-child>.tl-link]:hidden">
    <span aria-hidden="true" className="self-start text-center font-display text-[clamp(3.5rem,7vw,5.5rem)] leading-[.9] text-primary-ink">{number}</span>
    {/* Dimension line to the next numeral, with ticked ends. */}
    <span aria-hidden="true" className="tl-link absolute top-[clamp(3.7rem,7.6vw,5.6rem)] -bottom-10 left-[1.8rem] w-px bg-accent before:absolute before:-left-1.5 before:top-0 before:h-px before:w-3.5 before:bg-accent after:absolute after:-left-1.5 after:bottom-0 after:h-px after:w-3.5 after:bg-accent sm:left-[2.6rem]" />
    <div className="pt-2">
      <h3 className="text-[1.6rem]">{title}</h3>
      <div className="mt-2 max-w-2xl text-muted">{children}</div>
    </div>
  </li>;
}

export const Timeline = Object.assign(List, { Step });

/** Shortest–longest lead time across every product, in weeks. */
export function LeadTimeSpan() {
  const min = Math.min(...products.map(p => p.leadTimeWeeks[0]));
  const max = Math.max(...products.map(p => p.leadTimeWeeks[1]));
  return <span className="font-mono text-[.95em] text-ink">{min}–{max}</span>;
}

/** The mounting diagram with HTML dimension labels W1–W3 and D1–D3 on each elevation. */
export function Mounting({ inside, outside }: { inside: ReactNode; outside: ReactNode }) {
  const { w: vw, h: vh } = mountingGeometry.viewBox;
  const labels = ([x, y, w, h]: number[]) => [
    ...[.12, .5, .88].map((f, i) => ({ text: `W${i + 1}`, left: x + w * .3, top: y + h * f })),
    ...[.12, .5, .88].map((f, i) => ({ text: `D${i + 1}`, left: x + w * f, top: y + h * .3 })),
  ];
  return <figure>
    <div className="relative">
      <MountingDiagram className="block h-auto w-full" />
      {[mountingGeometry.inside.blind, mountingGeometry.outside.blind].flatMap(labels).map((l, i) =>
        <span key={i} aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 bg-surface px-1 font-mono text-[clamp(.55rem,1.2vw,.8rem)] font-medium text-accent"
          style={{ left: `${(l.left / vw) * 100}%`, top: `${(l.top / vh) * 100}%` }}>{l.text}</span>)}
    </div>
    <figcaption className="mt-4 grid grid-cols-2 gap-6 text-center">
      <span className="label">{inside}</span><span className="label">{outside}</span>
    </figcaption>
  </figure>;
}
