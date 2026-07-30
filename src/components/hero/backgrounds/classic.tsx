import Image from 'next/image';
import type { HeroBackgroundProps } from './types';

/**
 * YEDEK VARYANT — 3D calismasi oncesindeki kararli tasarim.
 * Tam ekran sabit fotograf + iki katmanli koyulastirma.
 * Degistirilmemeli; geri donus noktasi budur.
 */
export function ClassicBackground({ src, alt }: HeroBackgroundProps) {
  return (
    <>
      <Image src={src} alt={alt} fill priority sizes="100vw" className="-z-20 scale-105 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/85 via-navy-950/45 to-navy-950/95" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_0%,transparent_35%,rgba(0,27,48,0.75)_100%)]" />
    </>
  );
}
