// Jamstacks setup rewrites the plain literals below. The name, description and time zone come
// from site.config.json. Other page-specific copy lives in each route's app/**/page.tsx.
import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';
import { site } from '../lib/site.ts';

export const headline: string = "Choose how the light comes in.";
export const introduction = "Roller blinds, sheer curtains and plantation shutters, measured and fitted for homes that face the sun and the salt air. Compare them side by side, feel the fabrics, then ask us for a free measure and quote.";
export const publicEmail = "hello@coveandlouvre.com.au";
export const publicPhone: string = "(02) 5550 0418";
export const serviceArea: string = "Northern Beaches and the Lower North Shore";
export const findUs: string = "Find us: two minutes’ walk from Manly Wharf, on the harbour side of the Esplanade.";

// One labelled line per part keeps commas in street addresses and allows a blank region or postcode.
export const showroomAddress = "Street: Shop 4, 22 East Esplanade\nLocality: Manly\nRegion: NSW\nPostcode: 2095\nCountry: AU";
export const openingSchedule = "Tu-Fr 09:00–17:00; Sa 09:00–14:00";

const [street = '', locality = '', region = '', postcode = '', country = ''] = showroomAddress
  .split('\n').map(line => line.slice(line.indexOf(':') + 1).trim());
const countryName = country ? new Intl.DisplayNames('en', { type: 'region' }).of(country) : '';
const address = [street, [locality, region, postcode].filter(Boolean).join(' '), countryName].filter(Boolean).join(', ');

export interface Business {
  /** Public display name. It comes from site.config.json `name`; rename it there. */
  name: string;
  /** Plain-text description for metadata and structured data (site.config.json `description`). */
  description: string;
  /** Public contact address, never a private notification destination. Always shown. */
  email: string;
  /** Public number as displayed; blank hides every phone row and link. */
  phone: string;
  /** Showroom address on one line. Blank hides the address, map and directions everywhere. */
  address: string;
  /** Structured parts of the address for schema.org, derived from the showroom address. */
  addressParts: { street: string; locality: string; region: string; postcode: string; country: string };
  /** The one sentence that names the nearby landmark, shown on Home and Contact. Blank hides it. */
  findUs: string;
  /** Where in-home measures are offered. Blank hides "Where we measure" and the footer row. */
  serviceArea: string;
  /** Showroom hours, Monday to Sunday, same-day intervals only. An empty array hides hours. */
  hours: OpeningHours[];
  /** ISO 4217 currency for every guide price. Prices are shown as whole units, e.g. $690. */
  currency: 'AUD';
}

export const business: Business = {
  name: site.name,
  description: site.description,
  email: publicEmail,
  phone: publicPhone,
  address,
  addressParts: { street, locality, region, postcode, country },
  findUs,
  serviceArea,
  hours: parseOpeningHours(openingSchedule),
  currency: 'AUD',
};

/** Digits-only phone for tel: links. */
export const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

/** Whole-dollar guide price, e.g. 690 → "$690". */
export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-AU', { style: 'currency', currency: business.currency, maximumFractionDigits: 0 }).format(value);

/** Shown for closed days in the hours table and the footer. */
export const closedLabel = 'Closed';
