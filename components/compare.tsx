import type { CSSProperties, ReactNode } from 'react';
import { formatPrice } from '../content/business';
import { swatchesFor } from '../content/fabrics';
import { childSafetyLabels, families, productsIn, ratingLabels, type FamilyId } from '../content/products';
import { familySummary, mm, ratingKeys, weeks } from '../lib/catalogue';
import { FittedWindow } from './art/fitted-window';
import { Icon, type IconName } from './art/icons';
import { FamilyElevation } from './art/technical';
import { SiteLink } from './site-link';
import { SlatMeter } from './slat-meter';

const ratingIcons: Record<typeof ratingKeys[number], IconName> = { lightControl: 'sun', privacyDay: 'eye', privacyNight: 'moon', insulation: 'thermometer' };

/** The static Light Test Window triptych: three framed windows, each half open, on one floor strip. */
export function Triptych({ children }: { children?: ReactNode }) {
  return <div>
    <ul className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
      {families.map(family => <li key={family.id} className="w-[78%] shrink-0 snap-start md:w-auto">
        <a href={`#${family.anchor}`} className="group block no-underline">
          <div className="sheet p-1.5 transition-transform group-hover:-translate-y-1" style={{ '--c': .5 } as CSSProperties}>
            <FittedWindow families={[family.id]} idPrefix={`tri-${family.id}`} className="block h-auto w-full" />
          </div>
          <p className="mt-4 flex items-center gap-2 font-display text-[1.5rem] group-hover:text-primary-ink"><Icon name={family.id} className="size-6 text-primary-ink" />{family.name}</p>
          <p className="mt-1 text-muted">{family.summary}</p>
        </a>
      </li>)}
    </ul>
    {children}
  </div>;
}

export interface ScheduleLabels {
  wet: string; childSafety: string; operation: string; maxSize: string; leadTime: string; price: string;
  yes: string; no: string; some: string; weeks: string;
}

function wetText(value: 'all' | 'some' | 'none', l: ScheduleLabels) {
  return value === 'all' ? l.yes : value === 'some' ? l.some : l.no;
}

/** The comparison as a draughting-sheet window schedule: a real table from 768px, mini-sheets below. */
export function WindowSchedule({ labels: l }: { labels: ScheduleLabels }) {
  const sums = families.map(f => ({ family: f, s: familySummary(f.id) }));
  type Row = { key: string; label: string; icon: IconName; cell: (s: ReturnType<typeof familySummary>, id: FamilyId) => ReactNode };
  const rows: Row[] = [
    ...ratingKeys.map((key): Row => ({ key, label: ratingLabels[key], icon: ratingIcons[key],
      cell: s => <SlatMeter value={s.ratings[key][0]} max={s.ratings[key][1]} label={ratingLabels[key]} /> })),
    { key: 'wet', label: l.wet, icon: 'droplet', cell: s => <span className="inline-flex items-center gap-2"><Icon name="droplet" className={`size-4 ${s.wetAreas === 'none' ? 'text-muted opacity-50' : 'text-primary-ink'}`} />{wetText(s.wetAreas, l)}</span> },
    { key: 'child', label: l.childSafety, icon: 'cleat', cell: s => s.childSafety.map(c => <span key={c} className="block">{childSafetyLabels[c]}</span>) },
    { key: 'operation', label: l.operation, icon: 'ruler', cell: (_, id) => families.find(f => f.id === id)!.operation },
    { key: 'size', label: l.maxSize, icon: 'tape', cell: s => <span className="font-mono text-[.85rem]">{mm(s.maxWidthMm)} × {mm(s.maxDropMm)} mm</span> },
    { key: 'lead', label: l.leadTime, icon: 'calendar', cell: s => <span className="font-mono text-[.85rem]">{weeks(s.leadTimeWeeks)} {l.weeks}</span> },
    { key: 'price', label: l.price, icon: 'tag', cell: s => <span className="font-display text-[1.5rem]">{formatPrice(s.guidePriceFrom)}</span> },
  ];
  return <>
    <table className="hidden w-full border-collapse text-left md:table">
      <caption className="sr-only">Roller blinds, sheer curtains and plantation shutters compared</caption>
      <thead>
        <tr className="border-b-2 border-ink/70">
          <td className="w-[24%]" />
          {sums.map(({ family }) => <th key={family.id} scope="col" className="px-4 pb-4 align-bottom">
            <a href={`#${family.anchor}`} className="flex items-center gap-2 font-display text-[1.35rem] font-normal no-underline hover:text-primary-ink"><Icon name={family.id} className="size-6 text-primary-ink" />{family.name}</a>
          </th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map(row => <tr key={row.key} className="border-b border-line">
          <th scope="row" className="py-3.5 pr-4"><span className="label flex items-center gap-2.5 !text-ink"><Icon name={row.icon} className="size-[18px] text-muted" />{row.label}</span></th>
          {sums.map(({ family, s }) => <td key={family.id} className="px-4 py-3.5 align-middle">{row.cell(s, family.id)}</td>)}
        </tr>)}
      </tbody>
    </table>
    <div className="grid gap-5 md:hidden">
      {sums.map(({ family, s }) => <div key={family.id} className="sheet p-5">
        <h3 className="flex items-center gap-2 text-[1.4rem]"><Icon name={family.id} className="size-6 text-primary-ink" />{family.name}</h3>
        <dl className="mt-3">
          {rows.map(row => <div key={row.key} className="flex items-center justify-between gap-4 border-b border-line py-2.5 last:border-b-0">
            <dt className="label flex items-center gap-2"><Icon name={row.icon} className="size-4" />{row.label}</dt>
            <dd className="text-right">{row.cell(s, family.id)}</dd>
          </div>)}
        </dl>
      </div>)}
    </div>
  </>;
}

export interface SpecLabels {
  maxSize: string; leadTime: string; weeks: string; childSafety: string; wet: string; yes: string; no: string;
  from: string; availableIn: string; stamp: string; ask: string;
}

/** A family spec sheet: its elevation on one side, its products as schedule rows on the other. */
export function SpecSheet({ family, flip, labels: l, children }: { family: FamilyId; flip?: boolean; labels: SpecLabels; children?: ReactNode }) {
  const info = families.find(f => f.id === family)!;
  return <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
    <div className={`lg:col-span-4 ${flip ? 'lg:order-2' : ''}`}>
      <div className="lg:sticky lg:top-8">
        <h2 className="flex items-center gap-3 text-[clamp(2.2rem,4vw,3.2rem)]">{info.name}</h2>
        <p className="mt-4 font-display text-[1.25rem] leading-snug text-muted">{info.summary}</p>
        <div className="relative mt-8">
          <FamilyElevation family={family} className="block h-auto w-full max-w-md" />
          {family === 'shutter' ? <div className="label pointer-events-none absolute inset-x-0 top-0 grid grid-cols-[30%_29%_41%] text-center !text-accent" aria-hidden="true"><span /><span>64 mm</span><span>89 mm</span></div> : null}
        </div>
        {children}
      </div>
    </div>
    <ul className={`sheet grid content-start self-start lg:col-span-8 ${flip ? 'lg:order-1' : ''}`}>
      {productsIn(family).map(p => {
        const swatches = swatchesFor(p.id);
        return <li key={p.id} id={p.id} className={`relative overflow-hidden border-t border-line p-5 first:border-t-0 sm:p-8 ${p.available ? '' : 'hatched'}`}>
          {p.available ? null : <p className="mb-4 inline-block -rotate-3 border-2 border-double border-accent bg-surface/80 px-3 py-1 font-mono text-[.74rem] font-medium tracking-[.16em] text-accent">{l.stamp}</p>}
          <div className="grid gap-5 md:grid-cols-[1fr_auto]">
            <div>
              <h3 className="text-[1.45rem]">{p.name}</h3>
              <p className="mt-2 max-w-xl text-muted">{p.summary}</p>
              <p className="mt-2 text-[.92rem]">{p.operation}</p>
              {p.available ? null : <p className="mt-3 font-medium text-ink">{p.note} <SiteLink href="/contact/" className="text-link">{l.ask}</SiteLink></p>}
            </div>
            <p className="md:text-right"><span className="label block">{l.from}</span><span className="font-display text-[2rem] leading-none">{formatPrice(p.guidePriceFrom)}</span></p>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 border-t border-line pt-4 sm:grid-cols-4">
            {ratingKeys.map(key => <div key={key}><dt className="label !text-[.64rem]">{ratingLabels[key]}</dt><dd className="mt-1"><SlatMeter value={p[key]} label={ratingLabels[key]} /></dd></div>)}
          </dl>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 font-mono text-[.8rem] sm:grid-cols-4">
            <div><dt className="label !text-[.64rem]">{l.maxSize}</dt><dd>{mm(p.maxWidthMm)} × {mm(p.maxDropMm)}</dd></div>
            <div><dt className="label !text-[.64rem]">{l.leadTime}</dt><dd>{weeks(p.leadTimeWeeks)} {l.weeks}</dd></div>
            <div><dt className="label !text-[.64rem]">{l.childSafety}</dt><dd>{childSafetyLabels[p.childSafety]}</dd></div>
            <div><dt className="label !text-[.64rem]">{l.wet}</dt><dd className="flex items-center gap-1.5"><Icon name="droplet" className={`size-4 ${p.wetAreas ? 'text-primary-ink' : 'opacity-40'}`} />{p.wetAreas ? l.yes : l.no}</dd></div>
          </dl>
          {swatches.length ? <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
            <span className="label mr-1 !text-[.64rem]">{l.availableIn}</span>
            {swatches.map(s => <SiteLink key={s.id} href={`/fabrics/#${s.id}`} title={s.name} className="size-6 rounded-full border border-ink/30 shadow-[inset_0_0_0_2px_var(--surface)] transition-transform hover:scale-125" style={{ background: s.hex }}>
              <span className="sr-only">{s.name}</span>
            </SiteLink>)}
          </div> : null}
        </li>;
      })}
    </ul>
  </div>;
}
