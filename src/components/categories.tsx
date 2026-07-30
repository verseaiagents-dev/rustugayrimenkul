import Image from 'next/image';
import { categories } from '@/data/site';
import { Reveal } from './reveal';

export function Categories() {
  return (
    <section className="bg-mist py-24 md:py-32">
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow mb-4 text-cyan-600">Emlak Tipleri</p>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-bold text-ink">Ne aradığınızı biliyorsanız</h2>
          </div>
          <p className="max-w-sm text-slate-ink/70">
            Portföyümüz 6 kategoride toplanıyor. Villa ve arsa, yatırımcı talebinin en yoğun olduğu iki başlık.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((c, i) => (
            <Reveal key={c.name} delay={i * 60}>
              <a
                href="#portfoy"
                className="group relative block aspect-3/4 overflow-hidden rounded-xl ring-1 ring-navy-800/10"
              >
                <Image
                  src={c.image}
                  alt={`Sapanca ${c.name} ilanları`}
                  fill
                  sizes="(max-width: 768px) 50vw, 17vw"
                  className="object-cover transition-transform duration-[900ms] ease-out-quint group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent transition-opacity duration-500 group-hover:from-navy-800/90" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-condensed text-sm font-bold tracking-[0.14em] text-white uppercase">{c.name}</p>
                  <p className="mt-0.5 text-xs text-cyan-400">{c.count} ilan</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
