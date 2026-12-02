import { business, type Business } from '../content/business.ts';
import { families, products, type Product } from '../content/products.ts';
import { DAYS } from './hours.ts';
import { absoluteUrl } from './paths.ts';

/** schema.org HomeGoodsStore derived from content. Blank optional facts are omitted. */
export function businessStructuredData(source: Business = business, list: Product[] = products) {
  const url = absoluteUrl('/');
  const open = source.hours.filter(entry => entry.opens && entry.closes);
  const offers = list.map(product => ({
    '@type': 'Offer',
    name: product.name,
    description: product.summary,
    category: families.find(family => family.id === product.family)?.name,
    availability: product.available ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
    ...(url ? { url: `${absoluteUrl('/compare/')}#${product.family}` } : {}),
    priceSpecification: {
      '@type': 'PriceSpecification', minPrice: product.guidePriceFrom, priceCurrency: source.currency,
    },
  }));
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeGoodsStore',
    name: source.name,
    ...(source.description ? { description: source.description } : {}),
    email: source.email,
    ...(source.phone ? { telephone: source.phone } : {}),
    ...(url ? { url } : {}),
    priceRange: '$$',
    ...(source.address ? {
      address: {
        '@type': 'PostalAddress',
        streetAddress: source.addressParts.street,
        addressLocality: source.addressParts.locality,
        ...(source.addressParts.region ? { addressRegion: source.addressParts.region } : {}),
        ...(source.addressParts.postcode ? { postalCode: source.addressParts.postcode } : {}),
        addressCountry: source.addressParts.country,
      },
    } : {}),
    ...(source.serviceArea ? { areaServed: source.serviceArea } : {}),
    ...(open.length ? {
      openingHoursSpecification: DAYS.flatMap(day => open.filter(entry => entry.day === day).map(entry => ({
        '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day}`, opens: entry.opens, closes: entry.closes,
      }))),
    } : {}),
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Blinds, sheers and shutters', itemListElement: offers },
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
