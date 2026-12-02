import type { ReactNode } from 'react';
import { shutterFinishes } from '../content/fabrics';
import { productById } from '../content/products';
import { LouvreBlade } from './art/technical';
import { SwatchWeave } from './art/weaves';
import type { Opacity } from '../content/fabrics';

/** The opacity ladder: four swatches with sun rays passing through, thinning from left to right. */
function Ladder({ children }: { children: ReactNode }) {
  return <ol className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">{children}</ol>;
}

function Rung({ opacity, hex, step, title, children }: { opacity: Opacity; hex: string; step: number; title: ReactNode; children: ReactNode }) {
  const rays = [5, 4, 2, 0][step];
  return <li>
    <div className="relative">
      <svg viewBox="0 0 200 70" className="art block h-auto w-full" aria-hidden="true">
        <circle cx="30" cy="22" r="12" fill="var(--slat-solid)" /><circle className="ln" cx="30" cy="22" r="12" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${46 + i * 2} ${16 + i * 6}L200 ${30 + i * 8}`} stroke="var(--slat-solid)" strokeWidth="3" opacity=".9" strokeLinecap="round" />)}
      </svg>
      <div className="pinked relative mx-auto -mt-2 w-[78%] shadow-[0_12px_24px_-16px_rgb(0_0_0/.55)]">
        <SwatchWeave id={`ladder-${opacity}`} hex={hex} opacity={opacity} opennessPct={3} className="h-40 w-full" />
      </div>
      <svg viewBox="0 0 200 60" className="art block h-auto w-full" aria-hidden="true">
        {Array.from({ length: rays }, (_, i) => <path key={i} d={`M${40 + i * 30} 0L${60 + i * 30} 58`} stroke="var(--slat-solid)" strokeWidth={3 - step * .5} strokeLinecap="round" />)}
        <path className="ln-thin" d="M0 58H200" />
      </svg>
    </div>
    <h3 className="mt-3 text-[1.4rem]">{title}</h3>
    <p className="mt-1.5 text-[.95rem] text-muted">{children}</p>
  </li>;
}

export const OpacityLadder = Object.assign(Ladder, { Rung });

/** A magnifying loupe over a sunscreen weave of the given openness. */
export function Loupe({ openness, hex, children }: { openness: number; hex: string; children: ReactNode }) {
  return <figure className="grid content-start justify-items-start gap-6">
    <div className="relative shrink-0">
      <div className="size-32 overflow-hidden rounded-full border-[6px] border-ink/80 shadow-[inset_0_0_0_2px_var(--surface),0_10px_20px_-12px_rgb(0_0_0/.6)] sm:size-36">
        <div className="size-full scale-[2.2]"><SwatchWeave id={`loupe-${openness}`} hex={hex} opacity="sunscreen" opennessPct={openness} className="size-full" /></div>
      </div>
      <span aria-hidden="true" className="absolute -right-3 -bottom-5 h-14 w-3.5 -rotate-45 rounded-full bg-ink/80" />
      <span className="absolute -top-2 -left-2 rounded-full bg-primary px-2.5 py-1 font-mono text-[.78rem] font-medium text-on-primary">{openness}%</span>
    </div>
    <figcaption className="max-w-xs text-[.98rem] text-muted">{children}</figcaption>
  </figure>;
}

/** Five painted louvre blades laid on a sill; stacked like a closed shutter on small screens. */
export function FinishSill({ suitsLabel }: { suitsLabel: string }) {
  return <ul className="grid gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5 lg:gap-x-0">
    {shutterFinishes.map(f => <li key={f.id} id={f.id} className="group grid scroll-mt-28 grid-rows-[auto_auto_1fr]">
      <div aria-hidden="true" className="pt-2 max-sm:max-w-sm lg:pr-6"><LouvreBlade hex={f.hex} className="block h-auto w-full" /></div>
      <div aria-hidden="true" className="h-4 border-y border-ink/60 bg-surface shadow-[0_8px_0_var(--timber)] max-lg:border-x lg:group-first:border-l lg:group-last:border-r" />
      <div className="pt-6 lg:pr-6">
        <h3 className="font-display text-[1.35rem]">{f.name}</h3>
        <p className="label mt-1 !text-[.62rem]">{suitsLabel}</p>
        <ul className="mt-1.5 grid gap-0.5 font-mono text-[.72rem] uppercase tracking-[.05em]">
          {f.productIds.map(id => <li key={id} className="[text-wrap:balance]">{productById(id)?.name}</li>)}
        </ul>
      </div>
    </li>)}
  </ul>;
}
