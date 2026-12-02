import type { Metadata } from 'next';
import { Horizon, NorthPoint, ShutterPanel, SunPath } from '../../components/art/backdrops';
import { Edge } from '../../components/art/edges';
import { CtaStrip } from '../../components/cta-strip';
import { Faq } from '../../components/faq';
import { LeadTimeSpan, Mounting, Timeline } from '../../components/measure-guide';
import { PageHead } from '../../components/page-head';
import { Section } from '../../components/section';
import { Docket } from '../../components/showroom';
import { business } from '../../content/business';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'Free measure & written quote',
  description: 'How the free in-home measure works, how to take rough sizes yourself, and what goes on your written, itemised quote.',
  alternates: { canonical: absoluteUrl('/measure-and-quote/') },
};

export default function MeasureAndQuotePage() {
  return <>
    <PageHead sheet="Sheet 04 — Measure & quote" title="A free measure, a written quote" scene="measure">
      <p>We come to you, measure every window, and bring samples of all three to hold up in your own light. You get a written, itemised quote, and nothing is ordered until you accept it in writing.</p>
    </PageHead>

    <section aria-labelledby="steps-heading" className="relative overflow-hidden bg-bg">
      <ShutterPanel className="top-10 left-[-6rem] w-[15rem] max-xl:hidden" />
      <SunPath className="right-[-9rem] bottom-10 w-[34rem] max-xl:hidden" />
      <Edge id="mq-steps" kind="tape" fill="var(--surface)" />
      <div className="wrap relative py-[clamp(4rem,8vw,7rem)]">
        <div className="sheet grain mx-auto max-w-5xl p-6 sm:p-12">
          <p className="label label-leader mb-4">Sequence · five steps</p>
          <h2 id="steps-heading" className="mb-12 text-[clamp(2.1rem,4.4vw,3.4rem)]">What happens</h2>
          <Timeline>
            <Timeline.Step number="1" title="Send an enquiry">Use the form on the Contact page with the rooms, rough sizes and what you’re considering. There’s nothing to pay and nothing to commit to.</Timeline.Step>
            <Timeline.Step number="2" title="We reply to suggest a time">We’ll offer a time for the visit. It’s only set once we’ve both confirmed it.</Timeline.Step>
            <Timeline.Step number="3" title="We measure and bring samples">We measure every window and bring swatches, finishes and a working louvre. It takes about 45 minutes for a typical home.</Timeline.Step>
            <Timeline.Step number="4" title="You receive a written quote">An itemised quote within two working days, so you can compare it against anyone else’s.</Timeline.Step>
            <Timeline.Step number="5" title="If you accept in writing, we order">Only then do we order and arrange installation. Lead times run <LeadTimeSpan /> weeks, depending on the product.</Timeline.Step>
          </Timeline>
        </div>
      </div>
    </section>

    <Section tone="grid" rail decor={<Edge id="mq-mount" kind="torn" fill="var(--bg)" />}>
      <div className="mb-10 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Section.Note>Elevation · two mounts</Section.Note>
          <Section.Title>Inside or outside the frame?</Section.Title>
        </div>
        <Section.Lede className="lg:col-span-6 lg:self-end">An inside mount sits within the window reveal for a clean, built-in look. An outside mount covers the frame and blocks more light at the edges.</Section.Lede>
      </div>
      <div className="sheet p-4 sm:p-8"><Mounting inside="Inside mount" outside="Outside mount" /></div>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="text-[1.5rem]">Width, three times</h3>
          <p className="mt-2 text-muted">Measure the width at the top, middle and bottom (W1, W2, W3). Frames are rarely square, and for an inside mount we use the smallest of the three.</p>
        </div>
        <div>
          <h3 className="text-[1.5rem]">Drop, three times</h3>
          <p className="mt-2 text-muted">Measure the drop at the left, centre and right (D1, D2, D3), in millimetres. Again, use the smallest for an inside mount.</p>
        </div>
      </div>
      <p className="mt-8 border-l-2 border-accent pl-4 font-medium">Rough sizes are only for a ballpark. We re-measure every window before anything is ordered.</p>
    </Section>

    <Section tone="linen" id="quote" className="scroll-mt-4" decor={<Edge id="mq-quote" kind="pointed" fill="var(--seaglass)" />}>
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <Docket className="-rotate-[1.5deg] lg:col-span-6">
          <p className="label flex justify-between"><span>Quote</span><span>Itemised</span></p>
          <ul className="mt-5 grid text-[1.02rem]">
            <li className="border-b border-line py-2.5">Measured sizes for every window</li>
            <li className="border-b border-line py-2.5">Product and fabric or finish</li>
            <li className="border-b border-line py-2.5">Operation: chain, wand, tilt rod or track</li>
            <li className="border-b border-line py-2.5">Installation</li>
            <li className="border-b border-line py-2.5">Removal of old fittings, if you want it</li>
            <li className="border-b border-line py-2.5">Lead time</li>
            <li className="py-2.5">Valid for 30 days</li>
          </ul>
        </Docket>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="text-[clamp(2.1rem,4.4vw,3.4rem)]">What’s on your quote</h2>
          <p className="mt-5 text-[1.1rem] text-muted">Every line is priced separately, so you can see what the fabric costs against the fitting, and drop a room if you need to.</p>
          <p className="mt-4 text-[1.1rem] text-muted">Your quote holds for 30 days. Nothing is ordered until you accept the written quote, and you can ask us to change it as many times as you like before then.</p>
        </div>
      </div>
    </Section>

    {business.serviceArea ? <section aria-labelledby="area-heading" className="light-band">
      <Horizon className="inset-x-0 bottom-0 h-[9rem] w-full" />
      <Edge id="mq-area" kind="scallop" fill="var(--surface)" />
      <div className="wrap relative grid gap-x-10 gap-y-4 pt-16 pb-36 lg:grid-cols-12">
        <h2 id="area-heading" className="label !text-[.8rem] !text-ink lg:col-span-3 lg:pt-4">Where we measure</h2>
        <div className="lg:col-span-9">
          <p className="max-w-3xl font-display text-[clamp(1.8rem,4vw,3rem)] leading-tight [text-wrap:balance]">{business.serviceArea}</p>
          <p className="mt-4 text-muted">Outside these suburbs? Ask anyway, and we’ll tell you if we can get there.</p>
        </div>
      </div>
    </section> : null}

    <Section tone="sheet" decor={<>
      <NorthPoint className="bottom-16 left-[8%] w-36 max-lg:hidden" />
      <Edge id="mq-faq" kind="louvre" fill="var(--bg)" />
    </>}>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Section.Title>Questions we’re asked</Section.Title>
        </div>
        <div className="lg:col-span-8">
          <Faq>
            <Faq.Item question="Is the measure really free?">Yes. The visit, the samples and the written quote cost nothing, and there’s no obligation to go ahead.</Faq.Item>
            <Faq.Item question="Do I need to be home?">Yes, for about 45 minutes. We need to get to every window, and it’s the best time to try samples in your own light.</Faq.Item>
            <Faq.Item question="Can I supply my own fabric?">Enquire first. Some roller systems and curtain tracks can take a customer’s fabric and some can’t, so we’ll check its weight and width.</Faq.Item>
            <Faq.Item question="How do you handle child safety on corded products?">Every chain-operated roller blind is fitted with a tensioner fixed to the wall, so the loop stays taut and out of reach. Sheers are hand-drawn and shutters use a wand, with no cords at all. For nurseries we usually suggest a blockout roller or a PVC shutter.</Faq.Item>
            <Faq.Item question="What can go in a bathroom or laundry?">PVC shutters, and sunscreen or blockout rollers with a PVC-coated fabric. Timber shutters and sheers don’t like steam.</Faq.Item>
            <Faq.Item question="How long does installation take?">Most homes take two to four hours once everything has arrived. Large shutter jobs can take a full day; your quote will say.</Faq.Item>
          </Faq>
        </div>
      </div>
    </Section>

    <CtaStrip button="Request a free measure & quote">Ready when you are. Tell us about your windows.</CtaStrip>
  </>;
}
