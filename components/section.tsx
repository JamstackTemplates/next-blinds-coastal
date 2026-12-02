import type { ReactNode } from 'react';
import { RegistrationMark } from './art/dividers';

type Tone = 'light' | 'sheet' | 'grid' | 'linen' | 'ink';
const tones: Record<Tone, string> = {
  light: 'light-band',
  sheet: 'grain bg-surface border-y border-line',
  grid: 'draft-grid border-y border-line',
  linen: 'bg-bg',
  ink: 'ink-band',
};

/** A full-bleed section. "light" bands carry floorboards and slat shadows; "sheet" is drafting paper. */
function Band({ tone, children, id, label, className = '', decor, rail = false }: {
  tone: Tone; children: ReactNode; id?: string; label?: string; className?: string;
  /** Background motifs and shaped edges (see art/backdrops and art/edges), drawn behind content. */
  decor?: ReactNode;
  /** A dimension chain down the left margin, for sheet sections. */
  rail?: boolean;
}) {
  return <section id={id} aria-label={label} className={`relative overflow-hidden ${tones[tone]} ${className}`}>
    {rail ? <span aria-hidden="true" className="dim-rail left-6" /> : null}
    {decor}
    {tone === 'sheet' ? <>
      <RegistrationMark className="absolute top-4 left-4 size-5 opacity-60" />
      <RegistrationMark className="absolute right-4 bottom-4 size-5 opacity-60" />
    </> : null}
    <div className="wrap relative py-[clamp(4rem,9vw,7.5rem)]">{children}</div>
  </section>;
}

function Title({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-[clamp(2.1rem,4.4vw,3.6rem)] ${className}`}>{children}</h2>;
}

function Lede({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`mt-5 max-w-(--measure) text-[1.1rem] text-muted ${className}`}>{children}</p>;
}

/** Small mono annotation above a block, like a drawing label. */
function Note({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`label label-leader mb-4 ${className}`}>{children}</p>;
}

export const Section = Object.assign(Band, { Title, Lede, Note });
