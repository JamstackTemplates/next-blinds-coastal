import type { CSSProperties, ReactNode } from 'react';
import type { FamilyId } from '../../content/products';
import { WeaveDefs } from './weaves';

/**
 * One window in elevation above a strip of floorboards, with a roller, sheer or shutter fitted.
 * The CSS variable --c (0 open … 1 closed) on any ancestor drives the roller drop, the sheer draw,
 * the louvre tilt and the matching light pattern on the floor. With `families` listing more than
 * one, each fitted state is wrapped in [data-fit] so the Light Test Window can swap them by CSS.
 */
export function FittedWindow({ families, idPrefix, className = '' }: {
  families: FamilyId[]; idPrefix: string; className?: string;
}) {
  const id = (name: string) => `${idPrefix}-${name}`;
  const swap = families.length > 1;
  const c = 'var(--c, .5)';
  const louvres = Array.from({ length: 10 }, (_, i) => 52 + i * 19);
  const stripes = Array.from({ length: 8 }, (_, i) => i);
  const shiplap = Array.from({ length: 13 }, (_, i) => 12 + i * 22);
  const boards = Array.from({ length: 9 }, (_, i) => -40 + i * 55);
  const fit = (family: FamilyId, content: ReactNode) =>
    families.includes(family) ? <g key={family} {...(swap ? { 'data-fit': family } : {})}>{content}</g> : null;
  const anim = (style: CSSProperties): CSSProperties => ({ transformBox: 'fill-box', ...style });

  return <svg viewBox="0 0 360 420" className={`art ${className}`} aria-hidden="true" focusable="false">
    <defs>
      <WeaveDefs prefix={idPrefix} />
      <clipPath id={id('glass')}><rect x="92" y="42" width="176" height="196" /></clipPath>
      <radialGradient id={id('glow')}>
        <stop offset="0" stopColor="var(--slat-solid)" stopOpacity=".85" />
        <stop offset="1" stopColor="var(--slat-solid)" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* wall and floor */}
    <rect width="360" height="300" fill="var(--surface)" />
    {shiplap.map(y => <path key={y} className="ln-thin" d={`M0 ${y}H360`} />)}
    <rect y="300" width="360" height="120" fill="var(--timber)" />
    {boards.map(x => <path key={x} className="ln-thin" d={`M${x} 300 L${180 + (x - 180) * 1.7} 420`} />)}
    <rect y="290" width="360" height="10" fill="var(--bg)" /><path className="ln" d="M0 290H360M0 300H360" />

    {/* view */}
    <g clipPath={`url(#${id('glass')})`}>
      <rect x="92" y="42" width="176" height="196" fill="var(--sky)" />
      <path d="M92 160 C120 140 150 132 176 150 L176 160z" fill="var(--sea)" />
      <rect x="92" y="160" width="176" height="80" fill="var(--sea)" />
      <path className="ln" d="M92 160H268" />
      <path className="ln-thin" d="M120 190h34M200 205h40M150 222h20" />
      <path d="M232 100 l4 60 M218 116 q14 -6 28 0 M214 132 q18 -7 36 0 M210 148 q22 -8 44 0" stroke="var(--primary)" strokeWidth="5" opacity=".45" fill="none" strokeLinecap="round" />
    </g>

    {/* floor light patterns */}
    {fit('roller', <polygon points="104,306 256,306 300,412 60,412" fill="var(--slat-solid)" opacity=".7"
      className="ltw-anim" style={anim({ transformOrigin: 'top', transform: `scaleY(calc(1 - ${c}))` })} />)}
    {fit('sheer', <ellipse cx="180" cy="350" rx="150" ry="50" fill={`url(#${id('glow')})`}
      className="ltw-anim" style={{ opacity: `calc(1 - ${c} * .6)` }} />)}
    {fit('shutter', <g>{stripes.map(i => <polygon key={i} points={`${96 - i * 4},${308 + i * 13} ${264 + i * 4},${308 + i * 13} ${266 + i * 4},${316 + i * 13} ${94 - i * 4},${316 + i * 13}`}
      fill="var(--slat-solid)" opacity=".75" className="ltw-anim"
      style={anim({ transformOrigin: 'center', transform: `scaleY(calc(1 - ${c}))` })} />)}</g>)}

    {/* frame and sill */}
    <rect x="80" y="30" width="200" height="220" fill="none" className="ln" style={{ strokeWidth: 2 }} />
    <rect x="92" y="42" width="176" height="196" fill="none" className="ln" />
    <path d="M80 30H280V42H92V238H80z M268 42H280V250H268z" fill="var(--bg)" opacity=".6" />
    <path d="M66 250H294L302 262H58z" fill="var(--surface)" /><path className="ln" d="M66 250H294L302 262H58z" />
    <rect x="58" y="262" width="244" height="8" fill="var(--bg)" /><path className="ln" d="M58 262H302V270H58z" />

    {/* roller blind */}
    {fit('roller', <g>
      <rect x="94" y="46" width="172" height="190" fill={`url(#${id('weave-lf')})`} className="ltw-anim"
        style={anim({ transformOrigin: 'top', transform: `scaleY(${c})` })} />
      <g className="ltw-anim" style={{ transform: `translateY(calc(${c} * 190px))` }}>
        <rect x="92" y="43" width="176" height="6" rx="2" fill="var(--text)" opacity=".85" />
      </g>
      <rect x="88" y="34" width="184" height="12" rx="6" fill="var(--surface)" /><rect x="88" y="34" width="184" height="12" rx="6" className="ln" />
      <path className="ln-thin" d="M262 46V258M257 46V258" strokeDasharray="1.5 3" style={{ opacity: 1, strokeWidth: 1.4 }} />
      <rect x="253" y="256" width="13" height="16" rx="3" fill="var(--surface)" /><rect x="253" y="256" width="13" height="16" rx="3" className="ln" />
    </g>)}

    {/* sheer curtain: two panels drawn from the sides */}
    {fit('sheer', <g>
      <path className="ln" d="M84 36H276" style={{ strokeWidth: 2.5 }} />
      {[0, 1].map(side => <g key={side} className="ltw-anim" style={anim({
        transformOrigin: side ? 'right' : 'left', transform: `scaleX(calc(.2 + ${c} * .8))`,
      })}>
        <path d={side ? 'M180 38 C186 120 176 200 184 248 L276 250 L276 38z' : 'M84 38 L84 250 L176 248 C184 200 174 120 180 38z'}
          fill={`url(#${id('weave-sheer')})`} />
        <path d={side ? 'M180 38 C186 120 176 200 184 248 L276 250 L276 38z' : 'M84 38 L84 250 L176 248 C184 200 174 120 180 38z'}
          fill="var(--surface)" opacity=".4" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <path key={i} className="ln-thin" d={`M${(side ? 184 : 88) + i * 11.5} 40 v208`} />)}
      </g>)}
    </g>)}

    {/* plantation shutter: two panels of tilting louvres */}
    {fit('shutter', <g>
      {louvres.map(y => <g key={y}>
        <rect x="95" y={y - 10} width="170" height="20" fill="var(--bg)" stroke="var(--art-ink)" strokeWidth=".75" vectorEffect="non-scaling-stroke" className="ltw-anim"
          style={anim({ transformOrigin: 'center', transform: `scaleY(calc(.1 + ${c} * .9))` })} />
      </g>)}
      <path className="ln" d="M94 44V236M266 44V236M180 44V236" style={{ strokeWidth: 3 }} />
      <path className="ln" d="M94 44H266M94 236H266" style={{ strokeWidth: 3 }} />
      <path className="ln" d="M136 50V230M222 50V230" />
    </g>)}
  </svg>;
}
