import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { business, headline, introduction } from '../content/business.ts';
import { fabrics, fabricsByOpacity, shutterFinishes } from '../content/fabrics.ts';
import { families, products } from '../content/products.ts';
import { familySummary, validateCatalogue } from '../lib/catalogue.ts';
import { validateHours } from '../lib/hours.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

const clone = <T,>(value: T): T => structuredClone(value);
const catalogue = () => ({ products: clone(products), fabrics: clone(fabrics), finishes: clone(shutterFinishes) });
const fails = (mutate: (c: ReturnType<typeof catalogue>) => void, pattern: RegExp) => {
  const c = catalogue(); mutate(c);
  assert.throws(() => validateCatalogue(c), pattern);
};

test('business facts: homepage copy and email always set, hours valid', () => {
  assert.ok(headline.trim());
  assert.ok(introduction.trim());
  assert.match(business.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'business.email: valid public email required');
  if (business.hours.length) assert.doesNotThrow(() => validateHours(business.hours));
  assert.equal(business.currency, 'AUD');
});

test('the shipped catalogue is valid', () => {
  assert.doesNotThrow(() => validateCatalogue());
  assert.equal(products.length, 10);
  assert.deepEqual(families.map(f => f.id), ['roller', 'sheer', 'shutter']);
});

test('catalogue failures name the item to fix', () => {
  fails(c => { c.products[1].id = c.products[0].id; }, /product "roller-sunscreen": id is duplicated/);
  fails(c => { c.products[0].id = 'Roller Sunscreen'; }, /product "Roller Sunscreen": id must be URL-safe/);
  fails(c => { c.fabrics[1].id = c.fabrics[0].id; }, /fabric "driftwood-sunscreen-5": id is duplicated/);
  fails(c => { c.finishes[0].id = 'paper white'; }, /finish "paper white": id must be URL-safe/);
  fails(c => { c.products[2].lightControl = 6; }, /product "roller-blockout": lightControl must be an integer from 1 to 5/);
  fails(c => { c.products[2].insulation = 2.5; }, /product "roller-blockout": insulation/);
  fails(c => { c.products[3].guidePriceFrom = 0; }, /product "roller-double": guidePriceFrom must be a positive/);
  fails(c => { c.products[3].guidePriceFrom = 99.5; }, /product "roller-double": guidePriceFrom/);
  fails(c => { c.products[4].leadTimeWeeks = [5, 3]; }, /product "sheer-wave-voile": leadTimeWeeks min is greater than max/);
  fails(c => { c.products[5].maxWidthMm = 0; }, /product "sheer-linen-blend": maxWidthMm and maxDropMm must be positive/);
  fails(c => { c.products[5].maxDropMm = -1; }, /product "sheer-linen-blend": maxWidthMm and maxDropMm/);
  fails(c => { c.fabrics[0].productIds.push('roller-velvet'); }, /fabric "driftwood-sunscreen-5": references unknown product "roller-velvet"/);
  fails(c => { c.fabrics[0].productIds.push('shutter-pvc-89'); }, /fabric "driftwood-sunscreen-5": references shutter product "shutter-pvc-89"/);
  fails(c => { c.finishes[0].productIds.push('roller-blockout'); }, /finish "paper-white": references non-shutter product "roller-blockout"/);
  fails(c => { c.fabrics.find(f => f.id === 'shell-voile')!.opennessPct = 3; }, /fabric "shell-voile": opennessPct is only for sunscreen/);
  fails(c => { delete c.products.find(p => p.id === 'shutter-aluminium-89')!.note; }, /product "shutter-aluminium-89": an unavailable product needs a note/);
  fails(c => { delete c.fabrics.find(f => f.id === 'seafoam-voile')!.stockNote; }, /fabric "seafoam-voile": an out-of-stock fabric needs a stockNote/);
  fails(c => { c.finishes = c.finishes.filter(f => !f.productIds.includes('shutter-basswood-64')); }, /product "shutter-basswood-64": has no finish/);
  fails(c => { c.fabrics = c.fabrics.filter(f => !f.productIds.includes('roller-light-filtering')); }, /product "roller-light-filtering": has no fabric/);
});

test('family schedule values are derived from the products', () => {
  const roller = familySummary('roller');
  assert.deepEqual(roller.ratings.lightControl, [3, 5]);
  assert.deepEqual(roller.leadTimeWeeks, [2, 4]);
  assert.equal(roller.guidePriceFrom, 240);
  assert.equal(roller.wetAreas, 'some');
  assert.equal(familySummary('sheer').wetAreas, 'none');
  assert.deepEqual(familySummary('shutter').leadTimeWeeks, [5, 8]);
  // An owner changing one product's price moves the family "from" price.
  const edited = clone(products);
  edited.find(p => p.id === 'roller-light-filtering')!.guidePriceFrom = 199;
  assert.equal(familySummary('roller', edited).guidePriceFrom, 199);
  edited.find(p => p.id === 'roller-light-filtering')!.guidePriceFrom = 900;
  assert.equal(familySummary('roller', edited).guidePriceFrom, 265);
});

test('owner edits: restocking a fabric and reopening a product', () => {
  const restocked = clone(fabrics);
  const seafoam = restocked.find(f => f.id === 'seafoam-voile')!;
  seafoam.inStock = true; delete seafoam.stockNote;
  assert.doesNotThrow(() => validateCatalogue({ products, fabrics: restocked, finishes: shutterFinishes }));
  assert.equal(restocked.filter(f => f.opacity === 'sheer').length, 3);
  const reopened = clone(products);
  const aluminium = reopened.find(p => p.id === 'shutter-aluminium-89')!;
  aluminium.available = true; delete aluminium.note;
  assert.doesNotThrow(() => validateCatalogue({ products: reopened, fabrics, finishes: shutterFinishes }));
});

test('the swatch rail runs from sheer to blockout', () => {
  const order = fabricsByOpacity().map(f => f.opacity);
  assert.deepEqual([...new Set(order)], ['sheer', 'light-filtering', 'sunscreen', 'blockout']);
});

test('structured data is a HomeGoodsStore whose offers match the products', () => {
  const data = businessStructuredData();
  assert.equal(data['@type'], 'HomeGoodsStore');
  assert.equal(data.priceRange, '$$');
  assert.equal(data.email, business.email);
  assert.equal(data.telephone, business.phone || undefined);
  assert.equal(data.areaServed, business.serviceArea || undefined);
  if (business.address) {
    assert.equal(data.address?.streetAddress, business.addressParts.street);
    assert.equal(data.address?.addressLocality, business.addressParts.locality);
    assert.equal(data.address?.addressRegion, business.addressParts.region || undefined);
    assert.equal(data.address?.postalCode, business.addressParts.postcode || undefined);
    assert.equal(data.address?.addressCountry, business.addressParts.country);
  } else {
    assert.equal(data.address, undefined);
  }
  assert.equal(data.openingHoursSpecification?.length ?? 0, business.hours.filter(day => day.opens).length);
  const offers = data.hasOfferCatalog.itemListElement;
  assert.deepEqual(offers.map(o => o.name), products.map(p => p.name));
  assert.deepEqual(offers.map(o => o.priceSpecification.minPrice), products.map(p => p.guidePriceFrom));
  assert.ok(offers.every(o => o.priceSpecification.priceCurrency === 'AUD'));
});

test('structured data omits blank optional facts', () => {
  const data = businessStructuredData({ ...business, phone: '', address: '', serviceArea: '', hours: [] });
  for (const key of ['telephone', 'address', 'areaServed', 'openingHoursSpecification']) assert.ok(!(key in data), key);
  assert.equal(data.email, business.email);
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

// Measures, quotes and installs are enquiries: no copy may say they're booked, confirmed or bought,
// except where it explains when that happens.
test('copy never promises a booking, confirmation or purchase', () => {
  const files: string[] = [];
  const walk = (dir: string) => { for (const name of readdirSync(dir)) { const path = join(dir, name); if (statSync(path).isDirectory()) walk(path); else if (/\.tsx?$/.test(name)) files.push(path); } };
  for (const dir of ['app', 'components', 'content']) walk(new URL(`../${dir}`, import.meta.url).pathname);
  const allowed = [/Nothing is booked until we confirm/, /until we confirm it/, /once we’ve both confirmed it/];
  for (const file of files) {
    const text = readFileSync(file, 'utf8').split('\n');
    text.forEach((line, i) => {
      if (/\b(booked|book now|book a|order now|buy)\b|\bconfirmed\b/i.test(line) && !allowed.some(a => a.test(line))) {
        assert.fail(`${file}:${i + 1}: avoid booking/ordering language: ${line.trim()}`);
      }
    });
  }
});

test('corded products state their child-safety fitting', () => {
  for (const p of products.filter(p => p.family === 'roller')) {
    assert.equal(p.childSafety, 'tensioned-chain', p.id);
    assert.match(p.operation, /tension/i, `product "${p.id}": operation should mention the chain tensioner`);
  }
});
