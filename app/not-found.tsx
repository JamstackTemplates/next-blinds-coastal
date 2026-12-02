import { BlindDown } from '../components/art/scenes';
import { SunPath } from '../components/art/backdrops';
import { Edge } from '../components/art/edges';
import { RegistrationMark, TitleBlock } from '../components/art/dividers';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  const tag = 'relative rounded-[3px] border border-ink/40 bg-surface px-4 py-2 font-semibold no-underline shadow-[0_2px_0_rgb(0_0_0/.12)] transition-transform hover:-rotate-3 hover:bg-seaglass before:absolute before:-top-4 before:left-1/2 before:h-4 before:w-px before:bg-ink/50';
  return <section className="draft-grid relative overflow-hidden">
    <SunPath className="top-[-2.5rem] left-[37%] w-[34rem] max-lg:hidden" />
    <span aria-hidden="true" className="dim-rail left-6" />
    <Edge id="nf" kind="scallop" fill="var(--bg)" pull />
    <RegistrationMark className="absolute top-4 left-4 size-6 opacity-70" />
    <TitleBlock className="absolute top-4 right-4 hidden min-w-48 sm:grid"><span>Sheet 404</span><span>Not on the schedule</span></TitleBlock>
    <div className="wrap relative grid items-center gap-10 pt-[clamp(3rem,7vw,6rem)] pb-[clamp(5rem,9vw,8rem)] lg:grid-cols-12">
      <div className="lg:col-span-6">
        <h1 className="text-[clamp(2.6rem,6vw,4.8rem)]">This page is behind the blind.</h1>
        <p className="mt-6 max-w-md text-[1.15rem] text-muted">We couldn’t find that page. It may have moved when we rearranged the showroom.</p>
        <nav aria-label="Try instead" className="mt-10 flex flex-wrap gap-4 pt-4">
          <SiteLink href="/" className={tag}>Home</SiteLink>
          <SiteLink href="/compare/" className={tag}>Compare</SiteLink>
          <SiteLink href="/contact/" className={tag}>Contact</SiteLink>
        </nav>
      </div>
      <BlindDown className="block h-auto w-full lg:col-span-6" />
    </div>
  </section>;
}
