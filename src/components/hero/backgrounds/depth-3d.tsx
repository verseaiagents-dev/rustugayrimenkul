'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { HeroBackgroundProps } from './types';

const MAX_TILT_DEG = 4.5;
const POINTER_EASING = 0.075;
const SCROLL_DEPTH_RATIO = 0.28;

/**
 * Fotografi perspektif icinde egilen bir duzlem gibi gosterir.
 * Fare hareketi tilt, scroll ise derinlik kaymasi uretir; her ikisi de
 * rAF icinde tek bir transform yazimina indirgenir (layout thrash yok).
 */
export function Depth3DBackground({ src, alt }: HeroBackgroundProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const hazeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const plane = planeRef.current;
    const haze = hazeRef.current;
    if (!stage || !plane || !haze) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    let scrollDepth = 0;
    let frame = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    const onScroll = () => {
      const progress = Math.min(window.scrollY / window.innerHeight, 1);
      scrollDepth = progress * SCROLL_DEPTH_RATIO;
    };

    const render = () => {
      eased.x += (pointer.x - eased.x) * POINTER_EASING;
      eased.y += (pointer.y - eased.y) * POINTER_EASING;

      const rotateY = eased.x * MAX_TILT_DEG;
      const rotateX = -eased.y * MAX_TILT_DEG;
      const translateZ = -80 - scrollDepth * 260;
      const shiftY = scrollDepth * 90;

      plane.style.transform = `translate3d(${eased.x * -18}px, ${eased.y * -12 + shiftY}px, ${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.18)`;
      haze.style.transform = `translate3d(${eased.x * 26}px, ${eased.y * 18}px, 40px)`;
      haze.style.opacity = `${0.5 + scrollDepth * 0.9}`;

      frame = requestAnimationFrame(render);
    };

    onScroll();
    frame = requestAnimationFrame(render);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      aria-hidden
      className="absolute inset-0 -z-20 overflow-hidden [perspective:1400px] [transform-style:preserve-3d]"
    >
      <div className="absolute inset-0 bg-navy-950" />

      <div
        ref={planeRef}
        className="absolute inset-0 will-change-transform [backface-visibility:hidden] [transform:translate3d(0,0,-80px)_scale(1.18)] [transform-style:preserve-3d]"
      >
        <Image src={src} alt={alt} fill priority sizes="120vw" className="object-cover" />

        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/35 to-navy-950/95" />
        <div className="absolute inset-0 bg-[radial-gradient(115%_85%_at_50%_10%,transparent_30%,rgba(0,27,48,0.9)_100%)]" />
        <div className="absolute inset-0 shadow-[inset_0_0_180px_60px_rgba(0,27,48,0.85)]" />
      </div>

      <div
        ref={hazeRef}
        className="absolute inset-0 opacity-50 will-change-transform [transform:translate3d(0,0,40px)] bg-[radial-gradient(60%_45%_at_20%_25%,rgba(0,174,239,0.16),transparent_70%),radial-gradient(50%_40%_at_85%_75%,rgba(0,66,116,0.5),transparent_75%)]"
      />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
    </div>
  );
}
