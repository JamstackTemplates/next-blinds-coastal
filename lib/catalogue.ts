// Validation and derived values for content/products.ts and content/fabrics.ts.
// Every failure names the item to fix. Family values on the window schedule come from here.
import { families, products, type FamilyId, type Product } from '../content/products.ts';
import { fabrics, shutterFinishes, type Fabric, type ShutterFinish } from '../content/fabrics.ts';

const URL_SAFE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HEX = /^#[0-9A-Fa-f]{6}$/;
const RATINGS = ['lightControl', 'privacyDay', 'privacyNight', 'insulation'] as const;
export type Rating = typeof RATINGS[number];
export const ratingKeys = RATINGS;

function uniqueIds(kind: string, ids: string[]) {
  const seen = new Set<string>();
  for (const id of ids) {
    if (!URL_SAFE.test(id)) throw new Error(`${kind} "${id}": id must be URL-safe (lowercase letters, numbers, hyphens)`);
    if (seen.has(id)) throw new Error(`${kind} "${id}": id is duplicated`);
    seen.add(id);
  }
}

export function validateCatalogue(
  input: { products: Product[]; fabrics: Fabric[]; finishes: ShutterFinish[] } = { products, fabrics, finishes: shutterFinishes },
) {
  const familyIds = new Set(families.map(family => family.id));
  uniqueIds('product', input.products.map(p => p.id));
  uniqueIds('fabric', input.fabrics.map(f => f.id));
  uniqueIds('finish', input.finishes.map(f => f.id));
  const byId = new Map(input.products.map(p => [p.id, p]));

  for (const p of input.products) {
    const at = `product "${p.id}"`;
    if (!familyIds.has(p.family)) throw new Error(`${at}: unknown family "${p.family}"`);
    if (!p.name.trim() || !p.summary.trim() || !p.operation.trim()) throw new Error(`${at}: name, summary and operation are required`);
    for (const key of RATINGS) {
      if (!Number.isInteger(p[key]) || p[key] < 1 || p[key] > 5) throw new Error(`${at}: ${key} must be an integer from 1 to 5`);
    }
    if (!Number.isInteger(p.guidePriceFrom) || p.guidePriceFrom <= 0) throw new Error(`${at}: guidePriceFrom must be a positive whole number`);
    const [min, max] = p.leadTimeWeeks;
    if (!Number.isInteger(min) || !Number.isInteger(max) || min < 1) throw new Error(`${at}: leadTimeWeeks must be whole weeks`);
    if (min > max) throw new Error(`${at}: leadTimeWeeks min is greater than max`);
    if (!(p.maxWidthMm > 0) || !(p.maxDropMm > 0)) throw new Error(`${at}: maxWidthMm and maxDropMm must be positive`);
    if (!p.rooms.length) throw new Error(`${at}: list at least one room`);
    if (!p.available && !p.note?.trim()) throw new Error(`${at}: an unavailable product needs a note`);
  }

  for (const f of input.fabrics) {
    const at = `fabric "${f.id}"`;
    if (!HEX.test(f.hex)) throw new Error(`${at}: hex must be #RRGGBB`);
    if (f.opacity === 'sunscreen') {
      if (!Number.isInteger(f.opennessPct) || f.opennessPct! < 1 || f.opennessPct! > 10) throw new Error(`${at}: sunscreen opennessPct must be 1–10`);
    } else if (f.opennessPct !== undefined) throw new Error(`${at}: opennessPct is only for sunscreen fabrics`);
    if (!f.care.trim() || !f.composition.trim()) throw new Error(`${at}: care and composition are required`);
    if (!f.inStock && !f.stockNote?.trim()) throw new Error(`${at}: an out-of-stock fabric needs a stockNote`);
    if (!f.productIds.length) throw new Error(`${at}: list at least one product`);
    for (const id of f.productIds) {
      const product = byId.get(id);
      if (!product) throw new Error(`${at}: references unknown product "${id}"`);
      if (product.family === 'shutter') throw new Error(`${at}: references shutter product "${id}"; shutters take finishes`);
    }
  }

  for (const f of input.finishes) {
    const at = `finish "${f.id}"`;
    if (!HEX.test(f.hex)) throw new Error(`${at}: hex must be #RRGGBB`);
    if (!f.productIds.length) throw new Error(`${at}: list at least one product`);
    for (const id of f.productIds) {
      const product = byId.get(id);
      if (!product) throw new Error(`${at}: references unknown product "${id}"`);
      if (product.family !== 'shutter') throw new Error(`${at}: references non-shutter product "${id}"`);
    }
  }

  for (const p of input.products) {
    const offered = p.family === 'shutter'
      ? input.finishes.some(f => f.productIds.includes(p.id))
      : input.fabrics.some(f => f.productIds.includes(p.id));
    if (!offered) throw new Error(`product "${p.id}": has no ${p.family === 'shutter' ? 'finish' : 'fabric'}`);
  }
}

export interface FamilySummary {
  id: FamilyId;
  ratings: Record<Rating, [number, number]>;
  wetAreas: 'all' | 'some' | 'none';
  childSafety: Product['childSafety'][];
  maxWidthMm: number;
  maxDropMm: number;
  leadTimeWeeks: [number, number];
  guidePriceFrom: number;
}

/** Family values for the window schedule, derived from its products. */
export function familySummary(id: FamilyId, list: Product[] = products): FamilySummary {
  const items = list.filter(p => p.family === id);
  if (!items.length) throw new Error(`family "${id}": has no products`);
  const range = (key: Rating): [number, number] => [Math.min(...items.map(p => p[key])), Math.max(...items.map(p => p[key]))];
  const wet = items.filter(p => p.wetAreas).length;
  return {
    id,
    ratings: { lightControl: range('lightControl'), privacyDay: range('privacyDay'), privacyNight: range('privacyNight'), insulation: range('insulation') },
    wetAreas: wet === items.length ? 'all' : wet ? 'some' : 'none',
    childSafety: [...new Set(items.map(p => p.childSafety))],
    maxWidthMm: Math.max(...items.map(p => p.maxWidthMm)),
    maxDropMm: Math.max(...items.map(p => p.maxDropMm)),
    leadTimeWeeks: [Math.min(...items.map(p => p.leadTimeWeeks[0])), Math.max(...items.map(p => p.leadTimeWeeks[1]))],
    guidePriceFrom: Math.min(...items.map(p => p.guidePriceFrom)),
  };
}

/** Mean rating per family for the Light Test Window, rounded to the nearest whole blade. */
export function familyRating(id: FamilyId, key: Rating, list: Product[] = products) {
  const items = list.filter(p => p.family === id);
  return Math.round(items.reduce((sum, p) => sum + p[key], 0) / items.length);
}

/** "2–3 wks" style span without repeating equal ends. */
export const weeks = ([min, max]: [number, number]) => (min === max ? `${min}` : `${min}–${max}`);
/** Millimetres with thin grouping, e.g. 3000 → "3,000". */
export const mm = (value: number) => value.toLocaleString('en-AU');
