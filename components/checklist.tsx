import type { ReactNode } from 'react';

/** A docket checklist. The tick boxes are drawn squares, decorative only, not form inputs. */
function List({ children }: { children: ReactNode }) {
  return <ul className="mt-5 grid">{children}</ul>;
}

function Item({ children }: { children: ReactNode }) {
  return <li className="flex gap-3.5 border-b border-line/70 py-2.5 text-[.98rem] last:border-b-0">
    <span aria-hidden="true" className="mt-[.3rem] size-3.5 shrink-0 border-[1.5px] border-ink/70" />
    <span>{children}</span>
  </li>;
}

export const Checklist = Object.assign(List, { Item });
