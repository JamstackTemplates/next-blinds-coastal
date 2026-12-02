'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Below 768px the navigation drops down like a roller blind, with a bottom rail. It is a <details>
 * element, so it opens without JavaScript; with JavaScript it closes after navigation and on Escape.
 */
export function MobileMenu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => { if (ref.current) ref.current.open = false; }, [pathname]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && ref.current?.open) { ref.current.open = false; ref.current.querySelector('summary')?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return <details ref={ref} className="mobile-menu md:hidden">
    <summary className="flex h-11 cursor-pointer list-none items-center gap-2 rounded-ui border border-line bg-surface px-3 font-semibold [&::-webkit-details-marker]:hidden">
      <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true"><path d="M3 4h14M3 8h14M3 12h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><path d="M3 16h14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
      <span>Menu</span>
    </summary>
    <div className="menu-sheet absolute inset-x-0 top-full z-50 border-b border-line bg-surface shadow-[0_16px_30px_-20px_rgb(0_0_0/.5)]">
      <nav aria-label="Mobile" className="wrap grid gap-1 pt-5 pb-6">{children}</nav>
      <div className="h-2.5 bg-ink/85" aria-hidden="true" />
    </div>
  </details>;
}
