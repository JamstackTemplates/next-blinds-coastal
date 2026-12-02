import type { CSSProperties } from 'react';
import { asset } from '../lib/paths';

export type PhotoScene = 'home' | 'compare' | 'fabrics' | 'measure' | 'contact' | 'light-test';

/** The CSS selects one file before paint, using the same theme rules as the site palette. */
export function ThemePhoto({ scene, className = '' }: { scene: PhotoScene; className?: string }) {
  const sources = {
    '--photo-light': `url("${asset(`/images/${scene}-light.webp`)}")`,
    '--photo-dark': `url("${asset(`/images/${scene}-dark.webp`)}")`,
  } as CSSProperties;

  return <div aria-hidden="true" className={`theme-photo ${className}`} style={sources} />;
}
