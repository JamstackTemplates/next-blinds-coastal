import type { Opacity } from '../../content/fabrics';

/** Linen slub grain filter plus palette-tinted weave patterns for the illustrations. */
export function WeaveDefs({ prefix }: { prefix: string }) {
  return <>
    <filter id={`${prefix}-grain`} x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".9 .05" numOctaves="2" seed="7" result="n" />
      <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .22 0" result="g" />
      <feComposite in="g" in2="SourceGraphic" operator="in" result="m" />
      <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="m" /></feMerge>
    </filter>
    <pattern id={`${prefix}-weave-lf`} width="6" height="6" patternUnits="userSpaceOnUse">
      <rect width="6" height="6" fill="var(--surface)" />
      <path d="M0 1.5h6M0 4.5h6" stroke="var(--line)" strokeWidth="1.1" />
      <path d="M1.5 0v6M4.5 0v6" stroke="var(--line)" strokeWidth=".5" opacity=".7" />
    </pattern>
    <pattern id={`${prefix}-weave-sheer`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
      <rect width="5" height="5" fill="var(--surface)" opacity=".35" />
      <path d="M0 2.5h5" stroke="var(--line)" strokeWidth=".6" />
    </pattern>
    <pattern id={`${prefix}-weave-mesh`} width="5" height="5" patternUnits="userSpaceOnUse">
      <rect width="5" height="5" fill="var(--muted)" opacity=".75" />
      <rect x="1.6" y="1.6" width="1.6" height="1.6" fill="var(--sky)" />
    </pattern>
    <pattern id={`${prefix}-weave-block`} width="4" height="4" patternUnits="userSpaceOnUse">
      <rect width="4" height="4" fill="var(--primary)" />
      <path d="M0 2h4" stroke="var(--text)" strokeWidth=".4" opacity=".25" />
    </pattern>
  </>;
}

/**
 * A fabric swatch woven in its own colour. Sunscreen hole density follows openness; light-filtering
 * is a slub weave; blockout is dense with a pale backing; sheer shows the page through fine threads.
 */
export function SwatchWeave({ id, hex, opacity, opennessPct = 3, className = '' }: {
  id: string; hex: string; opacity: Opacity; opennessPct?: number; className?: string;
}) {
  const p = `sw-${id}`;
  const cell = opacity === 'sunscreen' ? Math.max(3, 9 - opennessPct) : 6;
  const hole = opacity === 'sunscreen' ? .4 + opennessPct * .22 : 0;
  return <svg className={`block ${className}`} viewBox="0 0 120 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <filter id={`${p}-g`}>
        <feTurbulence type="fractalNoise" baseFrequency=".8 .04" numOctaves="2" seed={id.length} />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .28 0" />
        <feComposite in2="SourceGraphic" operator="in" />
        <feBlend in2="SourceGraphic" mode="multiply" />
      </filter>
      {opacity === 'sunscreen' ? <pattern id={p} width={cell} height={cell} patternUnits="userSpaceOnUse">
        <rect width={cell} height={cell} fill={hex} />
        <path d={`M0 ${cell / 2}h${cell}M${cell / 2} 0v${cell}`} stroke="#000" strokeOpacity=".14" strokeWidth=".8" />
        <rect x={cell / 4 - hole / 2} y={cell / 4 - hole / 2} width={hole} height={hole} fill="var(--bg)" />
      </pattern> : opacity === 'light-filtering' ? <pattern id={p} width="14" height="6" patternUnits="userSpaceOnUse">
        <rect width="14" height="6" fill={hex} />
        <path d="M0 1.5h5c1 0 2 .6 3 .6h6M0 4.5h3c2 0 3-.5 5-.5h6" stroke="#000" strokeOpacity=".12" strokeWidth="1.2" />
        <path d="M3 0v6M10 0v6" stroke="#fff" strokeOpacity=".2" strokeWidth=".6" />
      </pattern> : opacity === 'blockout' ? <pattern id={p} width="3" height="3" patternUnits="userSpaceOnUse">
        <rect width="3" height="3" fill={hex} />
        <path d="M0 1.5h3" stroke="#000" strokeOpacity=".16" strokeWidth=".7" />
      </pattern> : <pattern id={p} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
        <path d="M0 2h4" stroke={hex} strokeWidth="1.4" />
        <path d="M2 0v4" stroke={hex} strokeWidth=".5" opacity=".6" />
      </pattern>}
    </defs>
    {opacity === 'sheer' ? <rect width="120" height="150" fill={hex} opacity=".35" /> : null}
    <rect width="120" height="150" fill={`url(#${p})`} filter={`url(#${p}-g)`} />
    {opacity === 'blockout' ? <rect y="138" width="120" height="12" fill="#F3EEE4" /> : null}
  </svg>;
}
