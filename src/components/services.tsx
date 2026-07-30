import { services } from '@/data/site';
import { ArrowIcon } from './icons';
import { Reveal } from './reveal';

export function Services() {
  return (
    <section id="hizmetler" className="bg-white py-24 md:py-32">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-4 text-cyan-600">Hizmetlerimiz</p>
          <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-bold text-ink">
            Alırken, satarken, kiralarken <span className="text-navy-800">yanınızdayız.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 90}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-mist p-9 ring-1 ring-navy-800/8 transition-all duration-500 ease-out-quint hover:-translate-y-1.5 hover:bg-white hover:shadow-lift-lg hover:ring-cyan-500/25">
                <span
                  aria-hidden
                  className="absolute -top-6 -right-2 font-display text-[7rem] leading-none font-bold text-navy-800/4 transition-colors duration-500 group-hover:text-cyan-500/8"
                >
                  0{i + 1}
                </span>

                <p className="eyebrow text-cyan-600">{s.label}</p>
                <h3 className="mt-4 text-2xl font-bold text-ink">{s.headline}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-slate-ink/75">{s.body}</p>

                <a
                  href="#iletisim"
                  className="mt-7 inline-flex items-center gap-2 self-start rounded-full bg-navy-800 px-6 py-3 font-condensed text-[12px] font-bold tracking-[0.12em] text-white uppercase transition-all duration-300 group-hover:bg-cyan-500"
                >
                  {s.cta}
                  <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
