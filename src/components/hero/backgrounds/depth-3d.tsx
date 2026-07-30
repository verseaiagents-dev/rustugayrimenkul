'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { HeroBackgroundProps } from './types';

/** Fotografin sayfaya gore ne kadar geride kalacagi (0 = birlikte, 1 = sabit) */
const PARALLAX_LAG = 0.42;
/** Scroll boyunca duzlemin geriye yatma miktari (derece) */
const MAX_RECEDE_DEG = 5;
/** Scroll boyunca derinlige cekilme (px) */
const MAX_RECEDE_Z = 220;
const EASING = 0.12;

/**
 * Scroll surusu derinlik efekti: fotograf duzlemi sayfadan daha yavas
 * kayar, ayni anda hafifce geriye yatip derinlige cekilir. Fare girdisi
 * kullanilmaz; tum hareket dikey scroll'dan turetilir.
 */
export function Depth3DBackground({ src, alt }: HeroBackgroundProps) {
  const planeRef = useRef<HTMLDivElement>(null);
  const hazeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const plane = planeRef.current;
    const haze = hazeRef.current;
    if (!plane || !haze) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let target = 0;
    let eased = 0;
    let frame = 0;

    const readScroll = () => {
      const viewport = window.innerHeight || 1;
      target = Math.min(Math.max(window.scrollY / viewport, 0), 1.2);
    };

    const render = () => {
      eased += (target - eased) * EASING;

      const viewport = window.innerHeight || 1;
      const lag = eased * viewport * PARALLAX_LAG;
      const recedeDeg = eased * MAX_RECEDE_DEG;
      const recedeZ = -60 - eased * MAX_RECEDE_Z;

      plane.style.transform = `translate3d(0, ${lag}px, ${recedeZ}px) rotateX(${recedeDeg}deg) scale(1.22)`;
      haze.style.transform = `translate3d(0, ${lag * 0.35}px, 40px)`;
      haze.style.opacity = `${0.45 + eased * 0.85}`;

      frame = requestAnimationFrame(render);
    };

    readScroll();
    eased = target;
    frame = requestAnimationFrame(render);
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', readScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', readScroll);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="absolute inset-0 -z-20 overflow-hidden [perspective:1400px] [perspective-origin:50%_25%] [transform-style:preserve-3d]"
    >
      <div className="absolute inset-0 bg-navy-950" />

      <div
        ref={planeRef}
        className="absolute inset-0 origin-top will-change-transform [backface-visibility:hidden] [transform:translate3d(0,0,-60px)_scale(1.22)] [transform-style:preserve-3d]"
      >
        <Image src={src} alt={alt} fill priority sizes="130vw" className="object-cover" />

        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/35 to-navy-950/95" />
        <div className="absolute inset-0 bg-[radial-gradient(115%_85%_at_50%_10%,transparent_30%,rgba(0,27,48,0.9)_100%)]" />
        <div className="absolute inset-0 shadow-[inset_0_0_180px_60px_rgba(0,27,48,0.85)]" />
      </div>

      <div
        ref={hazeRef}
        className="absolute inset-0 opacity-45 will-change-transform [transform:translate3d(0,0,40px)] bg-[radial-gradient(60%_45%_at_20%_25%,rgba(0,174,239,0.16),transparent_70%),radial-gradient(50%_40%_at_85%_75%,rgba(0,66,116,0.5),transparent_75%)]"
      />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
    </div>
  );
}
