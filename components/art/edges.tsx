/**
 * Shaped section edges drawn from the trade: the hem of a roller blind (scalloped or pointed, with
 * a pull ring), closed louvres seen in section, pinking-shears teeth, a tape-measure blade, a torn
 * docket perforation and a stitched seam.
 *
 * Each edge sits inside its section, along its top or bottom, and paints the *neighbouring*
 * section's colour (`fill`) into it, so the band itself appears to end in that shape. Tiles are in
 * CSS pixels (no stretching), so the shapes stay the same size from 360px to 1440px. No text.
 */
export type EdgeKind = 'scallop' | 'pointed' | 'louvre' | 'pinked' | 'tape' | 'torn' | 'stitch';

const tiles: Record<EdgeKind, { w: number; h: number }> = {
  scallop: { w: 64, h: 62 },
  pointed: { w: 48, h: 34 },
  louvre: { w: 22, h: 26 },
  pinked: { w: 16, h: 12 },
  tape: { w: 40, h: 22 },
  torn: { w: 120, h: 22 },
  stitch: { w: 28, h: 16 },
};

function Tile({ kind, fill }: { kind: EdgeKind; fill: string }) {
  const { w, h } = tiles[kind];
  switch (kind) {
    case 'scallop': {
      const d = `M0 12 Q${w / 2} 56 ${w} 12`;
      return <>
        <path d={`${d} L${w} ${h} L0 ${h}z`} fill={fill} />
        <path className="ln" d={d} />
        <path className="ln-thin" d={`M0 6 Q${w / 2} 47 ${w} 6`} strokeDasharray="2 4" />
      </>;
    }
    case 'pointed': {
      const d = `M0 8 L${w / 2} 28 L${w} 8`;
      return <>
        <path d={`${d} L${w} ${h} L0 ${h}z`} fill={fill} />
        <path className="ln" d={d} />
        <path className="ln-thin" d={`M4 4 L${w / 2} 21 L${w - 4} 4`} strokeDasharray="2 4" />
      </>;
    }
    case 'louvre':
      // Closed blades in section: each leans down to the right, overlapping the next.
      return <>
        <path d={`M0 4 L16 18 L${w} 18 L${w} ${h} L0 ${h}z`} fill={fill} />
        <path className="ln" d={`M0 4 L16 18 L${w} 18 M${w} 4 V18`} />
        <path className="ln-thin" d="M3 4 L15 14.5" />
        <circle cx="9" cy="6" r="1" fill="var(--art-ink)" />
      </>;
    case 'pinked':
      return <path d={`M0 ${h} L${w / 2} 2 L${w} ${h}z`} fill={fill} />;
    case 'tape':
      // The blade of a tape measure laid along the join: a tinted strip with graduated ticks.
      return <>
        <rect width={w} height="16" fill="var(--slat-solid)" />
        <rect y="16" width={w} height={h - 16} fill={fill} />
        <path d="M0 16H40" stroke="var(--art-ink)" strokeWidth="1" />
        <path d="M.5 16V3 M20.5 16V7 M10.5 16V10 M30.5 16V10 M5.5 16v-3 M15.5 16v-3 M25.5 16v-3 M35.5 16v-3" stroke="var(--art-ink)" strokeWidth="1" />
      </>;
    case 'torn':
      // A docket torn along its perforation: an irregular edge with punched holes just above it.
      return <>
        <path d={`M0 10 L7 12 L13 9 L21 13 L28 10 L36 12 L43 8 L52 12 L60 10 L68 13 L75 9 L84 12 L92 10 L99 13 L107 9 L114 12 L${w} 10 L${w} ${h} L0 ${h}z`} fill={fill} />
        {[6, 18, 30, 42, 54, 66, 78, 90, 102, 114].map(x => <circle key={x} cx={x} cy="3.5" r="1.8" fill={fill} />)}
      </>;
    case 'stitch':
      return <>
        <path d={`M0 10 L11 10 L14 6 L17 10 L${w} 10 L${w} ${h} L0 ${h}z`} fill={fill} />
        <path d="M2 4h9 M17 4h9" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
      </>;
  }
}

export function Edge({ id, kind, fill, at = 'bottom', pull = false, className = '' }: {
  /** Unique on the page; scopes the SVG pattern id. */
  id: string;
  kind: EdgeKind;
  /** The neighbouring section's colour. */
  fill: string;
  at?: 'top' | 'bottom';
  /** For blind hems: a cord and pull ring hanging from the centre. */
  pull?: boolean;
  className?: string;
}) {
  const { w, h } = tiles[kind];
  const pid = `edge-${id}`;
  const flip = at === 'top';
  return <div aria-hidden="true" className={`edge pointer-events-none absolute inset-x-0 z-[1] ${flip ? 'top-0 -scale-y-100' : 'bottom-0'} ${className}`} style={{ height: h }}>
    <svg className="art block h-full w-full" width="100%" height={h}>
      <defs>
        <pattern id={pid} width={w} height={h} patternUnits="userSpaceOnUse" x="50%"><Tile kind={kind} fill={fill} /></pattern>
      </defs>
      <rect width="100%" height={h} fill={`url(#${pid})`} />
    </svg>
    {pull ? <svg viewBox="0 0 24 28" className="art absolute top-[32px] left-[calc(50%+32px)] h-7 w-6 -translate-x-1/2 overflow-visible">
      <path className="ln" d="M12 0V14" />
      <circle cx="12" cy="21" r="6.5" fill="var(--surface)" className="ln" />
      <circle cx="12" cy="21" r="3" fill="var(--accent)" />
    </svg> : null}
  </div>;
}
