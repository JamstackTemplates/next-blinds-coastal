import { business, closedLabel, phoneHref } from '../content/business';
import { summariseHours } from '../lib/hours-format';
import { LouvreRule } from './art/dividers';
import { Icon } from './art/icons';
import { SiteLink } from './site-link';
import { Wordmark } from './wordmark';

/** Louvre rule, then a deep band laid out as a draughting title block with ruled cells. */
export function SiteFooter() {
  const hours = summariseHours(business.hours);
  const hasHoursOrArea = Boolean(hours.length || business.serviceArea);
  return <footer className="mt-0">
    <LouvreRule />
    <div className="bg-footer text-footer-text">
      <div className="wrap py-12">
        <div className="grid border border-footer-line md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.1fr] [&>*]:border-footer-line [&>*]:p-6 max-lg:[&>*]:border-b md:max-lg:[&>*:nth-child(odd)]:border-r lg:[&>*:not(:last-child)]:border-r md:max-lg:[&>*:nth-last-child(-n+2)]:border-b-0 max-md:[&>*:last-child]:border-b-0">
          <div>
            <SiteLink href="/" className="no-underline"><Wordmark className="[&_svg_rect:first-child]:fill-[var(--primary)]" /></SiteLink>
            {business.description ? <p className="mt-4 max-w-xs text-[.95rem] text-footer-muted">{business.description}</p> : null}
          </div>
          <nav aria-label="Footer">
            <p className="label !text-footer-muted">Pages</p>
            <ul className="mt-3 grid gap-1.5">
              <li><SiteLink href="/" className="footer-link">Home</SiteLink></li>
              <li><SiteLink href="/compare/" className="footer-link">Compare</SiteLink></li>
              <li><SiteLink href="/fabrics/" className="footer-link">Fabrics</SiteLink></li>
              <li><SiteLink href="/measure-and-quote/" className="footer-link">Measure &amp; quote</SiteLink></li>
              <li><SiteLink href="/contact/" className="footer-link">Contact</SiteLink></li>
            </ul>
          </nav>
          <div className={`grid content-start gap-3 text-[.95rem] ${hasHoursOrArea ? '' : 'md:col-span-2'}`}>
            <p className="label !text-footer-muted">{business.address ? 'Showroom' : 'Contact'}</p>
            <a className="footer-link flex gap-2.5 wrap-anywhere" href={`mailto:${business.email}`}><Icon name="envelope" className="mt-0.5 size-5 shrink-0" />{business.email}</a>
            {business.phone ? <a className="footer-link flex gap-2.5" href={phoneHref(business.phone)}><Icon name="phone" className="mt-0.5 size-5 shrink-0" />{business.phone}</a> : null}
            {business.address ? <p className="flex gap-2.5 wrap-break-word"><Icon name="pin" className="mt-0.5 size-5 shrink-0" />{business.address}</p> : null}
          </div>
          {hasHoursOrArea ? <div className="grid content-start gap-3 text-[.95rem]">
            {hours.length ? <>
              <p className="label !text-footer-muted">Showroom hours</p>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-[.8rem] tracking-[.04em]">
                {hours.map(row => <div key={row.days} className="contents"><dt>{row.days}</dt><dd>{row.opens ? `${row.opens}–${row.closes}` : <span className="text-footer-muted">{closedLabel}</span>}</dd></div>)}
              </dl>
            </> : null}
            {business.serviceArea ? <>
              <p className="label mt-2 !text-footer-muted">We measure across</p>
              <p>{business.serviceArea}</p>
            </> : null}
          </div> : null}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[.72rem] uppercase tracking-[.08em] text-footer-muted">
          <p>Guide prices only · every quote is written and itemised</p>
          <span title="Made with love by jamstacks.net">with <span role="img" aria-label="love">❤️</span> <a className="footer-link" href="https://jamstacks.net">jamstacks.net</a></span>
        </div>
      </div>
    </div>
  </footer>;
}
