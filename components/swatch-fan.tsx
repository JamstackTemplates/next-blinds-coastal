import type { CSSProperties } from 'react';
import { fabrics, opacityLabels } from '../content/fabrics';
import { SwatchWeave } from './art/weaves';
import { SiteLink } from './site-link';

/** Six swatches fanned from a brass screw post; a scroll-snapped row below 1024px. */
export function SwatchFan({ ids }: { ids: string[] }) {
  const items = ids.map(id => fabrics.find(f => f.id === id)).filter(f => f !== undefined);
  // A 100° spread leaves each swatch's top-left corner (name and opacity) clear of the next one.
  const step = 100 / Math.max(1, items.length - 1);
  return <div className="relative lg:h-[36rem]">
    <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 lg:block lg:overflow-visible lg:pb-0">
      {items.map((fabric, i) => <li key={fabric.id} className="shrink-0 snap-start lg:absolute lg:bottom-6 lg:left-[40%]"
        style={{ '--r': `${-58 + i * step}deg` } as CSSProperties}>
        <SiteLink href={`/fabrics/#${fabric.id}`} className="fan-swatch pinked relative block w-[9.5rem] bg-surface no-underline shadow-[0_10px_24px_-14px_rgb(0_0_0/.5)] lg:w-[12.5rem] lg:origin-[50%_calc(100%-1.6rem)] lg:[transform:rotate(var(--r))]">
          <span className="block border-b border-line px-3 pt-3 pb-2">
            <span className="block font-display text-[1.15rem] leading-tight">{fabric.name}</span>
            <span className="label mt-0.5 block !text-[.62rem] lg:!tracking-[.03em]">{opacityLabels[fabric.opacity]}{fabric.opennessPct ? ` ${fabric.opennessPct}%` : ''}</span>
          </span>
          <SwatchWeave id={`fan-${fabric.id}`} hex={fabric.hex} opacity={fabric.opacity} opennessPct={fabric.opennessPct} className="h-[13rem] w-full lg:h-[19rem]" />
          <span aria-hidden="true" className="absolute bottom-[1.1rem] left-1/2 hidden size-4 -translate-x-1/2 rounded-full border-2 border-ink/40 bg-bg lg:block" />
        </SiteLink>
      </li>)}
    </ul>
    <span aria-hidden="true" className="absolute bottom-[2.25rem] left-[calc(40%+6.25rem)] z-30 hidden size-7 -translate-x-1/2 rounded-full border-2 border-[#7a5a22] bg-[radial-gradient(circle_at_35%_35%,#f3d58a,#c99a3c_55%,#8a6420)] shadow-[0_3px_6px_rgb(0_0_0/.35)] lg:block" />
  </div>;
}
