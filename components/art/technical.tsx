import type { FamilyId } from '../../content/products';
import { WeaveDefs } from './weaves';

/** Dimension line with ticks and arrowheads; numbers, if any, are HTML next to it. */
function Dim({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const horizontal = y1 === y2;
  const t = 6;
  return <g style={{ color: 'var(--accent)' }}>
    <path d={`M${x1} ${y1}L${x2} ${y2}`} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    {horizontal
      ? <path d={`M${x1} ${y1 - t}v${t * 2}M${x2} ${y2 - t}v${t * 2}M${x1 + 7} ${y1 - 3}L${x1} ${y1}L${x1 + 7} ${y1 + 3}M${x2 - 7} ${y2 - 3}L${x2} ${y2}L${x2 - 7} ${y2 + 3}`} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      : <path d={`M${x1 - t} ${y1}h${t * 2}M${x2 - t} ${y2}h${t * 2}M${x1 - 3} ${y1 + 7}L${x1} ${y1}L${x1 + 3} ${y1 + 7}M${x2 - 3} ${y2 - 7}L${x2} ${y2}L${x2 + 3} ${y2 - 7}`} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />}
  </g>;
}

/** Spec-sheet elevations: roller tube section, sheer track, shutter louvre profiles. */
export function FamilyElevation({ family, className = '' }: { family: FamilyId; className?: string }) {
  return <svg viewBox="0 0 360 300" className={`art ${className}`} aria-hidden="true" focusable="false">
    <defs><WeaveDefs prefix={`fe-${family}`} /></defs>
    {family === 'roller' ? <g>
      {/* wall, bracket, tube with wound fabric, drop, bottom rail, chain and tensioner */}
      <rect x="20" y="20" width="26" height="260" fill="var(--timber)" /><path className="ln" d="M46 20V280" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} className="ln-thin" d={`M20 ${30 + i * 22}l26 -12`} />)}
      <path d="M46 40H130V58H64V112H46z" fill="var(--surface)" /><path className="ln" d="M46 40H130V58H64V112H46z" />
      <circle cx="120" cy="96" r="38" fill="var(--surface)" /><circle className="ln" cx="120" cy="96" r="38" />
      {[30, 24, 18].map(r => <circle key={r} className="ln-thin" cx="120" cy="96" r={r} style={{ opacity: 1 }} />)}
      <circle cx="120" cy="96" r="12" fill="var(--bg)" /><circle className="ln" cx="120" cy="96" r="12" />
      <path d="M82 96H88V250H82z" fill={`url(#fe-roller-weave-lf)`} /><path className="ln" d="M82 96V250M88 96V250" />
      <rect x="74" y="248" width="22" height="12" rx="2" fill="var(--text)" opacity=".85" />
      <path className="ln-thin" d="M164 92V236M172 100V236" strokeDasharray="1.5 3" style={{ opacity: 1, strokeWidth: 1.5 }} />
      <path className="ln" d="M164 92 A4 4 0 0 1 172 100" />
      <rect x="158" y="232" width="20" height="26" rx="4" fill="var(--surface)" /><rect className="ln" x="158" y="232" width="20" height="26" rx="4" />
      <path className="ln" d="M150 245H158" /><circle cx="168" cy="245" r="2.5" fill="var(--art-ink)" />
      <Dim x1={210} y1={58} x2={210} y2={134} />
      <Dim x1={210} y1={150} x2={210} y2={260} />
      <path className="ln-thin" d="M120 58H220M120 134H220M96 260H220" strokeDasharray="2 4" />
      <path d="M250 90h90M250 110h70M250 130h80" className="ln-thin" />
      <rect x="250" y="160" width="90" height="100" fill={`url(#fe-roller-weave-lf)`} /><rect x="250" y="160" width="90" height="100" className="ln" />
      <rect x="246" y="256" width="98" height="8" rx="2" fill="var(--text)" opacity=".85" />
    </g> : family === 'sheer' ? <g>
      {/* ceiling, track section, carriers, wave heading from above, hanging folds, hem weight */}
      <rect x="0" y="12" width="360" height="22" fill="var(--timber)" /><path className="ln" d="M0 34H360" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} className="ln-thin" d={`M${i * 24} 34l14 -22`} />)}
      <path d="M30 34H62V56H56V44H36V56H30z" fill="var(--surface)" /><path className="ln" d="M30 34H62V56H56V44H36V56H30z" />
      <circle className="ln" cx="46" cy="52" r="4" />
      <path className="ln" d="M90 40H350" style={{ strokeWidth: 3 }} />
      {Array.from({ length: 11 }, (_, i) => <circle key={i} cx={98 + i * 24} cy="44" r="3.5" fill="var(--surface)" className="ln" />)}
      <path className="ln" d={`M98 70 ${Array.from({ length: 10 }, (_, i) => `Q${110 + i * 24} ${i % 2 ? 84 : 56} ${122 + i * 24} 70`).join(' ')}`} />
      <path className="ln-thin" d="M98 64V76" />
      <path d={`M98 96 ${Array.from({ length: 10 }, (_, i) => `Q${110 + i * 24} ${i % 2 ? 104 : 88} ${122 + i * 24} 96`).join(' ')} L338 262 ${Array.from({ length: 10 }, (_, i) => `Q${326 - i * 24} ${i % 2 ? 270 : 254} ${314 - i * 24} 262`).join(' ')}z`}
        fill={`url(#fe-sheer-weave-sheer)`} />
      <path d="M98 96H338V262H98z" fill="var(--surface)" opacity=".35" />
      {Array.from({ length: 11 }, (_, i) => <path key={i} className="ln-thin" d={`M${98 + i * 24} 96V262`} style={{ opacity: i % 2 ? .45 : .9 }} />)}
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={102 + i * 8} cy="264" r="1.6" fill="var(--art-ink)" />)}
      <Dim x1={98} y1={284} x2={338} y2={284} />
    </g> : <g>
      {/* two louvre profiles side by side (64 and 89), tilt rod with staples, stile and hinge */}
      <rect x="22" y="30" width="30" height="250" fill="var(--surface)" /><rect className="ln" x="22" y="30" width="30" height="250" />
      {[60, 120, 200, 250].map(y => <g key={y}><rect x="14" y={y} width="10" height="22" fill="var(--bg)" /><rect className="ln" x="14" y={y} width="10" height="22" /><circle cx="19" cy={y + 11} r="2" fill="var(--art-ink)" /></g>)}
      {[0, 1].map(k => {
        const cx = k ? 255 : 130, half = k ? 44 : 32;
        return <g key={k}>
          {[80, 150, 220].map(y => <g key={y} transform={`rotate(-24 ${cx} ${y})`}>
            <path d={`M${cx - half} ${y} Q${cx} ${y - 9} ${cx + half} ${y} Q${cx} ${y + 9} ${cx - half} ${y}z`} fill="var(--surface)" />
            <path className="ln" d={`M${cx - half} ${y} Q${cx} ${y - 9} ${cx + half} ${y} Q${cx} ${y + 9} ${cx - half} ${y}z`} />
            <circle cx={cx} cy={y} r="2" fill="var(--art-ink)" />
          </g>)}
          <path className="ln" d={`M${cx + half * .75} 40V256`} style={{ strokeWidth: 2.5 }} />
          {[80, 150, 220].map(y => <path key={y} className="ln-thin" d={`M${cx + half * .75} ${y - 14}l-${half * .55} ${half * .2}`} style={{ opacity: 1 }} />)}
          <Dim x1={cx - half} y1={24} x2={cx + half} y2={24} />
        </g>;
      })}
    </g>}
  </svg>;
}

/** A long tape measure: case, ticked blade and end hook. Runs horizontally or vertically. */
export function TapeMeasure({ vertical = false, className = '' }: { vertical?: boolean; className?: string }) {
  const ticks = Array.from({ length: 105 }, (_, i) => 130 + i * 10);
  const body = <g>
    <rect x="120" y="36" width="1060" height="36" fill="var(--slat-solid)" />
    <rect x="120" y="36" width="1060" height="36" className="ln" />
    {ticks.map((x, i) => <path key={x} className={i % 10 === 0 ? 'ln' : 'ln-thin'} d={`M${x} 36v${i % 10 === 0 ? 16 : i % 5 === 0 ? 11 : 6}`} style={{ opacity: 1 }} />)}
    {ticks.filter((_, i) => i % 10 === 0).map(x => <rect key={x} x={x + 2} y="58" width="5" height="5" fill="var(--accent)" />)}
    <path d="M1176 30H1190V80H1182V40H1176z" fill="var(--text)" opacity=".85" />
    <rect x="10" y="4" width="120" height="100" rx="22" fill="var(--primary)" />
    <rect x="10" y="4" width="120" height="100" rx="22" className="ln" />
    <circle cx="70" cy="54" r="26" fill="var(--surface)" opacity=".25" /><circle className="ln" cx="70" cy="54" r="26" />
    <circle cx="70" cy="54" r="7" fill="var(--surface)" />
    <rect x="110" y="70" width="26" height="14" rx="3" fill="var(--text)" opacity=".85" />
  </g>;
  return vertical
    ? <svg viewBox="0 0 110 1200" className={`art ${className}`} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMin meet"><g transform="translate(110 0) rotate(90)">{body}</g></svg>
    : <svg viewBox="0 0 1200 110" className={`art ${className}`} aria-hidden="true" focusable="false" preserveAspectRatio="xMinYMid meet">{body}</svg>;
}

/** Inside and outside mount elevations with three width and three drop dimension lines. */
export const mountingGeometry = {
  viewBox: { w: 900, h: 380 },
  inside: { frame: [40, 30, 360, 330], blind: [70, 60, 300, 270] },
  outside: { frame: [520, 70, 300, 270], blind: [490, 40, 360, 330] },
};
export function MountingDiagram({ className = '' }: { className?: string }) {
  const g = mountingGeometry;
  const frame = ([x, y, w, h]: number[], key: string) => <g key={key}>
    <rect x={x} y={y} width={w} height={h} fill="var(--surface)" />
    <rect x={x} y={y} width={w} height={h} className="ln" style={{ strokeWidth: 2 }} />
    <rect x={x + 18} y={y + 18} width={w - 36} height={h - 36} fill="var(--sky)" />
    <rect x={x + 18} y={y + 18} width={w - 36} height={h - 36} className="ln" />
  </g>;
  const dims = ([x, y, w, h]: number[], key: string) => <g key={key}>
    {[.12, .5, .88].map(f => <Dim key={`w${f}`} x1={x} y1={y + h * f} x2={x + w} y2={y + h * f} />)}
    {[.12, .5, .88].map(f => <Dim key={`d${f}`} x1={x + w * f} y1={y} x2={x + w * f} y2={y + h} />)}
  </g>;
  return <svg viewBox={`0 0 ${g.viewBox.w} ${g.viewBox.h}`} className={`art ${className}`} aria-hidden="true" focusable="false">
    <defs><WeaveDefs prefix="mount" /></defs>
    {frame(g.inside.frame, 'fi')}
    <rect x={g.inside.blind[0]} y={g.inside.blind[1]} width={g.inside.blind[2]} height={g.inside.blind[3]} fill="url(#mount-weave-lf)" opacity=".75" />
    {dims(g.inside.blind, 'di')}
    {frame(g.outside.frame, 'fo')}
    <rect x={g.outside.blind[0]} y={g.outside.blind[1]} width={g.outside.blind[2]} height={g.outside.blind[3]} fill="url(#mount-weave-lf)" opacity=".6" />
    <rect x={g.outside.blind[0]} y={g.outside.blind[1]} width={g.outside.blind[2]} height={g.outside.blind[3]} className="ln" strokeDasharray="6 4" fill="none" />
    {dims(g.outside.blind, 'do')}
  </svg>;
}

/** Sewn-in care label: stitched edges and generic care symbols. */
export function CareLabel({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 150 440" className={`art ${className}`} aria-hidden="true" focusable="false">
    <path d="M10 10H140V400L75 430L10 400z" fill="var(--surface)" />
    <path className="ln" d="M10 10H140V400L75 430L10 400z" />
    <path className="ln-thin" d="M20 20H130V394L75 418L20 394z" strokeDasharray="4 3" style={{ opacity: 1 }} />
    <rect x="10" y="10" width="130" height="34" fill="var(--primary)" />
    <path d="M30 27h90" stroke="var(--surface)" strokeWidth="2" strokeDasharray="10 6" />
    {/* wash tub at 30 */}
    <g transform="translate(45 70)"><path className="ln" d="M0 10L8 46H52L60 10" /><path className="ln" d="M0 10q7 -8 15 0t15 0t15 0t15 0" /><circle cx="22" cy="30" r="2" fill="var(--art-ink)" /><circle cx="38" cy="30" r="2" fill="var(--art-ink)" /></g>
    {/* do not bleach */}
    <g transform="translate(45 140)"><path className="ln" d="M30 0L60 48H0z" /><path className="ln" d="M6 6L54 46M54 6L6 46" /></g>
    {/* line dry */}
    <g transform="translate(45 210)"><rect className="ln" width="60" height="50" /><path className="ln" d="M10 10q20 14 40 0" /></g>
    {/* cool iron */}
    <g transform="translate(40 290)"><path className="ln" d="M6 40H66C66 20 54 8 30 8H20C14 8 10 20 6 40z" /><circle cx="36" cy="28" r="2.5" fill="var(--art-ink)" /></g>
    {/* wipe clean */}
    <g transform="translate(45 352)"><circle className="ln" cx="30" cy="12" r="12" /><path className="ln" d="M22 12h16" /></g>
  </svg>;
}

/** A single painted louvre blade lying on a sill, in perspective. */
export function LouvreBlade({ hex, className = '' }: { hex: string; className?: string }) {
  // One blade lying on the sill, seen from the front and a little above: its painted face, its
  // thickness, the pivot pins at each end and a soft contact shadow.
  return <svg viewBox="0 0 300 64" className={`art ${className}`} aria-hidden="true" focusable="false">
    <path d="M22 58 H278" stroke="var(--art-ink)" strokeOpacity=".22" strokeWidth="7" strokeLinecap="round" />
    <rect x="12" y="22" width="276" height="32" rx="16" fill={hex} />
    <rect x="12" y="22" width="276" height="32" rx="16" fill="#000" opacity=".2" />
    <rect x="12" y="12" width="276" height="34" rx="17" fill={hex} />
    <path d="M30 21 H270" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
    <path d="M40 38 H260" stroke="#000" strokeOpacity=".08" strokeWidth="6" strokeLinecap="round" />
    <path className="ln" d="M29 12 H271 A17 17 0 0 1 271 46 H29 A17 17 0 0 1 29 12z M12 29 V37 A17 17 0 0 0 29 54 H271 A17 17 0 0 0 288 37 V29" />
    <path className="ln" d="M2 29 H12 M288 29 H298" style={{ strokeWidth: 2.5 }} />
  </svg>;
}
