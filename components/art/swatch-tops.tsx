import { fabrics, shutterFinishes } from '../../content/fabrics';

/**
 * The tops of a row of pinked swatches peeking up over the bottom edge of the Fabrics page head,
 * in the colourways from content/fabrics.ts. Flat fills and line work only; no text.
 */
export function SwatchTops({ className = '' }: { className?: string }) {
  const colours = [...fabrics.map(f => f.hex), ...shutterFinishes.map(f => f.hex)];
  const w = 76, teeth = 8;
  const zig = Array.from({ length: teeth * 2 + 1 }, (_, i) => `${((w / (teeth * 2)) * i).toFixed(1)} ${i % 2 ? 0 : 6}`).join(' L');
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 z-[1] flex h-14 items-end justify-center gap-[14px] overflow-hidden ${className}`}>
    {[...colours, ...colours].map((hex, i) => {
      const lift = [18, 6, 26, 12, 30, 8, 20, 14][i % 8];
      return <svg key={i} viewBox={`0 0 ${w} 60`} width={w} height="60" className="art shrink-0" style={{ marginBottom: -lift, transform: `rotate(${(i % 5) - 2}deg)` }}>
        <path d={`M0 6 L${zig} L${w} 60 L0 60z`} fill={hex} />
        <path className="ln" d={`M0 60 L0 6 L${zig} L${w} 60`} />
        <path className="ln-thin" d={`M6 18H${w - 6}`} strokeDasharray="3 4" />
      </svg>;
    }).slice(0, 18)}
    <span className="absolute inset-x-0 bottom-0 h-px bg-line" />
  </div>;
}
