/**
 * Slat meter: five small louvre blades. Rated blades are drawn closed, the rest open. A range
 * (min–max) draws the blades between min and max half-tilted. The number is text for screen readers.
 */
export function SlatMeter({ value, max, label, className = '' }: { value: number; max?: number; label?: string; className?: string }) {
  const hi = max ?? value;
  const text = hi === value ? `${value} out of 5` : `${value} to ${hi} out of 5`;
  return <span className={`inline-flex items-center gap-2 ${className}`}>
    <svg viewBox="0 0 70 18" className="h-[18px] w-[70px] shrink-0 overflow-visible" aria-hidden="true">
      {[0, 1, 2, 3, 4].map(i => {
        const x = 2 + i * 14;
        const state = i < value ? 'closed' : i < hi ? 'half' : 'open';
        return state === 'closed'
          ? <rect key={i} x={x} y="2" width="11" height="14" rx="1" fill="var(--primary)" />
          : state === 'half'
            ? <path key={i} d={`M${x} 6L${x + 11} 3V12L${x} 15z`} fill="var(--primary)" opacity=".45" />
            : <path key={i} d={`M${x} 11L${x + 11} 7`} stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" />;
      })}
    </svg>
    <span className="sr-only">{label ? `${label}: ` : ''}{text}</span>
  </span>;
}
