/**
 * Large, faint background motifs that sit behind section content: the architect's sun-path
 * diagram, a full-height shutter panel, the horizon outside the showroom, a magnified weave under
 * a loupe and a plan's north point. Line work only, at low opacity, with no text of any kind.
 * Each takes `className` to position it; the `.backdrop` class keeps it behind content.
 */

type ArtProps = { className?: string };

/** Sun-path diagram: horizon, three seasonal arcs, hour ticks and the sun at four o'clock. */
export function SunPath({ className = '' }: ArtProps) {
  const hours = Array.from({ length: 13 }, (_, i) => (Math.PI * (i + 0.5)) / 13);
  return <svg viewBox="0 0 640 360" className={`art backdrop ${className}`} aria-hidden="true">
    <path className="ln" d="M10 330H630" />
    <path className="ln-thin" d="M320 330V20" strokeDasharray="3 6" />
    {[290, 230, 160].map((r, i) => <path key={r} className={i === 1 ? 'ln' : 'ln-thin'} d={`M${320 - r} 330 A${r} ${r * (0.95 - i * 0.12)} 0 0 1 ${320 + r} 330`} strokeDasharray={i === 2 ? '4 5' : undefined} />)}
    {hours.map((a, i) => {
      const x1 = 320 - Math.cos(a) * 296, y1 = 330 - Math.sin(a) * 296 * 0.95;
      const x2 = 320 - Math.cos(a) * 312, y2 = 330 - Math.sin(a) * 312 * 0.95;
      return <path key={i} className="ln" d={`M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`} />;
    })}
    <g transform="translate(503 196)">
      <circle r="22" fill="var(--slat-solid)" />
      <circle r="22" className="ln" />
      {Array.from({ length: 12 }, (_, i) => i * 30).map(d => <path key={d} className="ln-thin" d="M30 0H42" transform={`rotate(${d})`} />)}
    </g>
    <path className="ln-thin" d="M485 212 L340 330 M470 200 L300 330 M500 222 L380 330" strokeDasharray="2 6" />
  </svg>;
}

/** A tall plantation-shutter panel: stiles, rails, a tilt rod and half-open louvres. */
export function ShutterPanel({ className = '', blades = 22 }: ArtProps & { blades?: number }) {
  const top = 46, pitch = 30;
  const bottom = top + blades * pitch;
  return <svg viewBox={`0 0 260 ${bottom + 50}`} className={`art backdrop ${className}`} aria-hidden="true">
    <rect className="ln" x="4" y="4" width="252" height={bottom + 42} rx="2" />
    <rect className="ln-thin" x="22" y="22" width="216" height={bottom + 6} />
    <path className="ln" d={`M22 ${top - 6}H238 M22 ${bottom + 6}H238`} />
    {Array.from({ length: blades }, (_, i) => top + i * pitch + 12).map(y => <g key={y}>
      <path d={`M24 ${y + 7} Q130 ${y - 9} 236 ${y + 7} Q130 ${y + 3} 24 ${y + 7}z`} fill="var(--surface)" opacity=".55" />
      <path className="ln" d={`M24 ${y + 7} Q130 ${y - 9} 236 ${y + 7}`} />
      <path className="ln-thin" d={`M24 ${y + 7} Q130 ${y + 3} 236 ${y + 7}`} />
    </g>)}
    <path className="ln" d={`M130 ${top}V${bottom}`} />
    {[top + 40, bottom - 60].map(y => <rect key={y} className="ln" x="0" y={y} width="6" height="34" rx="1" />)}
  </svg>;
}

/** The view from the esplanade: sea swells, a headland, a Norfolk pine and a few gulls. */
export function Horizon({ className = '' }: ArtProps) {
  const swells = [0, 1, 2, 3, 4].map(i => {
    const y = 210 + i * 20, a = 4 + i * 1.5, w = 90 + i * 30;
    let d = `M0 ${y}`;
    for (let x = 0; x < 1600; x += w) d += ` q${w / 4} ${-a} ${w / 2} 0 t${w / 2} 0`;
    return d;
  });
  return <svg viewBox="0 0 1600 320" preserveAspectRatio="xMidYMax slice" className={`art backdrop ${className}`} aria-hidden="true">
    <path className="ln" d="M0 196H1600" />
    <path d="M1060 196 C1120 150 1180 132 1260 128 C1330 124 1390 146 1450 170 C1500 186 1560 192 1600 194 V196Z" fill="var(--line)" opacity=".6" />
    <path className="ln" d="M1060 196 C1120 150 1180 132 1260 128 C1330 124 1390 146 1450 170 C1500 186 1560 192 1600 194" />
    <g transform="translate(1310 40)">
      <path className="ln" d="M0 160V0" />
      {[0, 1, 2, 3, 4, 5, 6].map(i => {
        const y = 14 + i * 20, w = 14 + i * 7;
        return <path key={i} className="ln" d={`M${-w} ${y + 8} Q0 ${y - 4} ${w} ${y + 8}`} />;
      })}
    </g>
    {swells.map((d, i) => <path key={i} className={i % 2 ? 'ln-thin' : 'ln'} d={d} />)}
    {[[380, 92], [420, 78], [460, 104], [640, 60]].map(([x, y]) => <path key={x} className="ln" d={`M${x - 9} ${y} q5 -6 9 0 q4 -6 9 0`} />)}
  </svg>;
}

/** A magnified sunscreen weave under a loupe, with the lens rim and handle. */
export function WeaveLoupe({ className = '', id }: ArtProps & { id: string }) {
  return <svg viewBox="0 0 420 420" className={`art backdrop ${className}`} aria-hidden="true">
    <defs>
      <pattern id={`${id}-w`} width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
        <path d="M0 4.5h18M0 13.5h18" stroke="var(--art-ink)" strokeWidth="3.2" opacity=".55" />
        <path d="M4.5 0v18M13.5 0v18" stroke="var(--art-ink)" strokeWidth="2" opacity=".35" />
      </pattern>
      <clipPath id={`${id}-c`}><circle cx="180" cy="180" r="150" /></clipPath>
    </defs>
    <rect width="420" height="420" fill={`url(#${id}-w)`} clipPath={`url(#${id}-c)`} />
    <circle className="ln" cx="180" cy="180" r="150" />
    <circle className="ln" cx="180" cy="180" r="164" />
    <path className="ln" d="M296 296 L398 398 M308 286 L408 386" />
    <path className="ln" d="M398 398 L408 386" />
  </svg>;
}

/** A plan's north point: a circle, a cross and a half-filled arrow. No letter. */
export function NorthPoint({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 200 200" className={`art backdrop ${className}`} aria-hidden="true">
    <circle className="ln" cx="100" cy="100" r="86" />
    <circle className="ln-thin" cx="100" cy="100" r="70" strokeDasharray="2 5" />
    <path className="ln-thin" d="M100 4V196M4 100H196" />
    <path d="M100 22 L122 132 L100 116z" fill="var(--accent)" opacity=".8" />
    <path className="ln" d="M100 22 L122 132 L100 116 L78 132z" />
  </svg>;
}
