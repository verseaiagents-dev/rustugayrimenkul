import { heroBackground } from '@/config/theme';
import { ClassicBackground } from './classic';
import { Depth3DBackground } from './depth-3d';
import type { HeroBackgroundAdapter, HeroBackgroundId } from './types';

/**
 * Adapter nesneleri burada kurulur. Varyant dosyalari yalnizca bilesen
 * export eder; 'use client' modullerinden nesne export etmek Next'te
 * client-reference proxy'sine donusur ve sunucuda cozulemez.
 */
const adapters: Record<HeroBackgroundId, HeroBackgroundAdapter> = {
  classic: {
    id: 'classic',
    label: 'Klasik tam ekran fotograf (yedek)',
    Component: ClassicBackground,
  },
  depth3d: {
    id: 'depth3d',
    label: 'CSS perspektif derinlik + parallax',
    Component: Depth3DBackground,
  },
};

export function resolveHeroBackground(id: HeroBackgroundId = heroBackground): HeroBackgroundAdapter {
  return adapters[id];
}
