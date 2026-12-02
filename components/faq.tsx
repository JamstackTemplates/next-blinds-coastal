import type { ReactNode } from 'react';

/** Accordion of <details>; the louvre-blade marker tilts open when a question is expanded. */
function List({ children }: { children: ReactNode }) {
  return <div className="border-t border-line">{children}</div>;
}

function Item({ question, children }: { question: ReactNode; children: ReactNode }) {
  return <details className="faq group border-b border-line">
    <summary className="flex items-center justify-between gap-6 py-5 font-display text-[1.3rem] leading-snug hover:text-primary-ink">
      {question}
      <span aria-hidden="true" className="relative grid size-8 shrink-0 place-items-center rounded-full border border-line">
        <span className="blade block h-[7px] w-5 rounded-[2px] border border-ink/70 bg-surface" />
      </span>
    </summary>
    <p className="max-w-2xl pb-6 text-muted">{children}</p>
  </details>;
}

export const Faq = Object.assign(List, { Item });
