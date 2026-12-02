import type { Metadata } from 'next';
import { WeaveLoupe } from '../../components/art/backdrops';
import { Edge } from '../../components/art/edges';
import { SwatchTops } from '../../components/art/swatch-tops';
import { CareLabel } from '../../components/art/technical';
import { CtaStrip } from '../../components/cta-strip';
import { FabricRail } from '../../components/fabric-rail';
import { FinishSill, Loupe, OpacityLadder } from '../../components/fabric-guide';
import { PageHead } from '../../components/page-head';
import { Section } from '../../components/section';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Fabric & finish guide',
  description: 'Sheer, light-filtering, sunscreen and blockout fabrics and plantation shutter finishes, with openness, wet-area suitability, care and stock.',
  alternates: { canonical: absoluteUrl('/fabrics/') },
};

const suitsWetAreas = 'Suits wet areas';

export default function FabricsPage() {
  return <>
    <PageHead sheet="Sheet 03 — Fabrics" title="Fabric & finish guide" scene="fabrics" edge={<SwatchTops />}>
      <p>How much light each fabric lets through, how much of the view you keep, and what it’s happy living with. Every colourway here is one we can bring to your measure.</p>
    </PageHead>

    <Section tone="linen" decor={<>
      <Edge id="fab-reading" kind="pinked" fill="var(--seaglass)" />
    </>}>
      <div className="mb-12 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Section.Note>Opacity · lightest to heaviest</Section.Note>
          <Section.Title>Reading a fabric</Section.Title>
        </div>
        <Section.Lede className="lg:col-span-6 lg:self-end">Opacity is how much light gets through. It runs in four steps, and the right one depends on whether you want to see out, sleep in, or both.</Section.Lede>
      </div>
      <OpacityLadder>
        <OpacityLadder.Rung opacity="sheer" hex="#F2ECE2" step={0} title="Sheer">A fine voile that softens glare and blurs the view from outside by day. No privacy at night with the lights on.</OpacityLadder.Rung>
        <OpacityLadder.Rung opacity="light-filtering" hex="#E3D7BF" step={1} title="Light-filtering">A closer weave that glows with daylight. You keep a bright room and lose the street, day and night.</OpacityLadder.Rung>
        <OpacityLadder.Rung opacity="sunscreen" hex="#B9AC97" step={2} title="Sunscreen">An open mesh that cuts heat and glare and keeps the view. Silhouettes show at night.</OpacityLadder.Rung>
        <OpacityLadder.Rung opacity="blockout" hex="#4A4A46" step={3} title="Blockout">A coated or lined fabric that stops light passing through. Some still leaks at the edges unless you add side channels.</OpacityLadder.Rung>
      </OpacityLadder>
      <div className="sheet mt-16 grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_2.6fr]">
        <div>
          <h3 className="text-[1.8rem]">Openness, through a loupe</h3>
          <p className="mt-3 text-muted">Sunscreen fabrics are graded by how much of the weave is open. Lower numbers block more glare; higher numbers keep more view.</p>
        </div>
        <div className="grid gap-10 md:grid-cols-3 md:gap-6">
          <Loupe openness={1} hex="#4F5452">The tightest weave. Best on a west-facing window where the screen glare is worst.</Loupe>
          <Loupe openness={3} hex="#8E9A8A">The all-rounder. Cuts most of the glare and keeps the horizon readable.</Loupe>
          <Loupe openness={5} hex="#B9AC97">The clearest view out, for a deck or a room that faces the water.</Loupe>
        </div>
      </div>
    </Section>

    <section id="rail" aria-labelledby="rail-heading" className="light-band scroll-mt-4">
      <Edge id="fab-rail" kind="scallop" fill="var(--surface)" pull />
      <div className="wrap py-[clamp(4rem,8vw,7rem)]">
        <p className="label label-leader mb-4">Showroom rail · ordered sheer to blockout</p>
        <h2 id="rail-heading" className="mb-10 text-[clamp(2.1rem,4.4vw,3.6rem)]">The swatch rail</h2>
        <FabricRail labels={{
          all: 'All', wetToggle: suitsWetAreas, filterLegend: 'Filter by opacity', inStock: 'In stock', backordered: 'Backordered',
          wet: suitsWetAreas, madeUpAs: 'Made up as', fabric: 'fabric', fabrics: 'fabrics', none: 'No fabrics match both filters. Try another opacity.',
        }} />
      </div>
    </section>

    <Section tone="sheet" rail decor={<>
      <WeaveLoupe id="fab-loupe" className="-top-40 right-[-6rem] w-[24rem] max-lg:hidden" />
      <Edge id="fab-finish" kind="louvre" fill="var(--bg)" />
    </>}>
      <div className="mb-12 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Section.Note>Paint chart · five finishes</Section.Note>
          <Section.Title>Shutter finishes</Section.Title>
        </div>
        <Section.Lede className="lg:col-span-6 lg:self-end">Five painted finishes, laid out on the sill as real louvres. Not every finish comes on every shutter, so each one lists where it’s available.</Section.Lede>
      </div>
      <FinishSill suitsLabel="Available on" />
    </Section>

    <Section tone="linen" decor={<>
      <Edge id="fab-care" kind="stitch" fill="var(--seaglass)" />
    </>}>
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="flex justify-center lg:col-span-3">
          <CareLabel className="block h-auto w-36 -rotate-3 lg:w-44" />
        </div>
        <div className="lg:col-span-9">
          <Section.Note>Care · UV, salt, humidity</Section.Note>
          <Section.Title>Living with salt air</Section.Title>
          <Section.Lede>Sun, salt and damp are hard on any window. A few minutes each season keeps everything opening, closing and looking as it did on the day we fitted it.</Section.Lede>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="border-t-2 border-ink/70 pt-4">
              <h3 className="text-[1.45rem]">Rollers</h3>
              <ul className="mt-3 grid gap-2.5 text-[.98rem] text-muted">
                <li>UV fades darker colours first; on a west window, choose a mid tone.</li>
                <li>Never roll a blind up wet. Let it dry down to stop mould in the roll.</li>
                <li>Brush off salt crust, then wipe with fresh water and mild soap.</li>
              </ul>
            </div>
            <div className="border-t-2 border-ink/70 pt-4">
              <h3 className="text-[1.45rem]">Sheers</h3>
              <ul className="mt-3 grid gap-2.5 text-[.98rem] text-muted">
                <li>Open windows on humid days so sheers don’t sit damp against the glass.</li>
                <li>Wash voiles each autumn to lift salt, which holds moisture and greys the cloth.</li>
                <li>Rehang them damp; the weight drops the creases out.</li>
              </ul>
            </div>
            <div className="border-t-2 border-ink/70 pt-4">
              <h3 className="text-[1.45rem]">Shutters</h3>
              <ul className="mt-3 grid gap-2.5 text-[.98rem] text-muted">
                <li>Choose PVC or aluminium for bathrooms and spray zones; timber stays indoors.</li>
                <li>Close the louvres and dust top to bottom, then tilt and do the other side.</li>
                <li>A drop of silicone spray on the hinges each year stops salt from stiffening them.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Section>

    <section className="light-band" aria-label="Bring the swatches">
      <div className="wrap py-[clamp(3rem,6vw,5rem)]">
        <CtaStrip button="Request a free measure & quote">Ask us to bring these swatches to your measure.</CtaStrip>
      </div>
    </section>
  </>;
}
