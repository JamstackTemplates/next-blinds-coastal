import { WeaveDefs } from './weaves';

/** Single-storey beach cottage plan: six rooms, door swings, window symbols and a deck. No text. */
export function BeachHousePlan({ className = '' }: { className?: string }) {
  const windows: [number, number, number, number][] = [
    [100, 40, 200, 40], [500, 40, 680, 40], [740, 80, 740, 180], [740, 260, 740, 340], [60, 210, 60, 330],
    [140, 380, 300, 380], [600, 380, 700, 380], [330, 40, 400, 40],
  ];
  const doors: [number, number, number, number][] = [
    // hinge x, hinge y, swing radius, start angle (deg)
    [300, 120, 34, 180], [440, 120, 34, 0], [560, 260, 34, 90], [440, 190, 30, 90], [380, 380, 52, 270], [200, 160, 34, 270],
  ];
  const deckBoards = Array.from({ length: 34 }, (_, i) => 60 + i * 20);
  return <svg viewBox="0 0 800 500" className={`art ${className}`} aria-hidden="true" focusable="false">
    {/* deck */}
    <rect x="60" y="384" width="680" height="96" fill="var(--timber)" />
    {deckBoards.map(x => <path key={x} className="ln-thin" d={`M${x} 384V480`} />)}
    <path className="ln" d="M60 480H740M60 384V480M740 384V480" />
    {[100, 260, 420, 580, 700].map(x => <rect key={x} x={x} y="476" width="8" height="8" fill="var(--art-ink)" />)}
    {/* floor fill */}
    <rect x="60" y="40" width="680" height="340" fill="var(--surface)" opacity=".85" />
    <rect x="300" y="40" width="140" height="120" fill="var(--seaglass)" opacity=".7" />
    {/* interior walls */}
    <path d="M300 40V100M300 154V160M60 160H166M234 160H300V160M300 160H440M440 40V86M440 154V220M440 220H560M560 220H740M560 220V226M560 294V380M360 160V380M360 380"
      fill="none" stroke="var(--art-ink)" strokeWidth="5" strokeLinecap="square" />
    {/* exterior walls with window openings */}
    <rect x="60" y="40" width="680" height="340" fill="none" stroke="var(--text)" strokeWidth="10" />
    {windows.map(([x1, y1, x2, y2], i) => <g key={i}>
      <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="var(--surface)" strokeWidth="12" />
      <path className="ln" d={`M${x1} ${y1}L${x2} ${y2}`} />
      <path className="ln-thin" d={x1 === x2 ? `M${x1 - 4} ${y1}V${y2}M${x1 + 4} ${y1}V${y2}` : `M${x1} ${y1 - 4}H${x2}M${x1} ${y1 + 4}H${x2}`} style={{ opacity: 1 }} />
      <path className="ln" d={x1 === x2 ? `M${x1 - 6} ${y1}h12M${x1 - 6} ${y2}h12` : `M${x1} ${y1 - 6}v12M${x2} ${y1 - 6}v12`} />
    </g>)}
    {/* door swings */}
    {doors.map(([x, y, r, a], i) => {
      const rad = (deg: number) => deg * Math.PI / 180;
      const ex = x + r * Math.cos(rad(a)), ey = y + r * Math.sin(rad(a));
      const sx = x + r * Math.cos(rad(a - 90)), sy = y + r * Math.sin(rad(a - 90));
      return <g key={i}>
        <path className="ln" d={`M${x} ${y}L${ex} ${ey}`} />
        <path className="ln-thin" d={`M${ex} ${ey}A${r} ${r} 0 0 0 ${sx} ${sy}`} strokeDasharray="3 3" />
      </g>;
    })}
    {/* sliding deck door */}
    <path d="M380 380H520" stroke="var(--surface)" strokeWidth="12" />
    <path className="ln" d="M380 377H452M448 383H520" />
    {/* fixtures: kitchen bench, bath, beds, cot, sofa */}
    <path className="ln-thin" d="M70 50H290V74H70z M120 56h24v12h-24z M180 62a6 6 0 1 0 12 0a6 6 0 1 0-12 0" style={{ opacity: 1 }} />
    <path className="ln-thin" d="M310 50h56v94h-56z M318 60h40v76h-40z M380 120h50v30h-50z" style={{ opacity: 1 }} />
    <path className="ln-thin" d="M560 60h110v130h-110z M560 60h110v28h-110z M572 66h38v16h-38z M620 66h38v16h-38z" style={{ opacity: 1 }} />
    <path className="ln-thin" d="M640 300h80v60h-80z M650 300v60M660 300v60M670 300v60M680 300v60M690 300v60M700 300v60M710 300v60" style={{ opacity: 1 }} />
    <path className="ln-thin" d="M84 300h150v50H84z M84 300v50 M90 230h60v50H90z M200 240a24 24 0 1 0 48 0a24 24 0 1 0-48 0" style={{ opacity: 1 }} />
    {/* north point */}
    <g transform="translate(770 440)"><circle className="ln" r="16" /><path d="M0 -14 L6 8 L0 3 L-6 8z" fill="var(--art-ink)" /></g>
  </svg>;
}

/**
 * Small shopfront: striped awning, display window with a shutter panel and a hanging swatch, a door
 * with a "No. 4" plate and an OPEN sandwich board. The fascia is blank: the page overlays the live
 * business name on it (see ShowroomFront).
 */
export function ShowroomElevation({ className = '' }: { className?: string }) {
  const stripes = Array.from({ length: 12 }, (_, i) => 60 + i * 34);
  const louvres = Array.from({ length: 9 }, (_, i) => 252 + i * 13);
  return <svg viewBox="0 0 520 440" className={`art ${className}`} aria-hidden="true" focusable="false">
    <defs><WeaveDefs prefix="shop" /></defs>
    <rect x="20" y="16" width="480" height="388" fill="var(--surface)" />
    {Array.from({ length: 18 }, (_, i) => <path key={i} className="ln-thin" d={`M20 ${30 + i * 21}H500`} />)}
    <path className="ln" d="M20 16H500V404H20z" />
    <path d="M14 10H506V22H14z" fill="var(--bg)" /><path className="ln" d="M14 10H506V22H14z" />
    {/* blank fascia board for the live name */}
    <rect x="62" y="40" width="396" height="74" fill="var(--bg)" /><rect x="62" y="40" width="396" height="74" className="ln" style={{ strokeWidth: 2 }} />
    <rect x="70" y="48" width="380" height="58" className="ln-thin" fill="none" />
    {/* striped canvas awning with scalloped valance */}
    <path d="M52 122H468L490 176H30z" fill="var(--surface)" />
    {stripes.map((x, i) => i % 2 === 0 ? <path key={x} d={`M${x - 8} 122H${x + 26}L${x + 26 + (x - 260) * .1} 176H${x - 8 + (x - 260) * .1}z`} fill="var(--primary)" /> : null)}
    <path className="ln" d="M52 122H468L490 176H30z" />
    <path d={`M30 176 ${Array.from({ length: 23 }, (_, i) => `q10.4 14 20.8 0`).join(' ')}`} fill="var(--surface)" />
    <path className="ln" d={`M30 176 ${Array.from({ length: 23 }, () => `q10.4 14 20.8 0`).join(' ')}`} />
    {/* display window */}
    <rect x="56" y="206" width="284" height="180" fill="var(--sky)" />
    <path d="M120 386 L220 206 H250 L150 386z" fill="var(--surface)" opacity=".35" />
    <rect x="56" y="206" width="284" height="180" className="ln" fill="none" style={{ strokeWidth: 6, stroke: 'var(--timber-joint)' }} />
    <rect x="56" y="206" width="284" height="180" className="ln" fill="none" />
    <text x="198" y="230" textAnchor="middle" fill="var(--primary-ink)" style={{ font: '500 11px "IBM Plex Mono", monospace', letterSpacing: '.14em' }}>BLINDS · SHEERS · SHUTTERS</text>
    {/* miniature shutter panel */}
    <rect x="86" y="246" width="76" height="126" fill="var(--surface)" /><rect x="86" y="246" width="76" height="126" className="ln" />
    {louvres.map(y => <path key={y} className="ln-thin" d={`M90 ${y}l68 4`} style={{ opacity: 1 }} />)}
    <path className="ln" d="M124 250V368" />
    {/* hanging swatch on a hook */}
    <path className="ln" d="M262 238V252M256 252a6 6 0 0 0 12 0" />
    <path d="M236 258H290V340L285 346L280 340L275 346L270 340L265 346L260 340L255 346L250 340L245 346L240 340L236 344z" fill="var(--accent)" opacity=".85" />
    <path className="ln" d="M236 258H290V340L285 346L280 340L275 346L270 340L265 346L260 340L255 346L250 340L245 346L240 340L236 344z" />
    <path d="M236 270H290M236 282H290M236 294H290M236 306H290M236 318H290" stroke="var(--surface)" opacity=".35" />
    {/* door with number plate */}
    <rect x="362" y="200" width="104" height="204" fill="var(--primary)" opacity=".9" /><rect x="362" y="200" width="104" height="204" className="ln" />
    <rect x="376" y="214" width="76" height="92" fill="var(--sky)" /><rect x="376" y="214" width="76" height="92" className="ln" />
    <rect x="384" y="320" width="60" height="70" className="ln" fill="none" />
    <circle cx="452" cy="330" r="4" fill="var(--slat-solid)" />
    <rect x="392" y="182" width="44" height="14" rx="2" fill="var(--slat-solid)" /><rect x="392" y="182" width="44" height="14" rx="2" className="ln" />
    <text x="414" y="192.5" textAnchor="middle" fill="#1E2A2F" style={{ font: '500 9px "IBM Plex Mono", monospace', letterSpacing: '.06em' }}>No. 4</text>
    {/* footpath and sandwich board */}
    <rect x="0" y="404" width="520" height="36" fill="var(--timber)" /><path className="ln" d="M0 404H520" />
    {[40, 140, 240, 340, 440].map(x => <path key={x} className="ln-thin" d={`M${x} 404l-14 36`} />)}
    <path d="M474 350L502 350L512 432M474 350L464 432" fill="none" className="ln" />
    <path d="M470 350H506L514 420H462z" fill="var(--surface)" /><path className="ln" d="M470 350H506L514 420H462z" />
    <text x="488" y="390" textAnchor="middle" fill="var(--primary-ink)" style={{ font: '500 11px "IBM Plex Mono", monospace', letterSpacing: '.12em' }}>OPEN</text>
  </svg>;
}

/** 404 art, "Blind all the way down": a sliver of light under the blind and a gull on the sill outside. */
export function BlindDown({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 520 420" className={`art ${className}`} aria-hidden="true" focusable="false">
    <defs><WeaveDefs prefix="nf" /></defs>
    <rect width="520" height="320" fill="var(--surface)" />
    {Array.from({ length: 15 }, (_, i) => <path key={i} className="ln-thin" d={`M0 ${10 + i * 21}H520`} />)}
    <rect y="320" width="520" height="100" fill="var(--timber)" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} className="ln-thin" d={`M${-60 + i * 60} 320 L${260 + (-60 + i * 60 - 260) * 1.8} 420`} />)}
    <rect y="310" width="520" height="10" fill="var(--bg)" /><path className="ln" d="M0 310H520M0 320H520" />
    {/* the escaping sliver of light */}
    <polygon className="light" points="140,321 380,321 470,338 50,338" fill="var(--slat-solid)" opacity=".75" />
    <polygon className="light" points="50,338 470,338 520,346 0,346" fill="var(--slat-solid)" opacity=".25" />
    <rect x="128" y="270" width="264" height="5" fill="var(--slat-solid)" />
    {/* frame */}
    <rect x="116" y="30" width="288" height="250" fill="none" className="ln" style={{ strokeWidth: 2 }} />
    {/* blind, fully down */}
    <rect x="128" y="46" width="264" height="222" fill="url(#nf-weave-lf)" />
    <rect x="128" y="46" width="264" height="222" fill="var(--timber)" opacity=".4" />
    {/* gull silhouette through the fabric */}
    <g fill="var(--text)" opacity=".22">
      <path d="M290 268 C286 236 300 214 322 212 C334 211 342 218 346 226 L360 228 L346 232 C346 246 336 262 318 268z" />
      <path d="M300 238 C276 232 258 236 246 246 C268 246 290 250 304 256z" />
      <circle cx="334" cy="222" r="2.4" fill="var(--surface)" />
      <path d="M312 268v8M322 268v8" stroke="var(--text)" strokeWidth="2" />
    </g>
    <rect x="124" y="264" width="272" height="7" rx="2" fill="var(--text)" opacity=".85" />
    <rect x="120" y="34" width="280" height="14" rx="7" fill="var(--surface)" /><rect x="120" y="34" width="280" height="14" rx="7" className="ln" />
    <path className="ln-thin" d="M380 48V250M375 48V250" strokeDasharray="1.5 3" style={{ opacity: 1, strokeWidth: 1.4 }} />
    <path d="M104 280H416L426 294H94z" fill="var(--surface)" /><path className="ln" d="M104 280H416L426 294H94z" />
  </svg>;
}

/** Exploded isometric: window at the back, a sheer on its own track, a shutter in front. */
export function LayeredCutaway({ className = '' }: { className?: string }) {
  const plane = (x: number, y: number) => `${x},${y} ${x + 200},${y - 70} ${x + 200},${y + 190} ${x},${y + 260}`;
  const layers = [{ x: 40, y: 120 }, { x: 160, y: 160 }, { x: 280, y: 200 }];
  const on = (x: number, y: number, u: number, v: number) => [x + u * 200, y - u * 70 + v * 260] as const;
  return <svg viewBox="0 0 540 520" className={`art ${className}`} aria-hidden="true" focusable="false">
    <defs><WeaveDefs prefix="cut" /></defs>
    {/* projection lines */}
    {[[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => {
      const a = on(layers[0].x, layers[0].y, u, v), b = on(layers[2].x, layers[2].y, u, v);
      return <path key={`${u}${v}`} className="ln-thin" d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} strokeDasharray="4 5" style={{ stroke: 'var(--accent)', opacity: 1 }} />;
    })}
    {/* window */}
    <polygon points={plane(layers[0].x, layers[0].y)} fill="var(--surface)" />
    <polygon points={[[.08, .06], [.92, .06], [.92, .94], [.08, .94]].map(([u, v]) => on(layers[0].x, layers[0].y, u, v).join(',')).join(' ')} fill="var(--sea)" opacity=".8" />
    <path className="ln-thin" d={(() => { const a = on(layers[0].x, layers[0].y, .08, .45), b = on(layers[0].x, layers[0].y, .92, .45); return `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`; })()} style={{ opacity: 1 }} />
    <polygon points={plane(layers[0].x, layers[0].y)} className="ln" style={{ strokeWidth: 2 }} />
    {/* sheer on its track */}
    <polygon points={plane(layers[1].x, layers[1].y)} fill="url(#cut-weave-sheer)" />
    <polygon points={plane(layers[1].x, layers[1].y)} fill="var(--surface)" opacity=".45" />
    {Array.from({ length: 11 }, (_, i) => { const a = on(layers[1].x, layers[1].y, i / 10, 0), b = on(layers[1].x, layers[1].y, i / 10, 1);
      return <path key={i} className="ln-thin" d={`M${a[0]} ${a[1]}Q${a[0] + (i % 2 ? 6 : -6)} ${(a[1] + b[1]) / 2} ${b[0]} ${b[1]}`} />; })}
    <path className="ln" d={`M${layers[1].x - 8} ${layers[1].y + 3}L${layers[1].x + 208} ${layers[1].y - 73}`} style={{ strokeWidth: 4 }} />
    {/* shutter panel */}
    <polygon points={plane(layers[2].x, layers[2].y)} fill="var(--surface)" />
    {Array.from({ length: 12 }, (_, i) => { const v = .06 + i * .078; const a = on(layers[2].x, layers[2].y, .04, v), b = on(layers[2].x, layers[2].y, .96, v);
      return <g key={i}><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${b[0]} ${b[1] + 12}L${a[0]} ${a[1] + 12}z`} fill="var(--bg)" /><path className="ln-thin" d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}M${a[0]} ${a[1] + 12}L${b[0]} ${b[1] + 12}`} style={{ opacity: 1 }} /></g>; })}
    <polygon points={plane(layers[2].x, layers[2].y)} className="ln" style={{ strokeWidth: 2.5 }} />
    {(() => { const a = on(layers[2].x, layers[2].y, .5, .03), b = on(layers[2].x, layers[2].y, .5, .97); return <path className="ln" d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} />; })()}
  </svg>;
}
