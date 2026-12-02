import type { Metadata } from 'next';
import { Horizon, SunPath } from '../../components/art/backdrops';
import { Edge } from '../../components/art/edges';
import { HeadingTapeWave, TitleBlock } from '../../components/art/dividers';
import { Icon } from '../../components/art/icons';
import { CopyEmail } from '../../components/copy-email';
import { Checklist } from '../../components/checklist';
import { GoogleMap } from '../../components/google-map';
import { HoursTable } from '../../components/hours-table';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { OpenBadge } from '../../components/open-badge';
import { PageHead } from '../../components/page-head';
import { Section } from '../../components/section';
import { Docket } from '../../components/showroom';
import { TimeZoneNote } from '../../components/time-zone-note';
import { business, phoneHref } from '../../content/business';
import { mapDirectionsUrl } from '../../lib/maps';
import { absoluteUrl } from '../../lib/paths';
import { site } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Request a free measure & quote',
  description: 'Send a measure-and-quote enquiry for roller blinds, sheer curtains or plantation shutters, or ask about fabrics before you visit the showroom.',
  alternates: { canonical: absoluteUrl('/contact/') },
};

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <>
    <HeadingTapeWave fill="var(--bg)" className="bg-surface" />
    <PageHead sheet="Sheet 05 — Contact" title="Request a free measure & quote" scene="contact">
      <p>Tell us about your windows and we’ll reply to suggest a time to measure. Nothing is booked until we confirm a time with you, and nothing is ordered until you accept a written quote.</p>
    </PageHead>

    <section aria-label="Enquiry" className="relative overflow-hidden">
      <SunPath className="bottom-6 left-[-10rem] w-[40rem] max-lg:hidden" />
      <span aria-hidden="true" className="dim-rail left-6" />
      <Edge id="ct-enquiry" kind="torn" fill="var(--seaglass)" />
      <div className="wrap relative grid gap-8 py-[clamp(3rem,7vw,6rem)] lg:grid-cols-12 lg:gap-x-12">
      <div className="order-1 grid content-start gap-3 lg:order-3 lg:col-span-5 lg:col-start-8 lg:row-start-2">
        <p className="label">Email us directly</p>
        <a className="text-link flex items-center gap-3 text-[1.15rem] wrap-anywhere" href={`mailto:${business.email}`}><Icon name="envelope" className="size-5 shrink-0" />{business.email}</a>
        <div className="flex flex-wrap items-center gap-3"><CopyEmail email={business.email} /></div>
        {business.phone ? <a className="text-link flex items-center gap-3" href={phoneHref(business.phone)}><Icon name="phone" className="size-5 shrink-0" />{business.phone}</a> : null}
      </div>

      <div className="sheet order-2 p-6 sm:p-10 sm:pt-16 lg:col-span-7 lg:row-span-2 lg:row-start-1 lg:self-start">
        <TitleBlock className="absolute top-3 right-3 hidden min-w-44 sm:grid"><span>Enquiry</span><span>Measure &amp; quote</span></TitleBlock>
        <h2 className="text-[clamp(1.8rem,3vw,2.4rem)]">Your enquiry</h2>
        <div className="mt-6">
          {hosted ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email} />
            : <div className="border border-dashed border-line bg-bg p-6">
              <p className="font-display text-[1.3rem]">Write to us directly</p>
              <p className="mt-3 text-muted">The enquiry form isn’t connected yet. Email the address on this page with the details alongside, and we’ll reply just the same.</p>
              <a className="text-link mt-4 inline-block wrap-anywhere" href={`mailto:${business.email}`}>{business.email}</a>
            </div>}
        </div>
      </div>

      <div className="order-3 lg:order-2 lg:col-span-5 lg:col-start-8 lg:row-start-1">
        <Docket>
          <h2 className="text-[1.6rem]">What to put in your message</h2>
          <p className="mt-2 text-[.95rem] text-muted">The form takes your name, email and a message. These help us come prepared:</p>
          <Checklist>
            <Checklist.Item>Your suburb, and the best phone number to reach you</Checklist.Item>
            <Checklist.Item>The rooms and roughly how many windows</Checklist.Item>
            <Checklist.Item>Which products you’re considering: roller blinds, sheers, shutters or not sure</Checklist.Item>
            <Checklist.Item>Rough sizes if you have them (width × drop in mm)</Checklist.Item>
            <Checklist.Item>Any wet areas, child-safety needs or tricky windows (skylights, very tall, angled)</Checklist.Item>
            <Checklist.Item>Days and times that usually suit a 45-minute visit</Checklist.Item>
            <Checklist.Item>Swatches you’d like us to bring</Checklist.Item>
          </Checklist>
        </Docket>
      </div>
      </div>
    </section>

    {business.hours.length || business.address ? <Section tone="light" decor={<>
      <Horizon className="inset-x-0 -top-4 h-[7rem] w-full" />
      <Edge id="ct-showroom" kind="scallop" fill="var(--bg)" pull />
    </>}>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Section.Title>{business.address ? 'Visit the showroom' : 'When to reach us'}</Section.Title>
          <div className="mt-6 grid gap-5">
            <OpenBadge hours={business.hours} />
            {business.address ? <p className="flex gap-3 text-[1.1rem]"><Icon name="pin" className="mt-1 size-5 shrink-0 text-primary-ink" /><span className="wrap-break-word">{business.address}</span></p> : null}
            {business.address && business.findUs ? <p className="border-l-2 border-accent pl-4 text-muted">{business.findUs}</p> : null}
            {business.address ? <a className="arrow-link" href={mapDirectionsUrl(business.address)} rel="noopener" target="_blank">Get directions in Google Maps</a> : null}
          </div>
        </div>
        {business.hours.length ? <div className="sheet self-start p-6 sm:p-8 lg:col-span-6 lg:col-start-7">
          <p className="label flex items-center gap-2"><Icon name="clock" className="size-4" />Showroom hours</p>
          <HoursTable hours={business.hours} className="mt-4" />
          <TimeZoneNote />
          <p className="mt-3 text-[.92rem] text-muted">In-home measures are arranged by enquiry, outside these hours too.</p>
        </div> : null}
      </div>
      {business.address ? <div className="window-frame mt-12">
        <GoogleMap address={business.address} title="Map to the showroom" />
      </div> : null}
    </Section> : null}
  </>;
}
