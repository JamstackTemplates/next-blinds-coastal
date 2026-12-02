import type { ReactNode } from 'react';

/** Louvre rule: a shutter cut through in section, angled slats between two rails. */
export function LouvreRule({ className = '' }: { className?: string }) {
  const slats = Array.from({ length: 80 }, (_, i) => i * 20);
  return <svg viewBox="0 0 1600 34" preserveAspectRatio="xMidYMid slice" className={`art block h-[34px] w-full ${className}`} aria-hidden="true">
    <rect width="1600" height="34" fill="var(--bg)" />
    <path className="ln" d="M0 4H1600M0 30H1600" />
    {slats.map(x => <g key={x}>
      <path d={`M${x + 2} 25 L${x + 15} 9 L${x + 18} 11 L${x + 5} 27z`} fill="var(--surface)" />
      <path className="ln" d={`M${x + 2} 25 L${x + 15} 9 L${x + 18} 11 L${x + 5} 27z`} />
      <circle cx={x + 10} cy="18" r="1" fill="var(--art-ink)" />
    </g>)}
  </svg>;
}

/** A row of pinking-shears zigzags, used along the bottom of the Fabrics page head. */
export function PinkedEdge({ className = '', fill = 'var(--bg)' }: { className?: string; fill?: string }) {
  const teeth = Array.from({ length: 160 }, (_, i) => `L${i * 10 + 5} 0 L${i * 10 + 10} 10`).join(' ');
  return <svg viewBox="0 0 1600 10" preserveAspectRatio="none" className={`block h-[10px] w-full ${className}`} aria-hidden="true">
    <path d={`M0 10 ${teeth} L1600 10z`} fill={fill} />
  </svg>;
}

/** The gathered wave of a sheer's heading tape, as a scalloped divider. */
export function HeadingTapeWave({ className = '', fill = 'var(--surface)' }: { className?: string; fill?: string }) {
  const n = 40, w = 1600 / n;
  const wave = Array.from({ length: n }, (_, i) => `Q${i * w + w / 2} 30 ${(i + 1) * w} 4`).join(' ');
  const pleats = Array.from({ length: n }, (_, i) => i * w + w / 2);
  return <svg viewBox="0 0 1600 40" preserveAspectRatio="none" className={`art block h-[40px] w-full ${className}`} aria-hidden="true">
    <path d={`M0 4 ${wave} L1600 40 L0 40z`} fill={fill} />
    <path className="ln" d={`M0 4 ${wave}`} />
    <path className="ln-thin" d="M0 10H1600" strokeDasharray="3 5" />
    {pleats.map(x => <path key={x} className="ln-thin" d={`M${x} 18 v20`} />)}
  </svg>;
}

/** Corner registration mark for draughting sheets. */
export function RegistrationMark({ className = 'size-6' }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={`art ${className}`} aria-hidden="true">
    <circle className="ln" cx="12" cy="12" r="6" /><path className="ln" d="M12 1v22M1 12h22" />
  </svg>;
}

/** Draughting-sheet title block. Children are live HTML labels, one cell each. */
export function TitleBlock({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`title-block ${className}`}>{children}</div>;
}
