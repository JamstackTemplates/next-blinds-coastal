import type { Metadata } from 'next';
import { Horizon, NorthPoint, ShutterPanel, SunPath, WeaveLoupe } from '../components/art/backdrops';
import { Edge } from '../components/art/edges';
import { Hero } from '../components/hero';
import { LightTestWindow } from '../components/light-test-window';
import { MeasureSteps } from '../components/measure-steps';
import { PriceNote } from '../components/price-note';
import { RoomPlan } from '../components/room-plan';
import { Section } from '../components/section';
import { Docket, ShowroomDetails, ShowroomFront } from '../components/showroom';
import { SiteLink } from '../components/site-link';
import { SwatchFan } from '../components/swatch-fan';
import { business, headline, introduction } from '../content/business';
import { absoluteUrl } from '../lib/paths';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = { alternates: { canonical: absoluteUrl('/') } };

export default function HomePage() {
  return <>
    <Hero>
      <Hero.Kicker>Roller · Sheer · Shutter</Hero.Kicker>
      <Hero.Heading>{headline}</Hero.Heading>
      <Hero.Introduction>{introduction}</Hero.Introduction>
      <Hero.Actions>
        <Hero.Primary>Request a free measure &amp; quote</Hero.Primary>
        <Hero.Secondary>Compare the three</Hero.Secondary>
      </Hero.Actions>
      <Hero.Status />
    </Hero>

    <Section tone="light" decor={<>
      <SunPath className="top-[-7rem] right-[-5rem] w-[34rem] max-lg:hidden" />
      <Edge id="home-light" kind="scallop" fill="var(--surface)" pull />
    </>}>
      <div className="mb-12 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Section.Note>Light test · drag the tilt rod</Section.Note>
          <Section.Title>Three ways to dress a window</Section.Title>
        </div>
        <Section.Lede className="lg:col-span-5 lg:self-end">Pick what’s fitted, then close it. Watch where the four o’clock sun lands on the floor: a shrinking rectangle under a roller, a soft glow through a sheer, stripes that narrow as the louvres turn.</Section.Lede>
      </div>
      <LightTestWindow sliderLabel="Open ↔ closed">
        <SiteLink href="/compare/" className="arrow-link">Compare all ten products</SiteLink>
        <PriceNote className="mt-3" />
      </LightTestWindow>
    </Section>

    <Section tone="sheet" rail decor={<>
      <WeaveLoupe id="home-loupe" className="-top-48 right-[-7rem] w-[26rem] max-lg:hidden" />
      <Edge id="home-sheet" kind="stitch" fill="var(--surface)" />
    </>}>
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8"><SwatchFan ids={['shell-voile', 'dune-linen-sheer', 'sandbar-linen-look', 'driftwood-sunscreen-5', 'saltbush-sunscreen-3', 'harbour-lined-drape']} /></div>
        <div className="max-lg:order-first lg:col-span-4 lg:text-right">
          <Section.Note>Sample book · six of ten</Section.Note>
          <Section.Title>A swatch book you can scroll</Section.Title>
          <Section.Lede className="lg:ml-auto">Every roller and sheer fabric we carry, from a voile you can read through to a foam-backed blockout. Each one is woven to show its weave, its openness and whether it can live in a bathroom.</Section.Lede>
          <p className="mt-7"><SiteLink href="/fabrics/" className="arrow-link">Open the fabric guide</SiteLink></p>
        </div>
      </div>
    </Section>

    <Section tone="grid" decor={<>
      <NorthPoint className="top-16 right-[4%] w-40 !opacity-50 max-md:hidden" />
      <Edge id="home-plan" kind="louvre" fill="var(--seaglass)" />
    </>}>
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <Section.Note>Plan · single-storey cottage</Section.Note>
        <Section.Title>Which room are you dressing?</Section.Title>
        <Section.Lede className="mx-auto">Each room asks something different of a window. Tap a room for what we’d fit there, and why.</Section.Lede>
      </div>
      <RoomPlan productsLabel="What we’d suggest" rooms={[
        { id: 'kitchen', name: 'Kitchen', hint: 'Glare on the benchtop, splashes near the sink and a view of the yard worth keeping.', x: 22, y: 21 },
        { id: 'bathroom', name: 'Bathroom', hint: 'Steam every morning and a neighbour’s window a little too close.', x: 46, y: 16 },
        { id: 'bedroom', name: 'Bedroom', hint: 'Dark for a sleep-in, light and airy when you’re up.', x: 75, y: 30 },
        { id: 'living', name: 'Living room', hint: 'Western sun across the TV and the sea view you bought the house for.', x: 33, y: 52 },
        { id: 'nursery', name: 'Nursery', hint: 'Daytime naps in the dark, and nothing a small hand can pull.', x: 76, y: 58 },
        { id: 'alfresco', name: 'Deck', hint: 'Wind, salt spray and the low afternoon sun under the eaves.', x: 50, y: 87 },
      ]} />
    </Section>

    <Section tone="light" className="pb-6" decor={<>
      <ShutterPanel className="top-[-4rem] left-[-5rem] w-[15rem] max-lg:hidden" />
      <Edge id="home-measure" kind="pointed" fill="var(--bg)" />
    </>}>
      <div className="mb-14 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Section.Note>Free · no obligation</Section.Note>
          <Section.Title>How the free measure works</Section.Title>
        </div>
        <Section.Lede className="lg:col-span-6 lg:self-end">One visit, every window measured, samples of all three in your own light. Then a written quote you can take your time over.</Section.Lede>
      </div>
      <MeasureSteps>
        <MeasureSteps.Step number="01" title="Send an enquiry">Tell us the rooms, rough sizes and what you’re weighing up.</MeasureSteps.Step>
        <MeasureSteps.Step number="02" title="We suggest a time">We reply with a time for a 45-minute visit. Nothing is set until we confirm it with you.</MeasureSteps.Step>
        <MeasureSteps.Step number="03" title="We measure and bring samples">Every window measured, with swatches and a louvre to hold up in your own light.</MeasureSteps.Step>
        <MeasureSteps.Step number="04" title="Your written quote">Itemised, within two working days, and valid for 30 days.</MeasureSteps.Step>
      </MeasureSteps>
      <p className="mt-14 lg:pl-[10%]"><SiteLink href="/measure-and-quote/#quote" className="arrow-link">What’s on your quote</SiteLink></p>
    </Section>

    <section aria-labelledby="showroom-heading" className="relative overflow-hidden bg-bg">
      <Horizon className="inset-x-0 top-[38%] h-[22rem] w-full max-lg:top-auto max-lg:bottom-0" />
      <div className="wrap grid gap-x-12 gap-y-10 pt-[clamp(4rem,9vw,7.5rem)] lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
          <h2 id="showroom-heading" className="text-[clamp(2.1rem,4.4vw,3.6rem)]">{business.address ? 'Visit the showroom' : 'Get in touch'}</h2>
          <p className="mt-4 max-w-(--measure) text-[1.1rem] text-muted">{business.address
            ? 'Feel the fabrics in daylight, tilt a real louvre and take swatches home to try against your walls.'
            : 'Ask about fabrics and finishes, or tell us about your windows to arrange a free measure and quote.'}</p>
        </div>
        <div className={`lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:pb-[clamp(3rem,6vw,5rem)] lg:pl-6 ${business.address ? '' : 'max-lg:pb-12'}`}>
          <Docket className="-rotate-[.6deg]">
            <ShowroomDetails directions="Get directions">
              <SiteLink href="/contact/" className="button">{business.address ? 'Ask before you visit' : 'Send an enquiry'}</SiteLink>
            </ShowroomDetails>
          </Docket>
        </div>
        {business.address ? <ShowroomFront className="relative z-10 -mb-[34px] lg:col-span-6 lg:row-start-2 lg:self-end" /> : null}
      </div>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }} />
  </>;
}
