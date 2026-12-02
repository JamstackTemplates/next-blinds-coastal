// Product families and products. Compare, the Home Light Test Window, the room plan and the
// structured-data offer catalogue all read this file. Family-level values on the window schedule
// (rating ranges, lowest price, lead-time span) are derived from the products, never typed twice.
//
// Most frequent owner edits: `guidePriceFrom`, `leadTimeWeeks` and `available` (+ `note`).

export type FamilyId = 'roller' | 'sheer' | 'shutter';
export type RoomId = 'living' | 'bedroom' | 'bathroom' | 'kitchen' | 'nursery' | 'alfresco';
export type ChildSafety = 'cordless' | 'tensioned-chain' | 'wand';

export interface Family {
  id: FamilyId;
  /** Shown on schedule columns and spec sheets. */
  name: string;
  /** One of them, for the Light Test Window tabs. */
  singular: string;
  /** One sentence describing the family. */
  summary: string;
  /** Anchor on /compare/ for this family's spec sheet (no #). */
  anchor: string;
  /** How the family is operated, for the window schedule. */
  operation: string;
}

export interface Product {
  /** URL-safe, unique (lowercase letters, numbers and hyphens). */
  id: string;
  family: FamilyId;
  name: string;
  /** One sentence. */
  summary: string;
  /** Ratings are integers from 1 (least) to 5 (most). */
  lightControl: number;
  privacyDay: number;
  privacyNight: number;
  insulation: number;
  /** Suits bathrooms, laundries and other wet areas. */
  wetAreas: boolean;
  childSafety: ChildSafety;
  /** Short description of how it's operated. */
  operation: string;
  /** Largest single unit, in millimetres. */
  maxWidthMm: number;
  maxDropMm: number;
  /** [min, max] whole weeks from accepted quote to install. */
  leadTimeWeeks: [number, number];
  /** Whole AUD, installed, for a 1200 × 1500 mm window. */
  guidePriceFrom: number;
  /** Rooms this product is recommended for on the Home room plan. */
  rooms: RoomId[];
  /** false shows the product with a hatched "not taking orders" overlay; give a `note`. */
  available: boolean;
  /** Short text shown when unavailable. */
  note?: string;
}

export const families: Family[] = [
  { id: 'roller', name: 'Roller blinds', singular: 'Roller blind', summary: 'A single fabric on a spring or chain roller. Tidy, affordable and easy to layer.', anchor: 'roller', operation: 'Spring or tensioned chain' },
  { id: 'sheer', name: 'Sheer curtains', singular: 'Sheer curtain', summary: 'Soft, floor-length fabric on a track. Filters glare by day and moves with the breeze.', anchor: 'sheer', operation: 'Hand-drawn on a track' },
  { id: 'shutter', name: 'Plantation shutters', singular: 'Plantation shutter', summary: 'Hinged panels of tilting louvres, made to the opening. Precise light control that lasts.', anchor: 'shutter', operation: 'Wand or tilt bar; panels hinge' },
];

export const products: Product[] = [
  {
    id: 'roller-sunscreen', family: 'roller', name: 'Sunscreen roller',
    summary: 'An open-weave mesh that cuts glare and heat while you still see the view.',
    lightControl: 3, privacyDay: 4, privacyNight: 1, insulation: 2, wetAreas: true, childSafety: 'tensioned-chain',
    operation: 'Spring or chain roller; chain fitted with a wall tensioner',
    maxWidthMm: 3000, maxDropMm: 3000, leadTimeWeeks: [2, 3], guidePriceFrom: 265,
    rooms: ['living', 'kitchen', 'alfresco'], available: true,
  },
  {
    id: 'roller-light-filtering', family: 'roller', name: 'Light-filtering roller',
    summary: 'A soft linen-look weave that glows when the sun is on it and hides the room from the street.',
    lightControl: 3, privacyDay: 4, privacyNight: 3, insulation: 2, wetAreas: false, childSafety: 'tensioned-chain',
    operation: 'Spring or chain roller; chain fitted with a wall tensioner',
    maxWidthMm: 2700, maxDropMm: 3000, leadTimeWeeks: [2, 3], guidePriceFrom: 240,
    rooms: ['living', 'kitchen'], available: true,
  },
  {
    id: 'roller-blockout', family: 'roller', name: 'Blockout roller',
    summary: 'A foam-backed fabric that stops the early sun for bedrooms, nurseries and shift workers.',
    lightControl: 5, privacyDay: 5, privacyNight: 5, insulation: 3, wetAreas: true, childSafety: 'tensioned-chain',
    operation: 'Chain roller with a wall tensioner; side channels optional',
    maxWidthMm: 3000, maxDropMm: 3000, leadTimeWeeks: [2, 3], guidePriceFrom: 285,
    rooms: ['bedroom', 'nursery', 'bathroom'], available: true,
  },
  {
    id: 'roller-double', family: 'roller', name: 'Double roller',
    summary: 'A sunscreen and a blockout on one bracket, so the day view and the night dark share a window.',
    lightControl: 5, privacyDay: 5, privacyNight: 5, insulation: 4, wetAreas: false, childSafety: 'tensioned-chain',
    operation: 'Two chain rollers on a shared bracket; each chain tensioned to the wall',
    maxWidthMm: 2700, maxDropMm: 2700, leadTimeWeeks: [3, 4], guidePriceFrom: 495,
    rooms: ['bedroom', 'living'], available: true,
  },
  {
    id: 'sheer-wave-voile', family: 'sheer', name: 'Wave-fold voile',
    summary: 'Even, rippling folds of fine voile that soften hard sun and lift in a sea breeze.',
    lightControl: 2, privacyDay: 3, privacyNight: 1, insulation: 1, wetAreas: false, childSafety: 'cordless',
    operation: 'Hand-drawn on a ceiling track; optional wand',
    maxWidthMm: 6000, maxDropMm: 3200, leadTimeWeeks: [3, 4], guidePriceFrom: 520,
    rooms: ['living', 'bedroom'], available: true,
  },
  {
    id: 'sheer-linen-blend', family: 'sheer', name: 'Linen-blend sheer',
    summary: 'A slubby linen blend with more body than voile and a relaxed, crumpled drape.',
    lightControl: 2, privacyDay: 3, privacyNight: 2, insulation: 2, wetAreas: false, childSafety: 'cordless',
    operation: 'Hand-drawn on a ceiling track; optional wand',
    maxWidthMm: 6000, maxDropMm: 3200, leadTimeWeeks: [4, 5], guidePriceFrom: 610,
    rooms: ['living', 'bedroom'], available: true,
  },
  {
    id: 'sheer-and-lined-drape', family: 'sheer', name: 'Sheer and lined drape pair',
    summary: 'A sheer for daytime and a thermal-lined drape for night, on a double track.',
    lightControl: 4, privacyDay: 4, privacyNight: 5, insulation: 4, wetAreas: false, childSafety: 'cordless',
    operation: 'Two hand-drawn layers on a double ceiling track; wands included',
    maxWidthMm: 5000, maxDropMm: 3000, leadTimeWeeks: [5, 6], guidePriceFrom: 980,
    rooms: ['bedroom', 'living', 'nursery'], available: true,
  },
  {
    id: 'shutter-pvc-89', family: 'shutter', name: 'PVC shutter, 89 mm louvre',
    summary: 'Solid PVC louvres that shrug off steam, splashes and salty air.',
    lightControl: 4, privacyDay: 4, privacyNight: 4, insulation: 4, wetAreas: true, childSafety: 'wand',
    operation: 'Wand-tilted louvres; panels hinge open for cleaning',
    maxWidthMm: 2400, maxDropMm: 2400, leadTimeWeeks: [5, 6], guidePriceFrom: 690,
    rooms: ['bathroom', 'kitchen', 'nursery'], available: true,
  },
  {
    id: 'shutter-basswood-64', family: 'shutter', name: 'Basswood shutter, 64 mm louvre',
    summary: 'Light, painted basswood with a finer louvre for a classic cottage look.',
    lightControl: 4, privacyDay: 4, privacyNight: 4, insulation: 5, wetAreas: false, childSafety: 'wand',
    operation: 'Wand-tilted louvres; panels hinge open for cleaning',
    maxWidthMm: 2400, maxDropMm: 2600, leadTimeWeeks: [6, 8], guidePriceFrom: 820,
    rooms: ['living', 'bedroom'], available: true,
  },
  {
    id: 'shutter-aluminium-89', family: 'shutter', name: 'Aluminium outdoor shutter, 89 mm',
    summary: 'Powder-coated aluminium louvres that close in a deck or balcony against wind and western sun.',
    lightControl: 4, privacyDay: 4, privacyNight: 4, insulation: 3, wetAreas: true, childSafety: 'wand',
    operation: 'Tilt-bar louvres; panels hinge, bifold or slide on a track',
    maxWidthMm: 3000, maxDropMm: 2700, leadTimeWeeks: [6, 8], guidePriceFrom: 1150,
    rooms: ['alfresco'], available: false, note: 'Taking enquiries for autumn installs.',
  },
];

export const familyById = (id: FamilyId) => families.find(family => family.id === id)!;
export const productsIn = (id: FamilyId) => products.filter(product => product.family === id);
export const productById = (id: string) => products.find(product => product.id === id);
export const productsForRoom = (room: RoomId) => products.filter(product => product.rooms.includes(room));

/** How each child-safety fitting is described on Compare. */
export const childSafetyLabels: Record<ChildSafety, string> = {
  cordless: 'Cordless',
  'tensioned-chain': 'Tensioned chain',
  wand: 'Wand, no cords',
};

/** How each rating is named on the Light Test Window, the window schedule and product rows. */
export const ratingLabels = {
  lightControl: 'Light control',
  privacyDay: 'Daytime privacy',
  privacyNight: 'Night privacy',
  insulation: 'Insulation',
} as const;
