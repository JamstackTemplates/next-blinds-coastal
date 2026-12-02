import { DarkModeToggle } from 'jamstacks';
import { SiteLink } from './site-link';
import { Wordmark } from './wordmark';
import { MobileMenu } from './mobile-menu';

const nav = [
  { href: '/compare/', label: 'Compare' },
  { href: '/fabrics/', label: 'Fabrics' },
  { href: '/measure-and-quote/', label: 'Measure & quote' },
  { href: '/contact/', label: 'Contact' },
];

export function SiteHeader() {
  return <header className="ruler-edge relative z-40 border-b border-line bg-bg">
    <div className="wrap flex min-h-[4.75rem] items-center justify-between gap-4 py-3">
      <SiteLink href="/" className="min-w-0 flex-1 text-ink no-underline md:max-w-[17rem] lg:max-w-[20rem]"><Wordmark /></SiteLink>
      <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
        {nav.map(item => <SiteLink key={item.href} href={item.href} markCurrent="page" className="nav-link">{item.label}</SiteLink>)}
      </nav>
      <div className="flex shrink-0 items-center gap-3">
        <SiteLink href="/contact/" className="button hidden lg:inline-flex">Request a free measure</SiteLink>
        <DarkModeToggle />
        <MobileMenu>
          <SiteLink href="/contact/" className="button w-full">Request a free measure</SiteLink>
          {nav.map(item => <SiteLink key={item.href} href={item.href} markCurrent="page" className="menu-link">{item.label}</SiteLink>)}
        </MobileMenu>
      </div>
    </div>
  </header>;
}
