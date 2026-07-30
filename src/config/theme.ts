import type { HeroBackgroundId } from '@/components/hero/backgrounds/types';

/**
 * Hero arka plan varyanti.
 *
 *   'depth3d'  → CSS perspektif + fare/scroll parallax (guncel tasarim)
 *   'classic'  → duz tam ekran fotograf (YEDEK — "yedek yukle" bunu secer)
 *
 * Git yedegi: tag `backup/tasarim-v1`, branch `yedek-tasarim-v1`
 */
export const heroBackground: HeroBackgroundId = 'depth3d';
