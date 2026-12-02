// Roller and sheer fabrics, and the paint finishes for shutters. Fabrics, the Home swatch book and
// the swatch dots on Compare read this file. Anchors on /fabrics/ equal each item's `id`.
//
// Most frequent owner edits: `inStock` (+ `stockNote`) and adding colourways.

export type Opacity = 'sheer' | 'light-filtering' | 'sunscreen' | 'blockout';

export interface Fabric {
  /** URL-safe, unique; also the anchor on /fabrics/. */
  id: string;
  /** The colourway name. */
  name: string;
  /** Swatch colour as #RRGGBB. */
  hex: string;
  opacity: Opacity;
  /** Sunscreen only: percentage of open weave, 1–10. */
  opennessPct?: number;
  composition: string;
  /** Suits bathrooms, laundries and other wet areas. */
  wetAreas: boolean;
  /** One sentence of care advice. */
  care: string;
  /** Products this fabric is made up on; roller or sheer family only. */
  productIds: string[];
  /** false shows "Backordered" with the `stockNote`. */
  inStock: boolean;
  stockNote?: string;
}

export interface ShutterFinish {
  /** URL-safe, unique; also the anchor on /fabrics/. */
  id: string;
  name: string;
  /** Paint colour as #RRGGBB. */
  hex: string;
  /** Shutter-family products this finish is available on. */
  productIds: string[];
}

/** Order used on the swatch rail and filters: lightest weave to heaviest. */
export const opacityOrder: Opacity[] = ['sheer', 'light-filtering', 'sunscreen', 'blockout'];

/** How each opacity is named on labels, filters and headings. */
export const opacityLabels: Record<Opacity, string> = {
  sheer: 'Sheer',
  'light-filtering': 'Light-filtering',
  sunscreen: 'Sunscreen',
  blockout: 'Blockout',
};

export const fabrics: Fabric[] = [
  { id: 'driftwood-sunscreen-5', name: 'Driftwood', hex: '#B9AC97', opacity: 'sunscreen', opennessPct: 5, composition: 'PVC-coated polyester', wetAreas: true,
    care: 'Wipe with a damp cloth and mild soap; don’t roll up wet.', productIds: ['roller-sunscreen', 'roller-double'], inStock: true },
  { id: 'saltbush-sunscreen-3', name: 'Saltbush', hex: '#8E9A8A', opacity: 'sunscreen', opennessPct: 3, composition: 'PVC-coated polyester', wetAreas: true,
    care: 'Brush off salt and sand with a soft brush, then wipe with fresh water.', productIds: ['roller-sunscreen', 'roller-double'], inStock: true },
  { id: 'basalt-sunscreen-1', name: 'Basalt', hex: '#4F5452', opacity: 'sunscreen', opennessPct: 1, composition: 'PVC-coated polyester', wetAreas: true,
    care: 'Wipe with a damp cloth; a dark weave shows dust, so dust it monthly.', productIds: ['roller-sunscreen'], inStock: true },
  { id: 'sandbar-linen-look', name: 'Sandbar', hex: '#E3D7BF', opacity: 'light-filtering', composition: 'Polyester, linen-look weave', wetAreas: false,
    care: 'Vacuum on low with a brush head; spot-clean marks with a barely damp cloth.', productIds: ['roller-light-filtering'], inStock: true },
  { id: 'tidemark-blockout', name: 'Tidemark', hex: '#D8D2C4', opacity: 'blockout', composition: 'Polyester, acrylic-foam backed', wetAreas: true,
    care: 'Wipe both faces with mild soapy water and let it dry fully before rolling up.', productIds: ['roller-blockout', 'roller-double'], inStock: true },
  { id: 'ironbark-blockout', name: 'Ironbark', hex: '#4A4A46', opacity: 'blockout', composition: 'Polyester, acrylic-foam backed', wetAreas: true,
    care: 'Wipe with a damp microfibre cloth; avoid solvents on the foam backing.', productIds: ['roller-blockout', 'roller-double'], inStock: true },
  { id: 'shell-voile', name: 'Shell', hex: '#F2ECE2', opacity: 'sheer', composition: 'Flame-retardant polyester voile', wetAreas: false,
    care: 'Gentle machine wash cold, rehang damp to drop the creases.', productIds: ['sheer-wave-voile', 'sheer-and-lined-drape'], inStock: true },
  { id: 'seafoam-voile', name: 'Seafoam', hex: '#E4ECE6', opacity: 'sheer', composition: 'Flame-retardant polyester voile', wetAreas: false,
    care: 'Gentle machine wash cold in a laundry bag; line-dry out of direct sun.', productIds: ['sheer-wave-voile'], inStock: false, stockNote: 'Back in stock in late January.' },
  { id: 'dune-linen-sheer', name: 'Dune', hex: '#D9CBB1', opacity: 'sheer', composition: '55% linen, 45% polyester', wetAreas: false,
    care: 'Hand wash or dry clean; linen relaxes back into its folds once rehung.', productIds: ['sheer-linen-blend', 'sheer-and-lined-drape'], inStock: true },
  { id: 'harbour-lined-drape', name: 'Harbour', hex: '#3E5F66', opacity: 'blockout', composition: 'Cotton-blend face, thermal lining', wetAreas: false,
    care: 'Dry clean only; vacuum the lining side each season to lift salt dust.', productIds: ['sheer-and-lined-drape'], inStock: true },
];

export const shutterFinishes: ShutterFinish[] = [
  { id: 'paper-white', name: 'Paper White', hex: '#F4F1EA', productIds: ['shutter-pvc-89', 'shutter-basswood-64', 'shutter-aluminium-89'] },
  { id: 'chalk', name: 'Chalk', hex: '#ECE7DD', productIds: ['shutter-pvc-89', 'shutter-basswood-64'] },
  { id: 'silver-gull', name: 'Silver Gull', hex: '#C9CBC7', productIds: ['shutter-pvc-89', 'shutter-aluminium-89'] },
  { id: 'natural-basswood', name: 'Natural Basswood', hex: '#C8A37A', productIds: ['shutter-basswood-64'] },
  { id: 'charcoal', name: 'Charcoal', hex: '#3A3D3F', productIds: ['shutter-aluminium-89'] },
];

/** Fabrics ordered sheer → blockout, keeping file order within each opacity. */
export const fabricsByOpacity = () =>
  [...fabrics].sort((a, b) => opacityOrder.indexOf(a.opacity) - opacityOrder.indexOf(b.opacity));

/** Fabrics and finishes offered on one product, for the swatch dots on Compare. */
export const swatchesFor = (productId: string) => [
  ...fabrics.filter(fabric => fabric.productIds.includes(productId)),
  ...shutterFinishes.filter(finish => finish.productIds.includes(productId)),
];
