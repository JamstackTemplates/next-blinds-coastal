/** The one guide-price note, shown wherever a price appears. */
export function PriceNote({ className = '' }: { className?: string }) {
  return <p className={`text-[.9rem] text-muted ${className}`}>Guide prices are from, installed, for a 1200 × 1500 mm window. Your written quote is the price.</p>;
}
