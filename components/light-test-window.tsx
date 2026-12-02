'use client';

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { formatPrice } from '../content/business';
import { families, productsIn, ratingLabels, type FamilyId } from '../content/products';
import { familyRating, ratingKeys } from '../lib/catalogue';
import { Icon, type IconName } from './art/icons';
import { SlatMeter } from './slat-meter';
import { SiteLink } from './site-link';
import { ThemePhoto } from './theme-photo';

const ratingIcons: Record<typeof ratingKeys[number], IconName> = { lightControl: 'sun', privacyDay: 'eye', privacyNight: 'moon', insulation: 'thermometer' };

/**
 * The signature element. Family tabs are a radio group that swaps the fitted window and rating
 * panel with CSS :checked, so it works without JavaScript (at half open). With JavaScript a
 * tilt-rod slider lowers the roller, draws the sheer or closes the louvres.
 */
export function LightTestWindow({ children, sliderLabel }: { children?: ReactNode; sliderLabel: string }) {
  const [closed, setClosed] = useState(50);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <div className="ltw grid gap-8 lg:grid-cols-12 lg:gap-10" style={{ '--c': closed / 100 } as CSSProperties}>
    <div className="lg:col-span-7">
      <fieldset className="relative z-10 flex flex-wrap justify-center gap-3 sm:gap-5">
        <legend className="sr-only">What’s fitted in the window</legend>
        {families.map((family, i) => <label key={family.id} className="relative cursor-pointer">
          <input type="radio" name="ltw-family" value={family.id} defaultChecked={i === 0} className="peer sr-only" />
          <span className="ltw-tag relative inline-flex items-center gap-2 rounded-[3px] border border-ink/40 bg-surface px-3.5 py-2 pl-7 text-[.92rem] font-semibold shadow-[0_2px_0_rgb(0_0_0/.12)]">
            <span aria-hidden="true" className="absolute top-1/2 left-2.5 size-2 -translate-y-1/2 rounded-full border border-current" />
            <span aria-hidden="true" className="absolute -top-4 left-1/2 h-4 w-px bg-ink/50" />
            {family.singular}
          </span>
        </label>)}
      </fieldset>
      <div className="sheet mt-5 p-2 shadow-[0_24px_40px_-30px_rgb(0_0_0/.5)]">
        <div className="light-test-photo relative isolate aspect-[75/56] overflow-hidden" aria-hidden="true">
          <ThemePhoto scene="light-test" className="absolute inset-0" />
          <div className="light-test-glass">
            <div className="light-test-roller" data-fit="roller" />
            <div className="light-test-sheer" data-fit="sheer" />
            <div className="light-test-shutter" data-fit="shutter" />
          </div>
          <div className="light-test-sun light-test-sun--roller" data-fit="roller" />
          <div className="light-test-sun light-test-sun--sheer" data-fit="sheer" />
          <div className="light-test-sun light-test-sun--shutter" data-fit="shutter" />
        </div>
      </div>
      {ready ? <label className="mt-4 block">
        <span className="label flex justify-between"><span>{sliderLabel}</span><span aria-hidden="true">{closed}%</span></span>
        <input type="range" min={0} max={100} step={1} value={closed} onChange={event => setClosed(Number(event.target.value))}
          className="tilt-rod mt-1" aria-valuetext={`${closed}% closed`} />
      </label> : null}
    </div>
    <div className="lg:col-span-5">
      {families.map(family => <RatingPanel key={family.id} family={family.id}>{children}</RatingPanel>)}
    </div>
  </div>;
}

function RatingPanel({ family, children }: { family: FamilyId; children?: ReactNode }) {
  const info = families.find(f => f.id === family)!;
  return <div data-fit={family} className="sheet grain p-6 sm:p-8">
    <p className="label flex items-center gap-2"><Icon name={family} className="size-5 text-primary-ink" />{info.name}</p>
    <p className="mt-3 font-display text-[1.45rem] leading-snug">{info.summary}</p>
    <dl className="mt-6 grid gap-3 border-t border-line pt-5">
      {ratingKeys.map(key => <div key={key} className="flex items-center justify-between gap-4">
        <dt className="flex items-center gap-2.5 text-[.95rem]"><Icon name={ratingIcons[key]} className="size-5 text-muted" />{ratingLabels[key]}</dt>
        <dd><SlatMeter value={familyRating(family, key)} /></dd>
      </div>)}
    </dl>
    <ul className="mt-6 grid gap-2 border-t border-line pt-5">
      {productsIn(family).map(product => <li key={product.id} className="flex items-baseline justify-between gap-4 text-[.95rem]">
        <SiteLink href={`/compare/#${family}`} className="hover:text-primary-ink">{product.name}</SiteLink>
        <span className="shrink-0 border-b border-dotted border-line font-mono text-[.8rem] tracking-[.04em]"><span className="text-muted">from </span>{formatPrice(product.guidePriceFrom)}</span>
      </li>)}
    </ul>
    <div className="mt-6">{children}</div>
  </div>;
}
