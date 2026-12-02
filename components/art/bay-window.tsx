import { WeaveDefs } from './weaves';

/**
 * "Bay window at four o'clock": a three-light bay with plantation shutters (left), a roller blind
 * two-thirds down (centre) and a sheer voile gathered aside (right), a sea view, a rattan chair and
 * a kentia palm. The three light patterns fall on the wall and floor and drift gently.
 * No text; colours come from CSS variables so dark mode re-tints it.
 */
export function BayWindow({ className = '', viewBox = '0 0 960 680', idPrefix = 'bay' }: { className?: string; viewBox?: string; idPrefix?: string }) {
  const id = (name: string) => `${idPrefix}-${name}`;
  const left = '178,112 302,96 302,422 178,410';
  const right = '658,96 782,112 782,410 658,422';
  const centre = '322,90 638,90 638,426 322,426';
  const shiplap = Array.from({ length: 37 }, (_, i) => -272 + i * 21);
  const boardsTop = Array.from({ length: 17 }, (_, i) => -40 + i * 66);
  const louvreY = Array.from({ length: 16 }, (_, i) => 124 + i * 18.5);
  const sheerFolds = [700, 716, 730, 744, 758, 772];
  const fronds = [
    'M86 566 C70 500 20 470 -6 470', 'M88 566 C80 480 60 430 30 400', 'M90 566 C96 480 120 420 150 396',
    'M92 566 C120 500 170 480 210 486', 'M88 566 C60 520 20 520 0 540', 'M90 566 C90 470 92 420 98 360',
  ];
  return <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" className={`art ${className}`} aria-hidden="true" focusable="false">
    <defs>
      <WeaveDefs prefix={idPrefix} />
      <clipPath id={id('glass')}><polygon points={left} /><polygon points={centre} /><polygon points={right} /></clipPath>
      <radialGradient id={id('glow')}>
        <stop offset="0" stopColor="var(--slat-solid)" stopOpacity=".8" />
        <stop offset=".6" stopColor="var(--slat-solid)" stopOpacity=".35" />
        <stop offset="1" stopColor="var(--slat-solid)" stopOpacity="0" />
      </radialGradient>
      <pattern id={id('rattan')} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="8" height="8" fill="var(--timber-joint)" />
        <path d="M0 4h8M4 0v8" stroke="var(--art-ink)" strokeWidth=".6" opacity=".5" />
      </pattern>
    </defs>

    {/* Wall: shiplap boards */}
    <rect x="-200" y="-300" width="1360" height="805" fill="var(--surface)" />
    {shiplap.map(y => <path key={y} className="ln-thin" d={`M-200 ${y}H1160`} />)}
    {/* Cornice where the wall meets the ceiling */}
    <rect x="-200" y="-300" width="1360" height="128" fill="var(--bg)" />
    <path d="M-200 -172H1160V-160H-200z" fill="var(--surface)" /><path className="ln" d="M-200 -172H1160M-200 -160H1160" />

    {/* Floor: timber boards running away from the wall */}
    <rect x="-200" y="505" width="1360" height="260" fill="var(--timber)" />
    {boardsTop.map(x => <path key={x} className="ln-thin" d={`M${x} 505 L${480 + (x - 480) * 1.9} 760`} />)}
    <path className="ln-thin" d="M-200 560H1160M-200 640H1160" strokeDasharray="90 160" />
    <rect x="-200" y="490" width="1360" height="15" fill="var(--bg)" />
    <path className="ln" d="M-200 490H1160M-200 505H1160" />

    {/* Light on the wall: louvre stripes, at 28° */}
    <g className="light">
      {[0, 1, 2, 3, 4, 5].map(i => <polygon key={i} fill="var(--slat-light)"
        points={`${-10 + i * 26},${190 + i * 4} ${4 + i * 26},${190 + i * 4} ${120 + i * 26},${488} ${106 + i * 26},${488}`} />)}
    </g>

    {/* View through the glass */}
    <g clipPath={`url(#${id('glass')})`}>
      <rect x="170" y="80" width="620" height="360" fill="var(--sky)" />
      <path d="M170 286 C220 250 262 222 300 230 C340 238 380 270 430 286z" fill="var(--sea)" opacity=".9" />
      <path d="M170 286 C220 250 262 222 300 230 C340 238 380 270 430 286" className="ln-thin" />
      <rect x="170" y="286" width="620" height="160" fill="var(--sea)" />
      <path className="ln" d="M170 286H790" />
      <path className="ln-thin" d="M360 320h60M480 340h90M250 360h40M600 312h50" />
      {/* Norfolk pine */}
      <g fill="var(--primary)" opacity=".55">
        <rect x="577" y="150" width="4" height="140" />
        {[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`M${579 - (12 + i * 7)} ${168 + i * 18} Q579 ${156 + i * 18} ${579 + 12 + i * 7} ${168 + i * 18} L579 ${160 + i * 18}z`} />)}
        <path d="M579 140 l-6 18 h12z" />
      </g>
      {/* Sail */}
      <path d="M455 300 L470 262 L472 300z" fill="var(--surface)" /><path className="ln-thin" d="M450 302h28" />
      {/* Glass sheen */}
      <path d="M340 400 L470 100 L500 100 L370 400z M520 420 L600 240 L612 240 L532 420z" fill="var(--surface)" opacity=".18" />
    </g>

    {/* Window frames, mullions, head and sill */}
    <rect x="150" y="66" width="660" height="22" fill="var(--surface)" /><path className="ln" d="M150 66H810V88H150z" />
    {[left, centre, right].map(points => <polygon key={points} points={points} className="ln" style={{ strokeWidth: 2.5 }} />)}
    <path className="ln" d="M302 96V422M322 90V426M638 90V426M658 96V422" />
    <path d="M302 96L322 90V426L302 422z M638 90L658 96V422L638 426z" fill="var(--bg)" />
    <path className="ln" d="M302 96L322 90V426L302 422z M638 90L658 96V422L638 426z" />
    <path d="M140 426H820L842 446H118z" fill="var(--surface)" /><path className="ln" d="M140 426H820L842 446H118z" />
    <rect x="118" y="446" width="724" height="14" fill="var(--bg)" /><path className="ln" d="M118 446H842V460H118z" />
    <path className="ln-thin" d="M150 470H810" />

    {/* Left light: plantation shutter panels, louvres half tilted */}
    <g>
      {louvreY.map(y => {
        const k = (y - 112) / 300;
        return <g key={y}>
          <polygon points={`182,${y + 6 - k * 0} 298,${y - 6 + k * 0} 298,${y + 2} 182,${y + 14}`} fill="var(--surface)" />
          <polygon className="ln-thin" points={`182,${y + 6} 298,${y - 6} 298,${y + 2} 182,${y + 14}`} />
        </g>;
      })}
      <path className="ln" d="M240 104V416" style={{ strokeWidth: 3 }} />
      <path className="ln" d="M210 116V402" />
      <path className="ln" d="M182 116L298 102M182 402L298 414" style={{ strokeWidth: 3 }} />
      <circle cx="294" cy="260" r="2.5" fill="var(--art-ink)" />
    </g>

    {/* Centre light: roller blind two-thirds down, chain and tensioner */}
    <g>
      <rect x="328" y="96" width="304" height="216" fill={`url(#${id('weave-lf')})`} />
      <rect x="328" y="96" width="304" height="216" fill="var(--timber)" opacity=".35" />
      <path className="ln" d="M328 96V312M632 96V312" />
      <rect x="324" y="90" width="312" height="10" rx="5" fill="var(--surface)" /><rect x="324" y="90" width="312" height="10" rx="5" className="ln" />
      <rect x="326" y="310" width="308" height="7" rx="2" fill="var(--text)" opacity=".8" />
      <path className="ln-thin" d="M624 100V392M618 100V392" strokeDasharray="1.5 3" style={{ strokeWidth: 1.6, opacity: 1 }} />
      <rect x="614" y="390" width="14" height="22" rx="3" fill="var(--surface)" /><rect x="614" y="390" width="14" height="22" rx="3" className="ln" />
    </g>

    {/* Right light: sheer voile gathered to one side, hem lifting in a breeze */}
    <g>
      <path className="ln" d="M660 92H786" style={{ strokeWidth: 2.5 }} />
      <path d="M700 94 C690 180 676 280 650 376 C640 410 660 432 700 430 C740 428 770 440 784 446 L784 94z" fill={`url(#${id('weave-sheer')})`} />
      <path d="M700 94 C690 180 676 280 650 376 C640 410 660 432 700 430 C740 428 770 440 784 446 L784 94z" fill="var(--surface)" opacity=".55" />
      <path className="ln" d="M700 94 C690 180 676 280 650 376 C640 410 660 432 700 430 C740 428 770 440 784 446" />
      {sheerFolds.map((x, i) => <path key={x} className="ln-thin" d={`M${x + 4} 96 C${x} 200 ${x - 14 + i * 2} 300 ${x - 36 + i * 6} ${410 + i * 4}`} />)}
    </g>

    {/* Floor light: louvre stripes (left), a hard rectangle (centre) and a soft glow (right) */}
    <g className="light">
      {[0, 1, 2, 3, 4, 5, 6].map(i => <polygon key={i} fill="var(--slat-light)"
        points={`${150 + i * 6},${520 + i * 19} ${300 + i * 6},${514 + i * 19} ${308 + i * 6},${524 + i * 19} ${156 + i * 6},${530 + i * 19}`} />)}
      <polygon points="350,606 612,606 672,676 300,676" fill="var(--slat-light)" />
      <polygon points="350,606 612,606 672,676 300,676" fill="var(--slat-light)" opacity=".6" />
      <ellipse cx="760" cy="560" rx="190" ry="48" fill={`url(#${id('glow')})`} />
      <ellipse cx="740" cy="300" rx="110" ry="160" fill={`url(#${id('glow')})`} opacity=".55" />
    </g>

    {/* Kentia palm in a pot */}
    <g>
      {fronds.map(d => <g key={d}>
        <path d={d} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" opacity=".85" />
        <path d={d} fill="none" stroke="var(--primary)" strokeWidth="14" strokeDasharray="1.5 6" strokeLinecap="round" opacity=".55" />
      </g>)}
      <path d="M52 566H128L118 652H62z" fill="var(--accent)" /><path className="ln" d="M52 566H128L118 652H62z" />
      <path className="ln" d="M48 566H132V578H48z" />
      <path d="M56 578H124" stroke="var(--surface)" strokeWidth="2" opacity=".5" />
    </g>

    {/* Woven pendant over the chair */}
    <g>
      <path className="ln" d="M790 -172V-6" />
      <path d="M736 40 C736 -2 760 -18 790 -18 C820 -18 844 -2 844 40z" fill={`url(#${id('rattan')})`} />
      <path className="ln" d="M736 40 C736 -2 760 -18 790 -18 C820 -18 844 -2 844 40z M728 40H852" />
      <ellipse cx="790" cy="44" rx="34" ry="6" fill="var(--slat-solid)" opacity=".7" />
    </g>

    {/* Rattan armchair */}
    <g>
      <path d="M720 470 C700 470 690 520 694 590 L716 600 L860 600 L884 590 C888 520 878 470 858 470 C830 452 750 452 720 470z" fill={`url(#${id('rattan')})`} />
      <path className="ln" d="M720 470 C700 470 690 520 694 590 L716 600 L860 600 L884 590 C888 520 878 470 858 470 C830 452 750 452 720 470z" />
      <path d="M716 560 C740 548 840 548 862 560 L866 590 H712z" fill="var(--seaglass)" /><path className="ln" d="M716 560 C740 548 840 548 862 560 L866 590 H712z" />
      <path className="ln" d="M714 600 L704 676 M864 600 L874 676 M740 600 L736 664 M840 600 L844 664" style={{ strokeWidth: 2 }} />
      <path className="ln-thin" d="M706 520 C760 506 820 506 874 520" />
    </g>
  </svg>;
}
