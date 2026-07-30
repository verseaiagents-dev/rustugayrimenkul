'use client';

import { useEffect, useState } from 'react';
import { brand, nav } from '@/data/site';
import { PhoneIcon, WhatsAppIcon } from './icons';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-navy-950/85 py-3 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="container-page flex items-center justify-between gap-6">
        <a href="#ust" className="group flex items-baseline gap-2.5" aria-label={`${brand.legalName} — ana sayfa`}>
          <span className="font-display text-2xl font-bold tracking-[0.14em] text-white">{brand.name}</span>
          <span className="hidden font-condensed text-[10px] tracking-[0.24em] text-cyan-400 uppercase sm:block">
            İnşaat & Gayrimenkul
          </span>
        </a>

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Bölüm menüsü">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative font-condensed text-[13px] font-semibold tracking-[0.14em] text-white/80 uppercase transition-colors hover:text-white"
            >
              <span className="after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-cyan-500 after:transition-all after:duration-300 hover:after:w-full">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={brand.mobilePhoneHref}
            className="hidden items-center gap-2 font-condensed text-sm font-semibold tracking-wider text-white transition-opacity hover:opacity-75 md:flex"
          >
            <PhoneIcon className="h-4 w-4 text-cyan-500" />
            {brand.mobilePhone}
          </a>
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-cyan-500 px-5 py-2.5 font-condensed text-[13px] font-semibold tracking-[0.1em] text-white uppercase shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-400 sm:flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Randevu Al
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`}
              />
              <span
                className={`absolute top-1.5 left-0 h-px w-5 bg-current transition-opacity duration-200 ${open ? 'opacity-0' : ''}`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden bg-navy-950/97 backdrop-blur-xl transition-[max-height,opacity] duration-500 lg:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="container-page flex flex-col py-4" aria-label="Mobil menü">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/8 py-4 font-condensed text-sm font-semibold tracking-[0.14em] text-white/85 uppercase"
            >
              {item.label}
            </a>
          ))}
          <a
            href={brand.mobilePhoneHref}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-cyan-500 py-3.5 font-condensed text-sm font-semibold tracking-[0.1em] text-white uppercase"
          >
            <PhoneIcon className="h-4 w-4" />
            {brand.mobilePhone}
          </a>
        </nav>
      </div>
    </header>
  );
}
