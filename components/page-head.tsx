import type { ReactNode } from 'react';
import { RegistrationMark, TitleBlock } from './art/dividers';
import { ThemePhoto, type PhotoScene } from './theme-photo';

/**
 * Inner-page head on the draughting grid: the title on the left, the page's photograph on the
 * right with a draughting title block pinned to its corner holding the sheet label.
 */
export function PageHead({ sheet, title, children, scene, scale = 'Not to scale', edge }: {
  /** Mono label for the page's draughting sheet. */
  sheet: string;
  title: ReactNode;
  children?: ReactNode;
  scene: PhotoScene;
  /** Second row of the title block. */
  scale?: string;
  /** A shaped bottom edge (see art/edges), drawn over the head's lower border. */
  edge?: ReactNode;
}) {
  return <header className="draft-grid relative overflow-hidden border-b border-line">
    <RegistrationMark className="absolute top-4 left-4 size-6 opacity-70" />
    <div className={`wrap relative grid items-center gap-8 pt-14 lg:grid-cols-12 lg:gap-12 lg:py-16 ${edge ? 'pb-16' : 'pb-10'}`}>
      <div className="lg:col-span-7">
        <div className="mb-5 lg:hidden"><p className="label label-leader">{sheet}</p></div>
        <h1 className="max-w-[17ch] text-[clamp(2.6rem,5.6vw,4.75rem)]">{title}</h1>
        {children ? <div className="mt-6 max-w-(--measure) text-[clamp(1.06rem,1.5vw,1.2rem)] text-muted">{children}</div> : null}
      </div>
      <div className="relative lg:col-span-5">
        <ThemePhoto scene={scene} className="aspect-video rounded-sm border border-line shadow-[0_18px_40px_-28px_rgb(0_0_0/.6)] lg:aspect-[4/5] xl:aspect-square" />
        <TitleBlock className="absolute -bottom-5 -left-6 hidden min-w-52 shadow-[0_6px_18px_-12px_rgb(0_0_0/.5)] lg:grid"><span>{sheet}</span><span>{scale}</span></TitleBlock>
      </div>
    </div>
    {edge}
  </header>;
}
