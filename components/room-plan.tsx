'use client';
import { useEffect, useState } from 'react';
import { productsForRoom, type RoomId } from '../content/products';
import { BeachHousePlan } from './art/scenes';
import { SiteLink } from './site-link';

export interface RoomTag { id: RoomId; name: string; hint: string; x: number; y: number }

/**
 * The cottage plan with six room tags. With JavaScript at 768px and up the tags are buttons that
 * open a callout on the plan; otherwise each room is a <details> listing its products.
 */
export function RoomPlan({ rooms, productsLabel }: { rooms: RoomTag[]; productsLabel: string }) {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState<RoomId | null>(null);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const list = (room: RoomTag) => <ul className="mt-2 grid gap-1.5">
    {productsForRoom(room.id).map(product => <li key={product.id}>
      <SiteLink href={`/compare/#${product.family}`} className="text-link font-medium">{product.name}</SiteLink>
    </li>)}
  </ul>;
  return <div>
    <div className="relative mx-auto max-w-5xl">
      <BeachHousePlan className="block h-auto w-full" />
      {ready ? rooms.map(room => {
        const isOpen = open === room.id;
        return <div key={room.id} className="absolute hidden -translate-x-1/2 -translate-y-1/2 md:block" style={{ left: `${room.x}%`, top: `${room.y}%`, zIndex: isOpen ? 20 : 10 }}>
          <button type="button" aria-expanded={isOpen} aria-controls={`room-${room.id}`} onClick={() => setOpen(isOpen ? null : room.id)}
            className={`room-tag rounded-full border px-3.5 py-1.5 font-mono text-[.75rem] font-medium uppercase tracking-[.08em] shadow-[0_3px_0_rgb(0_0_0/.15)] transition-colors ${isOpen ? 'border-primary bg-primary text-on-primary' : 'border-ink/40 bg-surface hover:bg-seaglass'}`}>
            {room.name}
          </button>
          <div id={`room-${room.id}`} hidden={!isOpen} className="absolute top-[calc(100%+.6rem)] left-1/2 w-64 -translate-x-1/2 border border-line bg-surface p-4 text-left shadow-[0_18px_30px_-18px_rgb(0_0_0/.55)]">
            <p className="text-[.95rem]">{room.hint}</p>
            <p className="label mt-3">{productsLabel}</p>
            {list(room)}
          </div>
        </div>;
      }) : null}
    </div>
    <div className={`mt-8 grid gap-2 sm:grid-cols-2 ${ready ? 'md:hidden' : ''}`}>
      {rooms.map(room => <details key={room.id} className="faq sheet px-4 py-3">
        <summary className="flex items-center justify-between gap-3 font-display text-[1.15rem]">{room.name}<span aria-hidden="true" className="blade inline-block h-1.5 w-6 rounded-full bg-primary" /></summary>
        <p className="mt-2 text-[.95rem] text-muted">{room.hint}</p>
        <p className="label mt-3">{productsLabel}</p>
        {list(room)}
      </details>)}
    </div>
  </div>;
}
