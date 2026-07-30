'use client';

import { useMemo, useState } from 'react';
import { listings } from '@/data/site';
import { ListingCard } from './listing-card';
import { Reveal } from './reveal';

const filters = ['Öne Çıkanlar', 'Satılık', 'Kiralık', 'Villa', 'Arsa'] as const;
type Filter = (typeof filters)[number];

export function Portfolio() {
  const [active, setActive] = useState<Filter>('Öne Çıkanlar');

  const visible = useMemo(() => {
    if (active === 'Öne Çıkanlar') return listings.filter((l) => l.featured);
    if (active === 'Satılık' || active === 'Kiralık') return listings.filter((l) => l.status === active);
    return listings.filter((l) => l.kind === active);
  }, [active]);

  return (
    <section id="portfoy" className="relative bg-mist py-24 md:py-32">
      <div className="container-page">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 text-cyan-600">Seçili Portföy</p>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-bold text-ink">
              Kırkpınar ve Sapanca’da <span className="text-navy-800">özenle seçilmiş</span> gayrimenkuller
            </h2>
            <p className="mt-5 text-lg text-slate-ink/75">
              Her ilan bizzat yerinde incelenir; imar durumu, tapu ve ruhsat kontrolü satış öncesinde tamamlanır.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Portföy filtresi">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active === f}
                onClick={() => setActive(f)}
                className={`rounded-full px-5 py-2.5 font-condensed text-[12px] font-bold tracking-[0.12em] uppercase transition-all duration-300 ${
                  active === f
                    ? 'bg-navy-800 text-white shadow-lift'
                    : 'bg-white text-navy-800/70 ring-1 ring-navy-800/10 hover:text-navy-800 hover:ring-navy-800/30'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((listing, i) => (
            <Reveal key={listing.id} delay={i * 70} className={i === 0 && visible.length > 2 ? 'lg:col-span-2' : ''}>
              <ListingCard listing={listing} priority={i < 3} large={i === 0 && visible.length > 2} />
            </Reveal>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-14 rounded-2xl bg-white p-10 text-center text-slate-ink/70 ring-1 ring-navy-800/8">
            Bu kritere uygun ilan bulunmuyor. Aradığınızı bulamadıysanız kriterlerinizi bize bildirin, portföyümüz
            dışından da eşleştirme yapıyoruz.
          </p>
        )}

        <Reveal className="mt-14 flex justify-center">
          <a
            href="#iletisim"
            className="inline-flex items-center gap-2.5 rounded-full border border-navy-800/20 px-9 py-4 font-condensed text-[13px] font-bold tracking-[0.12em] text-navy-800 uppercase transition-all duration-300 hover:border-navy-800 hover:bg-navy-800 hover:text-white"
          >
            37 ilanın tamamını görmek için bize ulaşın
          </a>
        </Reveal>
      </div>
    </section>
  );
}
