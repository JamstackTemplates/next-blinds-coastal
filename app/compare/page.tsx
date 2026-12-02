import type { Metadata } from 'next';
import { ShutterPanel, SunPath } from '../../components/art/backdrops';
import { Edge } from '../../components/art/edges';
import { HeadingTapeWave, RegistrationMark, TitleBlock } from '../../components/art/dividers';
import { LayeredCutaway } from '../../components/art/scenes';
import { SpecSheet, Triptych, WindowSchedule, type SpecLabels } from '../../components/compare';
import { CtaStrip } from '../../components/cta-strip';
import { PageHead } from '../../components/page-head';
import { PriceNote } from '../../components/price-note';
import { Section } from '../../components/section';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Compare blinds, sheers and shutters',
  description: 'Roller blinds, sheer curtains and plantation shutters side by side: light control, privacy, insulation, wet areas, child safety, lead times and guide prices.',
  alternates: { canonical: absoluteUrl('/compare/') },
};

// Shared field labels for the window schedule and the product rows.
const yes = 'Yes';
const no = 'No';
const weeks = 'weeks';
const wet = 'Wet areas';
const childSafety = 'Child safety';
const priceFrom = 'Guide price from';
const specLabels: SpecLabels = {
  maxSize: 'Max W × D mm', leadTime: 'Lead time', weeks, childSafety, wet, yes, no,
  from: priceFrom, availableIn: 'Available in', stamp: 'NOT TAKING ORDERS', ask: 'Ask about it',
};

export default function ComparePage() {
  return <>
    <PageHead sheet="Sheet 02 — Compare" title="Blinds, sheers or shutters?" scene="compare">
      <p>Three ways to control light, privacy and heat, compared on the things that matter once they’re on the wall. Every number below comes from the ten products we measure and fit.</p>
    </PageHead>

    <Section tone="linen" decor={<Edge id="cmp-glance" kind="louvre" fill="var(--seaglass)" />}>
      <Section.Note>At a glance · each shown half closed</Section.Note>
      <Section.Title className="mb-10">At a glance</Section.Title>
      <Triptych>
        <p className="mt-8"><a href="#schedule" className="arrow-link">Open the full comparison</a></p>
      </Triptych>
    </Section>

    <section id="schedule" aria-labelledby="schedule-heading" className="light-band">
      <SunPath className="top-6 right-[-8rem] w-[46rem] max-lg:w-[28rem]" />
      <Edge id="cmp-schedule" kind="pointed" fill="var(--surface)" />
      <div className="wrap py-[clamp(4rem,8vw,7rem)]">
        <div className="sheet grain relative p-5 pt-20 sm:p-10 sm:pt-24">
          <RegistrationMark className="absolute top-4 left-4 size-5 opacity-60" />
          <TitleBlock className="absolute top-4 right-4 min-w-48"><span>Window schedule</span><span>Rev. C</span></TitleBlock>
          <h2 id="schedule-heading" className="mb-8 text-[clamp(2.1rem,4.4vw,3.4rem)]">The window schedule</h2>
          <WindowSchedule labels={{
            wet: 'Wet-area suitable', childSafety, operation: 'Operation', maxSize: 'Maximum size', leadTime: 'Typical lead time',
            price: priceFrom, yes, no, some: 'Some products', weeks,
          }} />
          <PriceNote className="mt-6" />
          <p className="mt-2 text-[.9rem] text-muted">Ratings run from one blade (least) to five (most). Where a family spans a range, the extra blades are half tilted.</p>
        </div>
      </div>
    </section>

    <section id="roller" className="grain relative scroll-mt-4 overflow-hidden bg-surface">
      <span aria-hidden="true" className="dim-rail left-6" />
      <div className="wrap py-[clamp(4rem,8vw,7rem)]">
        <SpecSheet family="roller" labels={specLabels}><PriceNote className="mt-6" /></SpecSheet>
      </div>
    </section>

    <section id="sheer" className="light-band scroll-mt-4">
      <Edge id="cmp-sheer" kind="scallop" fill="var(--surface)" />
      <HeadingTapeWave fill="var(--seaglass)" className="bg-surface" />
      <div className="wrap py-[clamp(4rem,8vw,7rem)]">
        <SpecSheet family="sheer" flip labels={specLabels}><PriceNote className="mt-6" /></SpecSheet>
      </div>
    </section>

    <section id="shutter" className="grain relative scroll-mt-4 overflow-hidden bg-surface">
      <span aria-hidden="true" className="dim-rail left-6" />
      <Edge id="cmp-shutter" kind="louvre" fill="var(--ink-band)" />
      <div className="wrap py-[clamp(4rem,8vw,7rem)]">
        <SpecSheet family="shutter" labels={specLabels}><PriceNote className="mt-6" /></SpecSheet>
      </div>
    </section>

    <Section tone="ink" decor={<>
      <ShutterPanel className="top-[-3rem] right-[-12rem] w-[18rem] max-xl:hidden" />
      <Edge id="cmp-ink" kind="pinked" fill="var(--bg)" />
    </>}>
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <LayeredCutaway className="block h-auto w-full max-w-xl lg:col-span-6" />
        <div className="lg:col-span-5 lg:col-start-8">
          <p className="label mb-4">Exploded view · back to front</p>
          <h2 className="text-[clamp(2.1rem,4.4vw,3.4rem)]">Layer them</h2>
          <p className="mt-5 text-[1.1rem] opacity-85">The best windows often wear two things. A double roller puts a sunscreen and a blockout on one bracket: the view by day, the dark by night.</p>
          <p className="mt-4 text-[1.1rem] opacity-85">In bedrooms we often fit shutters with a sheer on its own track behind them. Open the louvres and the sheer softens the light; close them and the room goes quiet.</p>
          <p className="mt-4 text-[1.1rem] opacity-85">A sheer and lined drape pair does the same on one double track, for wide openings shutters can’t span.</p>
        </div>
      </div>
    </Section>

    <CtaStrip button="Request a free measure & quote">Not sure yet? We’ll bring samples of all three to your measure.</CtaStrip>
  </>;
}
