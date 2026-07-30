import type { ReactNode } from 'react';

export type HeroBackgroundProps = {
  src: string;
  alt: string;
};

/**
 * Hero arka planinin tek sozlesmesi. Her varyant bu imzayi uygular;
 * hero.tsx hangi varyantin secili oldugunu bilmez.
 */
export type HeroBackgroundAdapter = {
  id: HeroBackgroundId;
  label: string;
  Component: (props: HeroBackgroundProps) => ReactNode;
};

export type HeroBackgroundId = 'classic' | 'depth3d';
