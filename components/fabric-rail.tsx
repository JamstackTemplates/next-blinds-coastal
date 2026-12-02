'use client';

import { useEffect, useState } from 'react';
import { fabricsByOpacity, opacityLabels, opacityOrder, type Fabric, type Opacity } from '../content/fabrics';
import { productById } from '../content/products';
import { Icon } from './art/icons';
import { SwatchWeave } from './art/weaves';
import { SiteLink } from './site-link';

export interface RailLabels {
  all: string; wetToggle: string; filterLegend: string; inStock: string; backordered: string;
  wet: string; madeUpAs: string; fabric: string; fabrics: string; none: string;
}

type Filter = { opacity: Opacity | 'all'; wet: boolean };
const HASH = 'rail';

function readHash(): Filter {
  const [name, query = ''] = window.location.hash.slice(1).split('?');
  if (name !== HASH) return { opacity: 'all', wet: false };
  const params = new URLSearchParams(query);
  const opacity = params.get('opacity') as Opacity | null;
  return { opacity: opacity && opacityOrder.includes(opacity) ? opacity : 'all', wet: params.get('wet') === '1' };
}

/** Pinked swatch cards hanging from hooks on a chrome rail. */
function Card({ fabric, labels: l }: { fabric: Fabric; labels: RailLabels }) {
  return <li id={fabric.id} className="relative scroll-mt-28 pt-9">
    <span aria-hidden="true" className="rail-rod absolute -inset-x-3 top-0 h-3" />
    <span aria-hidden="true" className="absolute top-1 left-1/2 h-9 w-5 -translate-x-1/2 rounded-t-full border-[2.5px] border-b-0 border-[color:var(--muted)]" />
    <article className="pinked relative bg-surface pb-4 shadow-[0_14px_24px_-18px_rgb(0_0_0/.6)] target:ring-2">
      <SwatchWeave id={`rail-${fabric.id}`} hex={fabric.hex} opacity={fabric.opacity} opennessPct={fabric.opennessPct} className="h-36 w-full" />
      <div className="px-4 pt-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[1.35rem]">{fabric.name}</h3>
          {fabric.wetAreas ? <span title={l.wet} className="mt-1 text-primary-ink"><Icon name="droplet" className="size-5" label={l.wet} /></span> : null}
        </div>
        <p className="label mt-1 !text-primary-ink">{opacityLabels[fabric.opacity]}{fabric.opennessPct ? ` · ${fabric.opennessPct}% open` : ''}</p>
        <p className="mt-2 text-[.9rem] text-muted">{fabric.composition}</p>
        <p className="mt-2 text-[.88rem]">{fabric.care}</p>
        <p className="label mt-3 !text-[.62rem]">{l.madeUpAs}</p>
        <ul className="mt-1 grid gap-0.5 text-[.9rem]">
          {fabric.productIds.map(id => { const p = productById(id)!; return <li key={id}><SiteLink href={`/compare/#${p.family}`} className="text-link font-medium">{p.name}</SiteLink></li>; })}
        </ul>
        <p className={`mt-4 inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[.7rem] font-medium uppercase tracking-[.08em] ${fabric.inStock ? 'border-primary-ink/50 text-primary-ink' : 'border-accent text-accent'}`}>
          <span aria-hidden="true" className={`size-1.5 rounded-full ${fabric.inStock ? 'bg-primary-ink' : 'bg-accent'}`} />{fabric.inStock ? l.inStock : l.backordered}
        </p>
        {!fabric.inStock && fabric.stockNote ? <p className="mt-1.5 text-[.85rem] text-muted">{fabric.stockNote}</p> : null}
      </div>
    </article>
  </li>;
}

function Rail({ items, labels }: { items: Fabric[]; labels: RailLabels }) {
  return <div className="relative">
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(14.5rem,1fr))] gap-x-6 gap-y-10">{items.map(f => <Card key={f.id} fabric={f} labels={labels} />)}</ul>
  </div>;
}

/**
 * Every fabric, ordered sheer → blockout. With JavaScript: opacity chips and a wet-areas toggle,
 * an aria-live count and the filter mirrored in the URL hash (#rail?opacity=sheer&wet=1).
 * Without JavaScript: no chips, every fabric grouped under its opacity heading.
 */
export function FabricRail({ labels }: { labels: RailLabels }) {
  const all = fabricsByOpacity();
  const [filter, setFilter] = useState<Filter | null>(null);
  useEffect(() => {
    setFilter(readHash());
    const onHash = () => {
      setFilter(readHash());
      const target = decodeURIComponent(window.location.hash.slice(1));
      if (target && !target.startsWith(HASH)) requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView());
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const hydrated = filter !== null;
  useEffect(() => {
    // Keep a linked swatch (/fabrics/#<id>) in view once the filter bar replaces the grouped layout.
    const target = decodeURIComponent(window.location.hash.slice(1));
    if (hydrated && target && !target.startsWith(HASH)) document.getElementById(target)?.scrollIntoView();
  }, [hydrated]);

  if (!filter) return <div className="grid gap-14">
    {opacityOrder.map(o => { const items = all.filter(f => f.opacity === o); return items.length ? <div key={o}>
      <h3 className="label mb-6 !text-[.8rem] !text-ink">{opacityLabels[o]}</h3>
      <Rail items={items} labels={labels} />
    </div> : null; })}
  </div>;

  const update = (next: Filter) => {
    setFilter(next);
    const params = new URLSearchParams();
    if (next.opacity !== 'all') params.set('opacity', next.opacity);
    if (next.wet) params.set('wet', '1');
    const query = params.toString();
    history.replaceState(null, '', query ? `#${HASH}?${query}` : window.location.pathname + window.location.search);
  };
  const shown = all.filter(f => (filter.opacity === 'all' || f.opacity === filter.opacity) && (!filter.wet || f.wetAreas));
  const chip = (active: boolean) => `rounded-full border px-4 py-2 text-[.92rem] font-semibold transition-colors ${active ? 'border-primary bg-primary text-on-primary' : 'border-line bg-surface hover:border-primary-ink'}`;
  return <div>
    <div className="mb-12 flex flex-wrap items-center gap-x-6 gap-y-4">
      <div role="group" aria-label={labels.filterLegend} className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={filter.opacity === 'all'} className={chip(filter.opacity === 'all')} onClick={() => update({ ...filter, opacity: 'all' })}>{labels.all}</button>
        {opacityOrder.map(o => <button key={o} type="button" aria-pressed={filter.opacity === o} className={chip(filter.opacity === o)} onClick={() => update({ ...filter, opacity: o })}>{opacityLabels[o]}</button>)}
      </div>
      <button type="button" aria-pressed={filter.wet} className={`${chip(filter.wet)} inline-flex items-center gap-2`} onClick={() => update({ ...filter, wet: !filter.wet })}>
        <Icon name="droplet" className="size-4" />{labels.wetToggle}
      </button>
      <p className="label ml-auto !text-ink" aria-live="polite">{shown.length} {shown.length === 1 ? labels.fabric : labels.fabrics}</p>
    </div>
    {shown.length ? <Rail items={shown} labels={labels} /> : <p className="text-muted">{labels.none}</p>}
  </div>;
}
